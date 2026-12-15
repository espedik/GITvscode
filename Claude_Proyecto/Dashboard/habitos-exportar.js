/* ══════════════════════════════════════════════════════════════════════════════════════════
   LOS HÁBITOS Y LA AUDITORÍA DE LA PC, AL REPOSITORIO — lo corre el hook de pre-commit
   ══════════════════════════════════════════════════════════════════════════════════════════
   Adán, 19-oct-2026: "con respecto a hábitos, yo los actualizaré desde mi pc… pero quiero que se
   reflejen las actualizaciones en mis otros dispositivos, entonces crea un hook que actualice esa
   info que tenemos aquí, que cada día cuando haga algún commit, de cualquier cosa se actualicen los
   hábitos, así la mayor parte del tiempo estará actualizado y tendríamos métricas". Y el 1-nov-2026:
   "sube los datos de mis hábitos y auditoría".

   Los hábitos viven en `localStorage['dash-habitos-v1']` del Chrome de la PC (origen file://); la
   auditoría de cada mes de las fases, en `plan_auditoria_v1`, y cuándo se tocó cada mes, en
   `plan_auditoria_sinc`. Este script copia la base de datos de ese almacenamiento a una carpeta
   temporal, la abre con el mismo Chrome en modo invisible y con un perfil aparte —nunca el de Adán:
   su navegador abierto no se toca— y escribe lo que encuentra en `Dashboard/habitos-sync.js` y
   `Dashboard/auditoria-sync.js`, que la página publicada carga en el iPad y en cualquier otro
   dispositivo (`habitos.js` funde los hábitos y `fzmDelRepo` trae cada mes auditado, ver *Tu iPad y
   tu PC* en readme_dashboard.md). Cada archivo se escribe solo si lo suyo cambió, y con `--add`
   queda listo para el commit en curso.

   Y todo Finanzas (Adán, 18-nov-2026: "todos los datos de finanzas", sin cifrar, sabiendo que el repositorio es
   público): `finanzasmx_v2` tal cual —movimientos, notas, presupuestos, cada compra de Bitcoin, el historial—, más lo
   que queda en la cuenta de la quincena que el Dashboard guarda en `fin_resumen_v1`. Van a `finanzas-sync.js`.

   Y las cifras de Mis cifras (Adán, 18-nov-2026: "esto para ya no depender de Claude"): lo que cambiaste en
   `maestro_ajustes_v1` va a `ajustes-sync.js`, que cada página carga antes del maestro. Por cifra, el valor, el del
   plan con que se hizo y cuándo; una cifra devuelta al plan viaja como `quitado`, para que gane a la vieja del iPad.

   Nunca detiene un commit: si no encuentra Chrome, el perfil o la clave, lo dice en una línea y sale
   con 0. `HABITOS_CHROME` y `HABITOS_PERFIL` cambian la ruta de Chrome y la de su perfil.

     node Dashboard/habitos-exportar.js          # escribe los dos archivos si cambiaron
     node Dashboard/habitos-exportar.js --add    # y los agrega al commit (así lo llama el hook)
   ══════════════════════════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
// Su propio `git add` no vuelve a disparar el monitor de archivos (.githooks/fsmonitor-datos), que también exporta.
process.env.DATOS_EXPORTANDO = '1';

const SALIDA = path.join(__dirname, 'habitos-sync.js');
const SALIDA_AUD = path.join(__dirname, 'auditoria-sync.js');
const SALIDA_FIN = path.join(__dirname, 'finanzas-sync.js');
const SALIDA_AJ = path.join(__dirname, 'ajustes-sync.js');
const CLAVE = 'dash-habitos-v1', CLAVE_AUD = 'plan_auditoria_v1', CLAVE_SINC = 'plan_auditoria_sinc';
const CLAVE_FIN = 'finanzasmx_v2', CLAVE_RES = 'fin_resumen_v1', CLAVE_AJ = 'maestro_ajustes_v1';
const di = m => console.log('hábitos · ' + m);
const da = m => console.log('auditoría · ' + m);
const df = m => console.log('finanzas · ' + m);
const dj = m => console.log('mis cifras · ' + m);

function chrome() {
  const env = process.env, c = [env.HABITOS_CHROME,
    env.ProgramFiles && path.join(env.ProgramFiles, 'Google/Chrome/Application/chrome.exe'),
    env['ProgramFiles(x86)'] && path.join(env['ProgramFiles(x86)'], 'Google/Chrome/Application/chrome.exe'),
    env.LOCALAPPDATA && path.join(env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe')];
  return c.filter(Boolean).find(p => fs.existsSync(p)) || null;
}
function perfil() {
  const p = process.env.HABITOS_PERFIL || (process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/User Data/Default'));
  const ldb = p && path.join(p, 'Local Storage', 'leveldb');
  return ldb && fs.existsSync(ldb) ? ldb : null;
}

// Lee una COPIA del almacenamiento, con Chrome invisible y un --user-data-dir propio.
// Devuelve {clave: valor ya leído de JSON, o null si no está} de las claves pedidas y, en `crudo`, todas las claves
// tal cual (para datos-sync.js, que solo deja pasar las del proyecto).
function leer(exe, ldb, claves) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'habitos-'));
  try {
    const dest = path.join(tmp, 'perfil', 'Default', 'Local Storage', 'leveldb');
    fs.mkdirSync(dest, { recursive: true });
    for (const f of fs.readdirSync(ldb)) if (f !== 'LOCK') fs.copyFileSync(path.join(ldb, f), path.join(dest, f));
    const html = path.join(tmp, 'leer.html');
    fs.writeFileSync(html, '<!doctype html><meta charset="utf-8"><body><script>' +
      'var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); o[k] = localStorage.getItem(k); }' +
      'document.body.textContent = "@@" + btoa(unescape(encodeURIComponent(JSON.stringify(o)))) + "@@";</script>');
    const r = spawnSync(exe, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      '--disable-extensions', '--user-data-dir=' + path.join(tmp, 'perfil'), '--dump-dom',
      'file:///' + html.replace(/\\/g, '/')], { timeout: 40000, encoding: 'utf8', windowsHide: true });
    const m = /@@([^@]*)@@/.exec(r.stdout || '');
    if (!m) throw new Error('Chrome no devolvió nada' + (r.error ? ' (' + r.error.message + ')' : ''));
    const o = JSON.parse(Buffer.from(m[1], 'base64').toString('utf8')), v = {};
    claves.forEach(k => { try { v[k] = o[k] ? JSON.parse(o[k]) : null; } catch (e) { v[k] = null; } });
    Object.defineProperty(v, 'crudo', { value: o });
    return v;
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* una carpeta temporal que queda no importa */ }
  }
}

