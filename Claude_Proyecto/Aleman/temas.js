/* ══ temas.js — pinta un tema de gramática a fondo desde su contenido (window.TEMA) ══

   Lo usan preposiciones.html, verbos.html, adjetivos.html, frase.html, preguntas.html, genero.html, pronombres.html, numeros.html y particulas.html: cada una trae su TEMA y este archivo arma el
   encabezado, las pestañas, cada panel y la práctica, con el diseño de temas.css. Una pestaña a la vez; el ancla abre la
   suya (preposiciones.html#dativ). La práctica guarda la última y la mejor ronda en `TEMA.clave` —el Dashboard la lee
   para decirlo en su pestaña—.

   TEMA = {
     clave, ronda,                                   la clave de localStorage y cuántas frases por ronda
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
              ojo: [[mal, bien, porqué]] }],             los errores típicos, en tabla: así no · así sí · por qué
     memoriza: [{ lbl, cab:[], filas:[[]] o ['— separador —'], de:[cols], colores:[], tapar:[cols], nota }],
                                                      las tablas para aprender de memoria: su pestaña «Para memorizar», antes de
                                                      la práctica; cada columna de `tapar` se tapa con su botón y cada celda
                                                      tapada se destapa al tocarla; «Barajar» cambia el orden de los renglones
     practica: [[frase con ___, [opciones; la primera es la correcta], porqué, español]]
   }
   En cualquier texto en alemán, lo que va entre [corchetes] sale subrayado en el color de su pestaña. */
