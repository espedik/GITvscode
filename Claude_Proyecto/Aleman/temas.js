/* ══ temas.js — pinta un tema de gramática a fondo desde su contenido (window.TEMA) ══

   Lo usan preposiciones.html, verbos.html, adjetivos.html, frase.html, preguntas.html, genero.html, pronombres.html, numeros.html, particulas.html y examen.html: cada una trae su TEMA y este archivo arma el
   encabezado, las pestañas, cada panel y la práctica, con el diseño de temas.css. Una pestaña a la vez; el ancla abre la
   suya (preposiciones.html#dativ). La práctica guarda la última y la mejor ronda en `TEMA.clave` —el Dashboard la lee
   para decirlo en su pestaña—.

   TEMA = {
     clave, ronda,                                   la clave de localStorage y cuántas frases por ronda
     golpe,                                          true: el botón «Todo de golpe» pone todas las pestañas seguidas (#todo)
     hero: { k, h1, lead, frase: [alemán, español] }, h1 admite <em>; en la frase, [corchetes] = lo que se subraya
     tabs: [{ k, t, sub, c, alias:[], h2, p,         la pestaña: su clave, nombre, detalle (al pasar el cursor), color y otros nombres del ancla
              grupos: [{ t, p, c, chips: [[de, es]] }], un mapa de un vistazo
              pasos: [[título, texto]],               los pasos para decidir
              ficha: [{ lbl, preg:[grande, chico] | chips:[[de, es]] | tabla:{ cab:[], filas:[[]], de:[cols], colores:[] } | de:'texto' | txt:'texto', nota }],
                                                      tarjetas de consulta, arriba y lado a lado
              reglas: [{ t, de, d, ej: [[de, es]], nota }], col, lblReglas,
                                                      una tabla: la palabra (de) o la regla (t), para qué (d, nota), y una fila
                                                      por ejemplo; `col` nombra la primera columna (Preposición, Verbo…)
              tablas: [{ lbl, cab:[], filas:[[]] o ['— separador —'], de:[cols], colores:[], buscar:true, nota }],
              memoriza: [como TEMA.memoriza], lblMemoriza, las tablas para memorizar de esa pestaña, después de los pasos
              ojo: [[mal, bien, porqué]] }],             los errores típicos, en tabla: así no · así sí · por qué
     memoriza: [{ lbl, corto, cab:[], filas:[[]] o ['— separador —'], de:[cols], colores:[], resalta:'fila'|'col', nota }],
                                                      las tablas para aprender de memoria: la «tabla maestra» de la primera
                                                      pestaña, como la de casos.html —botones para elegir la tabla (`corto`),
                                                      los renglones de un caso o un género en su color; con `resalta:'fila'`,
                                                      en color solo lo que cambia respecto al primero, como en Casos—
     practica: [[frase con ___, [opciones; la primera es la correcta], porqué, español]],
     esencial: { h2, p, ideas: [{ t, d, ej: [de, es] }], visual: [ids], truco: [[nombre, texto, de]], tuyas: [[de, es]] },
                                                      la pestaña «Lo esencial», la primera (esencial.js la pinta)
     extra: { clave de pestaña: { visual, truco, galeria, tuyas } }   lo de esencial.js que va en otras pestañas
   }
   En cualquier texto en alemán, lo que va entre [corchetes] sale subrayado en el color de su pestaña. En las tablas, una
   casilla o un encabezado «alemán|español» ('heiß|caliente', 'können|poder, saber') lleva su significado debajo, en chico. */
