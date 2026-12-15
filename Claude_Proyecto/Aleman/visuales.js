/* ══ visuales.js — los dibujos de «Lo fundamental» ══
   Adán, 3-dic-2026: "lo de alemán lo fundamental llénalo de info más importante y si añades cosas didácticas o con
   imágenes, etc. sería mucho mejor". Cada dibujo enseña una regla de un vistazo: dónde está la pelota con cada
   preposición, la hora en relojes, la línea del tiempo, el lugar del verbo… Van en HTML con trazos SVG pequeños, para
   que el texto se lea igual en la PC, el iPad y el teléfono, y con los colores de siempre: Nominativ azul, Akkusativ
   rojo, Dativ verde, Genitiv morado; der azul, die rosa, das verde, plural naranja.

   ALEMAN_VISUAL[id] = { t: título, d: de qué va (una línea), p: el pie con la regla, html: () => el dibujo }
   Los pinta esencial.js (`ESENCIAL.visuales([ids])`) en la pestaña que los pide (`visual: [...]` de la pestaña).
   En el alemán: [corchetes] = lo que se subraya; {llaves} = el verbo, en su caja de color. */
(function () {
  'use strict';
  var C = { nom: '#2563eb', akk: '#dc2626', dat: '#059669', gen: '#7c3aed', amb: '#b45309', der: '#3b82f6', die: '#ec4899', das: '#10b981', pl: '#f97316', gris: '#64748b' };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function de(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>').replace(/\{([^}]+)\}/g, '<u>$1</u>'); }
  function k(c) { return ' style="--k:' + c + '"'; }
  var nClip = 0;

  /* ── Preposiciones: la caja y la pelota ── */
  // Un cubo (frente, tapa y costado) en tonos del ámbar de las preposiciones de dos casos; `hueco` deja el frente
  // punteado para ver lo de dentro. dx, dy lo mueven.
  function cubo(dx, dy, hueco) {
    var x = 55 + dx, y = 58 + dy;
    return '<polygon class="vs-caja f3" points="' + (x + 48) + ',' + y + ' ' + (x + 62) + ',' + (y - 12) + ' ' + (x + 62) + ',' + (y + 30) + ' ' + (x + 48) + ',' + (y + 42) + '"/>' +
      '<polygon class="vs-caja f1" points="' + x + ',' + y + ' ' + (x + 14) + ',' + (y - 12) + ' ' + (x + 62) + ',' + (y - 12) + ' ' + (x + 48) + ',' + y + '"/>' +
      '<rect class="vs-caja ' + (hueco ? 'hueco' : 'f2') + '" x="' + x + '" y="' + y + '" width="48" height="42"/>';
  }
  function silueta(dx, dy) { var x = 55 + dx, y = 58 + dy; return x + ',' + y + ' ' + (x + 14) + ',' + (y - 12) + ' ' + (x + 62) + ',' + (y - 12) + ' ' + (x + 62) + ',' + (y + 30) + ' ' + (x + 48) + ',' + (y + 42) + ' ' + x + ',' + (y + 42); }
  function bola(cx, cy, r) { return '<circle class="vs-bola" cx="' + cx + '" cy="' + cy + '" r="' + (r || 9) + '"/>'; }
  var suelo = '<line class="vs-suelo" x1="6" y1="100" x2="154" y2="100"/>';
  var CAJA = {
    an: function () { return suelo + cubo(0, 0) + bola(46, 91); },
    auf: function () { return suelo + cubo(0, 0) + bola(86, 42); },
    hinter: function () {
      var id = 'vsClip' + (++nClip);
      return suelo + '<clipPath id="' + id + '"><path clip-rule="evenodd" d="M0 0H160V112H0Z M' + silueta(0, 0).split(' ').join(' L') + 'Z"/></clipPath>' +
        '<circle cx="104" cy="40" r="12" fill="none" stroke="' + C.nom + '" stroke-width="1.5" stroke-dasharray="3 3" style="stroke:var(--es-nom)"/>' +
        cubo(0, 0) + '<g clip-path="url(#' + id + ')"><circle class="vs-bola" cx="104" cy="40" r="12"/></g>';
    },
    in: function () { return suelo + '<polygon class="vs-caja f3" points="103,58 117,46 117,88 103,100"/><polygon class="vs-caja f1" points="55,58 69,46 117,46 103,58"/>' + bola(80, 86) + '<rect class="vs-caja hueco" x="55" y="58" width="48" height="42"/>'; },
    neben: function () { return suelo + cubo(0, 0) + bola(140, 91); },
    'über': function () { return suelo + cubo(0, 0) + bola(86, 13) + '<line class="vs-tenue" x1="86" y1="24" x2="86" y2="44"/>'; },
    unter: function () { return suelo + cubo(0, -28) + '<line class="vs-tenue" x1="55" y1="72" x2="55" y2="100"/><line class="vs-tenue" x1="103" y1="72" x2="103" y2="100"/>' + bola(79, 91); },
    vor: function () { return suelo + cubo(0, 0) + bola(79, 99, 11); },
    zwischen: function () { return suelo + cubo(-44, 0) + cubo(38, 0) + bola(84, 91); }
  };
  var CAJA_DAT = { an: ['am', 'an den'], auf: ['auf dem', 'auf den'], hinter: ['hinter dem', 'hinter den'], in: ['im', 'in den'], neben: ['neben dem', 'neben den'],
    'über': ['über dem', 'über den'], unter: ['unter dem', 'unter den'], vor: ['vor dem', 'vor den'], zwischen: ['zwischen den', 'zwischen die'] };
  var CAJA_ES = { an: 'pegada a', auf: 'encima, tocando', hinter: 'detrás', in: 'dentro', neben: 'al lado', 'über': 'arriba, sin tocar', unter: 'debajo', vor: 'delante', zwischen: 'entre dos' };

  /* ── Relojes ── */
  function reloj(h, m, sector) {
    var cx = 60, cy = 60, r = 50, s = '<svg class="vs-svg" viewBox="0 0 120 120" aria-hidden="true">';
    if (sector) {
      // la media hora ya andada, de las 12 a las 6: «halb neun» = la mitad del camino hacia las nueve
      s += '<path class="sector" d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r + 4) + ' A' + (r - 4) + ' ' + (r - 4) + ' 0 0 1 ' + cx + ' ' + (cy + r - 4) + 'Z"/>';
    }
    s += '<circle class="esfera" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, h3 = i % 3 === 0, r1 = h3 ? r - 11 : r - 7;
      s += '<line class="marca' + (h3 ? ' h' : '') + '" x1="' + (cx + Math.sin(a) * r1).toFixed(1) + '" y1="' + (cy - Math.cos(a) * r1).toFixed(1) + '" x2="' + (cx + Math.sin(a) * (r - 3)).toFixed(1) + '" y2="' + (cy - Math.cos(a) * (r - 3)).toFixed(1) + '"/>';
    }
    var ah = ((h % 12) + m / 60) * Math.PI / 6, am = m * Math.PI / 30;
    s += '<line class="hora" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.sin(ah) * 27).toFixed(1) + '" y2="' + (cy - Math.cos(ah) * 27).toFixed(1) + '"/>';
    s += '<line class="min" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.sin(am) * 40).toFixed(1) + '" y2="' + (cy - Math.cos(am) * 40).toFixed(1) + '"/>';
    return s + '<circle class="eje" cx="' + cx + '" cy="' + cy + '" r="4"/></svg>';
  }

  /* ── Un cuarto con puerta: quieto dentro (wo?) o entrando (wohin?) ── */
  function cuarto(entra) {
    return '<svg class="vs-svg" viewBox="0 0 220 90" aria-hidden="true" style="max-width:300px"><path class="vs-trazo" d="M70 32V8H210V82H70V58"/>' +
      '<text x="140" y="76" text-anchor="middle" font-size="12" style="fill:var(--text2)">die Küche</text>' +
      (entra ? '<line x1="8" y1="45" x2="118" y2="45" stroke-width="4" stroke-linecap="round" style="stroke:var(--es-akk)"/><path d="M118 35L134 45L118 55Z" style="fill:var(--es-akk)"/>'
        : '<circle cx="140" cy="42" r="11" style="fill:var(--es-dat)"/>') + '</svg>';
  }

  var V = {};

  V['prep-caja'] = {
    t: 'Dónde está la pelota', d: 'Las nueve preposiciones de dos casos, con una caja (der Karton) y una pelota.',
    p: '**Wo?** (la pelota ya está ahí, quieta) → **Dativ**: *auf dem Karton*. **Wohin?** (la mueves hacia ahí) → **Akkusativ**: *auf den Karton*. La preposición dice el sitio; la pregunta, el caso.',
    html: function () {
      return '<div class="vs-grid n9">' + ['an', 'auf', 'hinter', 'in', 'neben', 'über', 'unter', 'vor', 'zwischen'].map(function (p) {
        var f = CAJA_DAT[p], obj = p === 'zwischen' ? ' Kartons' : ' Karton';
        return '<div class="vs-cel"><svg class="vs-svg" viewBox="0 0 160 112" role="img" aria-label="' + p + '">' + CAJA[p]() + '</svg>' +
          '<b lang="de">' + p + '</b><small>' + CAJA_ES[p] + '</small>' +
          '<div class="vs-wd"><span class="d">Wo? <b lang="de">' + f[0] + '</b>' + obj + '</span><span class="a">Wohin? <b lang="de">' + f[1] + '</b>' + obj + '</span></div></div>';
      }).join('') + '</div>';
    }
  };

  V['prep-wowohin'] = {
    t: 'Wo? o Wohin? · quieto o en movimiento', d: 'La misma preposición pide un caso distinto según la pregunta que contesta.',
    p: 'Los verbos van en pareja: **legen → liegen**, **stellen → stehen**, **setzen → sitzen**, **hängen → hängen**. El primero mueve algo (Akkusativ); el segundo dice dónde está (Dativ).',
    html: function () {
      function lado(c, h, s, svg, L) {
        return '<div class="vs-lado"' + k(c) + '><h5>' + h + '<small>' + s + '</small></h5>' + svg + '<ul>' + L.map(function (x) { return '<li><span lang="de">' + de(x[0]) + '</span><span class="es">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>';
      }
      return '<div class="vs-dos">' +
        lado(C.dat, 'Wo? → Dativ', 'ya está ahí: no cambia de sitio', cuarto(false), [['Ich bin [in der] Küche.', 'Estoy en la cocina.'], ['Das Bild hängt [an der] Wand.', 'El cuadro cuelga en la pared.'], ['Das Handy liegt [auf dem] Tisch.', 'El celular está sobre la mesa.'], ['Das Auto steht [vor dem] Haus.', 'El coche está delante de la casa.']]) +
        lado(C.akk, 'Wohin? → Akkusativ', 'va hacia ahí: hay un cambio de sitio', cuarto(true), [['Ich gehe [in die] Küche.', 'Voy a la cocina.'], ['Ich hänge das Bild [an die] Wand.', 'Cuelgo el cuadro en la pared.'], ['Ich lege das Handy [auf den] Tisch.', 'Pongo el celular sobre la mesa.'], ['Ich stelle das Auto [vor das] Haus.', 'Pongo el coche delante de la casa.']]) +
        '</div>';
    }
  };

  V['prep-tiempo'] = {
    t: 'Las preposiciones del tiempo, en una línea', d: 'La raya roja es ahora. Cada barra es lo que dura; cada punto, un momento.',
    p: '**vor, seit, in, ab** van con **Dativ** (*vor zwei Jahren, seit einem Monat, in zwei Wochen, ab nächster Woche*); **für** y **bis**, con **Akkusativ** (*für eine Woche, bis nächsten Montag*). Ojo: **seit** es para lo que sigue hoy: *Ich lerne seit einem Jahr Deutsch* (y lo sigo aprendiendo).',
    html: function () {
      var F = [
        ['[vor] zwei Jahren', 'hace dos años: un momento del pasado', C.dat, 'punto', 22, 0],
        ['[seit] zwei Jahren', 'desde hace dos años… y sigue', C.dat, 'barra', 22, 50],
        ['[bis] Freitag', 'hasta el viernes, y ahí termina', C.akk, 'barra', 50, 72],
        ['[für] zwei Wochen', 'durante dos semanas (un plan)', C.akk, 'barra', 58, 82],
        ['[in] zwei Wochen', 'dentro de dos semanas: un momento', C.dat, 'punto', 78, 0],
        ['[ab] nächster Woche', 'a partir de la próxima semana, sin final', C.dat, 'abre', 70, 97]
      ];
      return '<div class="vs-linea"><div class="vs-eje"><div></div><div><span>antes</span><b>ahora</b><span>después</span></div></div>' + F.map(function (f) {
        var bar = f[3] === 'punto' ? '<i class="punto" style="left:' + f[4] + '%"></i>' : '<i class="' + (f[3] === 'abre' ? 'abre' : '') + '" style="left:' + f[4] + '%;width:' + (f[5] - f[4]) + '%"></i>';
        return '<div class="vs-fila"' + k(f[2]) + '><div><span lang="de" class="de">' + de(f[0]) + '</span><small>' + esc(f[1]) + '</small></div><div class="vs-pista">' + bar + '</div></div>';
      }).join('') + '</div>';
    }
  };

  V['prep-woher'] = {
    t: 'Woher? · Wo? · Wohin?', d: 'De dónde vienes, dónde estás y adónde vas, según el tipo de sitio.',
    p: '**nach** solo con ciudades, países sin artículo y *nach Hause*; para personas y casi todo lo demás, **zu** (*zum Arzt, zur Arbeit*). **aus** es salir de dentro; **von**, venir de una persona o de un punto. Los tres de la izquierda y **bei** llevan siempre Dativ.',
    html: function () {
      var F = [
        ['Una persona', '[von der] Ärztin', '[bei der] Ärztin', '[zur] Ärztin'],
        ['Ciudad o país sin artículo', '[aus] Berlin', '[in] Berlin', '[nach] Berlin'],
        ['Tu casa', '[von] zu Hause', '[zu] Hause', '[nach] Hause'],
        ['Un edificio o un cuarto', '[aus dem] Kino', '[im] Kino', '[ins] Kino'],
        ['País con artículo', '[aus der] Schweiz', '[in der] Schweiz', '[in die] Schweiz'],
        ['El agua, la orilla', '[vom] Meer', '[am] Meer', '[ans] Meer'],
        ['Una fiesta, un evento', '[von der] Party', '[auf der] Party', '[auf die] Party']
      ];
      return '<div class="vs-campos-wrap"><table class="vs-campos vs-wo"><thead><tr><th></th><th style="color:' + C.gris + '">← Woher? · de dónde</th><th style="color:' + C.dat + '">• Wo? · dónde</th><th style="color:' + C.akk + '">→ Wohin? · adónde</th></tr></thead><tbody>' +
        F.map(function (f) { return '<tr><td>' + esc(f[0]) + '</td>' + [1, 2, 3].map(function (j) { return '<td lang="de" style="--c:' + [0, C.gris, C.dat, C.akk][j] + '">' + de(f[j]) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>';
    }
  };

  /* ── Verbos ── */
  V['verb-tiempos'] = {
    t: 'Los tiempos en una flecha', d: 'Del pasado más lejano al futuro, con «essen» (comer).',
    p: '**Perfekt** y **Präteritum** cuentan el mismo pasado: el Perfekt al hablar, el Präteritum al escribir. Al hablar se usa también el Präteritum de **sein, haben** y los **modales**: *Ich war müde. Ich hatte keine Zeit. Ich konnte nicht kommen.*',
    html: function () {
      var T = [['Antes del pasado', 'Plusquamperfekt', 'ich hatte gegessen', 'lo que pasó antes de otro pasado: Als er kam, hatte ich schon gegessen.', C.gris],
        ['Pasado escrito', 'Präteritum', 'ich aß', 'en libros, noticias y correos; al hablar: war, hatte, konnte', C.amb],
        ['Pasado hablado', 'Perfekt', 'ich habe gegessen', 'el que más usarás para contar lo que hiciste', C.dat],
        ['Ahora', 'Präsens', 'ich esse', 'lo de hoy, lo de siempre y el futuro con una palabra de tiempo: Morgen esse ich mit Anna.', C.nom],
        ['Futuro', 'Futur I', 'ich werde essen', 'planes, promesas y suposiciones: Er wird krank sein.', C.gen]];
      return '<div class="vs-tiempos">' + T.map(function (t) { return '<div class="vs-tp"' + k(t[4]) + '><small>' + t[0] + '</small><b>' + t[1] + '</b><span class="de" lang="de">' + esc(t[2]) + '</span><span>' + esc(t[3]) + '</span></div>'; }).join('') +
        '</div><div class="vs-flecha"><b>el tiempo</b></div>';
    }
  };

  function campos(filas, cab) {
    return '<div class="vs-campos-wrap"><table class="vs-campos"><thead><tr><th></th>' + cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      filas.map(function (f) {
        return '<tr><td>' + esc(f[0]) + '</td>' + f.slice(1).map(function (x, j) {
          var cls = !x ? 'vac' : (j === 1 ? 'v' : (j === 3 ? 'v2' : (/^k:/.test(x) ? 'k' : '')));
          return '<td class="' + cls + '" lang="de">' + esc(String(x || '').replace(/^k:/, '')) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  V['verb-klammer'] = {
    t: 'El verbo hace un paréntesis', d: 'Cuando el verbo tiene dos partes, una va en el segundo lugar y la otra cierra la frase.',
    p: 'El verbo conjugado va **segundo**; la otra parte —el participio, el infinitivo o el prefijo— va **al final**. Entre las dos va todo lo demás: es la *Satzklammer*, el paréntesis del verbo.',
    html: function () {
      return campos([['Separable', 'Ich', 'rufe', 'dich morgen', 'an'], ['Perfekt', 'Ich', 'habe', 'gestern Pizza', 'gegessen'], ['Con modal', 'Ich', 'muss', 'heute lange', 'arbeiten'],
        ['Futuro', 'Wir', 'werden', '2028 in Deutschland', 'wohnen'], ['Pasiva', 'Das Auto', 'wird', 'in der Werkstatt', 'repariert'], ['Konjunktiv II', 'Ich', 'würde', 'gern in München', 'studieren']],
        ['Posición 1', 'Verbo', 'En medio', 'Final']);
    }
  };

  function arbol(Q) {
    return '<div class="vs-arbol">' + Q.map(function (q, i) {
      return (i ? '<div class="vs-no">' + (q.no || 'si no') + '</div>' : '') + '<div class="vs-q"' + k(q.c) + '><div>' + esc(q.q) + (q.s ? '<small>' + esc(q.s) + '</small>' : '') + '</div><i>' + (q.si || 'sí') + '</i>' +
        '<div><b lang="de">' + esc(q.r) + '</b><span lang="de">' + de(q.ej) + '</span></div></div>';
    }).join('') + '</div>';
  }

  V['verb-habensein'] = {
    t: '¿haben o sein en el Perfekt?', d: 'Tres preguntas, en este orden. Si las tres dicen que no, es haben.',
    p: 'Nueve de cada diez verbos van con **haben**. Con objeto directo, el movimiento pasa a haben: *Ich bin nach Berlin gefahren*, pero *Ich habe das Auto in die Werkstatt gefahren*.',
    html: function () {
      return arbol([{ q: '¿Te mueves de un lugar a otro?', s: 'ir, venir, viajar, caer, subir…', r: 'sein', ej: 'ich [bin] gefahren · ich [bin] gegangen · ich [bin] geflogen', c: C.gen },
        { q: '¿Cambias de estado?', s: 'despertar, dormirse, morir, crecer, volverse', r: 'sein', ej: 'ich [bin] aufgewacht · er [ist] eingeschlafen · es [ist] gewachsen', c: C.gen },
        { q: '¿Es sein, bleiben, werden o passieren?', r: 'sein', ej: 'ich [bin] gewesen · ich [bin] geblieben · es [ist] passiert', c: C.gen },
        { q: 'Todo lo demás', s: 'con objeto directo, los reflexivos, los modales, dormir, trabajar…', si: 'entonces', r: 'haben', ej: 'ich [habe] gegessen · ich [habe] mich gefreut · ich [habe] geschlafen', c: C.nom, no: 'si no' }]);
    }
  };

  V['verb-modales'] = {
    t: 'Qué dice cada modal', d: 'Seis verbos que cambian el tono de la frase. El otro verbo va al final, en infinitivo.',
    p: 'La trampa: **muss nicht** = *no hace falta* (puedes, pero no es obligatorio); **darf nicht** = *está prohibido*. *Du musst heute nicht kommen* (si quieres, vienes) ≠ *Du darfst hier nicht rauchen* (no se puede).',
    html: function () {
      var M = [['können', 'poder: sé hacerlo o es posible', 'Ich [kann] gut Englisch sprechen.', 'Hablo bien inglés.', C.nom],
        ['dürfen', 'tener permiso', 'Hier [darf] man nicht parken.', 'Aquí no se puede estacionar.', C.dat],
        ['müssen', 'tener que: no hay de otra', 'Ich [muss] morgen früh aufstehen.', 'Mañana tengo que levantarme temprano.', C.akk],
        ['sollen', 'deber: otra persona lo pide o lo aconseja', 'Der Arzt sagt, ich [soll] mehr schlafen.', 'El médico dice que debo dormir más.', C.amb],
        ['wollen', 'querer: decidido, firme', 'Ich [will] in Deutschland studieren.', 'Quiero estudiar en Alemania.', C.gen],
        ['möchten', 'quisiera: amable, para pedir', 'Ich [möchte] einen Termin.', 'Quisiera una cita.', C.das]];
      return '<div class="vs-grid n6">' + M.map(function (m) {
        return '<div class="vs-cel"' + k(m[4]) + '><b lang="de">' + m[0] + '</b><small>' + esc(m[1]) + '</small><div class="vs-wd"><span lang="de" style="color:var(--text);font-weight:700">' + de(m[2]) + '</span><span>' + esc(m[3]) + '</span></div></div>';
      }).join('') + '</div>';
    }
  };

  function carriles(L) {
    return '<div class="vs-carriles">' + L.map(function (c) {
      return '<div class="vs-carril"' + k(c.c) + '><div><h5>' + esc(c.h) + (c.s ? '<small>' + esc(c.s) + '</small>' : '') + '</h5>' +
        (c.chips ? '<div class="chips">' + c.chips.map(function (x) { return '<span lang="de">' + esc(x) + '</span>'; }).join('') + '</div>' : '') + '</div>' +
        '<div>' + (c.ej || []).map(function (e) { return '<div class="de" lang="de">' + de(e[0]) + '<span class="es">' + esc(e[1]) + '</span></div>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  }

  V['verb-trennbar'] = {
    t: 'anrufen: dónde va cada parte', d: 'El prefijo separable se va al final; en el Perfekt, el ge- se mete en medio.',
    p: 'Se separan los que llevan **an, auf, aus, ein, mit, vor, zu, zurück, weg, los, fern** (y se pronuncia fuerte el prefijo: **AN**rufen). Nunca se separan **be-, ge-, er-, ver-, zer-, ent-, emp-, miss-** y no llevan ge- en el Perfekt: *ich habe verstanden*.',
    html: function () {
      return carriles([{ h: 'Presente', s: 'el prefijo cierra la frase', c: C.nom, ej: [['Ich {rufe} dich morgen [an].', 'Te llamo mañana.']] },
        { h: 'Perfekt', s: 'ge- entre el prefijo y el verbo', c: C.dat, ej: [['Ich habe dich gestern {[an]gerufen}.', 'Te llamé ayer.']] },
        { h: 'Con modal', s: 'juntos y al final', c: C.amb, ej: [['Ich muss dich später {[an]rufen}.', 'Tengo que llamarte más tarde.']] },
        { h: 'zu + infinitivo', s: 'zu va en medio', c: C.gen, ej: [['Ich vergesse oft, dich {[an]zurufen}.', 'A menudo olvido llamarte.']] },
        { h: 'Tras weil, dass…', s: 'juntos y al final', c: C.akk, ej: [['…, weil ich dich morgen {[an]rufe}.', '…porque te llamo mañana.']] }]);
    }
  };

  /* ── Adjetivos ── */
  V['adj-senal'] = {
    t: 'La señal va una sola vez', d: 'El género y el caso se marcan una vez: en el artículo o, si no puede, en el adjetivo.',
    p: 'La regla de oro: si el artículo ya dice **der** o **das** (la -r, la -s), al adjetivo le basta **-e** o **-en**. Si no lo dice (**ein**, **kein**, **mein**) o no hay artículo, el adjetivo pone la señal: **-er**, **-es**, **-e**.',
    html: function () {
      function lado(c, h, s, L) { return '<div class="vs-lado"' + k(c) + '><h5>' + h + '<small>' + s + '</small></h5><ul>' + L.map(function (x) { return '<li><span lang="de" style="font-size:17px">' + de(x[0]) + '</span><span class="es">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>'; }
      return '<div class="vs-dos" style="--n:3">' +
        lado(C.nom, 'Con der, die, das', 'el artículo ya lleva la señal', [['der neu[e] Tisch', 'la mesa nueva (masculino)'], ['das neu[e] Auto', 'el coche nuevo (neutro)'], ['die neu[e] Lampe', 'la lámpara nueva']]) +
        lado(C.amb, 'Con ein, kein, mein', 'ein no dice el género: lo dice el adjetivo', [['ein neu[er] Tisch', 'una mesa nueva → -er como der'], ['ein neu[es] Auto', 'un coche nuevo → -es como das'], ['eine neu[e] Lampe', 'una lámpara nueva → -e como die']]) +
        lado(C.dat, 'Sin artículo', 'el adjetivo hace de artículo', [['frisch[er] Kaffee', 'café recién hecho → -er'], ['frisch[es] Brot', 'pan fresco → -es'], ['frisch[e] Milch', 'leche fresca → -e']]) + '</div>';
    }
  };

  V['adj-cinco'] = {
    t: 'Después de der, die, das: solo cinco -e', d: 'En la tabla de 16 casillas, solo cinco llevan -e. Todas las demás, -en.',
    p: 'Las cinco **-e**: el Nominativ singular de los tres géneros y el Akkusativ de **die** y **das** (que no cambian del Nominativ). Lo demás es **-en**: *mit dem neu**en** Auto, die neu**en** Autos, den neu**en** Tisch*.',
    html: function () {
      var G = [['der', C.der], ['die', C.die], ['das', C.das], ['plural', C.pl]];
      var F = [['Nominativ', C.nom, ['der neu[e] Tisch', 'die neu[e] Lampe', 'das neu[e] Auto', 'die neu[en] Autos']],
        ['Akkusativ', C.akk, ['den neu[en] Tisch', 'die neu[e] Lampe', 'das neu[e] Auto', 'die neu[en] Autos']],
        ['Dativ', C.dat, ['dem neu[en] Tisch', 'der neu[en] Lampe', 'dem neu[en] Auto', 'den neu[en] Autos']],
        ['Genitiv', C.gen, ['des neu[en] Tisches', 'der neu[en] Lampe', 'des neu[en] Autos', 'der neu[en] Autos']]];
      return '<div class="vs-campos-wrap"><table class="vs-cinco"><thead><tr><th></th>' + G.map(function (g) { return '<th style="color:' + g[1] + '">' + g[0] + '</th>'; }).join('') + '</tr></thead><tbody>' +
        F.map(function (f) { return '<tr><th style="color:' + f[1] + '">' + f[0] + '</th>' + f[2].map(function (x) { return '<td class="' + (/\[e\]/.test(x) ? 'e' : 'en') + '" lang="de">' + de(x) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>';
    }
  };

  V['adj-escalera'] = {
    t: 'Subir un escalón: comparar', d: 'Normal → más (-er) → el que más (am …-sten). Los cortos suelen llevar Umlaut.',
    p: 'Para comparar: **größer als** (*Berlin ist größer als München*). Para decir que son iguales: **so groß wie** (*München ist nicht so groß wie Berlin*). Nunca *mehr groß*: el alemán siempre pone -er.',
    html: function () {
      var E = [['schnell', 'schneller', 'am schnellsten', 'rápido', C.nom], ['groß', 'größer', 'am größten', 'grande', C.dat], ['alt', 'älter', 'am ältesten', 'viejo', C.amb],
        ['gut', 'besser', 'am besten', 'bueno · irregular', C.akk], ['viel', 'mehr', 'am meisten', 'mucho · irregular', C.gen], ['gern', 'lieber', 'am liebsten', 'con gusto · irregular', C.das]];
      return '<div class="vs-escaleras">' + E.map(function (e) {
        return '<div><div class="vs-esc"' + k(e[4]) + '>' + [e[0], e[1], e[2]].map(function (w, i) { return '<div><b lang="de">' + esc(w) + '</b><small>' + ['normal', 'más', 'el que más'][i] + '</small></div>'; }).join('') + '</div>' +
          '<small style="display:block;margin-top:5px;font-size:12.5px;color:var(--text2)">' + esc(e[3]) + '</small></div>';
      }).join('') + '</div>';
    }
  };

  /* ── La frase ── */
  V['frase-campos'] = {
    t: 'El lugar del verbo', d: 'Cinco frases con «fahren»: el verbo conjugado siempre en la columna de color.',
    p: '**1.** El verbo conjugado va **segundo**, aunque delante vaya otra cosa (*Morgen fahre ich*). **2.** La otra parte del verbo **cierra** la frase. **3.** En la pregunta de sí o no, el verbo **abre**. **4.** Tras **weil, dass, wenn…**, el verbo conjugado se va **al final**.',
    html: function () {
      return campos([['Afirmación', 'Ich', 'fahre', 'morgen mit dem Zug nach Berlin.', ''], ['Algo delante', 'Morgen', 'fahre', 'ich mit dem Zug nach Berlin.', ''], ['Pregunta W', 'Wann', 'fährst', 'du nach Berlin?', ''],
        ['Sí o no', '', 'Fährst', 'du morgen nach Berlin?', ''], ['Con modal', 'Ich', 'will', 'morgen nach Berlin', 'fahren.'], ['Tras weil', 'k:…, weil', '', 'ich morgen nach Berlin', 'fahre.']],
        ['Posición 1', 'Verbo', 'En medio', 'Final']);
    }
  };

  V['frase-conectores'] = {
    t: 'Tres clases de conectores', d: 'Lo que le pasa al verbo depende de la palabra que une las frases.',
    p: 'Truco para los que no mueven nada: **ADUSO** = **a**ber, **d**enn, **u**nd, **s**ondern, **o**der. *Denn* y *weil* significan lo mismo (porque), pero *weil* manda el verbo al final.',
    html: function () {
      return carriles([{ h: 'No mueven nada', s: 'el verbo sigue segundo', c: C.dat, chips: ['und', 'aber', 'oder', 'denn', 'sondern'], ej: [['Ich bin müde, [aber] ich {gehe} ins Gym.', 'Estoy cansado, pero voy al gym.']] },
        { h: 'Ocupan la posición 1', s: 'el verbo va justo después', c: C.amb, chips: ['deshalb', 'trotzdem', 'dann', 'danach', 'außerdem', 'sonst'], ej: [['Ich bin müde, [deshalb] {gehe} ich nach Hause.', 'Estoy cansado; por eso me voy a casa.']] },
        { h: 'Mandan el verbo al final', s: 'abren una oración subordinada', c: C.akk, chips: ['weil', 'dass', 'wenn', 'obwohl', 'ob', 'als', 'damit', 'bevor'], ej: [['Ich bleibe zu Hause, [weil] ich müde {bin}.', 'Me quedo en casa porque estoy cansado.']] }]);
    }
  };

  function tiras(L, sep) {
    return '<div class="vs-tiras">' + L.map(function (t, i) {
      return (i && sep ? '<span class="vs-sig">' + sep + '</span>' : '') + '<div class="vs-tira' + (t.v ? ' v' : '') + '"' + k(t.c) + '><small>' + esc(t.k) + '</small><b lang="de">' + esc(t.de) + '</b>' + (t.es ? '<span>' + esc(t.es) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }

  V['frase-tekamolo'] = {
    t: 'TeKaMoLo: el orden en medio', d: 'Ich fahre morgen wegen der Arbeit mit dem Zug nach Berlin.',
    p: 'En medio de la frase: **cuándo**, **por qué**, **cómo** y **dónde**, en ese orden. No hacen falta los cuatro, pero se respeta el orden: el tiempo antes que el lugar (*Ich gehe heute ins Kino*, no *ins Kino heute*).',
    html: function () {
      return tiras([{ k: 'Te · ¿cuándo?', de: 'morgen', es: 'mañana', c: C.nom }, { k: 'Ka · ¿por qué?', de: 'wegen der Arbeit', es: 'por el trabajo', c: C.akk },
        { k: 'Mo · ¿cómo?', de: 'mit dem Zug', es: 'en tren', c: C.amb }, { k: 'Lo · ¿dónde, adónde?', de: 'nach Berlin', es: 'a Berlín', c: C.dat }], '→');
    }
  };

  /* ── Preguntas ── */
  V['preg-forma'] = {
    t: 'Tres formas de preguntar', d: 'Lo que cambia es dónde va el verbo… y la melodía.',
    p: 'En la **W-Frage** la voz **baja** al final ↘; en la de **sí o no**, **sube** ↗. La **indirecta** es la amable de las oficinas: *Können Sie mir sagen, …* y el verbo al final; si es de sí o no, con **ob**.',
    html: function () {
      return carriles([{ h: 'W-Frage ↘', s: 'palabra W · verbo · sujeto', c: C.nom, ej: [['[Wo] {wohnst} du?', '¿Dónde vives?'], ['[Wann] {fängt} der Kurs an?', '¿Cuándo empieza el curso?']] },
        { h: 'Sí o no ↗', s: 'el verbo abre', c: C.dat, ej: [['{Wohnst} du in Berlin?', '¿Vives en Berlín?'], ['{Haben} Sie einen Termin?', '¿Tiene una cita?']] },
        { h: 'Indirecta y amable', s: 'el verbo al final', c: C.gen, ej: [['Können Sie mir sagen, [wo] der Bahnhof {ist}?', '¿Me puede decir dónde está la estación?'], ['Wissen Sie, [ob] der Zug pünktlich {ist}?', '¿Sabe si el tren llega a tiempo?']] }]);
    }
  };

  /* ── Género y plural ── */
  V['gen-terminaciones'] = {
    t: 'La terminación delata el género', d: 'No hace falta adivinar: muchas terminaciones dicen siempre el mismo artículo.',
    p: 'Las más seguras: **-ung, -heit, -keit, -schaft, -ion, -tät → die**; **-chen, -lein → das**; **-ismus, -ling → der**. Las personas siguen a su sexo (*der Lehrer, die Lehrerin*), salvo *das Mädchen* (por -chen).',
    html: function () {
      function col(c, g, s, L) { return '<div class="vs-col"' + k(c) + '><h5>' + g + '<small>' + s + '</small></h5><ul>' + L.map(function (x) { return '<li><b lang="de">' + esc(x[0]) + '</b><span lang="de">' + esc(x[1]) + '<br><em>' + x[2] + '</em></span></li>'; }).join('') + '</ul></div>'; }
      return '<div class="vs-poster">' +
        col(C.der, 'der', 'masculino', [['-ling', 'der Frühling', 'siempre'], ['-ismus', 'der Tourismus', 'siempre'], ['-ig', 'der Honig, der König', 'siempre'], ['-or', 'der Motor, der Autor', 'casi siempre'],
          ['-er (quien hace algo)', 'der Lehrer, der Computer', 'casi siempre'], ['días, meses, estaciones', 'der Montag, der Mai, der Winter', 'siempre'], ['el clima', 'der Regen, der Schnee, der Wind', 'casi siempre'], ['marcas de coche', 'der BMW, der Golf', 'siempre']]) +
        col(C.die, 'die', 'femenino', [['-ung', 'die Wohnung, die Zeitung', 'siempre'], ['-heit · -keit', 'die Gesundheit, die Möglichkeit', 'siempre'], ['-schaft', 'die Mannschaft', 'siempre'], ['-ion · -tät', 'die Information, die Universität', 'siempre'],
          ['-ie · -ik · -ur', 'die Familie, die Musik, die Kultur', 'casi siempre'], ['-e', 'die Lampe, die Straße', '9 de cada 10'], ['-in (mujeres)', 'die Lehrerin, die Ärztin', 'siempre']]) +
        col(C.das, 'das', 'neutro', [['-chen · -lein', 'das Mädchen, das Brötchen', 'siempre'], ['-um', 'das Museum, das Zentrum', 'casi siempre'], ['-ment', 'das Dokument, das Apartment', 'casi siempre'],
          ['-nis', 'das Ergebnis, das Zeugnis', 'casi siempre'], ['-o', 'das Auto, das Büro, das Kino', 'casi siempre'], ['el verbo como nombre', 'das Essen, das Lernen', 'siempre'], ['colores e idiomas', 'das Rot, das Deutsch', 'siempre']]) + '</div>';
    }
  };

  V['gen-plural'] = {
    t: 'Los cinco plurales', d: 'Cada palabra elige uno. Estas son las pistas para adivinarlo.',
    p: 'En plural el artículo es siempre **die** (y en Dativ, **den** con **-n** al final: *mit den Kindern*). Apréndelas en trío: **der Tag, die Tage**.',
    html: function () {
      var P = [['-e', 'muchos masculinos, a veces con Umlaut', ['der Tag → die Tag[e]', 'der Stuhl → die St[ü]hl[e]'], C.der],
        ['-(e)n', 'casi todos los femeninos', ['die Frau → die Frau[en]', 'die Lampe → die Lampe[n]'], C.die],
        ['-er', 'neutros cortos, con Umlaut si se puede', ['das Kind → die Kind[er]', 'das Buch → die B[ü]ch[er]'], C.das],
        ['— nada', 'masculinos y neutros en -er, -el, -en, -chen', ['der Lehrer → die Lehrer', 'der Vater → die V[ä]ter'], C.gris],
        ['-s', 'palabras de otros idiomas y las que acaban en vocal', ['das Auto → die Auto[s]', 'das Handy → die Handy[s]'], C.pl]];
      return '<div class="vs-grid n5">' + P.map(function (p) {
        return '<div class="vs-cel"' + k(p[3]) + '><b lang="de">' + esc(p[0]) + '</b><small>' + esc(p[1]) + '</small><div class="vs-wd">' + p[2].map(function (x) { return '<span lang="de" style="color:var(--text);font-weight:700">' + de(x) + '</span>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    }
  };

  /* ── Pronombres ── */
  V['pron-dusie'] = {
    t: '¿du, ihr o Sie?', d: 'Depende de cuántos son y de cuánta confianza hay.',
    p: '**Sie** va siempre con mayúscula y el verbo como *sie* (ellos): *Sie haben, Sie sind*. En la duda, **Sie**; si te ofrecen el du (*Wollen wir uns duzen?*), acéptalo. En el trabajo en Alemania muchos equipos se hablan de du.',
    html: function () {
      var Q = [['du', 'una persona de confianza', 'familia, amigos, niños, colegas que te lo ofrecen', 'Hast [du] Zeit?', C.dat], ['ihr', 'varias personas de confianza', 'tus amigos, tus compañeros de clase', 'Habt [ihr] Zeit?', C.das],
        ['Sie', 'una persona, con respeto', 'desconocidos, oficinas, tu jefe, el médico', 'Haben [Sie] Zeit?', C.nom], ['Sie', 'varias personas, con respeto', 'igual que con una: no cambia', 'Haben [Sie] Zeit?', C.nom]];
      return '<div class="vs-grid n4">' + Q.map(function (q) { return '<div class="vs-cel"' + k(q[4]) + '><b lang="de">' + q[0] + '</b><small><b style="color:var(--text)">' + esc(q[1]) + '</b> · ' + esc(q[2]) + '</small><div class="vs-wd"><span lang="de" style="color:var(--text);font-weight:700">' + de(q[3]) + '</span></div></div>'; }).join('') + '</div>';
    }
  };

  V['pron-orden'] = {
    t: 'Dos objetos: ¿cuál va primero?', d: 'Depende de si son sustantivos o pronombres.',
    p: 'Pronombres antes que sustantivos. Entre dos sustantivos, el **Dativ** primero; entre dos pronombres, el **Akkusativ** primero (*es, ihn, sie* antes de *mir, dir, ihm*).',
    html: function () {
      return carriles([{ h: 'Dos sustantivos', s: 'primero el Dativ', c: C.dat, ej: [['Ich gebe [dem Kind] den Ball.', 'Le doy la pelota al niño.']] },
        { h: 'Dos pronombres', s: 'primero el Akkusativ', c: C.akk, ej: [['Ich gebe [ihn] ihm.', 'Se la doy (la pelota, a él).']] },
        { h: 'Un pronombre y un sustantivo', s: 'primero el pronombre', c: C.gen, ej: [['Ich gebe [ihn] dem Kind.', 'Se la doy al niño.'], ['Ich gebe [ihm] den Ball.', 'Le doy la pelota.']] }]);
    }
  };

  /* ── Números y hora ── */
  V['num-reloj'] = {
    t: 'La hora de la calle', d: 'Con nach (después), vor (antes) y halb (la media hacia la hora que viene).',
    p: '**halb neun** son las **8:30**: la mitad del camino hacia las nueve. En la estación, el médico o el trabajo se usa la oficial: *20:30 = zwanzig Uhr dreißig*. Para preguntar: *Wie spät ist es?* · *Um wie viel Uhr…?*',
    html: function () {
      var R = [[8, 0, 'acht Uhr', '8:00'], [8, 15, 'Viertel nach acht', '8:15 · acht Uhr fünfzehn'], [8, 30, 'halb neun', '8:30 · ¡media hacia las nueve!', 1],
        [8, 45, 'Viertel vor neun', '8:45 · acht Uhr fünfundvierzig'], [8, 25, 'fünf vor halb neun', '8:25'], [8, 40, 'zehn nach halb neun', '8:40 · o zwanzig vor neun']];
      return '<div class="vs-grid n6 vs-reloj">' + R.map(function (r) { return '<div class="vs-cel"' + (r[4] ? k(C.akk) : '') + '>' + reloj(r[0], r[1], r[4]) + '<b lang="de">' + r[2] + '</b><small>' + esc(r[3]) + '</small></div>'; }).join('') + '</div>';
    }
  };

  V['num-umamim'] = {
    t: 'um · am · im', d: 'De lo más chico a lo más grande: la hora, el día, el mes.',
    p: 'Los años van solos: **2027** o **im Jahr 2027** (nunca *in 2027*). Y una excepción que se oye a diario: **in der Nacht** (no *am Nacht*).',
    html: function () {
      function anillo(c, h, s, L, dentro) { return '<div class="vs-anillo"' + k(c) + '><h5 lang="de">' + h + '<small>' + s + '</small></h5><p lang="de">' + L.map(de).join(' · ') + '</p>' + (dentro || '') + '</div>'; }
      return '<div class="vs-nido">' + anillo(C.gen, 'im', 'meses, estaciones, temporadas', ['[im] Mai', '[im] Winter', '[im] Urlaub'],
        anillo(C.dat, 'am', 'días, fechas y partes del día', ['[am] Montag', '[am] 3. Mai', '[am] Wochenende', '[am] Abend'],
          anillo(C.akk, 'um', 'la hora exacta', ['[um] 8 Uhr', '[um] halb neun', '[um] Mitternacht']))) + '</div>';
    }
  };

  V['num-leer'] = {
    t: 'Los números se leen al revés', d: 'Del 21 al 99: primero la unidad, después la decena, unidas con und.',
    p: 'Se escribe todo junto: **einundzwanzig**. Los años hasta 1999 se dicen por centenas: **neunzehnhundert**siebenundachtzig; desde 2000, con tausend: **zweitausend**siebenundzwanzig.',
    html: function () {
      var N = [[[['2', C.nom], ['1', C.dat]], [['ein', C.dat], 'und', ['zwanzig', C.nom]]],
        [[['5', C.nom], ['8', C.dat]], [['acht', C.dat], 'und', ['fünfzig', C.nom]]],
        [[['3', C.gen], ['4', C.nom], ['5', C.dat]], [['dreihundert', C.gen], ['fünf', C.dat], 'und', ['vierzig', C.nom]]],
        [[['19', C.gen], ['8', C.nom], ['7', C.dat]], [['neunzehnhundert', C.gen], ['sieben', C.dat], 'und', ['achtzig', C.nom]]],
        [[['20', C.gen], ['2', C.nom], ['7', C.dat]], [['zweitausend', C.gen], ['sieben', C.dat], 'und', ['zwanzig', C.nom]]]];
      return '<div class="vs-num">' + N.map(function (n) {
        return '<div class="vs-numf"><b>' + n[0].map(function (d) { return '<u style="color:' + d[1] + '">' + d[0] + '</u>'; }).join('') + '</b><div lang="de">' +
          n[1].map(function (p) { return typeof p === 'string' ? '<i>' + p + '</i>' : '<u' + k(p[1]) + '>' + p[0] + '</u>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    }
  };

  /* ── Palabras pequeñas ── */
  V['part-noch-schon'] = {
    t: 'noch, schon y sus contrarios', d: 'Dos parejas que no se cruzan nunca.',
    p: 'Los contrarios son fijos: **noch ↔ nicht mehr** y **schon ↔ noch nicht**. Con sustantivos: *noch kein Auto* (todavía no tengo) · *kein Auto mehr* (ya no tengo).',
    html: function () {
      function lado(c, h, s, L) { return '<div class="vs-lado"' + k(c) + '><h5 lang="de">' + h + '<small>' + s + '</small></h5><ul>' + L.map(function (x) { return '<li><span lang="de">' + de(x[0]) + '</span><span class="es">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>'; }
      return '<div class="vs-dos" style="--n:3">' + lado(C.dat, 'noch ↔ nicht mehr', 'sigue · ya terminó', [['Er schläft [noch].', 'Todavía duerme: sigue.'], ['Er schläft [nicht mehr].', 'Ya no duerme: terminó.'], ['Ich habe [kein] Auto [mehr].', 'Ya no tengo coche.']]) +
        lado(C.nom, 'schon ↔ noch nicht', 'ya pasó · aún no pasa', [['Er ist [schon] wach.', 'Ya está despierto.'], ['Er ist [noch nicht] wach.', 'Todavía no despierta.'], ['Ich habe [noch kein] Auto.', 'Todavía no tengo coche.']]) +
        lado(C.amb, 'erst · nur', 'tarde o poco · solo eso', [['Es ist [erst] sieben.', 'Apenas son las siete: es temprano.'], ['Der Kurs beginnt [erst] im März.', 'El curso empieza hasta marzo.'], ['Ich habe [nur] zehn Euro.', 'Solo tengo diez euros: es poco.']]) + '</div>';
    }
  };

  V['part-grado'] = {
    t: '¿Cuánto? De nada a demasiado', d: 'Die Wohnung ist ___ teuer. (El departamento es ___ caro.)',
    p: '**zu** no es «muy»: es **demasiado**, y casi siempre es una queja: *Die Wohnung ist zu teuer* (no la puedo pagar). Para «muy», **sehr**; al hablar, **echt** o **total**.',
    html: function () {
      var E = [['gar nicht', 'nada', C.gris], ['nicht so', 'no tan', '#94a3b8'], ['ein bisschen', 'un poco', C.das], ['ziemlich', 'bastante', C.dat], ['sehr', 'muy', C.nom], ['echt · total', 'súper (al hablar)', C.gen], ['zu', '¡demasiado!', C.akk]];
      return '<div class="vs-escala">' + E.map(function (e) { return '<div' + k(e[2]) + '><b lang="de">' + e[0] + '</b><span>' + e[1] + '</span></div>'; }).join('') + '</div>';
    }
  };

  V['part-aber-sondern'] = {
    t: '¿aber, sondern o doch?', d: 'Tres palabras para «pero / sino / que sí».',
    p: '**sondern** solo va después de una negación y la corrige (= *sino*). **doch** contesta «sí» a una pregunta negativa. Todo lo demás es **aber**.',
    html: function () {
      return arbol([{ q: '¿Corriges algo que negaste?', s: 'nicht… / kein… y lo cambias por otra cosa', r: 'sondern', ej: 'Ich trinke nicht Kaffee, [sondern] Tee.', c: C.dat },
        { q: '¿Contestas «sí» a una pregunta negativa?', s: 'Kommst du nicht mit? Hast du keine Zeit?', r: 'doch', ej: 'Kommst du nicht mit? — [Doch]!', c: C.gen },
        { q: 'Un contraste normal', si: 'entonces', r: 'aber', ej: 'Die Wohnung ist teuer, [aber] schön.', c: C.nom }]);
    }
  };

  /* ── Casos ── */
  V['caso-escena'] = {
    t: 'Quién hace, qué y a quién', d: 'Una sola frase con tres casos: der Vater gibt dem Kind den Ball.',
    p: 'Pregúntale al verbo: **Wer** da? → el Nominativ. **Was** da? → el Akkusativ. **Wem** lo da? → el Dativ. Y de quién es: **Wessen?** → el Genitiv: *der Ball des Kindes*.',
    html: function () {
      return tiras([{ k: 'Nominativ · Wer?', de: 'Der Vater', es: 'quien hace', c: C.nom }, { k: 'verbo', de: 'gibt', es: 'da', c: C.gris, v: 1 },
        { k: 'Dativ · Wem?', de: 'dem Kind', es: 'quien recibe', c: C.dat }, { k: 'Akkusativ · Wen? Was?', de: 'den Ball.', es: 'lo que se da', c: C.akk }], '') +
        '<div style="height:10px"></div>' +
        tiras([{ k: 'Nominativ', de: 'Das', es: 'eso', c: C.nom }, { k: 'verbo', de: 'ist', es: 'es', c: C.gris, v: 1 }, { k: 'Nominativ', de: 'der Ball', es: 'la pelota', c: C.nom }, { k: 'Genitiv · Wessen?', de: 'des Kindes.', es: 'del niño', c: C.gen }], '');
    }
  };

  /* ── El examen: comparar, dass y los modales en el tiempo (examen.html) ── */
  // Max y Tim como dos barras: Max en el color de su lado, Tim en gris. a y b, la altura de 0 a 1.
  function barras(a, b) {
    var y = function (h) { return 92 - Math.round(h * 70); };
    return '<svg viewBox="0 0 160 112" width="100%" height="112" aria-hidden="true" style="max-width:220px;display:block;margin:2px auto 4px">' +
      '<line x1="10" y1="92" x2="150" y2="92" style="stroke:var(--text3);stroke-width:1.5"/>' +
      '<rect x="38" y="' + y(a) + '" width="30" height="' + (92 - y(a)) + '" rx="6" style="fill:var(--k)"/>' +
      '<rect x="92" y="' + y(b) + '" width="30" height="' + (92 - y(b)) + '" rx="6" style="fill:var(--text3);opacity:.55"/>' +
      '<text x="53" y="107" text-anchor="middle" style="font:700 11px Inter,sans-serif;fill:var(--text)">Max</text>' +
      '<text x="107" y="107" text-anchor="middle" style="font:700 11px Inter,sans-serif;fill:var(--text)">Tim</text></svg>';
  }
  V['cmp-balanza'] = {
    t: '¿als o wie? Mira la altura', d: 'Max y Tim, tres veces. Si son distintos, comparativo + als; si son iguales, so … wie.',
    p: 'La regla del examen: **con -er → als** (*größer als, mehr als, lieber als*). **Sin -er → so … wie** (*so groß wie, nicht so groß wie*). Detrás, el mismo caso que lo comparado: *als **ich***, *wie **du***.',
    html: function () {
      function lado(c, h, s, a, b, L) {
        return '<div class="vs-lado"' + k(c) + '><h5>' + h + '<small>' + s + '</small></h5>' + barras(a, b) + '<ul>' +
          L.map(function (x) { return '<li><span lang="de" style="font-size:16px">' + de(x[0]) + '</span><span class="es">' + esc(x[1]) + '</span></li>'; }).join('') + '</ul></div>';
      }
      return '<div class="vs-dos" style="--n:3">' +
        lado(C.akk, 'Max es más alto', 'diferente → -er + als', 1, 0.62, [['Max ist [größer als] Tim.', 'Max es más alto que Tim.'], ['Tim ist [kleiner als] Max.', 'Tim es más bajo que Max.']]) +
        lado(C.nom, 'Son iguales', 'igual → so … wie', 0.8, 0.8, [['Max ist [so groß wie] Tim.', 'Max es tan alto como Tim.'], ['Max ist [genauso groß wie] Tim.', 'Max es igual de alto que Tim.']]) +
        lado(C.dat, 'Max es más bajo', 'no tanto → nicht so … wie', 0.55, 0.9, [['Max ist [nicht so groß wie] Tim.', 'Max no es tan alto como Tim.'], ['Max ist [kleiner als] Tim.', 'Max es más bajo que Tim.']]) + '</div>';
    }
  };

  V['dass-final'] = {
    t: 'dass manda el verbo al final', d: 'La misma idea sola y detrás de «Ich weiß, dass …»: el verbo conjugado se va a la última columna.',
    p: 'Tras **dass** (y weil, wenn, ob, als): coma, el sujeto pegado a la conjunción y el verbo **conjugado al final**. Con dos verbos, el conjugado es el último: *dass er kommen **kann***, *dass er gekommen **ist***. Si la frase con dass va primero, el otro verbo va justo después de la coma.',
    html: function () {
      return campos([['Frase sola', 'Er', 'kommt', 'heute zum Kurs.', ''], ['Con dass', 'k:…, dass', '', 'er heute zum Kurs', 'kommt.'],
        ['Con modal', 'k:…, dass', '', 'er heute zum Kurs', 'kommen kann.'], ['Perfekt', 'k:…, dass', '', 'er gestern zum Kurs', 'gekommen ist.'],
        ['Separable', 'k:…, dass', '', 'er heute', 'mitkommt.'], ['dass primero', 'k:Dass er kommt,', 'freut', 'mich.', '']],
        ['Posición 1', 'Verbo', 'En medio', 'Final']);
    }
  };

  V['modal-zeiten'] = {
    t: 'Un modal en cinco momentos', d: 'müssen en presente, en pasado, en Perfekt, en Konjunktiv II y detrás de dass.',
    p: 'Pasado **sin Umlaut** (*musste, konnte, durfte*); Konjunktiv II **con Umlaut** (*müsste, könnte, dürfte*). Una diéresis cambia «tuve que» por «tendría que». Y **möchte** no tiene pasado: *ich wollte*.',
    html: function () {
      return carriles([{ h: 'Presente', s: 'tengo que', c: C.nom, chips: ['ich muss', 'du musst', 'er muss'], ej: [['Ich {muss} heute lange [arbeiten].', 'Hoy tengo que trabajar mucho.']] },
        { h: 'Präteritum', s: 'tuve que · sin Umlaut', c: C.akk, chips: ['ich musste', 'ich konnte', 'ich durfte', 'ich wollte'], ej: [['Gestern {musste} ich lange [arbeiten].', 'Ayer tuve que trabajar mucho.']] },
        { h: 'Perfekt', s: 'dos infinitivos al final', c: C.amb, chips: ['habe … müssen', 'habe … können'], ej: [['Ich {habe} gestern lange [arbeiten müssen].', 'Ayer tuve que trabajar mucho.']] },
        { h: 'Konjunktiv II', s: 'tendría que · con Umlaut', c: C.gen, chips: ['ich müsste', 'ich könnte', 'ich sollte'], ej: [['Ich {müsste} mehr [schlafen].', 'Tendría que dormir más.']] },
        { h: 'Tras dass, weil…', s: 'el modal cierra la frase', c: C.dat, chips: ['…, dass ich … muss'], ej: [['Ich glaube, dass ich morgen [arbeiten] {muss}.', 'Creo que mañana tengo que trabajar.']] }]);
    }
  };

  window.ALEMAN_VISUAL = V;
})();