// Una línea por hábito y una por día: así el historial de git enseña qué se marcó cada día.
function escribir(exportado, d) {
  const L = [];
  L.push('/* Las marcas de hábitos de la PC, para tus otros dispositivos. Lo escribe el hook de pre-commit');
  L.push('   (Dashboard/habitos-exportar.js) con lo que guarda el Chrome de la PC: no se edita a mano. */');
  L.push('window.HABITOS_SYNC = {');
  L.push('  "exportado": ' + JSON.stringify(exportado) + ',');
  L.push('  "datos": {');
  L.push('    "desde": ' + JSON.stringify(d.desde || null) + ',');
  L.push('    "mig": ' + JSON.stringify(d.mig || null) + ',');
  L.push('    "def": [');
  d.def.forEach((h, i) => L.push('      ' + JSON.stringify(h) + (i < d.def.length - 1 ? ',' : '')));
  L.push('    ],');
  L.push('    "marcas": {');
  const dias = Object.keys(d.marcas).sort();
  dias.forEach((f, i) => L.push('      ' + JSON.stringify(f) + ': ' + JSON.stringify(d.marcas[f]) + (i < dias.length - 1 ? ',' : '')));
  L.push('    }');
  L.push('  }');
  L.push('};');
  fs.writeFileSync(SALIDA + '.tmp', L.join('\n') + '\n', 'utf8');
  fs.renameSync(SALIDA + '.tmp', SALIDA);
}
// Un mes por línea: así el historial de git enseña qué mes cambió. `meses` dice cuándo se tocó cada mes en la PC.
function escribirAud(exportado, meses, d) {
  const L = [], ks = Object.keys(d).sort();
  L.push('/* La auditoría de cada mes de las fases, de la PC para tus otros dispositivos. Lo escribe el hook de');
  L.push('   pre-commit (Dashboard/habitos-exportar.js) con lo que guarda el Chrome de la PC: no se edita a mano. */');
  L.push('window.AUDITORIA_SYNC = {');
  L.push('  "exportado": ' + JSON.stringify(exportado) + ',');
  L.push('  "meses": ' + JSON.stringify(meses) + ',');
  L.push('  "datos": {');
  ks.forEach((ym, i) => L.push('    ' + JSON.stringify(ym) + ': ' + JSON.stringify(d[ym]) + (i < ks.length - 1 ? ',' : '')));
  L.push('  }');
  L.push('};');
  fs.writeFileSync(SALIDA_AUD + '.tmp', L.join('\n') + '\n', 'utf8');
  fs.renameSync(SALIDA_AUD + '.tmp', SALIDA_AUD);
}
function previo(f) {
  try {
    const t = fs.readFileSync(f, 'utf8'), i = t.indexOf('{'), j = t.lastIndexOf('}');
    return JSON.parse(t.slice(i, j + 1));
  } catch (e) { return null; }
}
function agregar(f, dice) {
  if (process.argv.indexOf('--add') === -1) return;
  const r = spawnSync('git', ['-c', 'core.autocrlf=false', 'add', f], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0) dice('no se pudo agregar al commit: ' + String(r.stderr || '').trim());
}

