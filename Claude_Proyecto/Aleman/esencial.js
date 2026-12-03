/* ══ esencial.js — las piezas de «Lo esencial» de cada tema ══
   Adán, 3-dic-2026: "lo de alemán lo fundamental llénalo de info más importante y si añades cosas didácticas o con
   imágenes, etc. sería mucho mejor". Las usan temas.js (las nueve páginas de gramática a fondo) y casos.html:

   ESENCIAL.ideas(P)          «Lo esencial»: las ideas que más vas a usar, numeradas, cada una con su ejemplo y su audio
   ESENCIAL.visuales([ids])   los dibujos de visuales.js (ALEMAN_VISUAL), con su título, de qué va y la regla al pie
   ESENCIAL.trucos(L)         «Para recordarlo»: [nombre, explicación, ejemplo en alemán]
   ESENCIAL.tuyas(L)          «Dilo de tu vida»: frases [alemán, español] para decir en voz alta; «Tapar el alemán»
                              deja solo el español para producirlas (recuperación activa, como pide el prompt de Alemán)
   ESENCIAL.galeria(P, g)     las palabras de una tabla de la pestaña con su foto real —las mismas del vocabulario,
                              ALEMAN_FOTOS de vocab-fotos.js— y un juego que tapa lo que hay que adivinar:
                              g = { lbl, p, tabla, palabra, es, modo: 'articulo' | 'formas' | 'par', formas: [cols], par, parEs, boton }

   En el alemán, [corchetes] = lo subrayado; en el español, **negritas** y *cursivas*. El audio es la voz alemana del
   navegador (speechSynthesis, de-DE); sin ella, el botón no aparece. */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function marca(s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>'); }
  function txt(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function limpio(s) { return String(s || '').replace(/[\[\]{}]/g, ''); }

  /* ── El audio ── */
  var VOZ = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  if (!VOZ) document.documentElement.classList.add('es-sin-voz');
  var ICONO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  function oir(de) { return '<button type="button" class="es-oir" title="Escuchar" aria-label="Escuchar en alemán" data-de="' + esc(limpio(de)) + '" onclick="ESENCIAL_oir(this)">' + ICONO + '</button>'; }
  window.ESENCIAL_oir = function (b) {
    if (!VOZ) return;
    try {
      var u = new SpeechSynthesisUtterance(b.getAttribute('data-de')); u.lang = 'de-DE'; u.rate = 0.9;
      var v = (speechSynthesis.getVoices() || []).filter(function (x) { return /^de([-_]|$)/i.test(x.lang); })[0]; if (v) u.voice = v;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* sin voz, sin audio */ }
  };

  /* ── Las ideas ── */
  function ideas(P) {
    var L = P.ideas || []; if (!L.length) return '';
    return '<section class="es-sec"><h3 class="es-t">Lo esencial <small>las ' + L.length + ' ideas que más vas a usar</small></h3><div class="es-ideas">' +
      L.map(function (x, i) {
        return '<article class="es-idea"><header><i>' + (i + 1) + '</i><div><b>' + esc(x.t) + '</b></div></header><p>' + txt(x.d) + '</p>' +
          (x.ej ? '<div class="es-ej"><span><span class="de" lang="de">' + marca(x.ej[0]) + '</span><span class="es">' + txt(x.ej[1]) + '</span></span>' + oir(x.ej[0]) + '</div>' : '') + '</article>';
      }).join('') + '</div></section>';
  }

  /* ── Los dibujos ── */
  function visuales(ids) {
    var V = window.ALEMAN_VISUAL || {};
    return (ids || []).map(function (id) {
      var v = V[id]; if (!v) return '';
      var cuerpo = ''; try { cuerpo = v.html(); } catch (e) { return ''; }
      return '<figure class="es-vis" data-vis="' + esc(id) + '"><h4>' + esc(v.t) + '</h4>' + (v.d ? '<p class="es-vis-d">' + txt(v.d) + '</p>' : '') +
        '<div class="vs">' + cuerpo + '</div>' + (v.p ? '<p class="es-vis-p">' + txt(v.p) + '</p>' : '') + '</figure>';
    }).join('');
  }

  /* ── Los trucos ── */
  function trucos(L) {
    if (!L || !L.length) return '';
    return '<section class="es-sec"><h3 class="es-t">Para recordarlo <small>trucos que funcionan</small></h3><div class="es-trucos">' + L.map(function (t) {
      return '<div class="es-truco"><small>Truco</small><b>' + esc(t[0]) + '</b><p>' + txt(t[1]) + '</p>' + (t[2] ? '<span class="de" lang="de">' + marca(t[2]) + '</span>' : '') + '</div>';
    }).join('') + '</div></section>';
  }

  /* ── Dilo de tu vida ── */
  function tuyas(L) {
    if (!L || !L.length) return '';
    return '<section class="es-sec"><h3 class="es-t">Dilo de tu vida <small>léelas en voz alta; después tapa el alemán y dilas tú desde el español</small>' +
      '<button type="button" class="es-btn" aria-pressed="false" onclick="ESENCIAL_tapar(this)">Tapar el alemán</button></h3>' +
      '<div class="es-tuyas" onclick="ESENCIAL_destapa(event)">' + L.map(function (x) {
        return '<div class="es-tuya"><span><span class="de" lang="de">' + marca(x[0]) + '</span><span class="es">' + txt(x[1]) + '</span></span>' + oir(x[0]) + '</div>';
      }).join('') + '</div></section>';
  }
  window.ESENCIAL_tapar = function (b) {
    var on = b.classList.toggle('on'), box = b.closest('.es-sec').querySelector('.es-tuyas');
    b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? 'Ver todo' : 'Tapar el alemán';
    box.classList.toggle('tapada', on); [].forEach.call(box.querySelectorAll('.ver'), function (x) { x.classList.remove('ver'); });
  };
  window.ESENCIAL_destapa = function (e) {
    if (e.target.closest('.es-oir')) return;
    var c = e.target.closest('.es-tuya'); if (c && c.closest('.tapada')) c.classList.toggle('ver');
  };

  /* ── Las galerías con foto ── */
  var IDX = null;
  function norm(s) { return String(s || '').replace(/[\[\]]/g, '').replace(/\(.*?\)/g, '').replace(/^\s*(der|die|das|sich)\s+/i, '').trim().toLowerCase(); }
  // Cada palabra del vocabulario con foto, por su forma sin artículo. Una entrada como «Gabel / das Messer / der Löffel»
  // vale para las tres; manda la que es la primera de su entrada y, si hay dos, la del tema que se prefiere.
  function indice() {
    if (IDX) return IDX; IDX = {};
    var F = typeof ALEMAN_FOTOS !== 'undefined' ? ALEMAN_FOTOS : null; if (!F) return IDX;
    Object.keys(F).forEach(function (cat) {
      Object.keys(F[cat]).forEach(function (de) {
        de.split('/').forEach(function (parte, i) { var n = norm(parte); if (n) (IDX[n] = IDX[n] || []).push({ cat: cat, f: F[cat][de], pos: i }); });
      });
    });
    return IDX;
  }
  function foto(w, prefer) {
    var L = indice()[norm(w)]; if (!L) return null;
    prefer = prefer || [];
    var rango = function (x) { var r = prefer.indexOf(x.cat); return (r < 0 ? 99 : r) * 10 + x.pos; };
    return L.slice().sort(function (a, b) { return rango(a) - rango(b); })[0];
  }
  function img(f, alt) {
    return '<img src="fotos-vocab/' + esc(f[0]) + '.webp" alt="' + esc(alt) + '" loading="lazy" decoding="async" width="320" height="320" title="Foto: ' +
      esc([f[1], f[2], f[3]].filter(Boolean).join(' · ')) + '">';
  }
  var GEN = { der: 'var(--es-der)', die: 'var(--es-die)', das: 'var(--es-das)' };
  function galeria(P, g) {
    var t = (P.tablas || [])[g.tabla || 0]; if (!t) return '';
    var col = g.palabra || 0, n = 0, filas = t.filas.filter(function (f) { return typeof f !== 'string'; });
    // Una foto que sirve a varias palabras (la de «Gabel / das Messer / der Löffel») va una sola vez: con la palabra para
    // la que se eligió, la primera de su entrada.
    var hallada = filas.map(function (f) { return foto(f[col], g.prefer); }), mejor = {};
    hallada.forEach(function (h, i) { if (h && (!(h.f[0] in mejor) || h.pos < hallada[mejor[h.f[0]]].pos)) mejor[h.f[0]] = i; });
    var cards = filas.map(function (f, i) {
      var w = f[col], h = hallada[i]; if (!h || mejor[h.f[0]] !== i) return '';
      var fo = h.f; n++;
      if (g.modo === 'articulo') {
        var m = String(w).match(/^(der|die|das)\s+(.+)$/); if (!m) return '';
        return '<div class="es-gi" style="--g:' + GEN[m[1]] + '">' + img(fo, w) + '<div><span class="w" lang="de"><i class="tap">' + m[1] + '</i> ' + esc(m[2]) + '</span>' +
          (g.es != null ? '<span class="s">' + esc(f[g.es]) + '</span>' : '') + (g.plural != null && f[g.plural] && f[g.plural] !== '—' ? '<span class="x" lang="de">' + esc(f[g.plural]) + '</span>' : '') + '</div></div>';
      }
      if (g.modo === 'par') {
        return '<div class="es-gi">' + img(fo, w) + '<div><span class="w" lang="de">' + esc(w) + ' ↔ <span class="tap">' + esc(f[g.par]) + '</span></span>' +
          '<span class="s">' + esc(f[g.es]) + ' ↔ ' + esc(f[g.parEs]) + '</span></div></div>';
      }
      return '<div class="es-gi">' + img(fo, w) + '<div><span class="w" lang="de">' + esc(w) + '</span>' + (g.es != null ? '<span class="s">' + esc(f[g.es]) + '</span>' : '') +
        '<span class="x tap" lang="de">' + (g.formas || []).map(function (j) { return esc(f[j]); }).join(' · ') + '</span></div></div>';
    }).join('');
    if (!n) return '';
    return '<section class="es-sec"><h3 class="es-t">' + esc(g.lbl) + (g.p ? '<small>' + txt(g.p) + '</small>' : '') + '<span class="es-gal-cuenta">' + n + ' con foto</span>' +
      '<button type="button" class="es-btn" aria-pressed="false" data-txt="' + esc(g.boton || 'Jugar') + '" onclick="ESENCIAL_juego(this)">' + esc(g.boton || 'Jugar') + '</button></h3>' +
      '<div class="es-gal" onclick="ESENCIAL_gtap(event)">' + cards + '</div></section>';
  }
  window.ESENCIAL_juego = function (b) {
    var on = b.classList.toggle('on'), gal = b.closest('.es-sec').querySelector('.es-gal');
    b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = on ? 'Ver todo' : b.getAttribute('data-txt');
    gal.classList.toggle('juego', on); [].forEach.call(gal.querySelectorAll('.ver'), function (x) { x.classList.remove('ver'); });
  };
  window.ESENCIAL_gtap = function (e) { var c = e.target.closest('.es-gi'); if (c && c.closest('.juego')) c.classList.toggle('ver'); };

  window.ESENCIAL = { ideas: ideas, visuales: visuales, trucos: trucos, tuyas: tuyas, galeria: galeria, foto: function (w, p) { var h = foto(w, p); return h && h.f; }, txt: txt };
})();
