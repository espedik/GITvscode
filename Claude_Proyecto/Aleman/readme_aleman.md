# Aleman/ — referencia

Las lecciones de alemán en HTML (Kapitel 10, A2 y A1), sin backend ni build, más el vocabulario y el tema de Partizip.
Se abren con `file://`. **El Dashboard no tiene pantalla de alemán** (Adán no quiere la
información repetida): el alemán se estudia aquí. Mi Día solo lee de esta carpeta dos archivos de
datos —diez palabras al día de `vocab-datos.js` y la lección que toca de `lecciones-datos.js`— y los abre en
su ventana: las palabras con su repaso espaciado y la lección en su propia página, enmarcada (ver *Dentro de
la ventana del Dashboard*).

**Su prompt**: la clave `aleman` de [`prompts-paginas.js`](../Dashboard/prompts-paginas.js) —el icono de la brújula, arriba a la izquierda—. Es el especialista que gobierna cada cambio de esta página (`CLAUDE.md` → Regla 6).

> **Referencia, no diario.** El historial vive en `git log -p -- Claude_Proyecto/Aleman/`.
> Ver `../../CLAUDE.md` → Regla 3.

---

## Estructura

| Grupo | Archivos | Qué es |
|---|---|---|
| **Kapitel 10** | `k10-01`…`k10-06` | Lo que Adán cursa en Cenlex Santo Tomás desde el 25-ago-2026 |
| A1 | `a1-01`…`a1-15` | Base: saludos, números, artículos, hora, profesiones… |
| A2 | `a2-01`…`a2-47` | Gramática (de los modales y el Perfekt al Konjunktiv II, el Passiv, las oraciones de relativo, los pronombres, los conectores y lassen) y los temas de vivir en Alemania: trámites, correos, teléfono, banco, entrevista, universidad, clima, la ciudad, fiestas, opinar, reclamar, la basura y las emergencias; cierra con el examen A2 (`a2-47`) |
| Apoyo | `index.html`, `principiantes.html`, `gramatica.html`, `casos.html`, `vocabulario.html` | El inicio (ver abajo), lo básico para principiantes, la referencia transversal y los casos a fondo (ver abajo). La barra de apps del Dashboard enlaza al inicio, principiantes, la gramática y el vocabulario |
| **Gramática a fondo** | `preposiciones.html`, `verbos.html`, `adjetivos.html`, `frase.html`, `preguntas.html`, `genero.html`, `pronombres.html`, `numeros.html`, `particulas.html`, `examen.html`, `temas.js`, `temas.css`, `temas-tablas.js` | Un tema por página, con su contenido en `window.TEMA`; `temas.js` y `temas.css` los pintan igual, y `temas-tablas.js` trae la tabla de consulta de cada uno para la ventana del Dashboard (ver abajo) |
| **Lo esencial** | `esencial.js`, `esencial.css`, `visuales.js` | La pestaña que abre los once temas de Lo fundamental (con el examen): las seis ideas, los dibujos, los trucos, «Dilo de tu vida» y las galerías con foto (ver *Los temas a fondo*) |
| Fotos | `fotos/` | Una por lección y por caja de consulta del inicio, con su crédito; la misma va en el encabezado de su lección |
| Compartido | `styles.css`, `leccion.js`, `flashcards.js`, `k10.css`, `partizip.css`, `k10-interactivo.js`, `oscuro.js` | La plantilla de las lecciones (ver abajo), estilos y motores; `oscuro.js`, el modo oscuro dentro del Dashboard (lleva calculadas las capas de `styles.css`, `k10.css`, `partizip.css` y `temas.css`) |
| **Lecciones** | `lecciones-datos.js` | El catálogo de todas: título, foto con su crédito, ejercicios del Kapitel y la regla de qué lección toca. Lo leen el inicio y Mi Día — ver abajo |
| **Resumen de las lecciones** | `lecciones-resumen.js` | `ALEMAN_LECCIONES_RESUMEN`, por id de lección: `aprendes` (una frase), `regla` (la regla en pasos; el ejemplo en alemán va tras `. → `) y `errores` (`mal ✗ → bien: por qué`). Lo pinta *Alemán de hoy* del Dashboard encima de la lección. Todas lo traen, con al menos 2 reglas y 2 errores: lo exige el control 54 |
| **Lo de más de cada palabra** | `vocab-mas.js` | `ALEMAN_VOCAB_MAS`, por la palabra (`de`, exacta como en `vocab-datos.js`): `ej` (2 frases [alemán, español], distintas del ejemplo de la tarjeta), `col` (con qué se combina), `fam` (su familia) y `gram` (una nota). Hoy cubre Trámites, Piso, Dinero y Salud, los temas que salen primero en el orden de Coach. El control 54 comprueba que cada clave exista en el vocabulario |
| **Vocabulario** | `vocab-datos.js`, `vocab.css`, `vocab.js` | Los datos, el diseño y el motor de `vocabulario.html`. Mi Día lee los datos — ver abajo |
| **Fotos de las palabras** | `vocab-fotos.js`, `fotos-vocab/` | Una foto real por palabra para las tarjetas de *Alemán de hoy* del Dashboard (Adán, 27-nov-2026: *"pusiste emojis en las palabras, eso no lo quiero, quiero fotos en hd aunque las pongas en pequeño pero para todas"*): 1,516 archivos WebP de 320 × 320 px, 22.8 MB en total, elegidos a mano entre candidatas de StockSnap, Wikimedia Commons y Openverse (Flickr y otras), solo con licencias que dejan recortar (CC0, dominio público, CC BY, CC BY-SA). Son las fotos de 1,516 de las 4,637 palabras: las 3,121 que triplicaron cada tema (Adán, 11-dic-2026: *"necesito al menos de cada tema que tienes el triple de palabras"*) se subieron antes que sus fotos, por decisión suya, y su tarjeta sale sin foto hasta que llegue. `ALEMAN_FOTOS` va por tema y palabra (su `de`): archivo, autor, fuente, licencia y página de la foto; el Dashboard pone el crédito al pasar el ratón. El control 46 del verificador cuenta como aviso pendiente cada palabra sin foto, y da error si una foto no tiene su archivo en `fotos-vocab/`, su crédito o una licencia que deje recortarla, si sobra un archivo o si vuelven los íconos 3D |

---

## `index.html` — el inicio

La puerta de la app. Arriba, **lo que toca hoy**: la lección del Kapitel 10 que sigue, con su
progreso, y un **repaso de 5 minutos** —tarjetas, dictado, minitest, frases y la tabla de casos—,
cada uno con su enlace directo. Debajo, el Kapitel 10 en el orden en que conviene estudiarlo
(01 → 06 → 02 → 03 → 04 → 05), **Para consultar** (el vocabulario por familias, la gramática y
principiantes, cada tema con su enlace) y A2 y A1. Tiene su propio diseño: no carga `styles.css`,
que sigue siendo el de las lecciones. El lienzo del rediseño está en `diseno-inicio/`: Main es lo
implementado; B (la ruta) y C (el índice mínimo) son las alternativas.

**Tu examen**, arriba de todo (`#examen`): los cinco temas de `examen.html` con la foto de las matrioskas del comparativo,
un enlace a cada pestaña, tu mejor simulacro (de `aleman_examen_v1`; en rojo por debajo del 80 %) y el botón *Estudiar todo
de golpe* (`examen.html#todo`). La barra lo enlaza como *Examen* y la caja de Gramática, como *Tu examen*.

**Las tarjetas salen del catálogo.** Las del Kapitel 10, A2 y A1 las pinta el script desde
`lecciones-datos.js`, el mismo que lee Mi Día: cada lección con su página, su número, su título en alemán
y en español, sus temas, su foto con el crédito y, si es del Kapitel, la lista de sus ejercicios
(`bloques`), porque desde `file://` el inicio no puede abrir las otras páginas para contarlos; un
`k10Conjugar` guarda una entrada por verbo y va como `id:n`. Una lección se añade o se corrige ahí, no en
el HTML. El control 25 de `../Dashboard/verificar-sincronia.js` compara cada lista con su página, la foto y
el crédito con los del encabezado de la lección, y comprueba que estén todas y que ni el inicio ni el
Dashboard lleven una lección escrita a mano.

**El progreso es real.** Sale de `aleman_k10_v1`, que escribe `k10-interactivo.js`: un ejercicio cuenta
como completo cuando tiene todos sus reactivos bien (`ALEMAN_LECCIONES.avance()`). **Lo que toca hoy** lo
decide `ALEMAN_LECCIONES.queToca()`, la misma regla que usa Mi Día del Dashboard para su lección del día:

| Caso | Qué enseña la tarjeta de arriba |
|---|---|
| Hay una lección empezada | La que practicaste por última vez: *Sigue donde te quedaste* |
| Ninguna a medias, alguna terminada | La primera sin terminar, en el orden del Kapitel |
| Navegador en blanco | `k10-01`: *Empieza el Kapitel 10* |
| Todo completo | El minitest de `k10-03`, para no perderlo |
| Elegiste otra en la ventana de Mi Día | La tuya, *Elegida por ti*, con *Volver a la del plan* (`aleman_leccion_v1`) |