function habitos(s) {
  if (!s || !Array.isArray(s.def) || !s.def.length || typeof s.marcas !== 'object') return di('el Chrome de esta PC no tiene hábitos guardados todavía');
  // Los días en orden: así lo escrito y lo leído se comparan igual, y el archivo solo cambia si cambió una marca.
  const marcas = {};
  Object.keys(s.marcas || {}).sort().forEach(f => { marcas[f] = s.marcas[f]; });
  const datos = { desde: s.desde || null, mig: s.mig || null, def: s.def, marcas: marcas };
  const antes = previo(SALIDA);
  if (antes && JSON.stringify(antes.datos) === JSON.stringify(datos)) return di('sin cambios');
  // La fecha de la exportación es la de la última marca que se tocó en la PC (`editado`): así la PC
  // nunca se vuelve a importar a sí misma. Sin ella, la de ahora.
  const exportado = s.editado || new Date().toISOString();
  escribir(exportado, datos);
  const dias = Object.keys(datos.marcas).length;
  di('al día · ' + datos.def.length + ' hábitos, ' + dias + ' días con marcas');
  agregar(SALIDA, di);
}

function auditoria(a, sinc) {
  if (!a || typeof a !== 'object' || !Object.keys(a).length) return da('el Chrome de esta PC no tiene auditorías guardadas todavía');
  const datos = {};
  Object.keys(a).sort().forEach(ym => { datos[ym] = a[ym]; });
  const antes = previo(SALIDA_AUD);
  if (antes && JSON.stringify(antes.datos) === JSON.stringify(datos)) return da('sin cambios');
  // Cada mes lleva la hora en que se tocó en la PC (`plan_auditoria_sinc`); un mes que no la tiene conserva la
  // de la exportación anterior si no cambió, y si cambió, la de ahora. Los otros dispositivos traen un mes
  // solo si esta hora es más nueva que la suya.
  const ahora = new Date().toISOString(), loc = (sinc && sinc.meses) || {}, previos = (antes && antes.meses) || {}, meses = {};
  Object.keys(datos).forEach(ym => {
    const igual = antes && antes.datos && JSON.stringify(antes.datos[ym]) === JSON.stringify(datos[ym]);
    meses[ym] = loc[ym] || (igual && previos[ym]) || ahora;
  });
  const exportado = Object.keys(meses).map(k => meses[k]).sort().pop();
  escribirAud(exportado, meses, datos);
  da('al día · ' + Object.keys(datos).length + ' mes(es): ' + Object.keys(datos).join(', '));
  agregar(SALIDA_AUD, da);
}