(function () {
  'use strict';
  var T = window.TEMA; if (!T) return;
  var RONDA = T.ronda || 12;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function marca(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>'); }
  // El texto en español admite negritas con **…**. Una terminación (-en, -er, -es) no se parte al final del renglón.
  function txt(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(«/>])(-[a-zäöüß]+)/gi, '$1<span class="nw">$2</span>'); }
  function leer() { try { return JSON.parse(localStorage.getItem(T.clave) || '{}') || {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(T.clave, JSON.stringify(o)); } catch (e) { /* sin almacenamiento, sin récord */ } }
  function sinAcento(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss'); }

  /* ── Las piezas de un panel ── */
  // `colores`: un color por columna (el del género, como en la tabla de los casos): tiñe su encabezado y lo subrayado.
  function celdas(f, de, col) {
    return f.map(function (x, j) {
      var d = de && de.indexOf(j) >= 0, c = col && col[j];
      return '<td' + (d ? ' class="de" lang="de"' : '') + (c ? ' style="--c:' + c + '"' : '') + '>' + (d ? marca(x) : txt(x)) + '</td>';
    }).join('');
  }
  function cabecera(cab, col) { return '<thead><tr>' + cab.map(function (c, j) { return '<th' + (col && col[j] ? ' style="color:' + col[j] + '"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead>'; }
  function tablaChica(t) {
    return '<table class="cs-t">' + (t.cab ? cabecera(t.cab, t.colores) : '') +
      '<tbody>' + t.filas.map(function (f) { return '<tr>' + celdas(f, t.de, t.colores) + '</tr>'; }).join('') + '</tbody></table>';
  }
  function chips(L) { return '<div class="cs-chips">' + L.map(function (p) { return '<span class="cs-chip"><span lang="de">' + esc(p[0]) + '</span>' + (p[1] ? '<small>' + esc(p[1]) + '</small>' : '') + '</span>'; }).join('') + '</div>'; }
  function tarjeta(c) {
    return '<div class="cs-card"><div class="cs-lbl">' + esc(c.lbl) + '</div>' +
      (c.preg ? '<div class="cs-preg"><b lang="de">' + esc(c.preg[0]) + '</b><span>' + txt(c.preg[1]) + '</span></div>' : '') +
      (c.chips ? chips(c.chips) : '') + (c.tabla ? tablaChica(c.tabla) : '') +
      (c.de ? '<div class="cs-txt" lang="de">' + marca(c.de) + '</div>' : '') + (c.txt ? '<div class="cs-nota" style="margin-top:0">' + txt(c.txt) + '</div>' : '') +
      (c.nota ? '<div class="cs-nota">' + txt(c.nota) + '</div>' : '') + '</div>';
  }
  /* Las reglas, en una tabla (Adán, 26-nov-2026: "lo quiero de mejor formato en forma de tabla, así como en el subtab de
     casos"): una fila por ejemplo y, a la izquierda, la palabra o la regla con su explicación, que abarcan sus ejemplos.
     Cada regla es su propio <tbody>, separado del siguiente. En el teléfono, cada celda baja a su renglón. */
  function reglasTabla(P) {
    var R = P.reglas, conDe = R.every(function (r) { return r.de; }), conD = R.some(function (r) { return r.d || r.nota; });
    var cab = [P.col || (conDe ? 'Palabra' : 'La regla')].concat(conD ? ['Para qué'] : [], ['Ejemplo', 'En español']);
    var cuerpo = R.map(function (r, i) {
      var ej = r.ej && r.ej.length ? r.ej : [['', '']], n = ej.length;
      var k = r.de ? '<b lang="de">' + esc(r.de) + '</b>' + (r.t ? '<small>' + esc(r.t.replace(/^—\s*/, '')) + '</small>' : '')
        : '<em>' + (i + 1) + '</em><span>' + esc(r.t) + '</span>';
      var d = (r.d ? txt(r.d) : '') + (r.nota ? '<div class="cs-nota">' + txt(r.nota) + '</div>' : '');
      return '<tbody' + (r.c ? ' style="--c:' + r.c + '"' : '') + '>' + ej.map(function (e, j) {
        return '<tr>' + (j ? '' : '<td class="tm-rk" rowspan="' + n + '">' + k + '</td>' + (conD ? '<td class="tm-rd" rowspan="' + n + '">' + d + '</td>' : '')) +
          '<td class="de" lang="de">' + marca(e[0]) + '</td><td class="es">' + txt(e[1]) + '</td></tr>';
      }).join('') + '</tbody>';
    }).join('');
    return '<div class="tm-tabla tm-reglas"><div class="tm-tabla-cab"><div class="cs-lbl">' + esc(P.lblReglas || (conDe ? 'Una por una, con sus usos y ejemplos' : 'Las reglas, con ejemplos')) + '</div></div>' +
      '<div class="tm-wrap"><table class="tm-t tm-rt' + (conD ? '' : ' sin-d') + '"><thead><tr>' + cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead>' +
      cuerpo + '</table></div></div>';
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
  function ojo(L) {
    return '<section class="cs-ojo"><h3>⚠️ Los errores típicos</h3><table class="tm-ojo"><thead><tr><th>Así no</th><th>Así sí</th><th>Por qué</th></tr></thead><tbody>' + L.map(function (o) {
      return '<tr><td class="x" lang="de">' + esc(o[0]) + '</td><td class="ok" lang="de">' + esc(o[1]) + '</td><td class="por">' + txt(o[2]) + '</td></tr>';
    }).join('') + '</tbody></table></section>';
  }
  function panel(P) {
    var arriba = (P.pasos ? '<div class="cs-pasos" style="--n:' + Math.min(4, P.pasos.length) + '">' + P.pasos.map(function (p, i) { return '<div class="cs-paso"><b>' + (i + 1) + '</b><h3>' + esc(p[0]) + '</h3><p>' + txt(p[1]) + '</p></div>'; }).join('') + '</div>' : '') +
      (P.grupos ? '<div class="tm-grupos" style="--n:' + Math.min(4, P.grupos.length) + '">' + P.grupos.map(function (g) {
        return '<div class="tm-grupo" style="--g:' + g.c + '"><h3>' + esc(g.t) + '</h3>' + (g.p ? '<p>' + txt(g.p) + '</p>' : '') + chips(g.chips) + '</div>'; }).join('') + '</div>' : '');
    var cuerpo = (P.reglas ? reglasTabla(P) : '') + (P.tablas || []).map(tablaGrande).join('') + (P.ojo ? ojo(P.ojo) : '');
    // La ficha va arriba, en tarjetas lado a lado, para que las tablas tengan todo el ancho (dentro del Dashboard la
    // tabla de consulta fija va a la izquierda de la página).
    var todo = (P.ficha ? '<div class="tm-fichas">' + P.ficha.map(tarjeta).join('') + '</div>' : '') + '<div class="cs-col">' + cuerpo + '</div>';
    return '<section class="cs-panel" data-tab="' + P.k + '" style="--c:' + P.c + '"><div class="cs-cab"><h2>' + esc(P.h2 || P.t) + '</h2>' + (P.p ? '<p>' + txt(P.p) + '</p>' : '') + '</div>' + arriba + todo + '</section>';
  }

  /* ── Para memorizar (Adán, 2-dic-2026: "me gustó lo que hiciste en forma de tabla para memorizarlo, hazlo similar en los
     demás" y "eso debe tener un formato visualmente agradable"). Dos vistas, según la tabla:
     · fichas —las listas largas (más de 9 renglones o `vista:'fichas'`)—: una tarjeta por renglón con lo que se pregunta
       arriba (la primera columna), cada respuesta en su recuadro de color y lo demás abajo, en chico;
     · mosaico —las tablas cortas de formas (conjugaciones, terminaciones)—: cada celda una casilla redondeada, con los
       encabezados en el color de su género.
     «Tapar …» cubre esa respuesta con un «?»; tocarla la destapa (y otra vez la tapa); el contador dice cuántas faltan;
     «Barajar» cambia el orden; «Ver todo» destapa. Cada bloque lleva su color. ── */
  var nMemo = 0, MEMO_COL = ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#0891b2'];
  function memoTabla(t, i) {
    var id = 'tmM' + (++nMemo), tap = t.tapar || [], col = MEMO_COL[i % MEMO_COL.length];
    var fichas = t.vista === 'fichas' || (t.vista !== 'mosaico' && !t.colores && t.filas.filter(function (f) { return typeof f !== 'string'; }).length > 9);
    var n = t.filas.filter(function (f) { return typeof f !== 'string'; }).length;
    var ctl = tap.length ? '<div class="tm-memo-ctl"><span class="tm-memo-et">Tapar</span>' + tap.map(function (j) {
      return '<button type="button" class="tm-memo-b" aria-pressed="false" onclick="TEMA_tapar(\'' + id + '\',' + j + ',this)">' + esc(t.cab[j] || 'columna') + '</button>'; }).join('') +
      '<span class="tm-memo-sep"></span><button type="button" class="tm-memo-b sec" onclick="TEMA_barajar(\'' + id + '\')">↻ Barajar</button>' +
      '<button type="button" class="tm-memo-b sec" onclick="TEMA_verTodo(\'' + id + '\')">Ver todo</button></div>' : '';
    var valor = function (x, j) { var d = t.de && t.de.indexOf(j) >= 0; return d ? '<span lang="de">' + marca(x) + '</span>' : txt(x); };
    var cuerpo;
    if (fichas) {
      cuerpo = '<div class="tm-mf" id="' + id + '" onclick="TEMA_destapa(event)">' + t.filas.map(function (f) {
        if (typeof f === 'string') return '<div class="tm-mf-sep">' + esc(f.replace(/^—\s*|\s*—$/g, '')) + '</div>';
        var otros = f.map(function (x, j) { return j && tap.indexOf(j) < 0 && x ? '<div class="tm-mf-x"><small>' + esc(t.cab[j] || '') + '</small> ' + valor(x, j) + '</div>' : ''; }).join('');
        return '<div class="tm-mf-c"><div class="tm-mf-q">' + valor(f[0], 0) + '</div>' + tap.map(function (j) {
          return '<div class="tm-mf-a" data-c="' + j + '"><small>' + esc(t.cab[j] || '') + '</small><b>' + valor(f[j], j) + '</b></div>'; }).join('') + otros + '</div>';
      }).join('') + '</div>';
    } else {
      cuerpo = '<div class="tm-wrap"><table class="tm-mz" id="' + id + '" onclick="TEMA_destapa(event)"><thead><tr>' + t.cab.map(function (c, j) {
        return '<th' + (t.colores && t.colores[j] ? ' style="--g:' + t.colores[j] + '"' : '') + '>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        t.filas.map(function (f) {
          if (typeof f === 'string') return '<tr class="sep"><td colspan="' + t.cab.length + '">' + esc(f) + '</td></tr>';
          return '<tr>' + f.map(function (x, j) {
            var g = t.colores && t.colores[j];
            return j === 0 && !(t.de && t.de.indexOf(0) >= 0) ? '<th scope="row">' + txt(x) + '</th>'
              : '<td data-c="' + j + '"' + (g ? ' style="--g:' + g + '"' : '') + '><span>' + valor(x, j) + '</span></td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    return '<div class="tm-memo' + (fichas ? ' fichas' : ' mosaico') + '" style="--m:' + col + '"><div class="tm-memo-cab"><div class="tm-memo-tit"><h3>' + esc(t.lbl || '') + '</h3>' +
      '<span class="tm-memo-n">' + n + (fichas ? ' fichas' : ' renglones') + '</span><span class="tm-memo-cuenta" id="' + id + 'c"></span></div>' + ctl + '</div>' +
      cuerpo + (t.nota ? '<div class="cs-nota">' + txt(t.nota) + '</div>' : '') + '</div>';
  }
  function memoCuenta(id) {
    var t = document.getElementById(id), c = document.getElementById(id + 'c'); if (!t || !c) return;
    var tapadas = t.querySelectorAll('[data-c]').length ? [].filter.call(t.querySelectorAll('[data-c]'), function (x) { return t.classList.contains('tapa-' + x.dataset.c); }) : [];
    var ver = tapadas.filter(function (x) { return x.classList.contains('ver'); }).length;
    c.textContent = tapadas.length ? (ver === tapadas.length ? '✓ Las ' + tapadas.length + ' vistas' : 'Te faltan ' + (tapadas.length - ver) + ' de ' + tapadas.length) : '';
    c.classList.toggle('listo', !!tapadas.length && ver === tapadas.length);
  }
  window.TEMA_tapar = function (id, j, b) {
    var t = document.getElementById(id); if (!t) return;
    var on = t.classList.toggle('tapa-' + j); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on);
    [].forEach.call(t.querySelectorAll('[data-c="' + j + '"].ver'), function (x) { x.classList.remove('ver'); });
    memoCuenta(id);
  };
  window.TEMA_destapa = function (e) {
    var x = e.target.closest && e.target.closest('[data-c]'); if (!x) return;
    var t = x.closest('.tm-mz, .tm-mf'); if (!t || !t.classList.contains('tapa-' + x.dataset.c)) return;
    x.classList.toggle('ver'); memoCuenta(t.id);
  };
  window.TEMA_verTodo = function (id) {
    var t = document.getElementById(id); if (!t) return;
    t.className = t.className.replace(/\btapa-\d+\b/g, '').replace(/\s+/g, ' ').trim();
    [].forEach.call(t.querySelectorAll('.ver'), function (x) { x.classList.remove('ver'); });
    [].forEach.call(t.closest('.tm-memo').querySelectorAll('.tm-memo-b.on'), function (b) { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
    memoCuenta(id);
  };
  window.TEMA_barajar = function (id) {
    var t = document.getElementById(id); if (!t) return;
    var caja = t.tBodies ? t.tBodies[0] : t, filas = [].filter.call(caja.children, function (r) { return !r.classList.contains('sep') && !r.classList.contains('tm-mf-sep'); });
    [].forEach.call(caja.querySelectorAll('.sep, .tm-mf-sep'), function (r) { r.remove(); });
    barajar(filas).forEach(function (r) { r.classList.remove('ver'); [].forEach.call(r.querySelectorAll('.ver'), function (x) { x.classList.remove('ver'); }); caja.appendChild(r); });
    memoCuenta(id);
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
    if (/^[1-9]$/.test(e.key)) responder(+e.key - 1);
    else if (e.key === 'Enter') siguiente();
  });

  /* ── Las pestañas ── */
  var MEMO = T.memoriza && T.memoriza.length ? [{ k: 'memoriza', t: 'Para memorizar', sub: 'tapa y recuerda', c: '#0f172a', alias: ['memorizar', 'tablas'] }] : [];
  var TABS = T.tabs.concat(MEMO, [{ k: 'practica', t: 'Practica', sub: RONDA + ' frases', c: '#1a1a1a' }]);
  function ver(k, sinAncla) {
    k = String(k || '').toLowerCase();
    var t = TABS.filter(function (x) { return x.k === k || (x.alias || []).indexOf(k) >= 0; })[0] || TABS[0];
    document.querySelectorAll('.cs-panel').forEach(function (p) { p.classList.toggle('on', p.dataset.tab === t.k); });
    document.querySelectorAll('.cs-tab').forEach(function (b) { var on = b.dataset.tab === t.k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    if (t.k === 'practica' && !PR) nuevaRonda();
    if (!sinAncla) { try { history.replaceState(null, '', '#' + t.k); } catch (e) { /* file:// sin historial */ } }
    window.scrollTo(0, 0);
  }
  window.TEMA_ver = ver;
  var H = T.hero || {};
  document.getElementById('csHero').innerHTML = '<div class="cs-in"><div class="cs-k">' + esc(H.k || '') + '</div><h1>' + (H.h1 || '') + '</h1>' +
    (H.lead ? '<p class="cs-lead">' + txt(H.lead) + '</p>' : '') +
    (H.frase ? '<div class="cs-frase" lang="de">' + marca(H.frase[0]) + ' <small lang="es">' + esc(H.frase[1]) + '</small></div>' : '') + '</div>';
  document.getElementById('csTabs').innerHTML = TABS.map(function (t) {
    // Solo el nombre: con su detalle, once pestañas ocupaban tres filas fijas a 1600 px. El detalle va al pasar el cursor.
    return '<button type="button" class="cs-tab" role="tab" data-tab="' + t.k + '" style="--c:' + t.c + '"' + (t.sub ? ' title="' + esc(t.sub) + '"' : '') + ' onclick="TEMA_ver(\'' + t.k + '\')"><i></i>' + esc(t.t) + '</button>';
  }).join('');
  document.getElementById('csMain').innerHTML = T.tabs.map(panel).join('') + (MEMO.length ?
    '<section class="cs-panel" data-tab="memoriza" style="--c:#0f172a"><div class="cs-cab"><h2>Para memorizar</h2><p>Lo que se aprende de memoria, en fichas y tablas.</p></div>' +
    '<ol class="tm-memo-pasos"><li><b>Tapa</b> una columna</li><li><b>Dilo</b> en voz alta</li><li><b>Toca</b> el «?» para comprobar</li><li><b>Baraja</b> y repite</li></ol>' +
    '<div class="tm-memos">' + T.memoriza.map(memoTabla).join('') + '</div></section>' : '') +
    '<section class="cs-panel" data-tab="practica" style="--c:#1a1a1a"><div class="cs-cab"><h2>Practica</h2><p>' + RONDA + ' frases al azar de ' + T.practica.length +
    ': elige la forma correcta y lee el porqué. Cada ronda cambia.</p></div><div class="cs-pr" id="csPractica"></div></section>';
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
})();