Debajo dice cuándo fue el último ejercicio del Kapitel 10 y, si pasaron más de dos días, lo marca en
rojo: es el indicador del prompt (*sin huecos de más de dos días*). Solo cuenta los ejercicios del
Kapitel 10, que son lo único que guarda su fecha.

**Nada va escrito a mano.** Las cifras del vocabulario (palabras, secciones, subsecciones y cada
familia) se cuentan de `vocab-datos.js`; las de A2 y A1 (*47 lecciones: 25 de gramática y 22 de temas*),
de `lecciones-datos.js`; el nombre de la escuela es `{{escuelaAleman}}`, del maestro, y el número de
lecciones del pie se cuenta en la página.

**Las fotos** viven en `fotos/`: de Openverse (StockSnap y Flickr), a 800 px las grandes y a 360 las
miniaturas, cada una con su autor y su licencia en el `title`. Una por lección y de lo que enseña: las
matrioskas para el comparativo, el gato en la caja para las preposiciones, el gafete «Hi, my name
is» para *sein*.

**Enlaces directos**: `vocabulario.html#tab=cards` (o `situ`, `pz`) abre esa pestaña,
`vocabulario.html#cat=…` una sección, y `gramatica.html#…` y `principiantes.html#…` su tema (las nueve
secciones de principiantes llevan id).

---

## La plantilla de las lecciones

Las lecciones, Principiantes y Gramática comparten una plantilla, hecha para la pantalla de Adán
(2048 px), que usan a todo el ancho: ninguna deja media pantalla vacía.

- **La barra** es la del inicio (`nav.nav.ini-barra`): la marca, Hoy, Kapitel 10, A2, A1,
  Vocabulario, Gramática y Principiantes, con el grupo de la página marcado, y el botón del
  Dashboard. Vocabulario también la lleva. Sigue siendo `nav.nav` porque ahí se monta la brújula.
- **El encabezado** (`.lec-hero`): la foto de la lección (`.lec-foto`, la misma del inicio, con su
  crédito al pie), el título y, a la derecha, **En esta lección** (`.lec-indice`): las secciones de
  la explicación como enlaces y el botón *Práctica · N bloques*. Si hay menos de cuatro secciones,
  el índice lista también los bloques de práctica. Las píldoras van sin emoji; los círculos de color
  de K10·06 quedan como un punto del color de su participio.
- **El cuerpo** (`.lec`): desde 1280 px, dos columnas. A la izquierda **la explicación**
  (`.lec-explica`); a la derecha **la práctica** (`.lec-practica`): tarjetas, diálogos de práctica,
  ejercicios y notas, en un panel fijo con su propio scroll y una fila de chips arriba
  (`.lec-chips`) para saltar entre bloques. Así se practica con la regla a la vista. Por debajo de
  1280 px va todo en una columna: primero la explicación y después la práctica.
  `.lec-mucha-practica` (K10·03, A2·14) da la columna ancha a la práctica.
- **Dentro de una columna** las rejillas de dos se apilan y las tablas que no caben se desplazan
  en su caja: lo decide el ancho de la columna (`@container`), no el de la ventana.
- **Principiantes** no tiene práctica (`.lec-sola`): sus temas van en dos columnas parejas y el
  cierre (`.lec-ancho`) a todo el ancho. **Gramática** conserva su índice lateral; desde 1800 px sus
  secciones van en dos columnas, con los capítulos, la introducción y la tabla maestra a todo el
  ancho, y a la derecha del título, el color de cada caso con su artículo.