// Todo Finanzas, tal cual (Adán, 18-nov-2026: "haz que pueda hacer esos cambios yo mismo con comandos de git, pero
// todos los datos de finanzas"; eligió subirlo sin cifrar sabiendo que el repositorio es público): movimientos, notas,
// presupuestos, cada compra de Bitcoin, las aportaciones del fondo y el historial de indicadores.
function finanzas(f, r) {
  if (!f || !Array.isArray(f.debts)) return df('el Chrome de esta PC no tiene Finanzas todavía');
  const datos = JSON.parse(JSON.stringify(f));
  const gastar = r && typeof r.gastar === 'number' ? Math.round(r.gastar) : null, fecha = (r && r.fecha) || null;
  const antes = previo(SALIDA_FIN);
  if (antes && JSON.stringify(antes.datos) === JSON.stringify(datos) && antes.gastar === gastar) return df('sin cambios');
  const L = [];
  L.push('/* Todo Finanzas de la PC (finanzasmx_v2, tal cual: movimientos, notas, presupuestos, Bitcoin compra por compra…), más');
  L.push('   lo que queda en la quincena. Respaldo en git y copia para el dispositivo que no tiene Finanzas. Lo escribe');
  L.push('   Dashboard/habitos-exportar.js (el hook de pre-commit, subir-mis-datos o git datos): no se edita a mano. */');
  L.push('window.FINANZAS_SYNC = {');
  L.push('  "exportado": ' + JSON.stringify(new Date().toISOString()) + ',');
  L.push('  "fecha": ' + JSON.stringify(fecha) + ',');
  L.push('  "gastar": ' + JSON.stringify(gastar) + ',');
  L.push('  "datos": ' + JSON.stringify(datos, null, 1).replace(/\n/g, '\n  '));
  L.push('};');
  fs.writeFileSync(SALIDA_FIN + '.tmp', L.join('\n') + '\n', 'utf8');
  fs.renameSync(SALIDA_FIN + '.tmp', SALIDA_FIN);
  df('al día · todo Finanzas: ' + (datos.transactions || []).length + ' movimientos, ' + datos.debts.length + ' deudas, ' +
    (datos.investments || []).length + ' inversiones, ' + (datos.btcHistory || []).length + ' operaciones de Bitcoin');
  agregar(SALIDA_FIN, df);
}

// Una cifra por línea: así el historial de git enseña cuál cambió.
function ajustes(a) {
  const v = a && a.valores && typeof a.valores === 'object' ? a.valores : null;
  if (!v || !Object.keys(v).length) return dj('el Chrome de esta PC no tiene cifras cambiadas todavía');
  const valores = {};
  Object.keys(v).sort().forEach(k => {
    const e = v[k];
    if (e && e.t) valores[k] = e.quitado ? { quitado: true, t: e.t } : Object.assign({ v: e.v, base: e.base, t: e.t }, e.auto ? { auto: true } : {});
  });
  const antes = previo(SALIDA_AJ);
  if (antes && JSON.stringify(antes.valores) === JSON.stringify(valores)) return dj('sin cambios');
  const ks = Object.keys(valores), L = [];
  L.push('/* Las cifras que cambiaste en Mis cifras de la PC, para tus otros dispositivos. Lo escribe el hook de pre-commit');
  L.push('   (Dashboard/habitos-exportar.js) con lo que guarda el Chrome de la PC: no se edita a mano. */');
  L.push('window.AJUSTES_SYNC = {');
  L.push('  "exportado": ' + JSON.stringify(a.editado || new Date().toISOString()) + ',');
  L.push('  "valores": {');
  ks.forEach((k, i) => L.push('    ' + JSON.stringify(k) + ': ' + JSON.stringify(valores[k]) + (i < ks.length - 1 ? ',' : '')));
  L.push('  }');
  L.push('};');
  fs.writeFileSync(SALIDA_AJ + '.tmp', L.join('\n') + '\n', 'utf8');
  fs.renameSync(SALIDA_AJ + '.tmp', SALIDA_AJ);
  dj('al día · ' + ks.filter(k => !valores[k].quitado).length + ' cifra(s) tuya(s)');
  agregar(SALIDA_AJ, dj);
}

