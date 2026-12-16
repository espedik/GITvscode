/* ══ oscuro.js — el modo oscuro de las lecciones, casos.html y los temas a fondo dentro de la ventana del Dashboard ══

   Mi Día abre la lección y los casos en un iframe (Alemán de hoy). Si el Dashboard va en oscuro, la página
   también: leccion.js lee el tema del Dashboard (`coach-theme` en localStorage, el mismo que comparten Coach y
   Finanzas) y, solo entonces, carga este archivo. Abierta sola, la página sigue en claro.

   No hay un segundo diseño escrito a mano: el oscuro se DERIVA del claro, color por color, según el papel que
   hace cada uno —
     · fondo  → oscuro, y más claro cuanto más se separaba del papel: una tarjeta o un recuadro de color quedan
                por encima del fondo, igual que en claro; los botones de acento se quedan como están.
     · texto  → claro, subiendo la luz hasta 4.5:1 sobre la tarjeta; los grises conservan su jerarquía.
     · borde  → un trazo claro y tenue; sombra → negra y más densa.
   Una regla que deja un fondo claro (un botón amarillo) mantiene su letra oscura, y uno negro con letra blanca
   (`background:var(--black)`) pasa a gris levantado.

   Cada hoja recibe una CAPA: las mismas reglas con solo sus declaraciones de color, convertidas, puesta justo
   detrás de su hoja. Así la cascada es la misma que en claro. Los <style> de cada página y sus atributos
   `style` se convierten aquí mismo; styles.css, k10.css, partizip.css, temas.css y esencial.css no se pueden leer desde file:// —el
   navegador lo bloquea—, así que sus capas van calculadas en HOJAS, abajo. `node Aleman/oscuro.js` las
   recalcula; el verificador (control 28) avisa si alguna se quedó atrás de su hoja.
   ══════════════════════════════════════════════════════════════════════════════════════════ */