(function () {
  'use strict';
  var T = window.TEMA; if (!T) return;
  var RONDA = T.ronda || 12, E = window.ESENCIAL;
  /* «Lo esencial» (Adán, 3-dic-2026: "lo fundamental llénalo de info más importante y si añades cosas didácticas o con
     imágenes… sería mucho mejor"): la primera pestaña de cada tema —las ideas que más vas a usar, sus dibujos, la tabla
     maestra, los trucos y «Dilo de tu vida»—; los dibujos, trucos y galerías de las demás pestañas van en `TEMA.extra`. */
  if (T.esencial && E) T.tabs.unshift(Object.assign({ k: 'esencial', t: 'Lo esencial', sub: 'empieza aquí', c: '#CC0000', alias: ['resumen'] }, T.esencial));
  if (T.extra && E) T.tabs.forEach(function (t) { var x = T.extra[t.k]; if (x) Object.keys(x).forEach(function (p) { t[p] = x[p]; }); });

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function marca(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>'); }
  // El texto en español admite negritas con **…** y cursivas con *…* (un ejemplo en alemán dentro de la explicación), como
  // en esencial.js. Una terminación (-en, -er, -es) no se parte al final del renglón.
  function txt(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/(^|[\s(«/>])(-[a-zäöüß]+)/gi, '$1<span class="nw">$2</span>'); }
  function leer() { try { return JSON.parse(localStorage.getItem(T.clave) || '{}') || {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(T.clave, JSON.stringify(o)); } catch (e) { /* sin almacenamiento, sin récord */ } }
  /* El significado en español (Adán, 16-dic-2026: "en las tablas también dame el significado en español … del verbo
     simple … en todas"): una casilla o un encabezado escrito «alemán|español» —'heiß|caliente', 'können|poder, saber'—
     sale con la palabra en alemán y su significado debajo, en gris y chico. */
  function glosa(x) { var s = String(x == null ? '' : x), i = s.indexOf('|'); return i < 0 ? null : [s.slice(0, i).trim(), s.slice(i + 1).trim()]; }
  function conEs(x, pinta) { var g = glosa(x); return g ? pinta(g[0]) + '<small class="tm-es" lang="es">' + esc(g[1]) + '</small>' : pinta(x); }
  function sinAcento(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss'); }

  /* ── Las piezas de un panel ── */
  // `colores`: un color por columna (el del género, como en la tabla de los casos): tiñe su encabezado y lo subrayado.
  function celdas(f, de, col) {
    return f.map(function (x, j) {
      var d = de && de.indexOf(j) >= 0, c = col && col[j];
      return '<td' + (d ? ' class="de" lang="de"' : '') + (c ? ' style="--c:' + c + '"' : '') + '>' + conEs(x, d ? marca : txt) + '</td>';
    }).join('');
  }
  function cabecera(cab, col) { return '<thead><tr>' + cab.map(function (c, j) { return '<th' + (col && col[j] ? ' style="color:' + col[j] + '"' : '') + '>' + conEs(c, esc) + '</th>'; }).join('') + '</tr></thead>'; }
  function tablaChica(t) {
    return '<table class="cs-t">' + (t.cab ? cabecera(t.cab, t.colores) : '') +
      '<tbody>' + t.filas.map(function (f) { return '<tr>' + celdas(f, t.de, t.colores) + '</tr>'; }).join('') + '</tbody></table>';
  }
  function chips(L) { return '<div class="cs-chips">' + L.map(function (p) { return '<span class="cs-chip"><span lang="de">' + conEs(p[0], esc) + '</span>' + (p[1] ? '<small>' + esc(p[1]) + '</small>' : '') + '</span>'; }).join('') + '</div>'; }
  function tarjeta(c) {
    // Una tabla de tres columnas o más y más de cuatro renglones no cabe en media columna: esa tarjeta va a todo lo ancho.
    var ancha = c.tabla && c.tabla.cab && c.tabla.cab.length >= 3 && c.tabla.filas.length > 4;
    return '<div class="cs-card' + (ancha ? ' ancha' : '') + '"><div class="cs-lbl">' + esc(c.lbl) + '</div>' +
      (c.preg ? '<div class="cs-preg"><b lang="de">' + esc(c.preg[0]) + '</b><span>' + txt(c.preg[1]) + '</span></div>' : '') +
      (c.chips ? chips(c.chips) : '') + (c.tabla ? tablaChica(c.tabla) : '') +
      (c.de ? '<div class="cs-txt" lang="de">' + marca(c.de) + '</div>' : '') + (c.txt ? '<div class="cs-nota" style="margin-top:0">' + txt(c.txt) + '</div>' : '') +
      (c.nota ? '<div class="cs-nota">' + txt(c.nota) + '</div>' : '') + '</div>';
  }
  /* Las reglas, cada una en su tarjeta (Adán, 2-dic-2026: "mejora muchísimo más el diseño de los subtabs de lo
     fundamental… con contenido variado y fácil de entender"): su número en el color de la pestaña, la regla o la palabra
     como título, el para qué en una línea y sus ejemplos uno debajo de otro —el alemán con lo subrayado y el español
     abajo, en gris—. Dos columnas con sitio, una en angosto. */
  function reglasHtml(P) {
    return '<section class="tm-sec"><h3 class="tm-sec-t">' + esc(P.lblReglas || 'Las reglas, con ejemplos') + '</h3><div class="tm-rcards">' +
      P.reglas.map(function (r, i) {
        var tit = r.de ? '<b lang="de">' + esc(r.de) + '</b>' + (r.t ? '<span>' + esc(r.t.replace(/^—\s*/, '')) + '</span>' : '') : '<b>' + esc(r.t) + '</b>';
        return '<article class="tm-rc"' + (r.c ? ' style="--c:' + r.c + '"' : '') + '><header><i>' + (i + 1) + '</i><div>' + tit + '</div></header>' +
          (r.d ? '<p class="tm-rc-d">' + txt(r.d) + '</p>' : '') +
          '<ul class="tm-ej">' + (r.ej || []).map(function (e) { return '<li><span class="de" lang="de">' + marca(e[0]) + '</span><span class="es">' + txt(e[1]) + '</span></li>'; }).join('') + '</ul>' +
          (r.nota ? '<p class="tm-rc-n">' + txt(r.nota) + '</p>' : '') + '</article>';
      }).join('') + '</div></section>';
  }
  var nTabla = 0;
  function tablaGrande(t) {
    var id = 'tmT' + (++nTabla);
    return '<div class="tm-tabla"><div class="tm-tabla-cab"><div class="cs-lbl">' + esc(t.lbl || '') + '</div>' +
      (t.buscar ? '<input class="tm-buscar" type="search" placeholder="Buscar en alemán o en español…" aria-label="Buscar" oninput="TEMA_buscar(\'' + id + '\',this.value)">' : '') + '</div>' +
      '<div class="tm-wrap"><table class="tm-t" id="' + id + '">' + cabecera(t.cab, t.colores) + '<tbody>' +
      t.filas.map(function (f) { return typeof f === 'string' ? '<tr class="sep"><td colspan="' + t.cab.length + '">' + esc(f) + '</td></tr>' : '<tr>' + celdas(f, t.de, t.colores) + '</tr>'; }).join('') +
      '</tbody></table><div class="tm-vacio" hidden>Nada con eso. Prueba con menos letras.</div></div>' + (t.nota ? '<div class="cs-nota">' + txt(t.nota) + '</div>' : '') + '</div>';
  }
  window.TEMA_buscar = function (id, q) {
    var t = document.getElementById(id); if (!t) return;
    var s = sinAcento(q.trim()), vistos = 0, sep = null, sepVis = false;
    [].forEach.call(t.tBodies[0].rows, function (tr) {
      if (tr.classList.contains('sep')) { if (sep) sep.hidden = !!s && !sepVis; sep = tr; sepVis = false; return; }
      var ok = !s || sinAcento(tr.textContent).indexOf(s) >= 0; tr.hidden = !ok; if (ok) { vistos++; sepVis = true; }
    });
    if (sep) sep.hidden = !!s && !sepVis;
    t.parentNode.querySelector('.tm-vacio').hidden = vistos > 0;
  };
  // Los errores típicos, como comparación: lo que se dice mal tachado en rojo, lo bien dicho en verde y el porqué.
  function ojo(L) {
    return '<section class="tm-sec"><h3 class="tm-sec-t">⚠️ Los errores típicos</h3><div class="tm-ojos">' + L.map(function (o) {
      return '<div class="tm-oj"><div class="x"><i>✗</i><span lang="de">' + esc(o[0]) + '</span></div><div class="ok"><i>✓</i><span lang="de">' + esc(o[1]) + '</span></div>' +
        '<p>' + txt(o[2]) + '</p></div>';
    }).join('') + '</div></section>';
  }
  // Ponte a prueba: tres de sus errores típicos al azar, cada uno como «¿cuál está bien?» con las dos frases en desorden.
  // Tocar una dice si acertaste y el porqué; «Otras tres» baraja de nuevo.
  function pruebaHtml(P) {
    if (!P.ojo || P.ojo.length < 2) return '';
    return '<section class="tm-sec tm-prueba" data-tab="' + P.k + '"><h3 class="tm-sec-t">🎯 Ponte a prueba <small>¿Cuál está bien?</small></h3><div class="tm-pq"></div>' +
      '<button type="button" class="tm-pq-otra" onclick="TEMA_prueba(\'' + P.k + '\')">↻ Otras tres</button></section>';
  }
  window.TEMA_prueba = function (k) {
    var P = T.tabs.filter(function (t) { return t.k === k; })[0], box = document.querySelector('.tm-prueba[data-tab="' + k + '"] .tm-pq'); if (!P || !box) return;
    box.innerHTML = barajar(P.ojo).slice(0, 3).map(function (o) {
      var ops = barajar([[o[1], 1], [o[0], 0]]);
      return '<div class="tm-pq-i">' + ops.map(function (x) { return '<button type="button" lang="de" data-ok="' + x[1] + '" onclick="TEMA_pq(this)">' + esc(x[0]) + '</button>'; }).join('') +
        '<p hidden>' + txt(o[2]) + '</p></div>';
    }).join('');
  };
  window.TEMA_pq = function (b) {
    var it = b.parentNode; if (it.classList.contains('hecho')) return;
    it.classList.add('hecho', b.dataset.ok === '1' ? 'bien' : 'mal'); b.classList.add('tocado');
    [].forEach.call(it.querySelectorAll('button'), function (x) { x.classList.add(x.dataset.ok === '1' ? 'es-bien' : 'es-mal'); });
    var p = it.querySelector('p'); p.hidden = false; p.insertAdjacentHTML('afterbegin', b.dataset.ok === '1' ? '<b>✓ Bien.</b> ' : '<b>✗ Era la otra.</b> ');
  };
  /* Cada pestaña, de arriba abajo: su encabezado de color —«Paso 3 de 12», el título y la idea en una frase—, los pasos
     como línea numerada, el mapa de grupos, la tabla maestra (en la primera), las fichas de consulta en columnas (sin
     huecos), las reglas en tarjetas, las tablas grandes, «Ponte a prueba», los errores típicos y, al pie, la anterior y la
     siguiente pestaña, para recorrer el tema como una lección. */
  function panel(P, i) {
    var n = T.tabs.length, sig = TABS[i + 1], ant = i ? T.tabs[i - 1] : null, cc = /^#[0-9a-f]{6}$/i.test(P.c) ? P.c : '#1a1a1a';
    var cab = '<header class="tm-cab" style="background:linear-gradient(90deg,' + cc + '1a,' + cc + '05 70%)"><span class="tm-cab-n">Paso ' + (i + 1) + ' de ' + n + '</span>' +
      '<h2>' + esc(P.h2 || P.t) + '</h2>' + (P.p ? '<p>' + txt(P.p) + '</p>' : '') + '</header>';
    // La primera pestaña abre con lo más importante del tema (temas-tablas.js) y su tabla maestra; después, las ideas.
    var clave = (String(T.clave || '').match(/^aleman_(\w+)_v1$/) || [])[1];
    var primero = i === 0 ? (window.ALEMAN_IMPORTANTE && clave ? window.ALEMAN_IMPORTANTE(clave) : '') + maestraHtml(T.memoriza) : '';
    var arriba = primero + (E && P.ideas ? E.ideas(P) : '') + (E && P.visual ? E.visuales(P.visual) : '') +
      (P.pasos ? '<ol class="tm-pasos">' + P.pasos.map(function (p) { return '<li><h3>' + esc(p[0]) + '</h3><p>' + txt(p[1]) + '</p></li>'; }).join('') + '</ol>' : '') +
      (P.grupos ? '<div class="tm-grupos" style="--n:' + Math.min(4, P.grupos.length) + '">' + P.grupos.map(function (g) {
        return '<div class="tm-grupo" style="--g:' + g.c + '"><h3>' + esc(g.t) + '</h3>' + (g.p ? '<p>' + txt(g.p) + '</p>' : '') + chips(g.chips) + '</div>'; }).join('') + '</div>' : '') +
      (P.memoriza ? '<section class="tm-sec tm-memo"><h3 class="tm-sec-t">' + esc(P.lblMemoriza || 'Para memorizar') + ' <small>tapa las respuestas y dilas en voz alta</small></h3>' + maestraHtml(P.memoriza) + '</section>' : '');
    var fichas = (P.ficha ? '<div class="tm-fichas">' + P.ficha.map(tarjeta).join('') + '</div>' : '') + (E && P.truco ? E.trucos(P.truco) : '');
    // La prueba va antes de los errores típicos: primero intentas y después lees el porqué (si no, la respuesta estaba arriba).
    // La galería con foto va antes de su tabla: primero se juega con las fotos y la tabla queda para consultar.
    var cuerpo = (P.reglas ? reglasHtml(P) : '') + (E && P.galeria ? E.galeria(P, P.galeria) : '') + (P.tablas || []).map(tablaGrande).join('') +
      (E && P.tuyas ? E.tuyas(P.tuyas) : '') + pruebaHtml(P) + (P.ojo ? ojo(P.ojo) : '');
    var pie = '<nav class="tm-pie">' + (ant ? '<button type="button" onclick="TEMA_ver(\'' + ant.k + '\')"><small>← Anterior</small>' + esc(ant.t) + '</button>' : '<span></span>') +
      (sig ? '<button type="button" class="sig" onclick="TEMA_ver(\'' + sig.k + '\')"><small>Siguiente →</small>' + esc(sig.t) + '</button>' : '') + '</nav>';
    return '<section class="cs-panel" data-tab="' + P.k + '" style="--c:' + P.c + '">' + cab + arriba + fichas + '<div class="cs-col">' + cuerpo + '</div>' + pie + '</section>';
  }

  /* ── La tabla maestra (Adán, 2-dic-2026: "me gustó lo que hiciste en forma de tabla para memorizarlo, hazlo similar en
     los demás… tabla me refería a esta [der · die · das], no a la otra"). En la primera pestaña de cada tema: botones
     para elegir la tabla y la tabla en casillas grandes, cada caso un renglón con su nombre y su pregunta en su color
     (Nominativ azul, Akkusativ rojo, Dativ verde, Genitiv morado). Con `resalta: 'fila'`, el primer renglón va en gris
     y de los demás solo lo que cambia va en el color de su caso, como en casos.html; sin él, el renglón con color va
     entero en su color. Lo que no tiene caso ni género, en gris. «Tapar para repasar» cubre las respuestas con un «?»
     y tocarlas las destapa. ── */
  // Los renglones con color, como la tabla maestra de casos.html: un caso (Nom/Akk/Dat/Gen, con su pregunta), un género
  // (der/die/das/plural) o, con `colorCaso: j`, el caso que dice la columna j (Akkusativ, + Dat…).
  var MT_CASO = { nom: ['Nominativ', 'Wer? · Was?', '#2563eb'], akk: ['Akkusativ', 'Wen? · Was?', '#dc2626'], dat: ['Dativ', 'Wem?', '#059669'],
    gen: ['Genitiv', 'Wessen?', '#7c3aed'], wec: ['Akk o Dat', 'Wo? · Wohin?', '#b45309'] };
  var MT_GEN = { der: ['der', 'masculino', '#3b82f6'], die: ['die', 'femenino', '#ec4899'], das: ['das', 'neutro', '#10b981'], plural: ['plural', 'die', '#f97316'] };
  function mtCaso(x) {
    var k = String(x || '').toLowerCase().replace(/[^a-zäöü ]/g, '').trim();
    if (/^(nom|nominativ)$/.test(k)) return MT_CASO.nom;
    if (/^(akk|akkusativ)$/.test(k)) return MT_CASO.akk;
    if (/^(dat|dativ)$/.test(k)) return MT_CASO.dat;
    if (/^(gen|genitiv)$/.test(k)) return MT_CASO.gen;
    if (/^(akk o dat|dat  akk|dat akk|wechsel)$/.test(k) || /dat \/ akk|akk o dat/i.test(x)) return MT_CASO.wec;
    return null;
  }
  function mtFila(t, f) {
    var c = mtCaso(f[0]); if (c) return c;
    var g = MT_GEN[String(f[0]).toLowerCase()]; if (g && t.genero) return g;
    if (t.colorCaso != null) {
      var v = String(f[t.colorCaso] || '');
      if (/Dat \/ Akk|Akk o Dat|Dat o Akk/i.test(v)) return [f[0], '', MT_CASO.wec[2]];
      if (/Akk/.test(v)) return [f[0], '', MT_CASO.akk[2]];
      if (/Dat/.test(v)) return [f[0], '', MT_CASO.dat[2]];
      if (/Gen/.test(v)) return [f[0], '', MT_CASO.gen[2]];
    }
    return null;
  }
  function mtTabla(t) {
    var cols = t.cab.length, filas = t.filas.filter(function (f) { return typeof f !== 'string'; }), base = filas[0] || [];
    var cabeza = '<thead><tr>' + t.cab.map(function (c) { return '<th>' + conEs(c, esc) + '</th>'; }).join('') + '</tr></thead>';
    var cuerpo = t.filas.map(function (f) {
      if (typeof f === 'string') return '<tr class="sep"><td colspan="' + cols + '">' + esc(f.replace(/^—\s*|\s*—$/g, '')) + '</td></tr>';
      var R = mtFila(t, f), col = R && R[2];
      return '<tr>' + f.map(function (x, j) {
        var d = t.de && t.de.indexOf(j) >= 0, v = conEs(x, function (y) { return d ? '<span lang="de">' + marca(y) + '</span>' : txt(y); });
        if (j === 0) return '<td class="mt-k"' + (col ? ' style="color:' + col + '"' : '') + '>' + (R && R[1] !== undefined && mtCaso(f[0]) || (R && t.genero) ? '<b>' + esc(R[0]) + '</b><small>' + esc(R[1]) + '</small>' : v) + '</td>';
        // Con `resalta: 'fila'`, en color solo lo que cambia respecto al primer renglón (como el Nominativ de los casos);
        // si no, el renglón con color va entero en su color.
        var cam = col && (t.resalta === 'fila' ? (f !== base && x !== base[j] && x !== '—') : true);
        return '<td data-c="' + j + '"' + (cam ? ' class="cam" style="background:' + col + '22;color:' + col + '"' : '') + '>' + v + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<table class="tm-mt" onclick="TEMA_destapa(event)"><colgroup><col class="c0">' + new Array(cols).join('<col>') + '</colgroup>' + cabeza + '<tbody>' + cuerpo + '</tbody></table>';
  }
  /* Una tabla maestra por pestaña, además de la de la primera: con `memoriza` en la pestaña, sus tablas para memorizar
     van justo después de los pasos —lo que se aprende de memoria, arriba; las reglas y la consulta, debajo—. Cada una
     es independiente: sus botones, su «Tapar para repasar» y su nota. La 0 es la de `TEMA.memoriza`. */
  var MAESTRAS = [];
  function maestraHtml(M) {
    M = M || []; if (!M.length) return '';
    var n = MAESTRAS.push(M) - 1;
    return '<div class="tm-maestra" data-m="' + n + '"><div class="tm-maestra-cab"><div class="cs-lbl tm-mt-lbl"></div>' +
      '<button type="button" class="tm-tapar" aria-pressed="false" onclick="TEMA_tapar(this)">Tapar para repasar</button></div>' +
      (M.length > 1 ? '<div class="tm-maestra-sel">' + M.map(function (t, i) { return '<button type="button" data-i="' + i + '" onclick="TEMA_maestra(' + i + ',' + n + ')">' + esc(t.corto || t.lbl) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="tm-wrap tm-mt-caja"></div><div class="cs-nota tm-mt-nota"></div></div>';
  }
  window.TEMA_maestra = function (i, m) {
    m = m || 0; var M = MAESTRAS[m] || [], t = M[i], box = document.querySelector('.tm-maestra[data-m="' + m + '"]'); if (!t || !box) return;
    box.querySelectorAll('.tm-maestra-sel button').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
    var caja = box.querySelector('.tm-mt-caja'); caja.innerHTML = mtTabla(t);
    var tap = box.querySelector('.tm-tapar'); if (tap && tap.classList.contains('on')) caja.firstChild.classList.add('tapada');
    box.querySelector('.tm-mt-lbl').textContent = t.lbl + (t.resalta === 'fila' ? ' · en color, lo que cambia respecto al ' + (mtCaso((t.filas.filter(function (f) { return typeof f !== 'string'; })[0] || [])[0]) || ['primer renglón'])[0] : '');
    var n = box.querySelector('.tm-mt-nota'); n.innerHTML = t.nota ? txt(t.nota) : ''; n.hidden = !t.nota;
  };
  window.TEMA_tapar = function (b) {
    var on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? 'Ver todo' : 'Tapar para repasar';
    var t = b.closest('.tm-maestra').querySelector('.tm-mt'); if (!t) return;
    t.classList.toggle('tapada', on); [].forEach.call(t.querySelectorAll('.ver'), function (x) { x.classList.remove('ver'); });
  };
  window.TEMA_destapa = function (e) {
    var td = e.target.closest && e.target.closest('td[data-c]'); if (!td || !td.closest('.tapada')) return;
    td.classList.toggle('ver');
  };

  /* ── La práctica ── */
  var PR = null;
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nuevaRonda() {
    PR = { items: barajar(T.practica).slice(0, RONDA).map(function (it) {
      return { it: it, ops: barajar(it[1].map(function (o, i) { return { o: o, ok: i === 0 }; })), r: null };
    }), i: 0 };
    pintarPractica();
  }
  function responder(n) { var q = PR && PR.items[PR.i]; if (!q || q.r !== null || !q.ops[n]) return; q.r = n; pintarPractica(); }
  function siguiente() {
    if (!PR || PR.items[PR.i].r === null) return;
    PR.i++;
    if (PR.i >= PR.items.length) {
      var bien = PR.items.filter(function (q) { return q.ops[q.r].ok; }).length, d = leer(), h = new Date();
      d.ultimo = bien; d.de = PR.items.length; d.mejor = Math.max(d.mejor || 0, bien); d.rondas = (d.rondas || 0) + 1;
      d.fecha = h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2, '0') + '-' + String(h.getDate()).padStart(2, '0');
      guardar(d);
    }
    pintarPractica();
  }
  function pintarPractica() {
    var el = document.getElementById('csPractica'); if (!el) return;
    if (!PR) { nuevaRonda(); return; }
    var d = leer();
    if (PR.i >= PR.items.length) {
      var mal = PR.items.filter(function (q) { return !q.ops[q.r].ok; }), n = PR.items.length - mal.length;
      el.innerHTML = '<div class="cs-pr-card cs-pr-fin"><h3>' + n + ' de ' + PR.items.length + '</h3><p>' + (mal.length ? 'Repasa estas, con su regla:' : 'Todas a la primera.') + '</p>' +
        (mal.length ? '<ul>' + mal.map(function (q) { return '<li><b lang="de">' + esc(q.it[0].replace('___', q.it[1][0])) + '</b> — ' + txt(q.it[2]) + '</li>'; }).join('') + '</ul>' : '') +
        '<button class="cs-pr-sig" type="button" onclick="TEMA_ronda()">Otra ronda</button>' +
        '<div class="cs-pr-mejor">Tu mejor ronda: ' + (d.mejor || 0) + ' de ' + RONDA + ' · rondas hechas: ' + (d.rondas || 0) + '</div></div>';
      return;
    }
    var q = PR.items[PR.i], resp = q.r !== null, ok = resp && q.ops[q.r].ok, partes = q.it[0].split('___'), nOps = q.ops.length;
    var hueco = '<span class="hueco' + (resp ? (ok ? ' bien' : ' mal') : '') + '">' + (resp ? esc(q.ops[q.r].o) : '…') + '</span>';
    el.innerHTML = '<div class="cs-pr-card"><div class="cs-pr-top"><span>Frase ' + (PR.i + 1) + ' de ' + PR.items.length + '</span><span>Teclas 1 a ' + nOps + ' y Enter</span></div>' +
      '<div class="cs-pr-bar"><i style="width:' + (PR.i / PR.items.length * 100) + '%"></i></div>' +
      '<div class="cs-pr-f" lang="de">' + esc(partes[0]) + hueco + esc(partes[1] || '') + '</div><div class="cs-pr-es">' + esc(q.it[3]) + '</div>' +
      '<div class="cs-pr-ops">' + q.ops.map(function (o, i) {
        var cls = resp ? (o.ok ? 'bien' : (i === q.r ? 'mal' : '')) : '';
        return '<button type="button" class="' + cls + '"' + (resp ? ' disabled' : '') + ' onclick="TEMA_responder(' + i + ')" lang="de">' + esc(o.o || '—') + '<small>' + (i + 1) + '</small></button>';
      }).join('') + '</div>' +
      (resp ? '<div class="cs-pr-por ' + (ok ? 'bien' : 'mal') + '">' + (ok ? '✓ Bien. ' : '✗ Es <b lang="de">' + esc(q.it[1][0] || '—') + '</b>. ') + txt(q.it[2]) + '</div>' +
        '<button class="cs-pr-sig" type="button" onclick="TEMA_siguiente()">' + (PR.i === PR.items.length - 1 ? 'Ver resultado' : 'Siguiente') + '</button>' : '') + '</div>';
  }
  window.TEMA_ronda = nuevaRonda; window.TEMA_responder = responder; window.TEMA_siguiente = siguiente;
  document.addEventListener('keydown', function (e) {
    var pr = document.querySelector('.cs-panel[data-tab="practica"]');
    if (!pr || !pr.classList.contains('on') || !PR || PR.i >= PR.items.length || /input|textarea/i.test((e.target || {}).tagName || '')) return;
    if (GOLPE) { var rp = pr.getBoundingClientRect(); if (rp.bottom < 120 || rp.top > window.innerHeight - 120) return; }   // todo seguido: solo con la práctica a la vista
    if (/^[1-9]$/.test(e.key)) responder(+e.key - 1);
    else if (e.key === 'Enter') siguiente();
  });

  /* ── Las pestañas ── */
  var TABS = T.tabs.concat([{ k: 'practica', t: 'Practica', sub: RONDA + ' frases', c: '#1a1a1a' }]);
  function ver(k, sinAncla) {
    k = String(k || '').toLowerCase();
    if (T.golpe && k === 'todo') { golpe(true, sinAncla); return; }
    var t = TABS.filter(function (x) { return x.k === k || (x.alias || []).indexOf(k) >= 0; })[0] || TABS[0];
    // En «Todo de golpe», tocar una pestaña baja hasta su tema, sin salir del modo.
    if (GOLPE) { var pg = document.querySelector('.cs-panel[data-tab="' + t.k + '"]'); if (pg) window.scrollTo(0, pg.getBoundingClientRect().top + window.scrollY - tapa() - 12); return; }
    document.querySelectorAll('.cs-panel').forEach(function (p) { p.classList.toggle('on', p.dataset.tab === t.k); });
    document.querySelectorAll('.cs-tab').forEach(function (b) { var on = b.dataset.tab === t.k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    if (t.k === 'practica' && !PR) nuevaRonda();
    // Lo visto se marca con ✓ en el índice (en `TEMA.clave`, junto a la práctica); su prueba se arma al abrirla.
    if (t.k !== 'practica') { var d = leer(), v = d.vistos || []; if (v.indexOf(t.k) < 0) { v.push(t.k); d.vistos = v; guardar(d); } marcarVistos(); }
    if (document.querySelector('.tm-prueba[data-tab="' + t.k + '"] .tm-pq:empty')) window.TEMA_prueba(t.k);
    if (!sinAncla) { try { history.replaceState(null, '', '#' + t.k); } catch (e) { /* file:// sin historial */ } }
    window.scrollTo(0, 0);
  }
  window.TEMA_ver = ver;

  /* «Todo de golpe» (Adán, 14-dic-2026: "reúne estos temas para poder estudiar y pon un botón para que me des estos temas y
     los estudie de golpe"). Con `T.golpe`, un botón en la portada y otro al principio de las pestañas ponen todas las
     pestañas seguidas, en su orden, con la práctica al final; las pestañas pasan a ser un índice que baja hasta su tema, y
     el mismo botón vuelve a la vista por pestañas, en la que estabas leyendo. El ancla #todo abre la página así. */
  var GOLPE = false;
  // Lo que tapa la barra de pestañas fija arriba (a la izquierda, dentro de la ventana con sitio, no tapa nada).
  function tapa() {
    var b = document.querySelector('.cs-tabs'); if (!b) return 0;
    var r = b.getBoundingClientRect(); return r.width < window.innerWidth / 2 ? 0 : (parseFloat(getComputedStyle(b).top) || 0) + r.height;
  }
  function golpe(on, sinAncla) {
    var vuelve = null;
    if (!on && GOLPE) { var tope = tapa() + 60; [].forEach.call(document.querySelectorAll('.cs-panel'), function (p) { if (p.getBoundingClientRect().top <= tope) vuelve = p.dataset.tab; }); }
    GOLPE = !!on;
    document.documentElement.classList.toggle('tm-golpe', GOLPE);
    [].forEach.call(document.querySelectorAll('[data-golpe]'), function (b) {
      b.classList.toggle('on', GOLPE); b.setAttribute('aria-pressed', GOLPE ? 'true' : 'false');
      b.innerHTML = (b.classList.contains('cs-tab') ? '<i></i>' : '') + esc(GOLPE ? 'Ver por pestañas' : b.dataset.golpe);
    });
    if (!GOLPE) { ver(vuelve || TABS[0].k); return; }
    [].forEach.call(document.querySelectorAll('.cs-panel'), function (p) { p.classList.add('on'); });
    [].forEach.call(document.querySelectorAll('.cs-tab[data-tab]'), function (b) { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); });
    T.tabs.forEach(function (t) { if (document.querySelector('.tm-prueba[data-tab="' + t.k + '"] .tm-pq:empty')) window.TEMA_prueba(t.k); });
    if (!PR) nuevaRonda();
    if (!sinAncla) { try { history.replaceState(null, '', '#todo'); } catch (e) { /* file:// sin historial */ } }
    window.scrollTo(0, 0);
  }
  window.TEMA_golpe = function () { golpe(!GOLPE); };
  function marcarVistos() { var v = leer().vistos || []; document.querySelectorAll('.cs-tab').forEach(function (b) { b.classList.toggle('visto', v.indexOf(b.dataset.tab) >= 0); }); }
  var H = T.hero || {};
  document.getElementById('csHero').innerHTML = '<div class="cs-in"><div class="cs-k">' + esc(H.k || '') + '</div><h1>' + (H.h1 || '') + '</h1>' +
    (H.lead ? '<p class="cs-lead">' + txt(H.lead) + '</p>' : '') +
    (H.frase ? '<div class="cs-frase" lang="de">' + marca(H.frase[0]) + ' <small lang="es">' + esc(H.frase[1]) + '</small></div>' : '') +
    (T.golpe ? '<button type="button" class="cs-golpe-hero" data-golpe="Estudiar todo de golpe →" aria-pressed="false" onclick="TEMA_golpe()">Estudiar todo de golpe →</button>' : '') + '</div>';
  document.getElementById('csTabs').innerHTML = (T.golpe ? '<button type="button" class="cs-tab cs-golpe" data-golpe="Todo de golpe" aria-pressed="false" title="Todas las pestañas seguidas, con la práctica al final" onclick="TEMA_golpe()"><i></i>Todo de golpe</button>' : '') + TABS.map(function (t) {
    // Solo el nombre: con su detalle, once pestañas ocupaban tres filas fijas a 1600 px. El detalle va al pasar el cursor.
    return '<button type="button" class="cs-tab" role="tab" data-tab="' + t.k + '" style="--c:' + t.c + '"' + (t.sub ? ' title="' + esc(t.sub) + '"' : '') + ' onclick="TEMA_ver(\'' + t.k + '\')"><i></i>' + esc(t.t) + '</button>';
  }).join('');
  document.getElementById('csMain').innerHTML = T.tabs.map(panel).join('') +
    '<section class="cs-panel" data-tab="practica" style="--c:#1a1a1a"><div class="cs-cab"><h2>Practica</h2><p>' + RONDA + ' frases al azar de ' + T.practica.length +
    ': elige la forma correcta y lee el porqué. Cada ronda cambia.</p></div><div class="cs-pr" id="csPractica"></div></section>';
  // En «Todo de golpe», un dibujo que ya salió más arriba no se repite.
  var dibujos = {};
  [].forEach.call(document.querySelectorAll('#csMain .es-vis[data-vis]'), function (f) { if (dibujos[f.dataset.vis]) f.classList.add('tm-repe'); dibujos[f.dataset.vis] = 1; });
  MAESTRAS.forEach(function (M, m) { window.TEMA_maestra(0, m); });
  ver((location.hash || '').slice(1), true);
  // Un # que cambia sin recargar (un enlace dentro de la página, la barra de direcciones) también cambia la pestaña.
  window.addEventListener('hashchange', function () { ver((location.hash || '').slice(1), true); });
  // La barra de la familia se desliza de lado cuando no cabe (a 1194 px, con los cinco temas): que abra con la página en
  // la que estás a la vista, sin mover la página. Al terminar de cargar: la brújula y las fuentes cambian los anchos.
  function navALaVista() {
    var nav = document.querySelector('.ini-nav'), on = nav && nav.querySelector('a.on');
    if (!on || nav.scrollWidth <= nav.clientWidth) return;
    var a = on.getBoundingClientRect(), c = nav.getBoundingClientRect();
    if (a.right > c.right) nav.scrollLeft += a.right - c.right + 16;
  }
  if (document.readyState === 'complete') navALaVista(); else window.addEventListener('load', navALaVista);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(navALaVista);
  // La fila de pestañas se pega justo debajo de la barra de arriba, que en el teléfono ocupa dos renglones (107 px a 390): con
  // el 60 fijo de temas.css quedaba tapada por ella al bajar. Dentro de la ventana no hay barra y vale el 0 del CSS.
  function pegarPestanas() {
    var nav = document.querySelector('nav.nav'), bar = document.querySelector('.cs-tabs'); if (!nav || !bar) return;
    bar.style.top = getComputedStyle(nav).position === 'sticky' && nav.offsetHeight ? nav.offsetHeight + 'px' : '';
  }
  pegarPestanas(); window.addEventListener('resize', pegarPestanas); window.addEventListener('load', pegarPestanas);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pegarPestanas);
})();