/* ── TODO LO DEMÁS: datos-sync.js ──────────────────────────────────────────────────────────────────────────────
   Adán, 18-nov-2026: "ahora esto para las demás cifras, pero todas, no quiero que haya errores". Además de hábitos,
   auditoría, Finanzas y Mis cifras —que tienen su archivo—, cada dato que guardan las apps en el navegador: Alemán,
   Coach, la rutina, Salud, Comida, la lista de compras, metas, logros, Cuidado personal, Vestimenta, Posts, Entrevistas…
   Solo pasan las claves que USA EL CÓDIGO DEL PROYECTO (clavesDelProyecto: el Chrome guarda en el mismo sitio lo de
   cualquier archivo que se abra con file://, y nada ajeno —un estado de cuenta, por ejemplo— debe llegar al repositorio
   público), más sus banderas (`clave_algo`: las migraciones que ya corrieron, para que otro dispositivo no las repita
   sobre la copia), menos las preferencias de pantalla y las cachés (NO_VIAJAN). Una clave por línea, con la hora en que
   cambió (`cambiado`); una que desapareció de la PC viaja como `borrado`. Lo aplica datos-pc.js fuera de la PC. */
const SALIDA_DATOS = path.join(__dirname, 'datos-sync.js');
const dd = m => console.log('demás datos · ' + m);
const PROPIOS = [CLAVE, CLAVE_AUD, CLAVE_SINC, CLAVE_FIN, CLAVE_RES, CLAVE_AJ];   // viajan en su propio archivo
const NO_VIAJAN = new Set(['coach-theme', 'theme', 'sidebar-collapsed', 'aero-idioma', 'aero-tema', 'heli-idioma',
  'heli-tema', 'btc_cur', 'dash-agenda-oculta', 'dash-istqb-lado', 'dash-rail-abierto', 'dash-settings', 'dash-privado',
  'posts-empresa', 'cifras_guardado', 'dash-noticias-v1', 'dash-precios-v1', 'dash-aleman-resumen', 'fin_pc_aplicada',
  'datos_pc_aplicado', 'datos_pc_pedido', 'viajes_privado_v1', 'dash-clima-v1', 'dash-lanzamientos-v1']);