(function (raiz) {
  'use strict';

  /* ── El color ── */
  function lee(s) {
    s = s.trim().toLowerCase();
    if (s === 'white') return { r: 255, g: 255, b: 255, a: 1 };
    if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 };
    var m;
    if (s.charAt(0) === '#') {
      var h = s.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split('').map(function (c) { return c + c; }).join('');
      if (h.length !== 6 && h.length !== 8) return null;
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16),
        a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
    }
    if ((m = /^rgba?\(([^)]*)\)$/.exec(s))) {
      var p = m[1].replace('/', ' ').split(/[\s,]+/).filter(Boolean);
      if (p.length < 3) return null;
      var n = function (x) { return /%$/.test(x) ? parseFloat(x) * 2.55 : parseFloat(x); };
      var al = p[3] === undefined ? 1 : /%$/.test(p[3]) ? parseFloat(p[3]) / 100 : parseFloat(p[3]);
      return { r: n(p[0]), g: n(p[1]), b: n(p[2]), a: al };
    }
    return null;
  }
  function escribe(c) {
    var r = Math.round(c.r), g = Math.round(c.g), b = Math.round(c.b);
    if (c.a < 1) return 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.round(c.a * 1000) / 1000) + ')';
    return '#' + [r, g, b].map(function (x) { return ('0' + Math.max(0, Math.min(255, x)).toString(16)).slice(-2); }).join('');
  }
  function hsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0;
    if (mx !== mn) {
      var d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h /= 6;
    }
    return { h: h, s: s, l: l, a: c.a };
  }
  function rgb(x) {
    var h = x.h, s = x.s, l = Math.max(0, Math.min(1, x.l));
    if (!s) return { r: l * 255, g: l * 255, b: l * 255, a: x.a };
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function f(t) { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
    return { r: f(h + 1 / 3) * 255, g: f(h) * 255, b: f(h - 1 / 3) * 255, a: x.a };
  }
  function luz(c) {
    function u(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * u(c.r) + 0.7152 * u(c.g) + 0.0722 * u(c.b);
  }
  function contraste(a, b) { var x = luz(a), y = luz(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

  var PAPEL = 0.955;                       // la luz del fondo claro de la app (--bg, #f5f4f0)
  // El texto se mide contra un gris algo más claro que la tarjeta (#232323): así aguanta también sobre los recuadros
  // teñidos. Medido contra la tarjeta, 1,744 textos de las lecciones quedaban por debajo de 4.5:1 sobre su fondo real.
  var TARJETA = rgb({ h: 0, s: 0, l: 0.22, a: 1 });
  var TINTA = '#18181b';                   // la letra sobre lo que se queda claro

  function texto(c, meta) {
    if (!c || c.a === 0) return c;
    var x = hsl(c), gris = x.s < 0.12 || (x.l < 0.08 || x.l > 0.97);
    if (gris) {
      if (x.l >= 0.94) return c;                                    // blanco: va sobre un acento
      x.l = x.l < 0.5 ? 1 - x.l * 0.85 : Math.max(0.52, 1.12 - x.l); // los grises invierten su jerarquía
      x.s = 0;
      return rgb(x);
    }
    // Un color se aclara mezclándolo con blanco, no subiéndole la luz: el rojo #CC0000 sube a #e88a8a, no a #ff0f0f.
    var y = { r: c.r, g: c.g, b: c.b, a: c.a }, k = 0;
    while (contraste(y, TARJETA) < (meta || 4.5) && k < 0.9) {
      k += 0.02;
      y = { r: c.r + (255 - c.r) * k, g: c.g + (255 - c.g) * k, b: c.b + (255 - c.b) * k, a: c.a };
    }
    return y;
  }
  function fondo(c) {
    if (!c || c.a === 0) return c;
    var x = hsl(c), gris = x.s < 0.12;
    if (c.a < 1) {
      if (gris && x.l < 0.5) return c.a >= 0.3 ? c : { r: 255, g: 255, b: 255, a: Math.min(0.4, Math.max(0.03, c.a * 1.15)) };
      if (!gris && x.l < 0.85) { var t = texto({ r: c.r, g: c.g, b: c.b, a: 1 }, 3); t.a = Math.min(0.4, c.a * 1.4); return t; }
    }
    if (x.l >= 0.6) { x.l = Math.min(0.2, 0.095 + Math.abs(x.l - PAPEL) * 0.9); x.s *= x.s < 0.3 ? 0.35 : 0.6; }
    else if (x.l < 0.3) x.l = 0.2 + x.l * 0.5;                      // lo negro con letra blanca: gris levantado
    return rgb(x);
  }
  function borde(c) {
    if (!c || c.a === 0) return c;
    var x = hsl(c), gris = x.s < 0.12;
    if (c.a < 1) {
      if (gris) return x.l < 0.5 ? { r: 255, g: 255, b: 255, a: Math.min(0.5, Math.max(0.07, c.a * 1.2)) }
        : { r: 255, g: 255, b: 255, a: c.a * 0.15 };
      if (x.l < 0.85) { var t = texto({ r: c.r, g: c.g, b: c.b, a: 1 }, 3); t.a = c.a; return t; }
      x.l = 0.3; x.s *= 0.6; return rgb(x);
    }
    if (gris) { x.l = x.l >= 0.6 ? 0.2 + (1 - x.l) * 0.6 : Math.max(0.55, 1 - x.l); return rgb(x); }
    if (x.l >= 0.7) { x.l = 0.3; x.s *= 0.6; return rgb(x); }
    return texto(c, 3);
  }
  function sombra(c) {
    if (!c || c.a === 0) return c;
    var x = hsl(c);
    if (x.s < 0.2) {
      if (x.l < 0.5) return { r: 0, g: 0, b: 0, a: Math.min(0.6, c.a * 2.2 + 0.08) };
      return c.a >= 0.9 ? fondo(c) : { r: 255, g: 255, b: 255, a: c.a * 0.06 };
    }
    return borde(c);
  }
  var MAPA = { fondo: fondo, texto: texto, borde: borde, sombra: sombra };

  // white y black solo como palabra suelta: dentro de var(--black) no son un color.
  var LITERAL = /#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|(?<![\w-])(?:white|black)(?![\w-])/g;
  function colores(valor, papel) {
    var f = MAPA[papel];
    return valor.split(/(url\([^)]*\))/).map(function (trozo, i) {
      if (i % 2) return trozo;
      return trozo.replace(LITERAL, function (m) { var c = lee(m); return c ? escribe(f(c)) : m; });
    }).join('');
  }
  function oscuroDe(valor, papel) { var c = lee(valor); return c ? escribe(MAPA[papel](c)) : null; }

  /* ── El papel de cada propiedad ── */
  var P_TEXTO = /^(color|-webkit-text-fill-color|caret-color|text-decoration(-color)?|text-emphasis-color|fill|stroke|accent-color|stop-color|-webkit-text-stroke(-color)?)$/;
  var P_FONDO = /^background(-color|-image)?$/;
  var P_BORDE = /^(border|outline|column-rule)(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?$|^scrollbar-color$/;
  var P_SOMBRA = /^(box-shadow|text-shadow)$/;
  function papelDe(prop) {
    if (P_TEXTO.test(prop)) return 'texto';
    if (P_FONDO.test(prop)) return 'fondo';
    if (P_BORDE.test(prop)) return 'borde';
    if (P_SOMBRA.test(prop)) return 'sombra';
    return null;
  }
  // Una variable toma el papel en que más se usa; usada a la vez de texto y de fondo, va para los dos (4:1).
  function papelesDe(textos) {
    var cuenta = {}, re = /([a-z-]+)\s*:[^;{}]*?var\(\s*(--[\w-]+)/g, m;
    textos.forEach(function (t) {
      re.lastIndex = 0;
      while ((m = re.exec(t))) {
        var p = papelDe(m[1]); if (!p) continue;
        var c = cuenta[m[2]] || (cuenta[m[2]] = { texto: 0, fondo: 0, borde: 0, sombra: 0 });
        c[p]++;
      }
    });
    var out = {};
    Object.keys(cuenta).forEach(function (v) {
      var c = cuenta[v], tot = c.texto + c.fondo + c.borde + c.sombra;
      var mayor = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0];
      out[v] = c.texto / tot >= 0.1 && c.fondo / tot >= 0.1 && c.fondo < c.texto ? 'ambos' : mayor;
    });
    return out;
  }
  function papelVar(nombre, papeles) {
    if (/shadow|sombra/.test(nombre)) return 'sombra';
    if (papeles[nombre]) return papeles[nombre];
    if (/bg|fondo|surface|soft/.test(nombre)) return 'fondo';
    if (/border|borde|line/.test(nombre)) return 'borde';
    if (/text|txt|ink/.test(nombre)) return 'texto';
    return 'ambos';
  }

  /* ── El CSS: reglas, @media y @keyframes, sin depender del navegador (corre también en Node) ── */
  function sinComentarios(t) { return t.replace(/\/\*[\s\S]*?\*\//g, ''); }
  function cierre(t, i) {               // i apunta a '{'; devuelve la posición de su '}'
    var n = 0, q = null;
    for (; i < t.length; i++) {
      var ch = t.charAt(i);
      if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") q = ch;
      else if (ch === '{') n++;
      else if (ch === '}' && --n === 0) return i;
    }
    return t.length;
  }
  function bloques(t) {
    var out = [], i = 0;
    while (i < t.length) {
      var a = t.indexOf('{', i), sc = t.indexOf(';', i);
      if (a < 0) break;
      var cab = t.slice(i, a).trim();
      if (cab.charAt(0) === '@' && sc >= 0 && sc < a) { i = sc + 1; continue; }   // @import, @charset
      if (cab.charAt(0) !== '@') cab = cab.replace(/^[\s\S]*;/, '').trim();
      var z = cierre(t, a), cuerpo = t.slice(a + 1, z);
      if (cab.charAt(0) === '@') {
        if (/^@(media|supports|container|layer)\b/.test(cab)) out.push({ at: cab, hijos: bloques(cuerpo) });
        else if (/keyframes\b/.test(cab)) out.push({ at: cab, cuadros: bloques(cuerpo) });
      } else out.push({ sel: cab, decl: declaraciones(cuerpo) });
      i = z + 1;
    }
    return out;
  }
  function declaraciones(cuerpo) {
    var out = [], n = 0, q = null, ini = 0;
    for (var i = 0; i <= cuerpo.length; i++) {
      var ch = cuerpo.charAt(i);
      if (q) { if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") q = ch;
      else if (ch === '(') n++;
      else if (ch === ')') n--;
      else if ((ch === ';' && !n) || i === cuerpo.length) {
        var d = cuerpo.slice(ini, i), k = d.indexOf(':');
        if (k > 0) out.push({ prop: d.slice(0, k).trim().toLowerCase(), val: d.slice(k + 1).trim() });
        ini = i + 1;
      }
    }
    return out;
  }

  /* Cada var(…) de un valor, con su paréntesis completo (el respaldo puede llevar otro var). */
  function conVars(v, f) {
    var out = '', i = 0, k;
    while ((k = v.indexOf('var(', i)) >= 0) {
      var n = 0, z = k + 3;
      for (; z < v.length; z++) { if (v.charAt(z) === '(') n++; else if (v.charAt(z) === ')' && --n === 0) break; }
      var todo = v.slice(k, z + 1), nombre = (/^var\(\s*(--[\w-]+)/.exec(todo) || [])[1];
      out += v.slice(i, k) + (nombre ? f(nombre, todo) : todo);
      i = z + 1;
    }
    return out + v.slice(i);
  }
  // Una variable que no es de fondo lleva un GEMELO para cuando se usa de fondo: --c (el color de cada caso en
  // casos.html) es letra en un título y fondo en su pestaña; con un solo valor uno de los dos quedaba sin contraste.
  var GEMELO = '--fondo';
  function conGemelo(papel) { return papel !== 'fondo' && papel !== 'sombra'; }

  /* Una regla: sus declaraciones de color convertidas, en orden, cada una con el índice de la original. */
  function regla(decl, ctx) {
    var clip = decl.some(function (d) {
      return (/background-clip$/.test(d.prop) && /text/.test(d.val)) || (d.prop === '-webkit-text-fill-color' && /transparent/.test(d.val));
    });
    function papel(d) {
      if (d.prop.slice(0, 2) === '--') { var r = papelVar(d.prop, ctx.papeles); return r === 'ambos' ? 'texto' : r; }
      var p = papelDe(d.prop);
      return p === 'fondo' && clip ? 'texto' : p;
    }
    // Una variable global usada en un papel que no es el suyo (var(--red) de fondo, var(--black) de botón) se
    // resuelve aquí con este papel, desde su valor en claro; una que no se conoce, de fondo, toma su gemelo.
    function valor(v, p) {
      v = conVars(v, function (n, todo) {
        var tk = ctx.tokens[n];
        if (tk) return tk[1] === p || (tk[1] === 'ambos' && p !== 'fondo') ? todo : (oscuroDe(tk[0], p) || todo);
        if (p === 'fondo' && conGemelo(papelVar(n, ctx.papeles))) return 'var(' + n + GEMELO + ',' + todo + ')';
        return todo;
      });
      return colores(v, p);
    }
    var out = [], fondoClaro = false, fuente = null;
    decl.forEach(function (d, i) {
      var p = papel(d);
      if (!p) return;
      if (d.prop.slice(0, 2) === '--') {
        out.push({ i: i, prop: d.prop, val: colores(d.val, p), orig: d.val });
        if (conGemelo(p) && (d.val.search(LITERAL) >= 0 || /var\(/.test(d.val))) out.push({ i: i, prop: d.prop + GEMELO, val: valor(d.val, 'fondo'), orig: d.val });
        return;
      }
      var v = valor(d.val, p);
      if ((d.prop === 'background' || d.prop === 'background-color') && !clip) {
        var c = lee(v.replace(/\s*!important$/, ''));
        if (c && c.a > 0.8 && luz(c) > 0.25) fondoClaro = true;
        fuente = d.val;
      }
      out.push({ i: i, prop: d.prop, val: v, orig: d.val });
    });
    // Lo que se queda claro conserva su letra oscura; el borde igual a su fondo lo sigue.
    out.forEach(function (o) {
      if (o.prop === 'color' && fondoClaro) {
        var oc = lee(o.orig.replace(/\s*!important$/, '').replace(/^var\(\s*(--[\w-]+)\s*\)$/, function (m, n) { return ctx.tokens[n] ? ctx.tokens[n][0] : m; }));
        o.val = oc && luz(oc) > 0.5 ? TINTA : (oc ? escribe(oc) : o.orig);
      }
      if (fuente && /^border(-[a-z]+)?-color$/.test(o.prop) && o.orig === fuente) {
        var f = out.filter(function (x) { return x.prop === 'background' || x.prop === 'background-color'; })[0];
        if (f) o.val = f.val;
      }
    });
    // Van todas, cambien o no: así cada declaración de color de la hoja queda tapada por su copia, en orden.
    return out;
  }
  function capaDe(nodos, ctx) {
    var out = [];
    nodos.forEach(function (n) {
      if (n.sel) {
        if (/^@font-face/.test(n.sel)) return;
        var d = regla(n.decl, ctx);
        if (d.length) out.push(n.sel + '{' + d.map(function (o) { return o.prop + ':' + o.val; }).join(';') + '}');
      } else if (n.hijos) {
        var h = capaDe(n.hijos, ctx);
        if (h) out.push(n.at + '{' + h + '}');
      } else if (n.cuadros) {
        // Un @keyframes se reemplaza entero (el último gana): va completo, con sus colores convertidos.
        var hay = false, k = n.cuadros.map(function (q) {
          return q.sel + '{' + q.decl.map(function (d) {
            var p = papelDe(d.prop); if (p) { hay = true; return d.prop + ':' + colores(d.val, p); }
            return d.prop + ':' + d.val;
          }).join(';') + '}';
        }).join('');
        if (hay) out.push(n.at + '{' + k + '}');
      }
    });
    return out.join('\n');
  }
  // Las variables con color definidas en :root: su valor en claro y su papel.
  function tokensDe(nodos, papeles, out) {
    out = out || {};
    nodos.forEach(function (n) {
      if (n.hijos) return;
      if (n.sel && /^(:root|html)$/.test(n.sel)) n.decl.forEach(function (d) {
        if (d.prop.slice(0, 2) === '--' && lee(d.val)) out[d.prop] = [d.val, papelVar(d.prop, papeles)];
      });
    });
    return out;
  }
  function contexto(textos, tokens) {
    var papeles = papelesDe(textos), tk = {};
    Object.keys(TOKENS).forEach(function (k) { tk[k] = TOKENS[k]; });
    Object.keys(tokens || {}).forEach(function (k) { tk[k] = tokens[k]; });
    return { papeles: papeles, tokens: tk };
  }
  function capa(css, ctx) {
    var nodos = bloques(sinComentarios(css));
    ctx = ctx || contexto([css]);
    tokensDe(nodos, ctx.papeles, ctx.tokens);
    return capaDe(nodos, ctx);
  }
  function estilo(attr, ctx) {
    var d = declaraciones(attr);
    if (!d.some(function (x) { return papelDe(x.prop) || x.prop.slice(0, 2) === '--'; })) return attr;
    var conv = regla(d, ctx);
    return d.map(function (x, i) {
      var c = conv.filter(function (o) { return o.i === i; });
      return c.length ? c.map(function (o) { return o.prop + ':' + o.val; }).join(';') : x.prop + ':' + x.val;
    }).join(';');
  }

  /* ── HOJAS: generado por `node Aleman/oscuro.js` desde styles.css, k10.css, partizip.css, temas.css y esencial.css. No se edita a mano. ── */
  var TOKENS = {"--black":["#1a1a1a","texto"],"--red":["#CC0000","texto"],"--red-dark":["#aa0000","texto"],"--gold":["#D4A000","ambos"],"--gold-dark":["#b08800","texto"],"--bg":["#f5f4f0","fondo"],"--surface":["#ffffff","fondo"],"--surface2":["#eeece8","fondo"],"--border":["rgba(0,0,0,.09)","borde"],"--text":["#1a1a1a","texto"],"--text2":["#555","texto"],"--text3":["#999","texto"],"--pz-i":["#1668c7","ambos"],"--pz-i-bg":["rgba(22,104,199,.08)","fondo"],"--pz-ii":["#d97400","ambos"],"--pz-ii-bg":["rgba(217,116,0,.10)","fondo"],"--tm":["#CC0000","texto"],"--es-amb":["#b45309","texto"],"--es-nom":["#2563eb","texto"],"--es-akk":["#dc2626","ambos"],"--es-dat":["#059669","texto"],"--es-gen":["#7c3aed","texto"],"--es-der":["#3b82f6","ambos"],"--es-die":["#ec4899","ambos"],"--es-das":["#10b981","ambos"],"--es-pl":["#f97316","ambos"]};
  var HOJAS = {
    "styles.css": ":root{--black:#e9e9e9;--black--fondo:#404040;--red:#e88a8a;--red--fondo:#cc0000;--red-dark:#da8f8f;--red-dark--fondo:#aa0000;--gold:#d4a000;--gold--fondo:#d4a000;--gold-dark:#be9d2e;--gold-dark--fondo:#b08800;--bg:#1b1a17;--surface:#232323;--surface2:#22201e;--border:rgba(255,255,255,0.108);--border--fondo:rgba(255,255,255,0.104);--text:#e9e9e9;--text--fondo:#404040;--text2:#b7b7b7;--text2--fondo:#555555;--text3:#858585;--text3--fondo:#333333;--r:14px;--rs:9px;--shadow:0 2px 12px rgba(0,0,0,0.234);--shadow-md:0 4px 24px rgba(0,0,0,0.3)}\nbody{background:var(--bg);color:var(--text)}\n::-webkit-scrollbar-track{background:transparent}\n::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.173)}\n.nav{background:rgba(27,26,23,0.95);border-bottom:1px solid rgba(255,255,255,0.096);box-shadow:0 1px 8px rgba(0,0,0,0.212)}\n.nav-logo{background:linear-gradient(90deg,var(--red),var(--gold-dark));-webkit-text-fill-color:transparent;text-decoration:none}\n.nav-link{text-decoration:none;color:var(--text2)}\n.nav-link:hover{color:var(--red);background:rgba(221,87,87,0.084)}\n.nav-link.active{background:rgba(221,87,87,0.112);color:var(--red);border:1px solid rgba(221,87,87,0.18)}\n.nav-back{text-decoration:none;color:var(--text2);border:1px solid var(--border);background:var(--surface)}\n.nav-back:hover{color:var(--red);border-color:rgba(221,87,87,0.25);background:#232323}\n.hero::before{background:radial-gradient(ellipse 70% 60% at 50% 0%,rgba(221,87,87,0.084) 0%,transparent 70%),radial-gradient(ellipse 50% 40% at 80% 100%,rgba(212,160,0,0.098) 0%,transparent 60%)}\n.flag-black{background:#404040}\n.flag-red{background:#cc0000}\n.flag-gold{background:#ffce00}\n.hero-tag{background:rgba(221,87,87,0.112);color:var(--red);border:1px solid rgba(221,87,87,0.2)}\n.hero h1{color:var(--black)}\n.hero h1 span{background:linear-gradient(90deg,var(--red),var(--gold-dark));-webkit-text-fill-color:transparent}\n.hero p{color:var(--text2)}\n.hero-stat-n{color:var(--red)}\n.hero-stat-l{color:var(--text3)}\n.sh-badge.a1{background:rgba(212,160,0,0.168);color:var(--gold-dark);border:1px solid rgba(212,160,0,0.25)}\n.sh-badge.a2{background:rgba(221,87,87,0.112);color:var(--red);border:1px solid rgba(221,87,87,0.18)}\n.sh h2{color:var(--text)}\n.sh-line{background:rgba(35,35,35,0.104)}\n.topic-card{background:var(--surface);border:1px solid var(--border);text-decoration:none;color:var(--text);box-shadow:var(--shadow)}\n.topic-card.a1::before{background:linear-gradient(135deg,rgba(212,160,0,0.084),transparent)}\n.topic-card.a2::before{background:linear-gradient(135deg,rgba(221,87,87,0.07),transparent)}\n.topic-card:hover{border-color:rgba(221,87,87,0.2);box-shadow:var(--shadow-md)}\n.topic-num{color:var(--text3)}\n.topic-title{color:var(--text)}\n.topic-sub{color:var(--text2)}\n.topic-tag{background:rgba(255,255,255,0.057);color:var(--text2)}\n.topic-arrow{color:var(--red)}\n.topic-hero{border-bottom:1px solid var(--border);background:linear-gradient(180deg,rgba(221,87,87,0.042) 0%,transparent 100%)}\n.topic-hero-tag{color:var(--red)}\n.topic-hero h1{color:var(--black)}\n.topic-hero h1 em{color:var(--red)}\n.topic-hero-desc{color:var(--text2)}\n.meta-pill{background:var(--surface);border:1px solid var(--border);color:var(--text2);box-shadow:var(--shadow)}\n.card{background:var(--surface);border:1px solid var(--border);box-shadow:var(--shadow)}\n.card-gold{border-color:rgba(212,160,0,0.25);background:linear-gradient(135deg,rgba(212,160,0,0.07),var(--surface))}\n.card-red{border-color:rgba(221,87,87,0.15);background:linear-gradient(135deg,rgba(221,87,87,0.056),var(--surface))}\n.card h3{color:var(--text2)}\n.rule-box{background:rgba(255,255,255,0.034);border:1.5px solid rgba(212,160,0,0.3);color:var(--text)}\n.rule-box strong{color:var(--red)}\n.vocab-table th{color:var(--red);border-bottom:1px solid rgba(221,87,87,0.15)}\n.vocab-table td{border-bottom:1px solid var(--border);color:var(--text)}\n.vocab-table tr:last-child td{border-bottom:none}\n.vocab-table tbody tr:hover td{background:rgba(221,87,87,0.042)}\n.vocab-de{color:var(--black)}\n.vocab-es{color:var(--text2)}\n.vocab-ex{color:var(--text3)}\n.example{background:rgba(255,255,255,0.034);border-left:3px solid #b08800}\n.example-de{color:var(--black)}\n.example-es{color:var(--text2)}\n.exercise{background:var(--surface2);border:1px solid var(--border)}\n.exercise-num{color:var(--red)}\n.exercise-q{color:var(--text)}\n.exercise-blank{background:rgba(255,255,255,0.173)}\n.exercise-hint{color:var(--text3)}\n.placeholder{border:1.5px dashed rgba(255,255,255,0.144);color:var(--text3);background:rgba(255,255,255,0.03)}\n.prog-label{color:var(--text2)}\n.prog-bar{background:rgba(255,255,255,0.092)}\n.prog-fill{background:linear-gradient(90deg,#cc0000,#b08800)}\n.page-nav{border-top:1px solid var(--border);background:var(--surface2)}\n.page-nav-btn{border:1px solid var(--border);background:var(--surface);text-decoration:none;color:var(--text);box-shadow:var(--shadow)}\n.page-nav-btn:hover{border-color:rgba(221,87,87,0.25);background:#232323;box-shadow:var(--shadow-md)}\n.page-nav-dir{color:var(--text3)}\n.page-nav-title{color:var(--text)}\n.footer{border-top:1px solid var(--border);background:var(--surface)}\n.footer p{color:var(--text3)}\n.motivation{background:linear-gradient(135deg,rgba(221,87,87,0.07),rgba(212,160,0,0.098));border:1px solid rgba(212,160,0,0.2);box-shadow:var(--shadow)}\n.motivation-quote{color:var(--black)}\n.motivation-attr{color:var(--text2)}\n.progress-overview{background:var(--surface);border:1px solid var(--border);box-shadow:var(--shadow)}\n.progress-overview h3{color:var(--text2)}\n.dialog-box{background:var(--surface2);border:1px solid var(--border)}\n.dialog-speaker{color:var(--red)}\n.dialog-de{color:var(--black)}\n.dialog-es{color:var(--text2)}\n.fc-progress{color:var(--text3)}\n.fc-card{outline:none}\n.fc-face{box-shadow:var(--shadow-md)}\n.fc-front{background:linear-gradient(135deg,var(--surface),var(--surface2));border:1.5px solid var(--border)}\n.fc-back{background:linear-gradient(135deg,#cc0000,#b08800);color:#ffffff}\n.fc-card:focus-visible .fc-face{box-shadow:0 0 0 3px rgba(221,87,87,0.35),var(--shadow-md)}\n.fc-art{color:var(--red)}\n.fc-de{color:var(--black)}\n.fc-hint{color:var(--text3)}\n.fc-btn{border:1.5px solid var(--border);background:var(--surface);color:var(--text2);box-shadow:var(--shadow)}\n.fc-btn:hover{border-color:rgba(221,87,87,0.3);color:var(--red)}\n.fc-shuffle{background:#404040;color:#ffffff;border-color:#404040}\n.fc-shuffle:hover{color:#ffffff}\n.phrase-item{background:var(--surface2);border:1px solid var(--border)}\n.phrase-situation{color:var(--gold-dark)}\n.phrase-de{color:var(--black)}\n.phrase-es{color:var(--text2)}\n.section-label{color:var(--text3);border-bottom:1px solid var(--border)}\n.nav.ini-barra{background:rgba(35,32,23,0.96);border-bottom:1px solid #545045;box-shadow:none}\n.ini-marca{color:var(--black);text-decoration:none}\n.ini-bandera i:nth-child(1){background:#404040}\n.ini-bandera i:nth-child(2){background:#cc0000}\n.ini-bandera i:nth-child(3){background:#e8b500}\n.ini-nav a{color:#bcbcbc;text-decoration:none}\n.ini-nav a:hover{color:var(--black);background:#23211e}\n.ini-nav a.on{background:#535353;color:#ffffff}\n.ini-dash{border:1px solid #534f46;background:#232323;color:var(--black);text-decoration:none}\n.ini-dash:hover{border-color:#434343}\n.lec-foto img{box-shadow:var(--shadow-md);background:var(--surface2)}\n.lec-foto figcaption{color:var(--text3)}\n.lec-indice{background:var(--surface);border:1px solid var(--border);box-shadow:var(--shadow)}\n.lec-indice-t{color:var(--text2)}\n.lec-indice li a{color:var(--text);text-decoration:none;border-bottom:1px solid var(--border)}\n.lec-indice li a::before{color:var(--red)}\n.lec-indice li a:hover{color:var(--red)}\n.lec-indice-p{background:#535353;color:#ffffff;text-decoration:none}\n.lec-indice-p:hover{background:#cc0000}\n.lec-practica-cab h2{color:var(--text2)}\n.lec-chips a{border:1px solid var(--border);background:var(--surface);color:var(--text2);text-decoration:none}\n.lec-chips a:hover{border-color:rgba(221,87,87,0.35);color:var(--red)}\n@media(min-width:1280px){.lec-practica{background:#242320;border:1px solid var(--border)}\n.lec-practica-cab{background:#242320;border-bottom:1px solid var(--border)}}",
    "k10.css": ".k10-slot{background:var(--surface);border:1px solid var(--border)}\n.k10-slot-lbl{color:#949494}\n.k10-slot-w{color:var(--black)}\n.k10-aux{border-color:#dd5757;background:rgba(221,87,87,0.07)}\n.k10-aux .k10-slot-w{color:var(--red)}\n.k10-part{border-color:var(--gold);background:rgba(212,160,0,0.126)}\n.k10-part .k10-slot-w{color:var(--gold-dark)}\n.k10-plus{color:#858585}\n.k10-trad{color:#a8a8a8}\n.k10-hl{background:rgba(212,160,0,0.4)}\n.k10-mini{color:#9a9a9a}\n.k10-de{color:var(--black)}\n.k10-col{border:1px solid var(--border);background:var(--surface)}\n.k10-col-haben{border-left:4px solid #dd5757}\n.k10-col-sein{border-left:4px solid var(--gold)}\n.k10-col-haben .k10-col-t{color:var(--red)}\n.k10-col-sein .k10-col-t{color:var(--gold-dark)}\n.k10-ej{border:1px solid var(--border);background:var(--surface)}\n.k10-ej.bien{border-color:#1a9e5c;background:rgba(26,158,92,0.084)}\n.k10-ej.mal{border-color:#dd5757;background:rgba(221,87,87,0.07)}\n.k10-ej-n{background:#535353;color:#ffffff}\n.k10-ej-inf{color:var(--black)}\n.k10-ej-flecha{color:#858585}\n.k10-ej-in{border:1px solid var(--border);background:#232323}\n.k10-ej-in:focus{outline:none;border-color:#dd5757;box-shadow:0 0 0 3px rgba(221,87,87,0.1)}\n.k10-ej.bien .k10-ej-in{border-color:#1a9e5c}\n.k10-ej-pista{color:#949494}\n.k10-ej.bien .k10-ej-marca{color:#4cb380}\n.k10-ej.mal .k10-ej-marca{color:var(--red)}\n.k10-ej-ayuda{border:1px solid var(--border);background:#232323;color:#969696}\n.k10-ej-ayuda:hover{border-color:var(--gold);color:var(--gold-dark)}\n.k10-q{border:1px solid var(--border);background:var(--surface)}\n.k10-q.resuelto{border-color:#1a9e5c;background:rgba(26,158,92,0.07)}\n.k10-q-frase{color:var(--black)}\n.k10-q-hueco{border-bottom:2px solid #dd5757;color:var(--red)}\n.k10-q-hueco.lleno{border-bottom-color:#1a9e5c;color:#4cb380}\n.k10-op{border:1px solid var(--border);background:#232323}\n.k10-op:hover{border-color:#434343}\n.k10-op.bien{background:#1a9e5c;border-color:#1a9e5c;color:#18181b}\n.k10-op.mal{background:rgba(221,87,87,0.14);border-color:#dd5757;color:var(--red)}\n.k10-q-por.bien{background:rgba(26,158,92,0.126);color:#71af90}\n.k10-q-por.mal{background:rgba(221,87,87,0.098);color:var(--red-dark)}\n.k10-ord{border:1px solid var(--border);background:var(--surface)}\n.k10-ord.resuelto{border-color:#1a9e5c;background:rgba(26,158,92,0.07)}\n.k10-ord-es{color:#a8a8a8}\n.k10-ord-linea{border:2px dashed var(--border);background:#1e1e1e}\n.k10-pieza{border:1px solid var(--border);background:#232323}\n.k10-pieza:hover{border-color:#dd5757}\n.k10-ord-linea .k10-pieza{background:rgba(221,87,87,0.084);border-color:rgba(221,87,87,0.3)}\n.k10-ord-msg.bien{color:#71af90}\n.k10-ord-msg.mal{color:var(--red)}\n.k10-prog-bar{background:rgba(255,255,255,0.081)}\n.k10-prog-bar span{background:linear-gradient(90deg,#d4a000,#cc0000)}\n.k10-prog.lleno .k10-prog-bar span{background:#1a9e5c}\n.k10-prog-txt{color:#9a9a9a}\n.k10-buscador{border:1px solid var(--border);background:#232323}\n.k10-buscador:focus{outline:none;border-color:#dd5757;box-shadow:0 0 0 3px rgba(221,87,87,0.1)}\n.k10-sin{color:#969696}\n.k10-tag-sein{background:rgba(212,160,0,0.252);color:var(--gold-dark)}\n.k10-tag-haben{background:rgba(221,87,87,0.14);color:var(--red)}\n.k10-filtro{border:1px solid var(--border);background:#232323;color:#a8a8a8}\n.k10-filtro:hover{border-color:#434343;color:var(--black)}\n.k10-filtro.on{background:#535353;border-color:#535353;color:#ffffff}\n.k10-conteo{color:#949494}\n.k10-3p{color:var(--red)}\n.k10-prat{color:#c5c5c5}\n.k10-tag-ambos{background:linear-gradient(90deg,rgba(221,87,87,0.14),rgba(212,160,0,0.252));color:#bb9f6b}\n.k10-verbos thead th{background:var(--surface);box-shadow:0 1px 0 rgba(0,0,0,0.6)}\n.k10-say{border:none;background:none}\n.k10-em-cab span{color:#949494}\n.k10-em-b{border:1px solid var(--border);background:#232323}\n.k10-em-b:hover{border-color:#434343}\n.k10-em-b.sel{border-color:#dd5757;background:rgba(221,87,87,0.098);box-shadow:0 0 0 3px rgba(221,87,87,0.1)}\n.k10-em-b.ok{border-color:#1a9e5c;background:rgba(26,158,92,0.14);color:#71af90}\n.k10-em-b.nope{border-color:#dd5757;background:rgba(221,87,87,0.168)}\n.k10-hueco-txt{color:var(--black)}\n.k10-hueco-in{border:none;border-bottom:2px solid #dd5757;color:var(--red);background:rgba(221,87,87,0.056)}\n.k10-hueco-in:focus{outline:none;background:rgba(221,87,87,0.126)}\n.k10-hueco-in.bien{border-bottom-color:#1a9e5c;color:#71af90;background:rgba(26,158,92,0.126)}\n.k10-hueco-in.mal{border-bottom-color:#dd5757;background:rgba(221,87,87,0.196)}\n.k10-hueco-in::placeholder{color:#858585}\n.k10-conj-tab{border:1px solid var(--border);background:#232323;color:#a8a8a8}\n.k10-conj-tab:hover{border-color:#434343;color:var(--black)}\n.k10-conj-tab.on{background:#cc0000;border-color:#cc0000;color:#ffffff}\n.k10-conj{border:1px solid var(--border);background:var(--surface)}\n.k10-conj-cab{border-bottom:1px solid var(--border)}\n.k10-conj-es{color:#969696}\n.k10-conj-pron{color:#a8a8a8}\n.k10-conj-in{border:1px solid var(--border);background:#232323}\n.k10-conj-in:focus{outline:none;border-color:#dd5757;box-shadow:0 0 0 3px rgba(221,87,87,0.1)}\n.k10-conj-in.bien{border-color:#1a9e5c;background:rgba(26,158,92,0.112);color:#71af90}\n.k10-conj-in.mal{border-color:#dd5757;background:rgba(221,87,87,0.084)}\n.k10-conj-part{color:var(--gold-dark)}\n.k10-conj-nota{border-top:1px solid var(--border);color:#9a9a9a}\n.k10-test-n{color:#949494}\n.k10-test-marcador{color:#4cb380}\n.k10-test-bar{background:rgba(255,255,255,0.081)}\n.k10-test-bar span{background:linear-gradient(90deg,#d4a000,#cc0000)}\n.k10-test-q{color:var(--black)}\n.k10-test-fin.bien{background:rgba(26,158,92,0.14)}\n.k10-test-fin.medio{background:rgba(212,160,0,0.182)}\n.k10-test-fin.mal{background:rgba(221,87,87,0.112)}\n.k10-test-nota{color:var(--black)}\n.k10-test-msg{color:#b7b7b7}\n.k10-test-t{color:#969696}\n.k10-test-rev{border:1px solid var(--border);background:var(--surface)}\n.k10-test-f{border-bottom:1px solid var(--border)}\n.k10-test-f:last-child{border-bottom:none}\n.k10-test-fq{color:var(--black)}\n.k10-test-fp{color:var(--red-dark)}\n.k10-test-otra{border:none;background:#535353;color:#ffffff}\n.k10-test-otra:hover{background:#cc0000}\n.k10-dic{border:1px solid var(--border);background:var(--surface)}\n.k10-dic.bien{border-color:#1a9e5c;background:rgba(26,158,92,0.084)}\n.k10-dic.mal{border-color:#dd5757;background:rgba(221,87,87,0.07)}\n.k10-dic-play{border:1px solid var(--border);background:#232323;color:var(--red)}\n.k10-dic-play:hover{background:#cc0000;color:#ffffff;border-color:#cc0000}\n.k10-dic-in{border:1px solid var(--border);background:#232323}\n.k10-dic-in:focus{outline:none;border-color:#dd5757;box-shadow:0 0 0 3px rgba(221,87,87,0.1)}\n.k10-dic-es{color:#858585}\n.lec-avance-res{color:var(--text2)}\n.lec-avance-res b{color:var(--text)}\n.lec-avance-res .tarde{color:var(--red)}\n.lec-avance a{text-decoration:none;color:var(--text)}\n.lec-avance a:hover{background:rgba(255,255,255,0.046)}\n.lec-avance-b{background:rgba(255,255,255,0.081)}\n.lec-avance-b i{background:#cc0000}\n.lec-avance li.lleno .lec-avance-b i{background:#1a9e5c}\n.lec-avance-c{color:var(--text3)}\n.lec-avance li.lleno .lec-avance-c{color:#4cb380}\n.lec-chips a.hecho{border-color:rgba(26,158,92,0.45);color:#6db08f}",
    "partizip.css": ":root{--pz-i:#73a4dd;--pz-i--fondo:#1668c7;--pz-i-bg:rgba(64,131,209,0.112);--pz-ii:#e19033;--pz-ii--fondo:#d97400;--pz-ii-bg:rgba(217,116,0,0.14)}\n.pz-i{color:var(--pz-i)}\n.pz-ii{color:var(--pz-ii)}\n.pz-lead{color:var(--black)}\n.pz-lado{border:1px solid var(--border)}\n.pz-uno{background:var(--pz-i-bg);border-color:rgba(64,131,209,0.3)}\n.pz-dos{background:var(--pz-ii-bg);border-color:rgba(217,116,0,0.32)}\n.pz-uno .pz-badge{background:#1668c7;color:#ffffff}\n.pz-dos .pz-badge{background:#d97400;color:#18181b}\n.pz-frase{color:var(--black)}\n.pz-uno .pz-frase b{color:var(--pz-i)}\n.pz-dos .pz-frase b{color:var(--pz-ii)}\n.pz-trad{color:#b7b7b7}\n.pz-nota{color:#9a9a9a;border-top:1px solid var(--border)}\n.pz-vs{color:#858585}\n.pz-build{border:1px solid var(--border)}\n.pz-build-i{background:var(--pz-i-bg);border-color:rgba(64,131,209,0.25)}\n.pz-build-ii{background:var(--pz-ii-bg);border-color:rgba(217,116,0,0.25)}\n.pz-build-t{color:var(--black)}\n.pz-chip{color:#ffffff}\n.pz-chip-i{background:#1668c7}\n.pz-chip-ii{background:#d97400}\n.pz-paso{background:#232323;border:1px solid var(--border)}\n.pz-paso-n{background:#535353;color:#ffffff}\n.pz-paso-w{color:var(--black)}\n.pz-paso-l{color:#969696}\n.pz-paso.pz-ok{border-color:#1a9e5c;box-shadow:0 0 0 2px rgba(26,158,92,0.13)}\n.pz-paso.pz-ok .pz-paso-w{color:#71af90}\n.pz-add{background:rgba(212,160,0,0.4)}\n.pz-vow{background:rgba(221,87,87,0.308)}\n.pz-flecha{color:#858585}\n.pz-msg{color:#b7b7b7}\n.pz-ejs span{background:#232323;border:1px solid var(--border);color:var(--black)}\n.pz-comp thead .pz-th-i{color:var(--pz-i);border-bottom:2px solid var(--pz-i)}\n.pz-comp thead .pz-th-ii{color:var(--pz-ii);border-bottom:2px solid var(--pz-ii)}\n.pz-comp td:nth-child(2){background:var(--pz-i-bg)}\n.pz-comp td:nth-child(3){background:var(--pz-ii-bg)}\n.pz-warn{background:rgba(221,87,87,0.084);border-left:4px solid #dd5757}\n.pz-uso{border:1px solid var(--border)}\n.pz-uso-i{background:var(--pz-i-bg);border-color:rgba(64,131,209,0.25)}\n.pz-uso-ii{background:var(--pz-ii-bg);border-color:rgba(217,116,0,0.25)}\n.pz-uso-b{background:#232323;border:1px solid var(--border)}\n.pz-uso-n{color:var(--black)}\n.pz-uso-tag{background:rgba(255,255,255,0.069);color:#9a9a9a}\n.pz-tabla thead .pz-th-i{color:var(--pz-i)}\n.pz-tabla thead .pz-th-ii{color:var(--pz-ii)}\n.pz-tabla td.p1-cel{color:var(--pz-i)}\n.p1-d{background:rgba(64,131,209,0.308)}\n.pz-tabla tbody tr:hover{background:rgba(255,255,255,0.03)}",
    "temas.css": ":root{--tm:#e88a8a;--tm--fondo:#cc0000}\n.cs-hero{border-bottom:1px solid var(--border);background:linear-gradient(180deg,rgba(221,87,87,0.056),transparent)}\n.cs-k{color:var(--text3)}\n.cs-hero h1 em{color:var(--tm)}\n.cs-lead{color:var(--text2)}\n.cs-frase small{color:var(--text2)}\n.cs-tabs{background:rgba(27,26,23,0.96);border-bottom:1px solid var(--border)}\n.cs-tab{border:1px solid var(--border);background:#232323;color:var(--text2)}\n.cs-tab i{background:var(--c--fondo,var(--c,#333333))}\n.cs-tab:hover{color:var(--text);border-color:rgba(255,255,255,0.24)}\n.cs-tab.on{background:var(--c--fondo,var(--c,#404040));border-color:var(--c--fondo,var(--c,#404040));color:#ffffff}\n.cs-tab.on i{background:#232323}\n@media(min-width:820px){html.embebida .cs-tabs{border-bottom:0;border-right:1px solid var(--border);background:transparent}\nhtml.embebida .cs-tab{border-color:transparent;background:transparent}\nhtml.embebida .cs-tab:hover{background:rgba(255,255,255,0.046);border-color:transparent}\nhtml.embebida .cs-tab.on{background:var(--c--fondo,var(--c,#404040));border-color:var(--c--fondo,var(--c,#404040))}}\n.cs-cab h2{color:var(--c)}\n.cs-cab p{color:var(--text2)}\n.cs-card{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.cs-lbl{color:var(--text3)}\n.cs-preg>b{color:var(--c)}\n.cs-preg span{color:var(--text2)}\n.cs-preg span b{color:var(--text)}\n.cs-t th{color:var(--text3)}\n.cs-t td{border-top:1px solid var(--border)}\n.cs-nota{color:var(--text2)}\n.cs-chip{background:rgba(255,255,255,0.04);border:1px solid var(--border)}\n.cs-chip small{color:var(--text3)}\nmark{background:none;color:var(--c,var(--tm));border-bottom:2px solid currentColor}\n.tm-grupo{background:#232323;border:1px solid var(--border);border-top:4px solid var(--g);box-shadow:var(--shadow)}\n.tm-grupo h3{color:var(--g)}\n.tm-grupo>p{color:var(--text2)}\n.tm-grupo .cs-chip{border-color:color-mix(in srgb,var(--g) 30%,transparent);background:color-mix(in srgb,var(--g--fondo,var(--g)) 7%,#232323)}\n.tm-tabla{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.tm-buscar{border:1px solid var(--border);background:#1f1f1b;color:var(--text)}\n.tm-t th{background:#232323;color:var(--text3);border-bottom:1px solid var(--border)}\n.tm-t td{border-bottom:1px solid var(--border)}\n.tm-t tr.sep td{color:var(--c);border-bottom:2px solid var(--c)}\n.tm-vacio{color:var(--text3)}\n.cs-pr-card{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow-md)}\n.cs-pr-top{color:var(--text3)}\n.cs-pr-bar{background:rgba(255,255,255,0.081)}\n.cs-pr-bar i{background:#cc0000}\n.cs-pr-f .hueco{border-bottom:3px solid #8f8f8f;color:var(--text3)}\n.cs-pr-f .hueco.bien{border-color:#059669;color:#4bb393}\n.cs-pr-f .hueco.mal{border-color:#e24d4d;color:#eb8585}\n.cs-pr-es{color:var(--text3)}\n.cs-pr-ops button{border:1.5px solid var(--border);background:#1f1f1b;color:var(--text)}\n.cs-pr-ops button:hover:not(:disabled){border-color:#e5e5e5}\n.cs-pr-ops button small{color:var(--text3)}\n.cs-pr-ops button.bien{border-color:#059669;background:rgba(5,150,105,0.14);color:#68ae9a}\n.cs-pr-ops button.mal{border-color:#e24d4d;background:rgba(226,77,77,0.112);color:#dc8e8e}\n.cs-pr-por.bien{background:rgba(5,150,105,0.112);color:#7eac9f}\n.cs-pr-por.mal{background:rgba(226,77,77,0.098);color:#c49797}\n.cs-pr-sig{border:0;background:#404040;color:#ffffff}\n.cs-pr-fin ul{color:var(--text2)}\n.cs-pr-fin li b{color:var(--text)}\n.cs-pr-mejor{color:var(--text3)}\n.tm-maestra{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.tm-tapar{border:1px solid var(--border);background:#232323;color:var(--text2)}\n.tm-tapar.on{background:#404040;color:#ffffff;border-color:#404040}\n.tm-maestra-sel button{border:1px solid var(--border);background:#232323;color:var(--text2)}\n.tm-maestra-sel button:hover{color:var(--text);border-color:rgba(255,255,255,0.3)}\n.tm-maestra-sel button.on{background:#404040;color:#ffffff;border-color:#404040}\n.tm-mt th{color:var(--text3)}\n.tm-mt td{background:rgba(255,255,255,0.034);color:var(--text)}\n.tm-mt td.mt-k{background:none;color:var(--text2)}\n.tm-mt td.mt-k small{color:var(--text3)}\n.tm-mt tr.sep td{background:none;color:var(--text3)}\n.tm-mt.tapada td[data-c]:not(.ver)::after{color:inherit}\n.tm-cab{border:1px solid var(--border)}\n.tm-cab::before{background:var(--c--fondo,var(--c))}\n.tm-cab-n{background:var(--c--fondo,var(--c));color:#ffffff}\n.tm-cab h2{color:var(--c)}\n.tm-cab p{color:var(--text)}\n.tm-cab p b{color:var(--c)}\n.tm-pasos li{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.tm-pasos li::before{background:var(--c--fondo,var(--c));color:#ffffff}\n.tm-pasos p{color:var(--text2)}\n.tm-pasos p b{color:var(--text)}\n.tm-sec-t{color:var(--text2)}\n.tm-sec-t small{color:var(--text3)}\n.tm-rc{background:#232323;border:1px solid var(--border);border-top:3px solid var(--c);box-shadow:var(--shadow)}\n.tm-rc header i{background:var(--c--fondo,var(--c));color:#ffffff}\n.tm-rc header b{color:var(--text)}\n.tm-rc header b[lang]{color:var(--c)}\n.tm-rc header span{color:var(--text2)}\n.tm-rc-d{color:var(--text2)}\n.tm-rc-d b{color:var(--text)}\n.tm-rc-n{background:rgba(255,255,255,0.04);color:var(--text2)}\n.tm-ej li{background:#1f1e19;border-left:3px solid var(--c)}\n.tm-ej .de{color:var(--text)}\n.tm-ej .es{color:var(--text3)}\n.tm-oj{background:#232323;border:1px solid var(--border)}\n.tm-oj .x{color:#dc8e8e}\n.tm-oj .x span{text-decoration:line-through}\n.tm-oj .ok{color:#68ae9a}\n.tm-oj p{border-top:1px dashed var(--border);color:var(--text2)}\n.tm-prueba{background:#232323;border:1px solid var(--border);border-left:5px solid var(--c);box-shadow:var(--shadow)}\n.tm-pq-i button{border:1.5px solid var(--border);background:#1f1e19;color:var(--text)}\n.tm-pq-i button:hover{border-color:var(--c)}\n.tm-pq-i.hecho button.es-bien{border-color:#10b981;background:#0d251a;color:#68ae9a}\n.tm-pq-i.hecho button.es-mal{border-color:#772222;background:#2b0e0e;color:#dc8e8e;text-decoration:line-through}\n.tm-pq-i p{color:var(--text2)}\n.tm-pq-i.bien p b:first-child{color:#68ae9a}\n.tm-pq-i.mal p b:first-child{color:#dc8e8e}\n.tm-pq-otra{border:1px solid var(--border);background:#232323;color:var(--text2)}\n.tm-pie button{border:1px solid var(--border);background:#232323;color:var(--text)}\n.tm-pie button small{color:var(--text3)}\n.tm-pie button.sig{border-color:var(--c)}\n.tm-pie button:hover{box-shadow:var(--shadow)}\n.cs-tab.visto::after{color:#4bb393}\n.cs-tab.on.visto::after{color:#ffffff}\n.cs-tab.cs-golpe{--c:#e88a8a;--c--fondo:#cc0000;border-color:#dd5757;color:#e88a8a}\n.cs-tab.cs-golpe.on{background:#cc0000;color:#ffffff}\n.cs-golpe-hero{border:0;background:#cc0000;color:#ffffff;box-shadow:0 6px 18px rgba(221,87,87,0.22)}\n.cs-golpe-hero:hover{background:#a30000}\n.cs-golpe-hero.on{background:#232323;color:#e88a8a;box-shadow:inset 0 0 0 2px #dd5757}\nhtml.tm-golpe .cs-panel+.cs-panel{border-top:3px solid rgba(255,255,255,0.12)}\n.tm-es{color:var(--text3)}",
    "esencial.css": ":root{--es-amb:#d19466;--es-amb--fondo:#b45309;--es-nom:#7ca1f3;--es-nom--fondo:#2563eb;--es-akk:#eb8585;--es-akk--fondo:#dc2626;--es-dat:#4bb393;--es-dat--fondo:#059669;--es-gen:#b691f5;--es-gen--fondo:#7c3aed;--es-der:#6ea3f8;--es-der--fondo:#3b82f6;--es-die:#f17bb6;--es-die--fondo:#4c1a33;--es-das:#10b981;--es-das--fondo:#10b981;--es-pl:#f97e29;--es-pl--fondo:#f97316}\n.es-t{color:var(--text2)}\n.es-t small{color:var(--text3)}\n.es-btn{border:1px solid var(--border);background:#232323;color:var(--text)}\n.es-btn:hover{border-color:var(--c,#dd5757);color:var(--c,#e88a8a)}\n.es-btn.on{background:var(--c--fondo,var(--c,#404040));border-color:var(--c--fondo,var(--c,#404040));color:#ffffff}\n.es-idea{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.es-idea header i{background:var(--c--fondo,var(--c,#cc0000));color:#ffffff}\n.es-idea header b{color:var(--text)}\n.es-idea p{color:var(--text2)}\n.es-idea p b{color:var(--text)}\n.es-ej{background:rgba(255,255,255,0.04)}\n.es-ej .de{color:var(--text)}\n.es-ej .es{color:var(--text2)}\n.es-sec mark,.vs mark{background:none;color:var(--c,#e88a8a);text-decoration:underline}\n.es-oir{border:1px solid var(--border);background:#232323;color:var(--text2)}\n.es-oir:hover{color:var(--c,#e88a8a);border-color:var(--c,#dd5757)}\n.es-oir svg{fill:none;stroke:currentColor}\n.es-vis{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.es-vis>h4{color:var(--c,var(--text))}\n.es-vis>.es-vis-d{color:var(--text2)}\n.es-vis>.es-vis-p{background:rgba(255,255,255,0.04);color:var(--text2)}\n.es-vis b{color:var(--text)}\n.es-truco{background:#232323;border:1px solid var(--border);border-left:5px solid #c06f30;box-shadow:var(--shadow)}\n.es-truco small{color:var(--es-amb)}\n.es-truco>b{color:var(--text)}\n.es-truco p{color:var(--text2)}\n.es-truco p b{color:var(--text)}\n.es-truco .de{color:var(--text)}\n.es-tuya{background:#232323;border:1px solid var(--border)}\n.es-tuya .de{color:var(--text)}\n.es-tuya .es{color:var(--text2)}\n.es-tuyas.tapada .es-tuya:not(.ver) .de{color:transparent;background:rgba(255,255,255,0.069)}\n.es-tuyas.tapada .es-tuya:not(.ver) .de mark{color:transparent;text-decoration:none}\n.es-tuyas.tapada .es-tuya:not(.ver) .es{color:var(--text)}\n.es-gi{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow);border-top:4px solid var(--g,var(--border))}\n.es-gi img{background:rgba(255,255,255,0.057)}\n.es-gi .w{color:var(--text)}\n.es-gi .w i{color:var(--g,var(--text2))}\n.es-gi .s{color:var(--text2)}\n.es-gi .x{color:var(--text)}\n.es-gal.juego .es-gi:not(.ver){border-top-color:var(--border)}\n.es-gal.juego .es-gi:not(.ver) .tap{color:transparent;background:rgba(255,255,255,0.081)}\n.es-gal-cuenta{color:var(--text2)}\n.vs{color:var(--text)}\n.vs-cel{border:1px solid var(--border);background:rgba(255,255,255,0.03)}\n.vs-cel>b{color:var(--k,var(--text))}\n.vs-cel small{color:var(--text2)}\n.vs-svg text{fill:var(--text)}\n.vs-trazo{fill:none;stroke:var(--text2)}\n.vs-tenue{fill:none;stroke:var(--text3)}\n.vs-caja{stroke:var(--es-amb)}\n.vs-caja.f1{fill:var(--es-amb)}\n.vs-caja.f2{fill:var(--es-amb)}\n.vs-caja.f3{fill:var(--es-amb)}\n.vs-caja.hueco{fill:none}\n.vs-bola{fill:var(--es-nom)}\n.vs-suelo{stroke:var(--text3)}\n.vs-wd span{color:var(--text2)}\n.vs-wd .d b{color:var(--es-dat)}\n.vs-wd .a b{color:var(--es-akk)}\n.vs-lado{border:1px solid var(--border);border-top:4px solid var(--k,var(--text3));background:rgba(255,255,255,0.03)}\n.vs-lado h5{color:var(--k,var(--text))}\n.vs-lado h5 small{color:var(--text2)}\n.vs-lado li .es{color:var(--text2)}\n.vs-lado mark{color:var(--k,var(--c,#e88a8a))}\n.vs-fila>div:first-child small{color:var(--text2)}\n.vs-pista{background:rgba(255,255,255,0.046)}\n.vs-pista::after{background:#dc2626}\n.vs-pista i{background:var(--k--fondo,var(--k,var(--es-nom)))}\n.vs-pista i.abre::after{border:10px solid transparent;border-left-color:var(--k,var(--es-nom));border-right:0}\n.vs-eje{color:var(--text3)}\n.vs-eje>div:last-child b{color:var(--es-akk)}\n.vs-tp{border:1px solid var(--border);border-bottom:5px solid var(--k,var(--text3));background:rgba(255,255,255,0.03)}\n.vs-tp small{color:var(--text3)}\n.vs-tp b{color:var(--k,var(--text))}\n.vs-tp span{color:var(--text2)}\n.vs-flecha{color:var(--text3)}\n.vs-flecha::before{background:#4d4d4d}\n.vs-flecha::after{border:7px solid transparent;border-left:10px solid #8f8f8f;border-right:0}\n.vs-flecha b{color:var(--text3)}\n.vs-campos th{color:var(--text3)}\n.vs-campos td{background:rgba(255,255,255,0.04)}\n.vs-campos td:first-child{color:var(--text2);background:none}\n.vs-campos td.v{background:var(--c--fondo,var(--c,#cc0000));color:#ffffff}\n.vs-campos td.v2{color:var(--c,#e88a8a);border-bottom:3px solid var(--c,#dd5757)}\n.vs-campos td.vac{background:none}\n.vs-campos td.k{color:var(--es-gen)}\n.vs-wo td mark{color:var(--c,#e88a8a)}\n.vs-cinco td{border:2px solid transparent;background:rgba(255,255,255,0.04)}\n.vs-cinco td.e{border-color:#c06f30}\n.vs-cinco td.e mark{color:var(--es-amb)}\n.vs-cinco td.en mark{color:var(--text2);text-decoration:none}\n.vs-carril{border:1px solid var(--border);border-left:5px solid var(--k,var(--text3));background:rgba(255,255,255,0.03)}\n.vs-carril h5{color:var(--k,var(--text))}\n.vs-carril h5 small{color:var(--text2)}\n.vs-carril .chips span{border:1px solid var(--k,var(--border));color:var(--k,var(--text))}\n.vs-carril .de mark{color:var(--k,var(--c,#e88a8a))}\n.vs-carril .de u{text-decoration:none;background:var(--k--fondo,var(--k,var(--text3)));color:#ffffff}\n.vs-carril .es{color:var(--text2)}\n.vs-tira{border:2px solid var(--k,var(--border));background:rgba(255,255,255,0.03)}\n.vs-tira small{color:var(--k,var(--text3))}\n.vs-tira b{color:var(--text)}\n.vs-tira span{color:var(--text2)}\n.vs-sig{color:var(--text3)}\n.vs-q>div:first-child{border:1px solid var(--border);background:rgba(255,255,255,0.03)}\n.vs-q>div:first-child small{color:var(--text2)}\n.vs-q>i{color:var(--text3)}\n.vs-q>div:last-child{border:2px solid var(--k,var(--text3))}\n.vs-q>div:last-child b{color:var(--k,var(--text))}\n.vs-q>div:last-child span{color:var(--text2)}\n.vs-no{color:var(--text3)}\n.vs-esc{border:1px solid var(--border);background:rgba(255,255,255,0.03)}\n.vs-esc>div{background:rgba(255,255,255,0.057);border-top:4px solid var(--k,var(--es-nom))}\n.vs-esc b{color:var(--text)}\n.vs-esc small{color:var(--text2)}\n.vs-col{border:1px solid var(--border);border-top:6px solid var(--k);background:rgba(255,255,255,0.03)}\n.vs-col>h5{color:var(--k)}\n.vs-col>h5 small{color:var(--text2)}\n.vs-col li{border-bottom:1px solid var(--border)}\n.vs-col li:last-child{border-bottom:0}\n.vs-col li b{color:var(--k)}\n.vs-col li span{color:var(--text2)}\n.vs-col li em{color:var(--text3)}\n.vs-reloj .esfera{fill:none;stroke:var(--text2)}\n.vs-reloj .marca{stroke:var(--text3)}\n.vs-reloj .marca.h{stroke:var(--text2)}\n.vs-reloj .hora{stroke:var(--text)}\n.vs-reloj .min{stroke:var(--k,var(--es-akk))}\n.vs-reloj .sector{fill:var(--k,var(--es-akk));stroke:none}\n.vs-reloj .eje{fill:var(--text)}\n.vs-anillo{border:2px solid var(--k);background:rgba(255,255,255,0.03)}\n.vs-anillo>h5{color:var(--k)}\n.vs-anillo>h5 small{color:var(--text2)}\n.vs-anillo>p{color:var(--text)}\n.vs-anillo>p .es{color:var(--text2)}\n.vs-numf>b{color:var(--text)}\n.vs-numf u{text-decoration:none;border:2px solid var(--k);color:var(--k)}\n.vs-numf i{color:var(--text3)}\n.vs-numf>b u{border:0}\n.vs-escala>div{border-bottom:6px solid var(--k);background:rgba(255,255,255,0.03)}\n.vs-escala b{color:var(--text)}\n.vs-escala span{color:var(--text2)}\n.mi-tit{color:var(--text)}\n.mi-tit small{color:var(--text3)}\n.mi-c{background:#232323;border:1px solid var(--border);box-shadow:var(--shadow)}\n.mi-c h3{color:var(--c,#e88a8a)}\n.mi-t thead th{color:var(--text3);border-bottom:2px solid var(--border)}\n.mi-t tbody th,.mi-t td{border-bottom:1px solid var(--border)}\n.mi-t tbody tr:last-child>*{border-bottom:0}\n.mi-t tbody th{color:var(--f,var(--text))}\n.mi-t tbody tr[style] th{border-left:4px solid var(--f)}\n.mi-t td{color:var(--text2)}\n.mi-t td.de{color:var(--text)}\n.mi-t b{color:var(--f,#e88a8a)}\n.mi-c li,.mi-c p{color:var(--text2)}\n.mi-c li b,.mi-c p b{color:var(--text)}\n.mi-c i{color:var(--text)}\n.mi-n{background:rgba(255,255,255,0.04)}\n.mi-w thead th{color:var(--text3)}\n.mi-w .mi-w-g span{background:var(--f--fondo,var(--f));color:#ffffff}\n.mi-w tbody tr:not(.mi-w-g)>*{background:color-mix(in srgb,var(--f--fondo,var(--f)) 7%,#232323)}\n.mi-w tbody tr:not(.mi-w-g) th{border-left:5px solid var(--f);color:var(--f)}\n.mi-w tbody tr:not(.mi-w-g) td:nth-child(2){color:var(--text)}\n.mi-w td b{color:var(--text)}\n.mi-w td small{color:var(--text3)}\n@media(max-width:640px){.mi-w tbody tr:not(.mi-w-g){background:color-mix(in srgb,var(--f--fondo,var(--f)) 7%,#232323);border-left:5px solid var(--f)}\n.mi-w tbody tr:not(.mi-w-g)>*{background:none;border:0!important}}\n.tm-es{color:var(--text3)}"
  };
  /* ── fin de HOJAS ── */

  /* ── En la página ── */
  var activo = false, obs = null, ctxPag = null;
  function pinta(el) {
    if (el.nodeType !== 1 || !el.hasAttribute('style')) return;
    var s = el.getAttribute('style');
    if (el.__alOsc === s) return;
    el.__alClaro = s;
    var o = estilo(s, ctxPag);
    el.__alOsc = o;
    if (o !== s) el.setAttribute('style', o);
  }
  function aplicar(on) {
    var doc = document, html = doc.documentElement;
    if (on === activo) return;
    activo = on;
    html.classList.toggle('oscuro', on);
    if (!on) {
      if (obs) { obs.disconnect(); obs = null; }
      [].forEach.call(doc.querySelectorAll('style[data-al-oscuro]'), function (s) { s.remove(); });
      [].forEach.call(doc.querySelectorAll('[style]'), function (el) {
        if (el.__alClaro !== undefined && el.getAttribute('style') === el.__alOsc) el.setAttribute('style', el.__alClaro);
        el.__alClaro = el.__alOsc = undefined;
      });
      return;
    }
    var propios = [].filter.call(doc.querySelectorAll('style'), function (s) { return !s.hasAttribute('data-al-oscuro'); });
    var textos = propios.map(function (s) { return s.textContent; });
    ctxPag = contexto(textos);
    textos.forEach(function (t) { tokensDe(bloques(sinComentarios(t)), ctxPag.papeles, ctxPag.tokens); });
    function tras(nodo, css) {
      var s = doc.createElement('style'); s.setAttribute('data-al-oscuro', ''); s.textContent = css;
      nodo.parentNode.insertBefore(s, nodo.nextSibling);
    }
    [].forEach.call(doc.querySelectorAll('link[rel="stylesheet"][href]'), function (l) {
      var nombre = l.getAttribute('href').split('/').pop().split('?')[0];
      if (HOJAS[nombre]) tras(l, HOJAS[nombre]);
    });
    propios.forEach(function (s, i) { tras(s, capa(textos[i], ctxPag)); });
    var base = doc.createElement('style'); base.setAttribute('data-al-oscuro', '');
    base.textContent = 'html.oscuro{color-scheme:dark}html.oscuro img{filter:brightness(.92)}';
    doc.head.appendChild(base);
    [].forEach.call(doc.querySelectorAll('[style]'), pinta);
    obs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'attributes') pinta(m.target);
        else [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          pinta(n); [].forEach.call(n.querySelectorAll('[style]'), pinta);
        });
      });
    });
    obs.observe(doc.body || html, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
  }

  var API = { lee: lee, escribe: escribe, colores: colores, capa: capa, estilo: estilo, contexto: contexto,
    bloques: bloques, tokensDe: tokensDe, papelesDe: papelesDe, aplicar: aplicar, HOJAS: HOJAS, TOKENS: TOKENS };
  raiz.ALEMAN_OSCURO = API;

  /* ── node Aleman/oscuro.js → recalcula HOJAS y TOKENS ── */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
    API.calcular = function (dir) {
      var fs = require('fs'), path = require('path');
      var leer = function (f) { return fs.readFileSync(path.join(dir, f), 'utf8'); };
      var todos = fs.readdirSync(dir).filter(function (f) { return /\.(css|html|js)$/.test(f) && f !== 'oscuro.js'; }).map(leer);
      var papeles = papelesDe(todos), tokens = {};
      var nombres = ['styles.css', 'k10.css', 'partizip.css', 'temas.css', 'esencial.css'];
      nombres.forEach(function (n) { tokensDe(bloques(sinComentarios(leer(n))), papeles, tokens); });
      var ctx = { papeles: papeles, tokens: tokens }, hojas = {};
      nombres.forEach(function (n) { hojas[n] = capaDe(bloques(sinComentarios(leer(n))), ctx); });
      return { TOKENS: tokens, HOJAS: hojas };
    };
    API.bloqueGenerado = function (r) {
      return '  var TOKENS = ' + JSON.stringify(r.TOKENS) + ';\n  var HOJAS = ' + JSON.stringify(r.HOJAS, null, 2).replace(/\n/g, '\n  ') + ';\n';
    };
    if (require.main === module) {
      var fs = require('fs'), path = require('path'), yo = path.join(__dirname, 'oscuro.js');
      var txt = fs.readFileSync(yo, 'utf8');
      var ini = txt.indexOf('No se edita a mano. ── */'), fin = txt.indexOf('  /* ── fin de HOJAS ── */');
      if (ini < 0 || fin < 0 || fin < ini) throw new Error('oscuro.js: no encuentro las marcas del bloque HOJAS; no se toca nada');
      ini = txt.indexOf('\n', ini) + 1;
      var eol = /\r\n/.test(txt) ? '\r\n' : '\n';
      var nuevo = txt.slice(0, ini) + API.bloqueGenerado(API.calcular(__dirname)).replace(/\r?\n/g, eol) + txt.slice(fin);
      if (nuevo !== txt) { fs.writeFileSync(yo, nuevo); console.log('oscuro.js: HOJAS recalculadas'); }
      else console.log('oscuro.js: HOJAS ya estaban al día');
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
