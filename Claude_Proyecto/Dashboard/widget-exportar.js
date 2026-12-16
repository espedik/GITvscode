/* ═══════════════════════════════════════════════════════════════════════════════════════════════
   MI DÍA PARA LOS WIDGETS DEL IPHONE — lo corre el hook de pre-commit
   ═══════════════════════════════════════════════════════════════════════════════════════════════
   Adán, 16-dic-2026: "de mi Dashboard créame diferentes widgets para mi iPhone a partir de todos los
   datos de la página principal".

   Un widget no puede abrir dashboard.html ni evaluar datos-maestros.js: solo lee JSON por https. Este
   script toma lo que pinta Mi Día de sus fuentes de siempre —la agenda de RUTINA_TASKS (maestro), la
   rutina del gym (la de la PC en datos-sync.js, o GYM_RUTINA_DEFAULT), los nombres de EJ_DB, el peso
   de la última sesión o EJ_PESO_INI, y las frases del día ya resueltas con sus marcadores— y escribe
   `Dashboard/widget-datos.json`, que los widgets leen de raw.githubusercontent.com. No se copia ningún
   dato a mano: si cambias el maestro, el próximo commit cambia los widgets.

     node Dashboard/widget-exportar.js          # escribe widget-datos.json
     node Dashboard/widget-exportar.js --add    # y lo agrega al commit (así lo llama el hook)
     node Dashboard/widget-exportar.js --comprobar   # sale con 1 si widget-datos.json ya no sigue al maestro
   Nunca detiene un commit: si algo falla, lo dice en una línea.
   ═══════════════════════════════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');

const DIR = __dirname, RAIZ = path.resolve(DIR, '..');
const SALIDA = path.join(DIR, 'widget-datos.json');
const leer = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const BS = String.fromCharCode(92);

// El mismo recorte de literales que usa verificar-sincronia.js.
function literal(txt, decl, abre) {
  abre = abre || '[';
  const i = txt.indexOf(decl); if (i < 0) return null;
  const j = txt.indexOf(abre, i); if (j < 0) return null;
  const cierra = abre === '[' ? ']' : '}';
  let d = 0, k = j, instr = null;
  while (k < txt.length) {
    const c = txt[k];
    if (instr) { if (c === BS) { k += 2; continue; } if (c === instr) instr = null; }
    else if (c === '"' || c === "'" || c === '`') instr = c;
    else if (c === abre) d++;
    else if (c === cierra) { if (--d === 0) return txt.slice(j, k + 1); }
    k++;
  }
  return null;
}
const evaluar = src => { try { return eval('(' + src + ')'); } catch (e) { return null; } };

function exportar() {
  global.window = global;
  require(path.join(DIR, 'datos-maestros.js'));
  const C = global.CIFRAS;
  const opc = f => { try { require(path.join(RAIZ, f)); } catch (e) { /* sin ese archivo, sin ese dato */ } };
  opc('Dashboard/datos-sync.js'); opc('Dashboard/finanzas-sync.js'); opc('Dashboard/habitos-sync.js');

  const dash = leer('Dashboard/dashboard.html');
  const GYM_DEF = evaluar(literal(dash, 'const GYM_RUTINA_DEFAULT=', '{')) || {};
  const PESO_INI = evaluar(literal(dash, 'const EJ_PESO_INI=', '{')) || {};
  const FRASES = evaluar(literal(dash, 'const FRASES_MOTIVACION=', '[')) || [];
  // Las categorías de la agenda con su nombre y su color (CAT_META), para que el widget pinte cada bloque como Mi Día.
  const CAT = evaluar(literal(dash, 'const CAT_META=', '{')) || {};
  const cats = {}; for (const [k, v] of Object.entries(CAT)) cats[k] = { label: v.label, c: v.c };

  // Lo que la PC guarda del gym (mirutina_v1): su rutina, si la editó, y las sesiones con su peso.
  const sync = global.DATOS_SYNC && global.DATOS_SYNC.claves && global.DATOS_SYNC.claves.mirutina_v1;
  let gymPC = sync && sync.valor; if (typeof gymPC === 'string') gymPC = evaluar(gymPC);
  const rutinaGym = (gymPC && gymPC.rutina && Object.keys(gymPC.rutina).length) ? gymPC.rutina : GYM_DEF;
  let ses = (gymPC && gymPC.sesiones) || [];
  if (!Array.isArray(ses)) ses = Object.keys(ses).map(f => Object.assign({ fecha: f }, ses[f]));
  ses = ses.slice().sort((a, b) => a.fecha < b.fecha ? 1 : -1);
  const ultimoKg = id => {
    for (const s of ses) {
      const k = ((s.series || {})[id] || []).filter(x => x && x.kg).map(x => +x.kg);
      if (k.length) return Math.max.apply(null, k);
    }
    return null;
  };
  const DB = evaluar(literal(leer('CuidadoPersonal/ejercicios-datos.js'), 'const EJ_DB =', '[')) || [];
  const custom = (gymPC && gymPC.ejerciciosCustom) || [];
  const fichaEj = id => DB.find(x => x.id === id) || custom.find(x => x && x.id === id) || {};
  const nombreEj = id => fichaEj(id).nombre || id;
  // El color de cada grupo muscular, el mismo que pinta la página Ejercicio (MUSCULO_COL).
  const musculos = evaluar(literal(leer('CuidadoPersonal/ejercicio.html'), 'const MUSCULO_COL =', '{')) || {};

  // La miniatura de cada ejercicio (widget-miniaturas.py), servida desde main como el resto de este archivo.
  const fotoEj = id => fs.existsSync(path.join(RAIZ, 'CuidadoPersonal/fotos-ejercicios/mini', id + '.jpg'))
    ? 'https://raw.githubusercontent.com/espedik/GITvscode/main/Claude_Proyecto/CuidadoPersonal/fotos-ejercicios/mini/' + id + '.jpg' : null;
  const gym = {};
  for (let d = 0; d < 7; d++) {
    const r = rutinaGym[d]; if (!r) continue;
    gym[d] = {
      nombre: r.tipo === 'descanso' ? 'Descanso activo' : String(r.nombre || ''),
      tipo: r.tipo || '',
      ej: (r.ejercicios || []).map(e => {
        const ini = PESO_INI[e.id] || {}, kg = ultimoKg(e.id);
        return { id: e.id, n: nombreEj(e.id), m: fichaEj(e.id).musculo || '', s: e.series, r: e.reps, u: e.unidad || '', foto: fotoEj(e.id),
          kg: kg != null ? kg : (typeof ini.pesoIni === 'number' ? ini.pesoIni : null),
          lado: !!ini.porLado, corporal: ini.pesoIni === 'corporal', registrado: kg != null };
      }),
    };
  }

  // La agenda: el mismo título corto y el mismo fin que pinta Mi Día (tituloCorto, finDeBloque).
  const RT = C.rutina('');
  const sinEmoji = s => String(s).replace(/<[^>]*>/g, '').replace(/^[^\p{L}\p{N}]+/u, '').trim();
  const horaMas = (h, m) => { const [a, b] = h.split(':').map(Number), t = a * 60 + b + m;
    return String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
  const agenda = {};
  for (let d = 0; d < 7; d++) {
    const dia = RT.filter(t => t.dias.includes(d)).sort((a, b) => a.hora.localeCompare(b.hora));
    agenda[d] = dia.map((t, i) => {
      let titulo = t.corto || t.txt;
      if (t.gym) { const r = rutinaGym[d];
        if (r && r.tipo === 'descanso') titulo = 'Descanso activo';
        else if (r && r.nombre) titulo = String(r.nombre).split(' — ')[0]; }
      const sig = dia[i + 1];
      return { h: t.hora, f: t.dur ? horaMas(t.hora, t.dur) : (sig ? sig.hora : null),
        t: sinEmoji(C.texto(titulo)), cat: t.cat, fijo: !!t.fijo, gym: !!t.gym,
        pasos: (t.subtareas || []).length };
    });
  }

  // Las rutinas con pasos (mañana, noche, cierre del día): cada paso con su sección y lo que dice antes del guion largo,
  // que es el producto o la acción; el cómo queda en Mi Día. Los ids son los del maestro, para palomearlos en el widget.
  const rutinas = {};
  for (let d = 0; d < 7; d++) {
    rutinas[d] = RT.filter(t => t.dias.includes(d) && (t.subtareas || []).length >= 3).sort((a, b) => a.hora.localeCompare(b.hora)).map(t => {
      let sec = '';
      return { id: t.id, h: t.hora, t: sinEmoji(C.texto(t.corto || t.txt)), pasos: t.subtareas.map(x => {
        if (x.sec) sec = x.sec;
        const txt = C.texto(x.txt).replace(/<[^>]*>/g, '').trim(), aviso = /^⚠️/.test(txt);
        let t2 = sinEmoji(txt.split(' — ')[0]), m = '';
        const dos = t2.indexOf(': ');   // "Champú: Pilexil…" → el producto, y lo de antes de los dos puntos en gris (como rpMeta)
        if (dos > 0 && dos < 40) { m = t2.slice(0, dos); t2 = t2.slice(dos + 2); }
        t2 = t2.split('. ')[0].replace(/[.:]$/, '');
        // El widget da 2 líneas por paso en medium: lo de entre paréntesis sobra, y lo largo se corta en su coma.
        if (t2.length > 40) t2 = t2.replace(/ \([^)]*\)/g, '');
        if (t2.length > 52) { let c = t2.lastIndexOf(', ', 52); if (c < 20) c = t2.lastIndexOf(' en ', 52); if (c < 20) c = t2.lastIndexOf(' ', 48); t2 = t2.slice(0, c); }
        return { id: x.id, sec, t: t2, m, aviso };
      }) };
    });
  }

  // Las frases que hoy entran al sorteo de fraseDelDia(), con sus marcadores ya resueltos.
  const deudas = ((global.FINANZAS_SYNC && global.FINANZAS_SYNC.datos) || {}).debts || [];
  const SI = {
    byd: () => { const d = deudas.find(x => x.id === 'd003'); return !!d && +d.balance > 0; },
    bbva: () => (+C.n('tcBbva') || 0) > 0,
    deudaCara: () => (+C.n('deudaCara') || 0) > 0,
  };
  const frases = FRASES.filter(f => typeof f === 'string' || !f.si || (SI[f.si] && SI[f.si]()))
    .map(f => C.texto(typeof f === 'string' ? f : f.t));

  // Los hábitos como los dejó la PC (habitos-sync.js, que el hook escribe antes que esto): su lista y las marcas de los
  // últimos 120 días, con las que el widget cuenta la racha. dow null = todos los días; meta = pasos (el agua, 3 litros).
  const hab = global.HABITOS_SYNC && global.HABITOS_SYNC.datos;
  const desdeMarcas = C.fechaLocal(new Date(Date.now() - 120 * 864e5)), marcas = {};
  for (const [f, m] of Object.entries((hab && hab.marcas) || {})) if (f >= desdeMarcas && Object.keys(m).length) marcas[f] = m;
  const habitos = hab ? { exportado: global.HABITOS_SYNC.exportado, desde: hab.desde,
    def: (hab.def || []).map(h => ({ id: h.id, n: h.nombre, ico: h.ico || '', color: h.color || '', ancla: h.ancla || '', hora: h.hora || '',
      dow: h.dow === 'todos' ? null : h.dow, meta: h.meta > 1 ? h.meta : 1, flex: !!h.flex, desde: h.desde || null })),
    marcas } : null;

  return { v: 1, exportado: new Date().toISOString(), regla: 'frase = frases[díaDelAño % frases.length]',
    agenda, cats, gym, musculos, rutinas, habitos, frases };
}

try {
  const datos = exportar();
  const nuevo = JSON.stringify(datos, null, 1);
  const quitaFecha = s => s.replace(/"exportado": "[^"]*"/, '');
  const viejo = fs.existsSync(SALIDA) ? fs.readFileSync(SALIDA, 'utf8') : '';
  const igual = quitaFecha(viejo).trim() === quitaFecha(nuevo).trim();
  // --comprobar (control 70 del verificador): no escribe nada, solo dice si el archivo sigue al maestro.
  if (process.argv.indexOf('--comprobar') !== -1) { console.log(igual ? 'al día' : 'desactualizado'); process.exit(igual ? 0 : 1); }
  if (!igual) fs.writeFileSync(SALIDA, nuevo + '\n');
  if (process.argv.indexOf('--add') !== -1) spawnSync('git', ['add', SALIDA], { stdio: 'ignore' });
  const n = Object.values(datos.agenda).reduce((a, d) => a + d.length, 0);
  console.log('widgets · ' + n + ' bloques, ' + Object.keys(datos.gym).length + ' días de gym, ' + datos.frases.length + ' frases');
} catch (e) {
  console.log('widgets · no se pudo escribir widget-datos.json: ' + e.message);
}
process.exit(0);