function clavesDelProyecto() {
  const raiz = path.join(__dirname, '..'), out = new Set(), arch = [];
  (function rec(d) {
    for (const n of fs.readdirSync(d)) {
      const p = path.join(d, n), st = fs.statSync(p);
      if (st.isDirectory()) { if (!/^(diseno-|fotos|syllabus|node_modules|\.)/.test(n)) rec(p); }
      else if (/\.(html|js)$/.test(n) && !/-sync\.js$|\.PREV\.|examen-genai-data|noticias-inversion|vocab-datos/.test(n)) arch.push(p);
    }
  })(raiz);
  const pats = [/localStorage\.(?:getItem|setItem|removeItem)\(\s*['"`]([A-Za-z0-9_\-:.]+)['"`]/g,
    /(?:tryParse|rawGet|rawSet)\(\s*['"`]([A-Za-z0-9_\-:.]+)['"`]/g,
    /\b[A-Z_]*KEY[A-Z_0-9]*\s*=\s*['"`]([A-Za-z0-9_\-:.]+)['"`]/g, /\bLS_[A-Z_]*\s*=\s*['"`]([A-Za-z0-9_\-:.]+)['"`]/g];
  for (const f of arch) { const t = fs.readFileSync(f, 'utf8'); for (const re of pats) { let m; re.lastIndex = 0; while ((m = re.exec(t))) if (m[1].length > 3) out.add(m[1]); } }
  return out;
}
function viaja(k, del) {
  if (NO_VIAJAN.has(k) || PROPIOS.indexOf(k) !== -1 || /_respaldo$/.test(k)) return false;
  if (del.has(k)) return true;
  for (const b of del) if (b.endsWith('_') ? k.startsWith(b) : k.startsWith(b + '_')) return true;
  for (const b of PROPIOS) if (k.startsWith(b + '_')) return true;
  return false;
}
function datos(crudo) {
  const del = clavesDelProyecto(), ahora = new Date().toISOString();
  const antes = (previo(SALIDA_DATOS) || {}).claves || {}, claves = {};
  Object.keys(crudo).filter(k => viaja(k, del)).sort().forEach(k => {
    const raw = crudo[k];
    let valor = raw, json = false;
    try { valor = JSON.parse(raw); json = true; } catch (e) { valor = raw; }
    const a = antes[k], igual = a && !a.borrado && a.json === json && JSON.stringify(a.valor) === JSON.stringify(valor);
    claves[k] = { cambiado: igual ? a.cambiado : ahora, json: json, valor: valor };
  });
  // Lo que ya no está en la PC se borra también en los demás dispositivos. Una clave que dejó de viajar (el código ya no la
  // usa: dash-aleman-tabla, al quitar la tabla de un lado de la ventana) sale del archivo sin aviso de borrado: el control
  // de datos que viajan no deja en el repositorio público ninguna clave que no sea del proyecto.
  Object.keys(antes).forEach(k => { if (!claves[k] && viaja(k, del)) claves[k] = antes[k].borrado ? antes[k] : { cambiado: ahora, borrado: true }; });
  const ks = Object.keys(claves).sort();
  if (ks.length === Object.keys(antes).length && ks.every(k => antes[k] && antes[k].cambiado === claves[k].cambiado)) return dd('sin cambios');
  const L = [];
  L.push('/* Todo lo demás que las apps guardan en el navegador de la PC —Alemán, Coach, la rutina, Salud, Comida, la lista de');
  L.push('   compras, metas, logros, Cuidado personal, Vestimenta, Posts, Entrevistas…—, una clave por línea con la hora en que');
  L.push('   cambió. Lo escribe Dashboard/habitos-exportar.js (git status, git add y el hook de pre-commit) y lo aplica');
  L.push('   Dashboard/datos-pc.js fuera de la PC: no se edita a mano. */');
  L.push('window.DATOS_SYNC = {');
  L.push('  "exportado": ' + JSON.stringify(ks.map(k => claves[k].cambiado).sort().pop() || ahora) + ',');
  L.push('  "claves": {');
  ks.forEach((k, i) => L.push('    ' + JSON.stringify(k) + ': ' + JSON.stringify(claves[k]) + (i < ks.length - 1 ? ',' : '')));
  L.push('  }');
  L.push('};');
  fs.writeFileSync(SALIDA_DATOS + '.tmp', L.join('\n') + '\n', 'utf8');
  fs.renameSync(SALIDA_DATOS + '.tmp', SALIDA_DATOS);
  const vivas = ks.filter(k => !claves[k].borrado).length;
  dd('al día · ' + vivas + ' claves' + (ks.length > vivas ? ', ' + (ks.length - vivas) + ' borrada(s)' : ''));
  agregar(SALIDA_DATOS, dd);
}

// Las reglas de qué viaja, para el verificador (control 56): requerido como módulo, no exporta nada.
module.exports = { viaja: viaja, clavesDelProyecto: clavesDelProyecto, NO_VIAJAN: NO_VIAJAN, PROPIOS: PROPIOS };
if (require.main === module) (function () {
  try {
    const exe = chrome(), ldb = perfil();
    if (!exe) return di('no encontré Chrome; no se exportó nada');
    if (!ldb) return di('no encontré el perfil de Chrome; no se exportó nada');
    const v = leer(exe, ldb, [CLAVE, CLAVE_AUD, CLAVE_SINC, CLAVE_FIN, CLAVE_RES, CLAVE_AJ]);
    try { habitos(v[CLAVE]); } catch (e) { di('no se exportó: ' + e.message); }
    try { auditoria(v[CLAVE_AUD], v[CLAVE_SINC]); } catch (e) { da('no se exportó: ' + e.message); }
    try { finanzas(v[CLAVE_FIN], v[CLAVE_RES]); } catch (e) { df('no se exportó: ' + e.message); }
    try { ajustes(v[CLAVE_AJ]); } catch (e) { dj('no se exportó: ' + e.message); }
    try { datos(v.crudo); } catch (e) { dd('no se exportó: ' + e.message); }
  } catch (e) {
    di('no se exportó: ' + e.message);
  }
})();