**Cada lección tiene dos partes** (Adán, 27-nov-2026: *"a todas las lecciones les falta muchísimo más
contenido, quiero el doble de lo que tienen actualmente"*). La primera es la explicación de siempre. La segunda empieza en la
explicación, marcada con el comentario `<!-- Segunda parte -->`, y lleva más tablas y reglas, frases por
situación, *Errores típicos* (lo correcto, por qué y lo que no se dice) y una lectura corta (*Lee y
entiende*); en la práctica, un *Diálogo de práctica 2* y *Más ejercicios*, y al final de su lista, más
tarjetas. Cada apartado nuevo tiene su entrada en el índice de la lección. Medido como texto visible de
la lección, sin los scripts: las 68 tienen al menos el doble de lo que tenía su primera parte.

**`leccion.js`** hace tres cosas que el CSS no puede. Un enlace a algo que está en el panel —los
chips, *Práctica · N bloques* o un enlace directo como `k10-03-perfekt-uben.html#minitest`— mueve el
panel hasta el título de ese bloque, y la página solo lo necesario para que el panel quede completo
(sin esto, el navegador bajaba la página entera y la cabecera del panel se escondía bajo la barra).
Y en las lecciones del Kapitel 10 pinta **Tu avance en esta lección** al final de la explicación:
cada bloque de práctica con su barra, *completo*, su porcentaje o *sin empezar*, y cuándo
practicaste por última vez, en rojo pasados dos días. Lee `aleman_k10_v1` con la misma regla que
el inicio, y los ejercicios de cada bloque se los da `k10Ejercicios()` de `k10-interactivo.js`. Un
bloque completo marca su chip con ✓.

**Dentro de la ventana del Dashboard.** Mi Día abre la lección que toca en un iframe, dentro de su
ventana del alemán, y `leccion.js` la reconoce enmarcada: pone `.embebida` en `<html>` y `styles.css`
quita la barra, «Anterior/Siguiente», el pie y la brújula —la ventana trae su título, cómo pasar a otra
lección y la brújula del Dashboard con este mismo prompt—, y el panel de práctica sube hasta arriba. Un
enlace a otra página se lo pide a la ventana con `postMessage`: otra lección se abre ahí mismo y una
página que no es lección (el vocabulario, la gramática), aparte; Escape cierra la ventana. También le avisa
cuánto se ha bajado (tipo `scroll`, una vez por cuadro), para que la ventana pliegue su encabezado. Lo que se
practica ahí se guarda en `aleman_k10_v1`, igual que aquí. Abierta sola, la lección no cambia.

**En oscuro, si el Dashboard va en oscuro** (Adán, 22-oct-2026: *"agrega el modo oscuro a todo lo que esté
ahí"*). `leccion.js` lee el tema del Dashboard —`coach-theme`, con su misma regla: lo guardado o el del
sistema— y, solo dentro de la ventana y en oscuro, carga `oscuro.js`, que pone `.oscuro` en `<html>`. Si el
tema cambia con la página cargada, la sigue (evento `storage`). Abierta sola, la app sigue en claro: no tiene
botón de tema y sus otras páginas son claras.

No hay un segundo diseño escrito a mano: **el oscuro se deriva del claro**, color por color, según el papel de
cada uno. Un fondo se oscurece, más claro cuanto más se separaba del papel, así que una tarjeta o un recuadro
teñido quedan por encima del fondo como en claro, y los botones de acento se quedan. Un texto se aclara
mezclándolo con blanco hasta 4.5:1 (el rojo `#CC0000` queda en `#e88a8a`) y los grises conservan su jerarquía.
Un borde pasa a trazo claro y tenue, y una sombra a negra y más densa. Lo que se queda claro conserva su letra
oscura, y una variable que es letra y fondo a la vez (`--c`, el color de cada caso en `casos.html`) lleva un
gemelo para cuando pinta un fondo: la misma variable con el sufijo `--fondo` (`GEMELO`).

Cada hoja recibe una **capa** con solo sus declaraciones de color, convertidas y puesta justo detrás de ella,
así la cascada es la misma que en claro. Los `<style>` de cada página y sus atributos `style` se convierten al
abrirla (2–7 ms), y lo que la página pinta después también (`MutationObserver`). `styles.css`, `k10.css`,
`partizip.css`, `temas.css` y `esencial.css` no se pueden leer desde `file://`, así que sus capas van ya calculadas en `HOJAS`, dentro de
`oscuro.js`. **Al tocar una de esas hojas se corre `node Aleman/oscuro.js`**; el control 44 del
verificador avisa si alguna capa se quedó atrás.

Medido en 41 lecciones y las seis pestañas de los casos (13,645 textos): por debajo del mínimo de
contraste (4.5:1, o 3:1 en letra grande) quedan 903 en oscuro contra 1,886 en claro, y ninguno que pasara en
claro queda por debajo en oscuro.

El control 27 de `../Dashboard/verificar-sincronia.js` comprueba que cada lección tenga la barra, su
foto con crédito, las dos columnas y, si tiene práctica, `leccion.js` después de `k10-interactivo.js`.

---

## `casos.html` — los casos a fondo

Adán, 21-oct-2026: *"crea otro subtab, pero para el dativ, akkusativ, nominativ, y todas sus reglas, y ejemplos"*. Una
página para los cuatro casos, que también se abre en la pestaña **Casos** de la ventana «Alemán de hoy» del Dashboard
(con `leccion.js`, en modo ventana). Siete pestañas, una a la vez —el ancla abre la suya; sin ancla, *Lo esencial*: `casos.html#dativ`, también si cambia sin recargar—:

| Pestaña | Lleva |
|---|---|
| Lo esencial | Lo más importante (ver *Los temas a fondo*), seis ideas (quién hace, qué, a quién, la preposición manda, los verbos con Dativ, de quién), el dibujo de una frase con tres casos, tres trucos y ocho frases de «Dilo de tu vida» (ver *Los temas a fondo*); su contenido es `CASOS_ESENCIAL` y lo pinta `panelEsencial()` con las piezas de `esencial.js` |
| Cómo elegir el caso | Los cuatro pasos (¿preposición? → ¿qué pregunta responde? → ¿verbo raro? → la terminación) y la tabla maestra con selector: der · ein · kein/mein · pronombres, en color lo que cambia respecto al Nominativ |
| Nominativ · Akkusativ · Dativ · Genitiv | A la izquierda la ficha —la pregunta (*Wem?*), las formas de der, ein, kein y mein, los pronombres, sus preposiciones y sus verbos—; a la derecha las reglas, cada una con ejemplos traducidos y la palabra del caso subrayada, y los errores típicos (✗ / ✓ y el porqué) |
| Practica | 12 frases al azar de 26: eliges la forma (clic o teclas 1-3 y Enter) y ves el porqué; al final, las que fallaste con su regla. Guarda la última y la mejor ronda en `aleman_casos_v1` |

Todo el contenido vive en el propio archivo (`CASOS`, `PASOS`, `MAESTRA`, `PRON`, `PRACTICA`): en los ejemplos, lo que va
entre corchetes es la palabra que lleva el caso. Cubre lo que pide el A2: es gibt, la n-Deklination, las contracciones
(im, zum, zur…), el plural del Dativ con -n, el orden de dos objetos, las preposiciones fijas y las de dos casos, el
tiempo (jeden Tag, am Montag, seit, vor) y el Genitiv frente a von + Dativ. El color de cada caso es el de
`gramatica.html`, que manda aquí desde la introducción de sus casos; el inicio la enlaza en la caja de Gramática.
Medido a 1600 y 390 px: sin desplazamiento horizontal ni errores. Su barra es la de la familia de gramática: Hoy,
Vocabulario, Gramática, Casos y los cuatro temas a fondo.

---

## Los temas a fondo — lo fundamental

Adán, 26-nov-2026: *"en alemán de hoy añade las preposiciones en otro subtab, todas y toda la info completísima,
también de otros temas que sean genéricos como este tipo, en otras subtabs, así como el subtab de casos"*; y el 2-dic-2026:
*"agrega lo de preguntas en alemán, la lección súper completa"* y *"agrega más temas a lo fundamental"*. Nueve páginas
con el diseño de `casos.html` que también se abren en su pestaña de la ventana «Alemán de hoy» del Dashboard (con
`leccion.js`, en modo ventana y en el tema del Dashboard). Cada una es solo su contenido, `window.TEMA`; `temas.js` arma
el encabezado, las pestañas (una a la vez; el ancla abre la suya: `verbos.html#modal`, también si cambia sin recargar), cada panel y la práctica, con el
diseño de `temas.css`:

| Página | Pestañas | Trae |
|---|---|---|
| `preposiciones.html` | Cómo elegir · Akkusativ · Dativ · De dos casos · Genitiv · Dónde y adónde · El tiempo · Contracciones · Verbos con preposición · Adjetivos y sustantivos | Las 41 preposiciones con su caso, cada una con sus usos y ejemplos; ¿wo? / ¿wohin? con los pares legen/liegen; la tabla de dónde, adónde y de dónde sitio por sitio; las del tiempo; 92 verbos y 47 adjetivos y sustantivos con su preposición, con buscador, y wo(r)- / da(r)- |
| `verbos.html` | Cómo funciona · Presente · Perfekt · Präteritum · Los irregulares · Modales · Separables · Reflexivos · Imperativo · Konjunktiv II · werden y la pasiva | 88 irregulares por familias de vocal (infinitivo, presente, Präteritum y Perfekt con su auxiliar), 38 separables y 37 reflexivos con buscador; haben o sein; würde, hätte, wäre para cortesía, deseos y lo hipotético · **Cada forma con su sujeto** (Adán, 3-dic-2026: *"en los verbos siempre debes poner lo del sujeto… si no nunca sabré cuál es la conjugación"*): en las tablas por persona va *ich bin, du bist, er ist*; en los irregulares, el presente, el Präteritum y el Perfekt con *er* (*er fährt · er fuhr · er ist gefahren*); lo vigila el control 68 del verificador |
| `adjetivos.html` | Cómo elegir · Con der, die, das · Con ein, kein, mein · Sin artículo · Comparar · Usos especiales · Los más usados | Las tres tablas de terminaciones con el truco para no memorizarlas, el comparativo y el superlativo con sus irregulares, etwas Neues, der Deutsche, los participios como adjetivo y 54 pares de contrarios |
| `frase.html` | Las tres reglas · El orden en medio · Sin cambiar el orden · El verbo justo después · El verbo al final · De dos partes · Relativas · zu + infinitivo · nicht y kein · Preguntar | Dónde va el verbo, TeKaMoLo y dónde va nicht; cada conector con lo que le hace al verbo (22 subordinantes con buscador); los relativos con denen, dessen y deren; zu + infinitivo; doch; las palabras interrogativas |
| `preguntas.html` | Los tipos de pregunta · Sí o no · Las W-Fragen · Con preposición · Indirectas y amables · Responder · En la vida real | Los cuatro tipos por el lugar del verbo y la voz; sí o no en cada tiempo y doch; 29 palabras interrogativas con su caso, ejemplo y cómo se contesta (wer/wen/wem/wessen, welch- declinado, was für ein, wie + adjetivo); las 15 formas wo(r)- con su verbo y su respuesta da(r)-, y preposición + wen/wem; indirectas con ob y Konjunktiv II para oficinas y correos; responder y qué decir si no entiendes; 40 preguntas listas para el Bürgeramt, el piso, el banco, el médico, la universidad, la calle y la entrevista de trabajo. 79 ejemplos, 34 errores típicos y 43 frases de práctica |
| `genero.html` | Cómo adivinar el género · El plural · Personas y profesiones · La n-Deklination · Las de todos los días · Con dos géneros | La tabla de 30 terminaciones con su género y sus excepciones; los cinco plurales y el Dativ plural; -in y la profesión sin artículo; der Kollege, der Student, der Herr en sus casos; 49 palabras de todos los días con artículo y plural; der See / die See y las demás de doble género. 38 frases de práctica |
| `pronombres.html` | Los personales · du o Sie · Los posesivos · Los reflexivos · es y man · Demostrativos e indefinidos · El orden | ich/mich/mir en sus tres casos, er/sie/es para cosas, los verbos con Dativ; cuándo du, ihr o Sie; mein, sein, ihr con sus terminaciones y meiner/meins; mich/mir/sich con 14 verbos reflexivos; es gibt y man; jemand, nichts, einer, keins; dos pronombres: Akk antes que Dat. 38 frases de práctica |
| `numeros.html` | Los números · Ordinales y fechas · La hora · Días, meses y el tiempo · Dinero y medidas | Del cero al millón con einundzwanzig, punto y coma, zwo al teléfono; der dritte, am dritten Mai, vom … bis zum; la hora oficial y la de la calle (halb neun = 8:30); um · am · im, seit, vor, in, ab, montags; precios, metros cuadrados, kilos y porcentajes. 38 frases de práctica |
| `particulas.html` | schon · noch · erst · nur · gern · lieber · am liebsten · aber · sondern · doch · Partículas de tono · Cuánto: sehr, zu, ziemlich | Ya, todavía, ya no, todavía no, nunca; erst o nur; gern, mögen o gefallen; sondern tras nicht, doch, auch nicht, sogar; mal, denn, ja, doch, halt, eigentlich; de gar nicht a viel zu. 36 frases de práctica |

**Cada pestaña, como una lección** (`panel()` de `temas.js`; Adán, 2-dic-2026: *"mejora muchísimo más el diseño de los
subtabs de lo fundamental, hazlo mucho mejor con contenido variado y fácil de entender"*), de arriba abajo:
- **Su encabezado de color** (`.tm-cab`): *Paso 3 de 11*, el título y la idea de la pestaña en una frase grande.
- **Los pasos** para decidir, numerados en círculos de su color (`.tm-pasos`), y el mapa de grupos.
- **La tabla maestra**, en la primera pestaña (ver abajo), y, en las pestañas que traen `memoriza`, sus propias tablas
  para memorizar bajo *Para memorizar* (`.tm-memo`), después de los pasos y antes de las fichas.
- **Las fichas de consulta** en dos columnas que se acomodan sin huecos (`.tm-fichas`); la que trae una tabla de tres
  columnas o más va a todo lo ancho.
- **Las reglas, cada una en su tarjeta** (`reglasHtml()`, `.tm-rc`): su número, la regla o la palabra como título, el para
  qué y sus ejemplos uno debajo de otro —el alemán con lo que importa subrayado en el color de la pestaña y el español
  abajo, en gris—. Dos columnas con sitio, una en angosto.
- Las tablas grandes, con buscador sin acentos (deja los separadores de los grupos que tienen resultado; las de artículos
  y terminaciones, con el color de cada género).
- **Ponte a prueba** (`pruebaHtml()`, `TEMA_prueba`, `TEMA_pq`): tres de sus errores típicos al azar como *¿Cuál está
  bien?*, con las dos frases en desorden; tocar una dice si acertaste y el porqué, y *Otras tres* baraja. Va antes de los
  errores, para intentar antes de leer la respuesta.
- **Los errores típicos como comparación** (`.tm-oj`): ✗ lo que se dice mal, tachado en rojo; ✓ lo bien dicho, en verde; y
  el porqué.
- **Anterior / Siguiente** al pie (`.tm-pie`), para recorrer el tema en orden.

**«Lo esencial», la pestaña que abre cada tema** (`TEMA.esencial`, que `temas.js` pone primero; en `casos.html`,
`CASOS_ESENCIAL`; Adán, 3-dic-2026: *"lo fundamental llénalo de info más importante y si añades cosas didácticas o con
imágenes, etc. sería mucho mejor"*). Lo que más se usa del tema, para empezar por ahí y volver a repasar. Lo pinta
`esencial.js`, con el diseño de `esencial.css`, de arriba abajo:
- **Lo más importante** y la tabla maestra (ver abajo).
- **Lo esencial**: seis ideas numeradas, cada una con la regla en una línea y su ejemplo traducido, con **audio** (la voz
  alemana del navegador, `ESENCIAL_oir()`; si no hay voz, el botón no aparece).
- **Sus dibujos** (`visuales.js`, `ALEMAN_VISUAL`): 30 que enseñan una regla de un vistazo, con su título, de qué va y la
  regla al pie. La caja y la pelota de las nueve preposiciones de dos casos, wo o wohin, de dónde · dónde · adónde, la
  línea del tiempo de vor, seit, bis, für, in y ab, la flecha de los tiempos, el paréntesis del verbo, haben o sein, los
  modales, las partes de anrufen, la señal del adjetivo, las cinco -e, la escalera del comparativo, el lugar del verbo,
  los tres tipos de conector, TeKaMoLo, las tres formas de preguntar con su melodía, las terminaciones que delatan el
  género, los cinco plurales, du · ihr · Sie, el orden de dos objetos, seis relojes de la hora de la calle, um · am · im,
  los números al revés, noch y schon con sus contrarios, de gar nicht a zu, aber · sondern · doch, una frase con tres
  casos y, para el examen, als o wie, dass y un modal en cinco momentos. Van en HTML con trazos SVG pequeños, para leerse igual a 2048 que a 390 px, con los colores de los casos y los
  géneros; cada rejilla toma un número de columnas que divide sus tarjetas según el ancho del bloque (`@container`), sin
  tarjetas huérfanas en la última fila.
- **La tabla maestra** (ver abajo).
- **Para recordarlo**: tres trucos por tema (DOGFU, la canción del Dativ, ADUSO, verbo-coma-verbo, zwo…).
- **Dilo de tu vida**: ocho frases sobre el trabajo, el curso, el gym y la mudanza a Alemania, para decirlas en voz alta;
  *Tapar el alemán* deja solo el español para producirlas (recuperación activa) y tocar una la destapa.

Los dibujos, trucos y galerías de otras pestañas van en `TEMA.extra`, por la clave de la pestaña: wo o wohin en *De dos
casos*, haben o sein en *Perfekt*, las cinco -e en *Con der, die, das*… **Las galerías con foto** (`ESENCIAL.galeria()`)
ponen la foto real del vocabulario (`ALEMAN_FOTOS`, de `vocab-fotos.js`) a las palabras de la tabla de su pestaña:
*¿der, die o das?* en *Las de todos los días* (44 palabras), los contrarios en *Los más usados* (39 pares) y los
irregulares en *Los irregulares* (46 verbos). *Tapar…* las vuelve juego —el artículo, el contrario o las tres formas,
tapados; tocar la tarjeta los destapa—. Van antes de su tabla, y una foto que sirve a varias palabras (la de los
cubiertos) sale una sola vez. En total, en los once temas: 66 ideas, 30 dibujos, 36 trucos y 89 frases. El control 69
del verificador exige que cada tema traiga sus seis ideas, un dibujo, tres trucos y ocho frases, que cada dibujo exista y
que las páginas carguen lo suyo.

Lo que ya viste lleva **✓ en el índice** (`marcarVistos()`, en `vistos` de la clave de su práctica). En total, en los diez
temas: 857 ejemplos y 322 errores típicos.

**La tabla maestra** (`TEMA.memoriza`, `maestraHtml()` y `TEMA_maestra()` de `temas.js`; Adán, 2-dic-2026: *"me gustó lo
que hiciste en forma de tabla para memorizarlo, hazlo similar en los demás"* y, con la de der · die · das de `casos.html`,
*"tabla me refería a esta, no a la otra"*) va en la **primera pestaña** de cada tema, *Lo esencial*, después de sus ideas y sus dibujos,
con el formato de la de Casos: botones para elegir la tabla (`corto`) y la tabla en casillas grandes (`.tm-mt`) con **cada
caso un renglón**, su nombre en su color y su pregunta debajo —Nominativ azul (*Wer? · Was?*), Akkusativ rojo, Dativ verde,
Genitiv morado y los de dos casos en ámbar— (`mtCaso`, `MT_CASO`). Con `resalta: 'fila'` el Nominativ va en gris y de los
demás renglones solo lo que cambia va en el color de su caso; sin él, el renglón con caso va entero en su color. Un renglón
también toma color por su género (`genero: true`: der, die, das, plural) o por el caso que dice una columna
(`colorCaso: j`: los verbos con preposición, cada preposición una por una). Lo demás va en casillas grises. **Tapar para
repasar** (`TEMA_tapar`) cubre las respuestas con un «?» y tocar una casilla la destapa (`TEMA_destapa`). Una pestaña
puede traer las suyas en `memoriza` (hoy, las de `examen.html`): cada bloque es independiente —sus botones, su «Tapar
para repasar», su nota— y `TEMA_maestra(i, m)` pinta la tabla `i` del bloque `m` (`MAESTRAS`; el 0 es el de `TEMA.memoriza`).

**El significado en español** (Adán, 16-dic-2026: *"en las tablas también dame el significado en español … del verbo
simple … en todas"*): una casilla o un encabezado escrito `alemán|español` —`heiß|caliente`, `können|poder, saber`— sale con
la palabra en alemán y su significado debajo, en gris y chico (`glosa()` y `conEs()` en `temas.js` y en `temas-tablas.js`,
clase `.tm-es`). Lo llevan las palabras que se aprenden sueltas y no traen ya una columna *En español*: el verbo de cada
tabla de conjugar (los modales del examen, sein · haben · werden · wissen, machen), los adjetivos de las tablas de comparar,
cada preposición con su caso, las de wo(r)-, los verbos con preposición, los irregulares y los pronombres de *Lo más
importante*, y las fichas de los grupos de *La gran tabla* del examen (en cursiva, entre la palabra y sus formas). Con
*Tapar para repasar*, el significado de una casilla tapada también se tapa.

Lo que trae cada tema: las preposiciones por caso, una por una, las contracciones y 21 verbos con su preposición; sein,
haben, werden y können, los modales y 30 irregulares; der neue, ein neuer y guter Kaffee en los cuatro casos, los
comparativos y 20 contrarios; el lugar del verbo, los conectores, los relativos en los cuatro casos y TeKaMoLo; wer, was y
welch- en los cuatro casos, las palabras interrogativas, wo(r)-/da(r)- y las indirectas; el plural según el género, la
terminación y su género, artículo y plural de 30 palabras y la n-Deklination en los cuatro casos; los personales (yo a
ello; nosotros a usted), los posesivos con sus terminaciones y los reflexivos; los números, la hora de la calle, los
ordinales y las palabras del tiempo; y las palabras pequeñas. En el teléfono las columnas siguen parejas (`styles.css`
vuelve bloque toda tabla ahí; esta vuelve a ser tabla), con los encabezados más chicos.

**Practica** es la última pestaña de cada página: 12 frases al azar de 36 a 43 (en el examen, 20 de 76), igual que la de los casos, y guarda la última y la mejor ronda en
`aleman_prep_v1`, `aleman_verbos_v1`, `aleman_adj_v1`, `aleman_frase_v1`, `aleman_preguntas_v1`, `aleman_genero_v1`, `aleman_pronombres_v1`, `aleman_numeros_v1`, `aleman_particulas_v1` y `aleman_examen_v1`, que la pestaña del Dashboard enseña.

Un tema nuevo es una página con su `TEMA` y su `TEMA.esencial` (la forma está al principio de `temas.js`), su pestaña en la ventana de Mi Día
(`AL_TEMAS` y `alemanTabsTxt()` del Dashboard) y su enlace en la barra de la familia. En oscuro, `temas.css` tiene su capa
en `oscuro.js`: al cambiar la hoja se recalcula con `node Aleman/oscuro.js` (el control 44 lo avisa y exige `leccion.js`
en toda página con `temas.js`). **Dentro de la ventana, con sitio** (desde 820 px de marco: el iPad y la PC; Adán, 2-dic-2026: *"hazlas de mejor manera o sepáralas mejor"*), la portada va en una línea —sin el rótulo
de arriba ni la entrada— y **las sub-pestañas son un índice a la izquierda**, de 210 px y fijo mientras bajas, en vez de dos o
tres filas arriba; el tema toma el resto. `casos.html` lleva lo mismo en su `<style>`, con el detalle de cada pestaña debajo
de su nombre. Más angosto, una fila que se desliza. Fuera de la ventana, la página no cambia. Medido a 2048, 1600 y 390 px, en claro y en oscuro: sin desplazamiento horizontal
ni errores. El inicio las enlaza en la caja de Gramática y `gramatica.html`, desde sus secciones de preposiciones,
verbos, comparativo y orden de palabras.

**Lo más importante** de cada tema (Adán, 3-dic-2026: *"esa pestaña que está contraída no me gustó, quítalas de lo demás de
lo fundamental, intégralo en los subtemas y de primera instancia muéstrame lo más importante de cada tema"*) es lo primero
de su primera pestaña: tarjetas blancas con tablas grandes, las anchas arriba a todo lo ancho y las demás en dos columnas
(`ALEMAN_IMPORTANTE` en `temas-tablas.js`, con el diseño `.mi` de `esencial.css`; lo llaman `temas.js` y `casos.html`, que
cargan `temas-tablas.js`). Después van la tabla maestra y las seis ideas. **Las palabras para preguntar** tienen su tabla
propia (`wfragen`, `.mi-w`): una por renglón —wer, wen, wem, wessen, was, welcher, was für ein, wo, wohin, woher, wann, um
wie viel Uhr, seit wann, bis wann, wie lange, wie oft, wie, wie viel, wie viele, wie hoch, wie alt, warum, wozu—, agrupadas
por personas, cosas, lugar, tiempo, modo y cantidad, y por qué y para qué, cada grupo con su franja de color, la palabra
grande, lo que pregunta y su ejemplo traducido; en el teléfono, cada renglón en su tarjeta. El contenido vive en
`ALEMAN_TABLAS`, por la clave de cada tema: `casos`, `prep`, `verbos`, `adj`, `frase`, `preguntas`, `genero`, `pronombres`,
`numeros`, `particulas`, `examen` —bloques con su título y una tabla, una lista o un párrafo—. Casos: qué pregunta responde cada caso,
los artículos definido e indefinido, los pronombres, las preposiciones de cada caso, los verbos con Dativ, dos objetos y
los trucos. Preposiciones: el caso de cada una, ¿wo?/¿wohin?, el artículo, dónde/adónde/de dónde, el
tiempo, las contracciones y los verbos con preposición; Verbos: el presente, los tiempos, el participio, haben o sein, los
modales, los irregulares que más se usan, Konjunktiv II e imperativo; Adjetivos: las tres tablas de terminaciones con el
color del género, el truco, comparar y los usos especiales; La frase: el lugar del verbo, los conectores, «cuando» y «si»,
los relativos, el orden en medio, nicht o kein, zu + infinitivo y las palabras para preguntar; Preguntas: dónde va el verbo
en cada tipo, wer en sus cuatro casos, las palabras interrogativas, welch- declinado, con preposición, indirectas y responder;
Género y plural, Pronombres, Números y hora y Palabras pequeñas, lo esencial de su página en bloques cortos; el examen,
comparar en tres escalones con sus irregulares, als o wie, dass y los modales en presente, en pasado y en Konjunktiv II.
Un tema nuevo llega con su entrada ahí.

La barra de la familia se desliza de lado cuando no cabe (a 1194 px, con los nueve temas): `temas.js` la abre con la página
en la que estás a la vista (`navALaVista`), al terminar de cargar. La fila de pestañas se pega justo debajo de la barra
(`pegarPestanas`): en el teléfono la barra ocupa dos renglones (107 px a 390) y con los 60 px fijos de `temas.css` las
pestañas quedaban tapadas al bajar. En las explicaciones, `*…*` va en cursiva, como en `esencial.js`.

## `examen.html` — tu examen

Adán, 14-dic-2026: *"haré un examen de alemán y los temas son komparative, superlative (explícame el tema y hazme una tabla
muy completa de los … comunes e irregulares), als y wie, dass, y los modal verben … reúne estos temas para poder estudiar y
pon un botón para que me des estos temas y los estudie de golpe"*. Una página de Lo fundamental —con `temas.js`, su `TEMA` y
su «Lo esencial»— con los cinco temas, cada uno como una lección:

Cada pestaña abre con sus pasos y, enseguida, **Para memorizar**: sus tablas en casillas grandes con *Tapar para repasar*,
las de declinar con cada caso en su color. Después van las fichas, las reglas con ejemplos, la tabla de consulta, *Ponte a
prueba* y los errores típicos. Adán, 15-dic-2026: *"pon mucha más información y más clara y ponme más tablas para que pueda
memorizar … y además ponle buen diseño que algunas cosas están mal ordenadas"*.

| Pestaña | Para memorizar | Y además |
|---|---|---|
| Lo esencial | Trece comparativos más (los once primeros ya están en *Lo más importante*), ¿qué palabra va? (als, so … wie, wenn, wann, dass, ob, wie, weil), los modales desde el español y diez frases del examen | Lo más importante (`ALEMAN_TABLAS.examen`), seis ideas, cinco dibujos, cinco trucos y nueve frases de su vida |
| Komparativ | Las siete formas de comparar; der + comparativo y ein + comparativo en Nom · Akk · Dat; la ortografía (dunkler, teurer, leiser, höher) con su superlativo | -er + als, el Umlaut, el caso detrás de als, immer + comparativo, je … desto, mehr y weniger |
| Superlativ | am …-sten o der …-ste; der + superlativo y mein + superlativo en los tres casos; -sten o -esten; para reforzar (am allerbesten, einer der besten) | con mein, einer der + plural, so … wie möglich, die meisten, «muy» no es superlativo |
| La gran tabla | **La tabla de su clase** (*Komparation des Adjektivs*, la hoja que trajo Adán) completa: 39 adjetivos con Grundform, Komparativ y Superlativ prädikativ y attributiv, en sus cuatro grupos, con la e de -esten y el Umlaut subrayados y el *Beachte* en la nota; las 17 frases de la hoja (Gleichheit, Ungleichheit, Komparativ, Superlativ) desde el español; los ocho irregulares; 16 con Umlaut y 14 sin Umlaut | 108 adjetivos y adverbios en seis grupos con positivo, comparativo, superlativo y la forma con artículo, con buscador |
| als y wie | Diferente o igual (siete fórmulas); als, wenn o wann (ocho casos); los otros trabajos de als y wie | las cantidades, el caso detrás, als y wie con frase entera, als ob y sowohl … als auch |
| dass | dass en ocho tiempos y formas, la frase sola junto a la de dass; dass y sus primos (das, ob, weil, wenn, damit); 14 frases hechas desde el español | La fórmula, verbo-coma-verbo, sin dass, sodass y ohne dass, y la tabla de 42 verbos y frases que traen dass |
| Modalverben | Los siete en presente con su sujeto, en dos tablas; qué significa cada uno y negado; dónde va cada pieza | qué expresa cada modal (22 usos con buscador), mögen o möchten, preguntas, separables, la subordinada, man y brauchen … zu |
| Modales en pasado | Präteritum y Konjunktiv II completos con su sujeto, en cuatro tablas; pedir y aconsejar con Konjunktiv II | los cuatro tiempos de un vistazo, möchte → wollte, el Perfekt con dos infinitivos y suponer (muss, dürfte, könnte) |

En total: 33 tablas para memorizar con 310 renglones, 180 ejemplos traducidos, 59 errores típicos y tres dibujos propios en
`visuales.js` —als o wie con dos barras (`cmp-balanza`), dass que manda el verbo al final (`dass-final`) y un modal en cinco
momentos (`modal-zeiten`)—, además de la escalera del comparativo, los modales y los conectores.

**El diseño propio de la página** (un `<style>` y un guion en `examen.html`):
- **Las reglas, en mosaico**: en la rejilla de `temas.css` cada fila medía lo que su tarjeta más alta y dejaba media tarjeta
  en blanco. El guion reparte las tarjetas en columnas de 340 px como mínimo, hasta tres, cada una a la columna más corta y
  en su orden (1, 2, 3 arriba). Se rehace al cambiar de pestaña, en *Todo de golpe* y al cambiar el número de columnas
  (`.tm-rcards.mosaico`, `.tm-rcol`).
- **En el teléfono**, las tablas para memorizar de cuatro y cinco columnas van con letra un punto más chica y la columna de la
  izquierda más angosta, para que ninguna palabra se parta: a 390 px, ninguna casilla de las 33 tablas parte una palabra.
- Las tablas de conjugar van **con su sujeto en cada casilla** (*ich kann*, *du kannst*) y partidas en dos o tres verbos por
  tabla: siete columnas no caben en el teléfono sin partir *du möchtest*.

**Todo de golpe** (`TEMA.golpe`; `golpe()` y `TEMA_golpe()` en `temas.js`): un botón en la portada y otro al principio de las
pestañas ponen todas las pestañas seguidas, en orden, con el simulacro al final. Las pestañas pasan a ser un índice que baja
hasta su tema, no hay «Anterior / Siguiente» y un dibujo que ya salió más arriba no se repite (`.tm-repe`). El mismo botón
vuelve a la vista por pestañas, en la que estabas leyendo. `examen.html#todo` abre así: es el destino del botón *Estudiar todo
de golpe* del inicio. Las teclas 1 a 3 del simulacro solo responden con el simulacro a la vista.

**El simulacro** es su *Practica*: 20 frases al azar de 90 que mezclan los cinco temas, también lo de las tablas para memorizar
(la declinación del comparativo y del superlativo, als · wenn · wann, dass con reflexivo, dürfte y solltet). Guarda la última
y la mejor ronda en `aleman_examen_v1`, que enseñan *Tu examen* en el inicio y la pestaña *Examen* de la ventana del
Dashboard. El control de *Alemán de hoy* del verificador avisa si la página pierde su botón o si el inicio o la ventana dejan
de llevar a ella.
Medido a 2048, 1600, 1194 y 390 px, claro y oscuro, por pestañas y todo de golpe, y dentro de la ventana: sin desplazamiento
horizontal ni errores.

## `vocabulario.html` — donde se trabaja el vocabulario

Es la pantalla del vocabulario: **aquí se estudia, se añade y se corrige**. El lienzo de su diseño
está en `diseno-vocabulario/`. Cuatro pestañas:

| Pestaña | Qué es |
|---|---|
| 📖 Diccionario | Las 4.637 palabras en tarjetas, agrupadas por subsección |
| 🗨️ Frases por situación | 60 frases listas para usar, escritas en este archivo |
| 🎴 Tarjetas | Repaso con `flashcards.js` |
| 🧩 Partizip I y II | El tema de gramática, en 10 bloques |

**Nada de esto está dentro del HTML.** El vocabulario son tres archivos de esta carpeta:

| Archivo | Qué es | Cuándo se toca |
|---|---|---|
| `vocab-datos.js` | Las 4.637 palabras en 37 secciones y **333 subsecciones**, más el Partizip | Al añadir o corregir vocabulario |
| `vocab.css` | El diseño: la tarjeta, la rejilla, el árbol de secciones, el Partizip | Al cambiar cómo se ve |
| `vocab.js` | El motor: filtrar, agrupar y pintar | Al cambiar cómo se comporta |

Los controles 19 y 20 de `../Dashboard/verificar-sincronia.js` vigilan que nadie los copie:
`vocabulario.html` carga los tres y el Dashboard solo lee `vocab-datos.js`.

**Mi Día lee `vocab-datos.js`.** La tarjeta *Hoy aprendes* del Dashboard toma diez palabras al día
—cada palabra una vez por vuelta, en el orden de Coach— con su artículo, su plural o, si es un verbo, sus tres
formas con `aux` (*kommt zurück · kam zurück · ist zurückgekommen*); su ventana las enseña en tarjetas, las
practica (ves el español y dices el alemán) y las repasa a los 1, 3, 7, 14 y 30 días. El repaso vive en
`aleman_repaso_v1`, con el nombre de esta app para que sus Tarjetas puedan usarlo. *Ver «…» en Vocabulario
→*, en esa ventana, abre esta página en su sección:
`vocabulario.html#cat=tramites&sub=formulario` abre en *Trámites › Formularios*, con todos los
niveles para que la palabra esté a la vista (y lo guarda en `voc_estado_v1`, como cualquier visita).
Y `#tab=cards`, `#tab=situ` o `#tab=pz` abre esa pestaña: los usa el repaso del inicio.

### Subsecciones y qué lleva cada palabra

Las 37 secciones se reparten en **333 subsecciones** — Comida tiene *Frutas y verduras*,
*Carnes y pescado*, *Bebidas*…; Hobbies tiene *Deporte*, *Música*, *Salir*… — porque el
objetivo es llegar a varios miles de palabras y una lista de 300 no se navega. Ninguna
subsección baja de 5 palabras ni pasa de 19: por debajo se ve vacía en el árbol y por
encima deja de ser un grupo y vuelve a ser una lista.

**Armar frases** va la segunda, justo después de Saludos, y no es una sección temática como
las demás: son los modales, las interrogativas, los conectores, los pronombres, las
preposiciones y la negación. Es lo que sostiene una oración, se consulta constantemente, y
por eso está arriba del árbol en vez de junto a Verbos.

### Las siete familias

Las 37 secciones se agrupan en **siete familias**, y el árbol tiene tres niveles: familia ›
sección › subsección: encontrar «Buscar piso» es mirar dentro de «Casa y ciudad», no
recorrer 37 líneas. Adán eligió esta maqueta entre tres.

| Familia | Secciones | Palabras |
|---|---|---|
| 🧱 Lo básico | Saludos, Números, Colores, Tiempo, Adverbios, Armar frases | 802 |
| 👥 Personas | Familia, Cuerpo, Salud, Emociones, Conocer gente, Opinar y discutir | 619 |
| 🛒 Comer y comprar | Comida, En el mostrador, En el restaurante, En el súper, En la tienda, Compras, Ropa | 830 |
| 🏠 Casa y ciudad | Casa, Buscar piso, Ciudad, Coche y conducir, Naturaleza, Animales | 782 |
| 💼 Trabajo y papeles | Trabajo, Hablar en el trabajo, Dinero y banco, Trámites, Teléfono y correos, Escuela, Servicios, Tecnología | 802 |
| 🎲 Tiempo libre | Hobbies, Viajes | 339 |
| ⚙️ Verbos y adjetivos | Verbos, Adjetivos | 463 |

Viven en `vocab-datos.js`, junto a las secciones, y **las dos pantallas pintan el mismo
árbol**. El control 21 de
`../Dashboard/verificar-sincronia.js` comprueba que cada sección esté en una familia y solo
una, y que entre todas cubran las 4.637 palabras — una sección que se caiga del reparto no
da error, simplemente desaparece del índice de las dos pantallas.

**La gramática no es una sección de palabras y ya no se pinta como tal.** Partizip I y II
era un chip más de la tira, entre «Colores» y «Escuela»; ahora va en su propia zona arriba
del árbol, en su caja morada, separada por una línea.

Una palabra solo necesita `de`, `es` y `cat`. Lo demás se pinta **si está**, así que una
preposición no arrastra los huecos de un verbo:

```js
// Un sustantivo
{art:'der', de:'Apfel', es:'la manzana', ex:'Der Apfel ist rot.',
 cat:'comida', sub:'frutas', niv:'A1', tipo:'sust',
 pl:'Äpfel', gen:'-s', esEx:'La manzana es roja.'},

// Un verbo con régimen
{art:'-', de:'warten', es:'esperar', ex:'Ich warte auf den Bus.',
 cat:'verbos', sub:'dar', niv:'A1', tipo:'verbo',
 conj:'wartet · wartete · gewartet', aux:'hat',
 reg:'warten auf + Akk.', esEx:'Espero el autobús.'},

// Una sección con sus subsecciones
comida: {label:'Comida', icon:'🍽️',
  trata:'Los alimentos y bebidas de cada día, las comidas y cómo hablar de lo que comes.', subs:{
  frutas: 'Frutas y verduras',
  carnes: 'Carnes y pescado',
}},
```

| Campo | Qué es |
|---|---|
| `sub` | La subsección. Tiene que existir en `cats[cat].subs` |
| `niv` | A1 / A2 / B1. Alimenta el filtro de nivel |
| `tipo` | `sust` · `verbo` · `adj` · `adv` · `num` · `frase` |
| `pl`, `gen` | Plural y genitivo de un sustantivo |
| `conj`, `aux` | Presente 3ª · Präteritum · Partizip II, y si va con `hat` o `ist` |
| `reg` | El régimen: qué preposición pide y en qué caso. Va en turquesa |
| `comp` | Comparativo y superlativo de un adjetivo |
| `tag` | Lo que se sale de lo normal: *irregular*, *separable*, *incontable*, *solo plural* |
| `uso` | Cuándo se dice, o el fallo típico |
| `esEx` | La traducción del ejemplo. Las 4.637 la tienen |

**Añadir una sección entera** es lo mismo con una entrada más en `cats`: su etiqueta, su
emoji, de qué trata (`trata`) y sus `subs`. Así entraron Hobbies, Armar frases y las siete de vida cotidiana.

**`trata` es lo que dice Mi Día** el día que toca ese tema: las diez palabras de cada día son de una sola
sección, y la tarjeta de Alemán enseña su nombre y, debajo, esta frase. Va en segunda persona, dice para qué
te sirven esas palabras y cabe en dos renglones (95 letras como mucho). El control 34 de
`../Dashboard/verificar-sincronia.js` avisa si una sección no la tiene.

### La tabla de verbos del tema de Partizip

Adán, 2026-09-07: *"en alemán, ponme una tabla en la sección de partizip, ponme una tabla de
todos los verbos, una tabla completa de verbos en pasado alemán, el 1 y 2"*.

Es la décima sección del tema y **no se escribió a mano**: los 586 verbos ya estaban en `voc`
con su `conj` (presente 3ª · Präteritum · Partizip II) y su `aux`. Una tabla escrita aparte
habría sido una segunda copia condenada a envejecer en cuanto se corrigiera un verbo en su
ficha. La genera `ALEMAN_VOCAB.verbos()`, y en los datos la sección solo lleva `verbos:true` —
un tipo más junto a `tabla`, `lista` y `comparativa`—.

Dos cosas se **derivan** en vez de guardarse:

- **El Partizip I** es infinitivo + `d`, sin excepciones. En los reflexivos sale del verbo y no
  del `sich` (*sich freuen* → `freuend`), y en las 37 fichas que traen dos verbos la `-d` va en
  cada uno: `abfahren / losfahren` → `abfahrend / losfahrend`, no `abfahren / losfahrend`.
- **Fuerte o débil** se decide por la terminación del Partizip II —`-en` fuerte, `-t` débil—,
  que es la definición, y no por el `tag`, que alguien pudo olvidar poner. Salen 179 fuertes de
  586. La marca lleva **la palabra** «fuerte» y no solo color, para que se lea impresa en
  blanco y negro y con cualquier daltonismo.

La tabla se enseña **entera**, sin corte ni scroll propio; el encabezado va `sticky` porque si
no hay que subir casi seiscientas filas para recordar cuál columna es cuál.

**Dos datos del vocabulario que salieron a la luz al ordenarlos** (no se tocaron, son datos de
Adán): `anprobieren` está **dos veces** —«probarse» y «probarse (ropa)»—, y
`annullieren / ausfallen` lleva la conjugación de *ausfallen* (`fiel aus · ausgefallen`) para
las dos, cuando *annullieren* es débil y hace `annullierte · annulliert`.

### Las secciones que no son temáticas

Trece de las treinta y siete no agrupan *cosas* sino **lo que se dice**, porque saber cómo se
llama el jamón no sirve de nada si no sabes pedir doscientos gramos. Salieron de un problema
concreto de Adán: *"cuando estaba en alemania me costaba pedir cosas del supermercado,
carniceria, centros comerciales"*.

| Sección | Qué resuelve |
|---|---|
| 🧱 **Armar frases** | Modales, interrogativas, conectores, pronombres, preposiciones |
| 🥖 **En el mostrador** | *Was darf's sein?*, pedir por gramos, entero o rebanado, cerrar el pedido |
| 🧾 **En el súper** | Encontrar, pesar la fruta, el **Pfand** de los envases, la caja |
| 👗 **En la tienda** | Tallas, probarse, decidirse, cambiar, reclamar |
| 🩺 **Salud** | Pedir cita, contar síntomas, la farmacia, el seguro, urgencias |
| 💶 **Dinero y banco** | La cuenta, transferencias, impuestos, cuando algo va mal |
| 📋 **Trámites** | Anmeldung, extranjería, formularios, conseguir cita |
| ☎️ **Teléfono y correos** | Llamar, dejar recado, el correo formal, **salir del apuro** |
| 🍴 **En el restaurante** | Sentarse, pedir, *Zusammen oder getrennt?*, *Stimmt so* |
| ✂️ **Servicios** | Peluquería, tintorería, correos, que te arreglen algo |
| 🚗 **Coche y conducir** | Permiso, gasolinera, aparcar, taller, multas, TÜV |
| 🗣️ **Hablar en el trabajo** | Reuniones, pedir ayuda, plazos, la entrevista, faltar |
| 🔑 **Buscar piso** | El anuncio, la visita, la SCHUFA, la mudanza, los vecinos |
| 🤝 **Conocer gente** | Romper el hielo, de qué se habla, quedar, invitar |
| 💬 **Opinar y discutir** | Dar tu opinión, acuerdo, desacuerdo, matizar |

La subsección *Salir del apuro* es la que más se va a usar: *¿puede hablar más despacio?*,
*¿cómo se dice… en alemán?*, *¿me lo puede escribir?*, *¿lo entendí bien?*.

El vocabulario se escribe en tandas: los `nuevas*.json` del scratchpad de cada sesión, que
un generador funde con lo que ya hay. El generador **deduplica por (sección, palabra)**,
porque lee el archivo que él mismo escribió la vez anterior y sin eso cada pasada duplicaría
la tanda entera — pasó una vez y Hobbies se fue de 59 a 118.

**Las palabras van ordenadas por subsección** dentro de su sección, en el orden en que
están declaradas. El agrupado detecta cambios consecutivos, así que una palabra suelta
al final repetiría su encabezado a mitad de página; el motor reordena por si acaso, pero
el archivo se lee mejor si se añade cada palabra junto a las suyas.

`art` es `der`/`die`/`das`/`pl.` o `-` cuando no lleva artículo, y de ahí sale el color de la
barra izquierda de la tarjeta: el género se ve antes de leer la palabra. Las únicas dos
reglas son que `cat` exista en `cats` y que ninguna sección quede vacía; el control 19 de
`../Dashboard/verificar-sincronia.js` las comprueba, junto con que los emoji sean emoji.

### Cómo se ajusta el aspecto en cada pantalla

`vocab.css` trae **tokens `--v-*`** con valor por defecto (el de esta app). Esta página
redefine solo lo que cambia, en el contenedor del vocabulario (`.v-vocab`). La estructura y los
tamaños no se tocan desde fuera — eso es lo que hace que sea un solo diseño.

Dos tokens que parecen uno: `--v-acento` se usa de **fondo**, con letras blancas encima, y
`--v-acento-tx` es el mismo color usado como **texto**. Confundirlos dejó la cabecera de las
tablas en 3.8:1.

**Los colores que dependen del tema se DERIVAN del color del texto**, no llevan un valor
fijo: `color-mix(in srgb, <color> 55%, var(--v-txt))` se oscurece en el tema claro y se
aclara en el oscuro, así que un solo valor sirve en los dos temas y nadie tiene que
acordarse de redefinirlo. Con valores fijos, la píldora de `das` daba 1.88:1 sobre su
propio fondo.

**Por qué tarjetas y no una tabla.** La tabla mostraba **9 palabras** a 1600px y en el
teléfono escondía tres de sus cinco columnas para caber. La rejilla muestra 25 y no esconde
nada. En móvil las 23 secciones no se apilan en siete filas: son una tira que se desliza, y
la elegida se trae al centro sola.

**La anatomía de la ficha.** Tres decisiones que solo se ven con nueve tarjetas juntas:

- **El ejemplo tiene superficie propia**, con la guía izquierda del color del género. Antes
  era texto tras una raya, y en cursiva gris se leía como una continuación de la
  traducción. La nota de uso lleva viñeta por lo mismo: dos bloques grises seguidos y sin
  marca se leían como uno solo.
- **La rejilla va con `align-items:start`.** Todas las tarjetas de una fila medían lo que
  la más alta, así que una palabra con ejemplo largo dejaba a sus tres vecinas con medio
  cuerpo en blanco. Es lo que permitió soltar el `margin-top:auto` del ejemplo, que existía
  solo para que la raya cayera a la misma altura en las cuatro.
- **El nivel ya no se cae de línea.** Con `flex-wrap:wrap`, «Tschüss / Auf Wiedersehen»
  mandaba el `A1` a un segundo renglón y abría un hueco entre la palabra y su traducción.
  Sin wrap cede la palabra, que se parte, y el nivel se queda arriba a la derecha.

### Las dos vistas de las mismas palabras

`vocPalabrasHtml(lista, op)` pinta las palabras de **dos maneras**, según `op.modo`. El
agrupado, el orden y el «no hay ninguna» son los mismos para las dos: lo único que cambia
es quién pinta cada palabra y cómo se apilan.

| `op.modo` | Qué pinta | Para qué |
| --- | --- | --- |
| *(nada)* | `v-grid` de fichas `.v-w` | **Buscar.** Alemán y español a la vez, veinte de un vistazo |
| `estudio` | `v-est-lista` de renglones `.v-est` | **Recordar.** Cinco por pantalla, el español tapado |

**El renglón de estudio invierte la jerarquía.** El ejemplo EN ALEMÁN es el texto
principal —15px, no 12,5 en cursiva al pie— y todo lo que está en español nace tapado.
El género va en un bloque a la izquierda **con su palabra escrita** (`DIE`, `DAS`, `DER`,
y `VERBO`/`ADJ`/`FRASE` cuando no hay artículo): en color se distingue, pero cuál era
cuál hay que saberlo. Las tres columnas son fijas y no elásticas — el género y la palabra
tienen que empezar en la misma x en los cinco renglones, que es lo que deja barrer esa
columna sin leer nada más.

Al tocar la fila del español se destapan **las dos tapas a la vez**, la traducción y la
del ejemplo: son la misma pregunta, y con una tapa por clic eran dieciocho clics para una
subsección de nueve palabras. La pantalla pone su función en `op.fnVer` si quiere enterarse
(el Dashboard lo usa para el marcador de «3 de 9 vistas»); si no, `vocVer` destapa y ya.

Elección de Adán del 2026-09-07 entre tres maquetas: *"diseño c"*.

**`vocDatos(w)` existe por esto.** El plural, el genitivo, la conjugación, el auxiliar y el
comparativo se sacan **una vez** y cada vista los formatea a su manera: la ficha en cajitas
`.v-w-dato` y el renglón en una línea de mono. Estaban dentro de `vocPalabraHtml`, y copiar
esas seis reglas en la segunda vista era garantizar que una palabra sin plural saliera
distinta en cada una.

**Ojo, no es lo mismo que el interruptor de esta app.** El botón «Modo estudio — ocultar
traducción» de `vocabulario.html` (`op.estudio`) tapa la traducción DENTRO de la ficha, que
sigue maquetada para leerse. La vista de estudio es otra maqueta entera. Por ahora la usa
solo el Dashboard; traerla aquí es pasarle `modo` a `vocPalabrasHtml`.

---
## Kapitel 10 — el capítulo en curso

Seis lecciones que cubren el temario real de clase. **83 tarjetas de contenido y 370
ejercicios**; `k10.css` y `k10-interactivo.js` son suyos y los comparten las seis; `partizip.css` es solo de `k10-06`.

| Lección | Qué cubre | Ejercicios |
|---|---|---|
| `k10-01` La regla | Fórmula, Partizip II, los 3 casos sin *ge-*, haben/sein, **Perfekt vs Präteritum**, **modales (doble infinitivo)**, **negación**, **subordinadas**, **marcadores de tiempo** | 72 |
| `k10-02` Verbenliste | 207 verbos con las 4 columnas, patrones de vocal, **el Präsens irregular**, los que engañan | 70 |
| `k10-03` Üben | 6 bloques y **dos minitests** | 77 |
| `k10-04` Berufe | Artículo, femenino, tu área, **lugares y actividades**, **condiciones laborales**, **las 5 preguntas del oral**, plurales | 54 |
| `k10-05` Mein Tag | Conectores, tu rutina en presente y Perfekt, guion del video, **frecuencia**, **la hora hablada**, **separables de rutina** | 59 |
| `k10-06` Partizip I & II | Los dos participios enfrentados, cómo se construye cada uno paso a paso, los 4 usos del II y los 2 del I, declinación, 205 verbos con sus tres formas | 38 |

### `k10-06` — la lección de los participios

Tiene `partizip.css` propio, y **una sola decisión de diseño manda sobre el resto: cada participio
tiene su color**, y ese color no se usa para nada más en la página.

**🔵 Azul = Partizip I · 🟠 Naranja = Partizip II.** Se confunden precisamente porque al leerlos se
parecen; si el color los separa antes de que el ojo lea la palabra, la distinción se fija sola. El
mismo par de colores manda en el duelo de apertura, en las cabeceras de la comparativa, en los
bloques de uso y en las columnas de la tabla de 205 verbos.

Piezas propias de esta lección:

- **El duelo** (`.pz-duelo`) — *das **lesende** Kind* frente a *das **gelesene** Buch*, con la
  traducción y el porqué debajo. La idea entera del tema cabe ahí: **el Partizip I es quien hace la
  acción; el Partizip II, a quien se la hacen.**
- **El constructor** (`.pz-pasos`) — cada participio armado paso a paso, con la letra añadida
  resaltada en dorado y la vocal que cambia en rojo. Tres caminos: regular, irregular y el del
  Partizip I, que es un solo paso.
- **La tabla de tres formas** — infinitivo · Partizip I · Partizip II, con filtro por tipo y un
  filtro extra 🟢 «Partizip I usual»: en muchos verbos el Partizip I existe gramaticalmente pero no
  lo dice nadie, y marcar los 49 que sí se usan evita estudiar ruido.

El aviso más importante de la lección está en rojo y aparte: **el Partizip I no es el gerundio**.
«Estoy leyendo» no es *Ich bin lesend* — es simplemente `Ich lese`. Es el error que arrastran los
hispanohablantes y los anglohablantes por igual.

Los temas en negrita son los que suelen faltar en el material de clase y son pregunta segura:

- **Perfekt vs Präteritum** — cuál se usa al hablar y cuál al escribir, y la excepción que hay que
  saber: *sein*, *haben* y los modales se dicen en Präteritum aunque estés hablando.
- **Modales en Perfekt** — el doble infinitivo (*Ich habe arbeiten müssen*), que no usa participio.
- **La negación** — *nicht* va justo antes del participio; *kein* solo con sustantivo sin artículo.
- **Subordinadas** — con *weil/dass/als* el auxiliar pasa a ser el **último**, detrás del participio.
- **La hora hablada** — *halb acht* son las 7:30, no las 8:30. El error más caro del capítulo.

### La tabla de verbos (`k10-02`)

**207 verbos** con las cuatro columnas de la tabla que se memoriza en clase:

| Significado | Präsens | Präteritum | Partizip II |
|---|---|---|---|
| comer | essen *(isst)* | aß | **hat** gegessen |

La 3ª persona del singular va entre paréntesis **solo cuando cambia** — es el mismo criterio de la
hoja de Cenlex. El auxiliar va delante del participio, y `hat/ist` no es una duda: significa que el
verbo cambia según el uso (*ich bin gefahren* / *ich habe das Auto gefahren*).

Reparto: **139 irregulares · 9 mixtos · 59 regulares**, y 35 van con `sein`.

Los datos viven en `../../scratchpad`-style listas dentro del generador que produjo el archivo; la
tabla en sí es HTML estático. Para ampliarla, editar las filas directamente.

Filtros combinables con el buscador: todos / irregulares / mixtos / regulares / con *sein* / los 15
imprescindibles. El buscador encuentra por alemán, por español **y por Präteritum** (buscar `trank`
lleva a *trinken*).

Los **mixtos** están separados a propósito aunque también aparezcan entre los irregulares en otras
listas: cambian la raíz como un irregular pero terminan en `-t` como un regular, y son solo nueve.
Verlos juntos cuesta menos que encontrárselos sueltos.

### Los ocho tipos de ejercicio

`k10-interactivo.js` los expone todos. **332 ejercicios** repartidos en las cinco lecciones.

| Función | Qué hace | Para qué sirve |
|---|---|---|
| `k10Escribir` | Escribir la respuesta, con botón `?` que la revela y marca la fila como *ayudada* | Producción: lo más exigente |
| `k10Opciones` | Elegir entre 2-4, **con el porqué acierte o falle** | Entender la regla, no adivinar |
| `k10Ordenar` | Tocar palabras para armar la frase | Dónde va cada pieza — lo que más se falla |
| `k10Emparejar` | Unir dos columnas | Reconocer, que es el paso previo a producir |
| `k10Hueco` | Lückentext: huecos dentro de un texto seguido | El formato de examen; obliga a leer contexto |
| `k10Conjugar` | Rellenar las seis personas del Perfekt | Ver que el participio **no cambia** ni una vez |
| `k10Test` | Modo examen: una a la vez, nota, tiempo y repaso de fallos | Medirse de verdad |
| `k10Dictado` | Escuchar y escribir | Comprensión oral; sin ver la palabra antes |

Decisiones que cambian cómo se usan:

- **Se corrigen solos al escribir, sin botón de comprobar.** Con botón se acaba respondiendo las
  diez a ciegas y revisando al final, que es justo como no se aprende. La excepción es `k10Test`,
  que **no** explica el fallo hasta el final: ahí el objetivo es medirse, no aprender sobre la marcha.
- **La comparación es tolerante**: ignora mayúsculas y acepta `ue/ae/oe/ss` por `ü/ä/ö/ß`. Un
  acierto real no debe marcarse como error por cómo está configurado el teclado.
- **El rojo tarda en aparecer**: solo se marca error tras 4 letras. A mitad de palabra todavía no es
  un fallo, y pintarlo rojo desde la primera letra desanima.
- El progreso se guarda en `localStorage['aleman_k10_v1']`, con la fecha local (con la UTC, practicar
  de noche en México quedaba como mañana); `k10Progreso()` lo devuelve sumado y el inicio lo enseña
  por lección.

### Audio en alemán

`k10Hablar(texto)` y `k10Altavoces(selector)` usan **SpeechSynthesis del navegador**: cero
dependencias, cero red, y funciona desde `file://`. Hay **487 elementos con botón 🔊** — cada verbo
de la tabla, cada ejemplo, cada línea del diálogo y del día.

**Las voces cargan de forma asíncrona.** `getVoices()` viene vacío en la primera llamada y Chrome
avisa después con `voiceschanged`; decidir "no hay voz alemana" a la primera dejaba el dictado
desactivado en equipos que sí la tienen. Por eso no se cachea un "no": quien depende de la voz se
apunta a `alLlegarVoz()`, con un reintento a 1,2 s por si el evento no llega a dispararse.

Sin voz alemana instalada: los botones 🔊 **no se ponen** —uno que no suena es peor que nada— y el
dictado explica cómo instalarla (Windows: Configuración → Hora e idioma → Voz → Agregar voces →
Deutsch).

---

## Añadir una lección

1. Copiar una lección existente del mismo nivel: trae la barra, el encabezado con la foto y el
   índice, y las dos columnas. La explicación va en `.lec-explica` (cada `<h3>` con su `id`, que es
   el destino del índice); las tarjetas, diálogos de práctica, ejercicios y notas, en
   `.lec-practica`, cada bloque con su `id` y su chip en `.lec-chips`. Dentro: `.card`,
   `.vocab-table`, `.rule-box`, `.example`.
   Una lección nueva trae ya sus dos partes (ver *La plantilla de las lecciones*): explicación,
   errores típicos, lectura, dos diálogos y sus ejercicios.
2. Su foto en `fotos/`, con el nombre de la lección (a1-16.jpg para la A1·16), y su entrada en
   `lecciones-datos.js` con esa misma foto y su crédito —y, si es del Kapitel, sus `bloques`—, en su lugar
   de la lista: el inicio pinta su tarjeta y Mi Día la cuenta en su orden. Y su resumen en
   `lecciones-resumen.js` (qué aprendes, la regla con su ejemplo tras `. → ` y los errores `mal ✗ → bien`), que
   *Alemán de hoy* pinta encima de la lección: lo exige el control 54.
3. Comprobar en el navegador a 2048, 1600 y 390 px que no hay scroll horizontal, y correr el
   verificador.
