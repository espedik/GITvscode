# dashboard.html — referencia

Panel central del proyecto: agrega en vivo los datos de las demás apps y presenta el día, el plan
y el estudio en **7 pantallas** a pantalla completa.

**Su prompt**: la clave `dashboard` de [`prompts-paginas.js`](prompts-paginas.js) —el icono de la brújula, arriba a la izquierda—. Es el especialista que gobierna cada cambio de esta página (`CLAUDE.md` → Regla 6).

> **Esto es referencia, no diario.** Describe cómo funciona **hoy**; el historial de cada cambio
> vive en `git log -p -- Claude_Proyecto/Dashboard/dashboard.html`. Ver `../../CLAUDE.md` → Regla 3.

**Antes de tocar datos, leer [`DATOS-MAESTROS.md`](DATOS-MAESTROS.md)** — el índice del proyecto
en una página.

---

## Archivos de esta carpeta

| Archivo | Qué es |
|---|---|
| `dashboard.html` | La app: HTML, CSS y JS en un archivo (**1.7 MB**, ~16 800 líneas). Nunca se abre entero: este readme es el mapa |
| `datos-maestros.js` | **Fuente única** de las variables del proyecto. Lo cargan también Coach y Finanzas |
| `DATOS-MAESTROS.md` | Índice del proyecto: catálogo de variables, mapa de apps, cómo se corrige un saldo |
| `cifras.html` · `ajustes-sync.js` | **Mis cifras**: las constantes del plan que cambias tú (ver *Mis cifras*, abajo), y las de la PC para tus otros dispositivos, que escribe el hook |
| `datos-sync.js` · `datos-pc.js` | **Tus datos fuera de la PC**: todo lo que las apps guardan en el navegador de la PC (menos Finanzas, hábitos, auditoría y Mis cifras, que tienen su archivo) y el script que, en cada página y antes que todo, lo aplica fuera de la PC junto con Finanzas (ver *Tu iPad y tu PC*) |
| `verificar-sincronia.js` | Comprueba que nada se haya vuelto a duplicar. Lo corre un hook al final de cada turno; sale con código 1 si algo falla |
| `habitos.js` | La pantalla de Hábitos entera: semilla, motor de rachas, migraciones, pintado y estilos |
| `version.js` · `version-escribir.js` | La hora del último commit de esta copia (`window.APP_VERSION.commit`), que el hook de pre-commit escribe con `version-escribir.js` en cada commit; Mi Día la enseña junto a la semana (ver *Tu iPad y tu PC*) |
| `widget-exportar.js` · `widget-datos.json` | **Los widgets del iPhone**: el script toma de sus fuentes de siempre lo que pinta Mi Día —la agenda de cada día de `RUTINA_TASKS` con el título corto y el fin de cada bloque, las categorías de `CAT_META` con su nombre y su color, la rutina del gym con el nombre y el grupo muscular de `EJ_DB` (y el color de cada grupo, de `MUSCULO_COL` de `ejercicio.html`), el último peso (o `EJ_PESO_INI`) y la dirección de su miniatura de `fotos-ejercicios/mini/` (la hace `widget-miniaturas.py`), los pasos de cada rutina de cuidado personal (los bloques con 3 o más `subtareas`: mañana, cierre del día, noche), con el paso sin emojis ni lo de tras «—», lo de antes de «: » aparte como etiqueta, sin paréntesis y cortado a 52 letras para que quepa en 2 líneas del widget, los hábitos como los dejó la PC en `habitos-sync.js` (la lista, con `dow` nulo para todos los días y `meta` para el agua, y las marcas de los últimos 120 días, con las que el widget cuenta la racha con la regla de `habitos.js`), y las frases que hoy entran al sorteo de `fraseDelDia`, ya resueltas— y escribe el JSON que los widgets leen de `raw.githubusercontent.com` en la rama `main`. Lo corre el hook de pre-commit; el control 70 del verificador avisa si se quedó atrás del maestro. La frase del widget es `frases[díaDelAño % frases.length]`, la misma regla que Mi Día |
| `noticias-actualizar.js` · `noticias-inversion.js` | Las noticias de *Qué invertir hoy*: el script que lee Google Noticias —lo corren la tarea de GitHub cada 4 horas (`.github/workflows/noticias-inversion.yml`, rama `datos-noticias`) y el hook de pre-commit de la PC— y el archivo que deja el hook (`window.NOTICIAS_INVERSION`), que el panel carga con `<script src>` |
| `precios-actualizar.js` | Los precios de *Qué invertir hoy* con su historia: lee Yahoo Finanzas y escribe `precios.json`. Lo corre la tarea de GitHub cada media hora con la bolsa abierta (`.github/workflows/precios-acciones.yml`) y lo publica en la rama `datos-precios`, de donde lo lee el panel |
| `medidores.js` · `medidores.css` | Las ventanas de los seis medidores del Plan Maestro: contenido, gráficas y estilos (ver *Las ventanas de los medidores*) |
| `viajes.js` · `viajes.css` | Próximos viajes, arriba de Mis Metas, y la ventana de cada uno; las fichas compactas de corto y mediano plazo (ver *Próximos viajes*) |
| `lanzamientos.js` | Los próximos lanzamientos de SpaceX y tu probabilidad de ver uno, en vivo (Launch Library), para su meta |
| `fotos-viajes/` | Las fotos de los viajes, de SpaceX y del helicóptero, con su crédito junto a cada uso |
| `ficha.js` · `ficha.css` | El panel de ficha de producto (`pfAbrirId`, `pfPorNombre`, `.lc-info`) que usan la Lista de Compras y la rutina |
| `examen-genai.js` · `examen-genai-data.js` (A, 79 preguntas) · `examen-genai-data-b.js` (B, 77) · `examen-genai-glosario.js` (64 términos) | El simulacro ISTQB CT-GenAI: motor, los dos bancos y el glosario de las preguntas |
| `syllabus/` (**fuera de git**) | La copia local del syllabus CT-GenAI LATAM: el PDF y `ct-genai-syllabus.js`, el texto de cada sección con su página. Su aviso de derechos solo permite reproducirlo en parte y para uso privado, así que no va al repositorio público (`.gitignore`) |
| `sin-zoom.js` | Bloqueo del zoom en táctil. Lo cargan las seis apps |
| `graficas-svg.js` | Las gráficas de las páginas sueltas (Laptop y Actriz IA): barras, rangos, columnas apiladas con meta, línea con umbrales, barra segmentada y dispersión (`GSVG`), con la paleta categórica validada (`--s1`…`--s5`), tooltip, leyenda y la tabla de datos debajo |
| `prompt-pagina.js` · `prompts-paginas.js` | El icono de la brújula que llevan **todas** las páginas del proyecto y los prompts que abre: el especialista que gobierna cada una (ver `DATOS-MAESTROS.md` → *El prompt de cada página*). En el Dashboard va fijo arriba a la izquierda, donde la barra de apps deja la esquina libre |
| `habilidades-base-practica.js` · `habilidades-base-visual.js` · `fotos-base/` · `hb-fotos.py` | Habilidades Base: la práctica de cada paso (`HB_PRACTICA`: sesión, «sale bien si», subtemas, «Para copiar»), lo que se ve y se toca (`HB_VISUAL`: foto, cifras, gráficas, calculadoras, ritmos y «Ponte a prueba»; `HB_CALC`), las fotos de cada paso a 1024 px y la herramienta que las busca y las baja con su crédito. Ver *Habilidades Base* |
| `fotos-aprende/` | Las 41 fotos de *Hoy aprendes* y las `fase-*` (13), que nombran los bloques `razones` de las fases en el maestro —*Tu año* enseña `fase-calendario` y `fase-tarjeta`— (480 px, de Openverse: StockSnap, Flickr y Rawpixel); su crédito va en `AP_FOTOS` y sale en el `title` de cada una |
| `diseno-*/` | Los canvas de cada rediseño: `Main.dc.html` (lo elegido) y las direcciones descartadas al lado |
| `readme_dashboard.md` | Este archivo |

El alemán **no vive aquí**: el Dashboard no tiene pantalla de alemán (Adán: *"elimina la sección de
alemán todo todo, porque está repetida la info de alemán"*); se estudia en la app de Alemán. Mi Día
solo lee dos de sus archivos de datos: `../Aleman/vocab-datos.js` —el de su pantalla de vocabulario— para la
palabra del día y `../Aleman/lecciones-datos.js` —el catálogo de sus lecciones— para la lección que toca,
que se ve en su propia página dentro de la ventana del alemán. Se abre con `file://`, sin servidor ni build; los `<script src="…">` clásicos
cargan con normalidad (los módulos ES no), y es lo que permite compartir archivos entre carpetas.

Orden de carga: `sin-zoom.js` → `ajustes-sync.js` → `datos-maestros.js` → `ficha.js` → `habitos.js` → los tres del
examen → `../Aleman/vocab-datos.js` → `habilidades-base-practica.js` → `habilidades-base-visual.js` →
`../Aleman/lecciones-datos.js`.

---

## De dónde salen los datos

No hay backend. `loadAll()` lee al arrancar el `localStorage` que escriben las demás apps y lo
deja en el objeto `D`:

| Clave | La escribe | `D.` | Qué saca el Dashboard |
|---|---|---|---|
| `finanzasmx_v2` | `Finanzas.html` | `fin` | Transacciones, deudas, inversiones, fondo de emergencia |
| `misalud_v1` | `salud.html` | `sal` | Peso, medidas, alimentos |
| `skincare_v1` · `cabello_v1` | `CuidadoPersonal` | `sk` · `ca` | Perfil de piel y de cabello |
| `coach_rutina_v1` | `Coach.html` | `rut` | Bloques hechos hoy |
| `mirutina_v1` | `ejercicio.html` | `gym` | Rutina y sesiones del gimnasio |
| `radarp_<id>` | `Coach.html` | `SK[].val` | Nivel de cada una de las 12 habilidades |
| `coach_checks_v1` | `Coach.html` | *(con `rawGet`)* | Checklist de la fase |

Todas comparten origen porque se abren con `file://`.

**Escribe en claves ajenas en dos sitios** — la excepción a que sea de solo lectura:
`coach_rutina_v1.completado[hoy]` (*Marcar el bloque actual* de Mi Día) y `coach_checks_v1[id]`
(checklist de fase: el tablero y el módulo Fase de Mi Día, los dos por `toggleFaseCheck`). Usa
`rawGet`/`rawSet`, que preservan el resto del objeto. Si Coach cambia la
forma de `completado` o los ids `sN-M`, hay que revisar esas dos funciones.

**Claves propias** del Dashboard: `dash-aprende-v1` (lo fijado cada día en Hoy aprendes, lo que ya salió y las respuestas del ISTQB), `dash-lista-compras`
y `dash-lista-tengo`, `dash-logros-v1` (libreta de logros), `dash-habitos-v1`, `plan_auditoria_v1` (la auditoría de cada mes de las fases) y `plan_auditoria_sinc` (cuándo se tocó cada mes aquí, para traer la de la PC), `fin_resumen_v1` (lo que queda en la quincena, para `finanzas-sync.js`), `maestro_ajustes_v1` (tus cifras de Mis cifras; la lee el maestro en todas las apps) y `cifras_guardado` (en `sessionStorage`: lo que acabas de guardar en Mis cifras, para decirlo tras recargar), `dash-rail-abierto`, `dash-agenda-oculta` (la agenda de Mi Día plegada), `dash-avance-v1` (la ficha y el paso que eligió con «Siguiente» en *Hoy aprendes*), `dash_habfoco_v1` (la habilidad que eligió con «Siguiente» en *Hoy aprendes* y el paso de la semana de cada una), `dash_habpasos_v1` (los pasos dominados de cada ruta), `dash_libromes_v1` (el libro del mes: el de ahora, los leídos y el que sigue si lo cambiaste),
`habilidades_checklist_v1`, `hb_practica_v1` (las sesiones anotadas, los criterios de dominio palomeados y el mejor «Ponte a prueba» de cada ficha de Habilidades Base), `metas_plan_v1` (los pasos palomeados del plan de cada meta), `examen_genai_v1`, `dash-istqb-lado` (*Cómo vas* abierto o cerrado en la ventana del ISTQB, en ese dispositivo), `dash-mae-tienes` (*Lo que pide la salida* abierto o cerrado en la ventana del Fondo Maestría, en ese dispositivo), `dash-aleman-resumen` (el resumen de la lección de *Alemán de hoy* abierto o cerrado, en ese dispositivo), `dash-noticias-v1` y `dash-precios-v1` (las últimas noticias y los últimos precios de *Qué invertir hoy* que llegaron de
GitHub). Tu reparto no es clave propia: vive en Finanzas (`finanzasmx_v2.reparto`).

---

## Las 7 pantallas

Cada una es un `<section class="slide theme-…">` con `data-i`. Rotan solas cada 3 minutos; se
navega con las flechas, el rail o el menú ☰. **Deslizar no cambia de pantalla**: en táctil se cambia
solo tocando un botón (Adán, 27-oct-2026: *"quita los gestos touch de cambiar de página deslizando,
eso entorpece muchas cosas"*), así que el dedo queda libre para el scroll y las tiras horizontales.
`irASlide(cls)` salta a una **por su clase** y lee su `data-i`: si se reordenan, los saltos siguen
llegando.

| Tema | Pantalla | Qué muestra | Prompt |
|---|---|---|---|
| `theme-dia` | **Mi Día** | La principal. Agenda del día, el AHORA y cuatro módulos | `midia` |
| `theme-coach` | **Plan Maestro** | La ruta de las fases, el mes en curso con su auditoría, los 6 medidores del dinero y el tablero mes / día / semana | `planmaestro` |
| `theme-metas` | **Mis Metas** | La línea del tiempo de las metas y 12 metas con su plan | `metas` |
| `theme-basicas` | **Habilidades Base** | 27 fichas de vida práctica con sus videos. **Única fuente**: la sección equivalente de Coach se eliminó | `basicas` |
| `theme-skills` | **En qué invertir tu tiempo** | La interfaz de Habilidades Base: sus indicadores, las 12 habilidades como fichas y el plan de foco; cada una abre su ruta en la ventana de detalle | `skills` |
| `theme-lista` | **Lista de Compras** | 7 categorías; Comida con precios, ticket y costo al mes | `lista` |
| `theme-habitos` | **Hábitos** | La cuadrícula del mes con rachas y la ficha de cada hábito | `habitos` |

**Cada pantalla tiene su prompt** (columna de la derecha, en `prompts-paginas.js`): el icono de la
brújula enseña el de la pantalla activa (`section.slide.theme-….active`), y el de los paneles
*Qué invertir hoy* (`invertir`) y *Qué escuchar* (`didi`) mientras están abiertos. El prompt
`dashboard` rige lo común: rail, barra de apps, rotación y diseño. Una pantalla nueva entra con
su prompt y su línea en `vistas`, o el control 24 lo marca.

**El scroll en el iPad.** Las pantallas están hechas para caber, con sus paneles desplazables por dentro; el Plan
Maestro (siempre) y todas bajo 1024 px se desplazan enteras. Dos trampas de Safari en iOS que Chromium no tiene —y
que por eso ninguna prueba en el navegador ve— dejaban el dedo sin bajar (Adán, 19-nov-2026: *"en Dashboard en varias
páginas no puedo hacer scroll Down"*): la pantalla activa terminaba en `transform:scale(1)` y `filter:blur(0)`, y un
`filter` en la pantalla o en el ancestro de un panel traba el desplazamiento táctil; y las que se desplazan lo ganaban
al recibir `.active`, y iOS no vuelve desplazable un elemento que pasa de `overflow:hidden` a `auto` por una clase hasta
repintarlo. Ahora la activa termina en `transform:none` y `filter:none` —se ve igual y la entrada anima igual— y el
scroll es de la pantalla siempre (`.slide.theme-coach`; bajo 1024 px, `.slide`). El control 58 lo vigila.

Cada pantalla se pinta con su entrada en `RENDERS[i]`, que `showSlide(i)` llama al entrar.
**Ninguna tiene tope de ancho**: `.slide-inner` no lleva `max-width`, así que usan lo que deja el
padding del slide (1440 px a 1600 de ancho, 1728 a 1920) y lo que es lectura pone su propio tope
en caracteres.

---

## Mi Día

La pantalla que más se usa. La agenda es el diseño **"tres franjas plegables"** (dirección C de
`diseno-midia/`). `showSlide` limpia `diaSemanaSel` y `cintaSel` **al salir** de ella.

### La agenda del día — tres franjas plegables

La columna izquierda (420 px, toda la altura) es el día repartido en **Mañana, Tarde y Noche**,
con cortes fijos a **13:00 y 19:00** que no se mueven con el reloj: si dependieran de la hora, la
mañana cambiaría de tamaño a lo largo del día.

**Solo una franja está abierta.** Se abre sola la del bloque en curso —o la primera con bloques si
el día no es hoy— y las otras dos se resumen en **una fila de 61 px**: nombre, rango de horas,
cuántos bloques son y **un punto por bloque, verde si está hecho**. Los bloques `fijo` (ALTEN)
salen como cuadrito y no entran en el `N de M hechos`.

`toggleFranja(k)` abre y cierra. Lo que abras se queda abierto el resto de la sesión: `agFrAbiertas`
es un `Set` en memoria y `agFrAuto` recuerda si ya decidiste tú. **No va a `localStorage`**: es
estado de sesión, no un dato. Si abres las tres, cada una se reparte el alto y desplaza por
dentro, así que la agenda **nunca crece más allá del panel**.

Dentro, una fila por bloque de `RUTINA_TASKS`: **la hora de inicio y la de fin** al margen
(`06:00 – 06:05`), color de categoría en el punto, **el título corto** y la duración (Adán:
*"simplifica todos los títulos de mañana, tarde y noche y pon claramente la hora de inicio y fin de
cada actividad"*). El título es el `corto` del maestro (`tituloCorto`; los de ejercicio, el nombre
de la rutina real hasta el guion); el completo va en el `title` de la fila y en el AHORA. El fin
sale de `finDeBloque`: su `dur`, o el bloque que sigue **en el día**, no en la franja; el último (dormir) termina
cuando arranca el día siguiente. **Cada bloque va en la franja donde pasa la mayor parte de su tiempo**
(`agFranjaBloque`; Adán: *"el bloque del día va más en la noche"*): Didi de 18:00 a 21:45 sale en la Noche
aunque empiece antes de las 19:00, y dormir, que cruza la medianoche, en la franja de su hora. **El bloque en curso va en verde con los minutos que le quedan**, los hechos apagados y
tachados. La pinta `pintarAgendaDia()` desde `renderDia()` con `finDeBloque`, `rtDur`,
`leafItems`, `tituloBloque` y `tituloCorto`.

Arriba: la fecha, el reloj en grande (abre el calendario del año) y el resumen
`0 de 21 bloques hechos · quedan 4h 50m`; abajo, **Marcar el bloque actual** (`quickMarkDone()`) y
*Coach →*. **Tocar una fila** abre ese bloque en el AHORA (`tocarBloque(id)` → `cintaSel`); **tocar
un día de la tira de 7** (`verDiaSemana`) cambia la agenda y la tarjeta Entrenas a ese día; tocarlo otra vez vuelve a hoy. La fila activa se trae a la
vista arriba de su franja, para que se vea lo que sigue, y si es la última de su franja también se abre la
siguiente: a las 18:05, *Al gimnasio* al pie de la Tarde y el ejercicio arriba de la Noche (con las franjas
abiertas, el ejercicio quedaba escondido bajo *Al gimnasio*).

Medido a 1600 px y a 390 px con las tres franjas abiertas: ningún título cortado ni fila desbordada
en martes (20 bloques), sábado (12) y domingo (13).

**Se oculta a la izquierda**, como el rail (Adán: *"la sección donde viene mi horario día a día igual hazla
que se oculte a la izquierda"*): el tirador de arriba a la derecha (`toggleAgenda()`) la pliega a una tira de
64 px con la hora, un punto por bloque en sus tres franjas —verde si está hecho, con anillo el de ahora; tocarlo
abre ese bloque en el AHORA— y el ✓ del bloque actual (`pintarAgendaMini()`). Lo que se gana es para Hoy
aprendes: con la agenda plegada, `#miDiaSecundarios` pasa de 1:2 a 1:3 (Adán: *"que hábitos de hoy, entrenas, qué
invertir hoy se hagan más pequeños a lo ancho, para que hoy aprendes sea más largo"*). A 2048×1040 con el rail y la
agenda plegados, Entrenas/Hábitos/Qué invertir miden 464 px y Hoy aprendes 1391; con
la tarjeta de Entrenas bajo 400 px, el icono de cada día de la tira baja bajo su nombre. Se queda como la dejaste (`dash-agenda-oculta`) y, al
cambiar de ancho, el AHORA, los hábitos y Hoy aprendes se vuelven a medir. En el teléfono no se pliega. **En el celular (600 px o menos) va hasta el final** (Adán, 29-nov-2026: *"en la pantalla de mi celular, no me muestres lo que sigue del día, eso ponlo hasta el final"*): primero el bloque de ahora, Ejercicio, Hábitos y Hoy aprendes, y al final la agenda con la fecha, el reloj y Mañana, Tarde y Noche (`.dia-b>.dia-agenda{order:2}`); ahí la fila activa ya no se trae a la vista, porque movería toda la página hasta abajo. En el iPad y en la PC no cambia.

### La frase del día

`fraseDelDia(i)` elige una de `FRASES_MOTIVACION` por día del año. **Ninguna escribe un saldo, una
fecha ni una deuda a mano**: lo que cambia va con marcadores (`{{tcBbva}}`, `{{bbvaCero}}`, `{{fondo}}`),
y la que depende de una deuda viva lleva `si` (`FRASE_SI`: `bbva`, `deudaCara`) y solo entra al sorteo
mientras sea verdad. Todas sirven al plan vigente: la BBVA quincena a quincena, el BYD con su
mensualidad, el negocio de su papá en piloto automático, la palanca de ingreso de la Fase 1. El
**control 32** del verificador rechaza una frase que nombre una deuda en $0, una deuda viva sin `si`
o un monto escrito.

### El AHORA

La tarjeta de la derecha, bajo la frase del día, `Semana 37 · día 256` y el último commit que trae este dispositivo
(`pintarVersion`, ver *Tu iPad y tu PC*). La pinta
`pintarBloqueDetalle()`: el bloque de la hora actual o el tocado en la agenda, con sus subtareas
o la rutina de gym; **Después, 21:00 · Cena ligera** (el que sigue, con su título corto) y, si el
bloque es de Didi —`esDidi()`: el que empieza por «Didi»; el descanso que solo lo nombra no cuenta—,
**Mientras manejas** con lo mismo que *Audiolibro y podcast* de Hoy aprendes (`didiHoy()`): el audiolibro de la
semana en el primer bloque y el podcast del día en los demás; el fin de semana, el audiolibro. Y el
enlace a *Qué escuchar*.

**El bloque del Plan Maestro dice qué hacer** (`pmBloqueHtml`; Adán, 27-oct-2026: *"aquí ni sé qué debo hacer,
describe mejor pero en el recuadro principal"*). Se parte en tramos con su hora: primero lo que le piden las metas ese
día —las entradas de `META_PLAN` con `bloque:'wd11'`, `dias` y `min`: el CT-GenAI, lunes, miércoles y jueves, los
primeros 15 minutos, con su paso siguiente de Mis Metas— y el resto, **Te toca**: la primera tarea de la fase sin
palomear del mes, la misma que marca el tablero, con su detalle, su casilla *Ya quedó* (`pmCheck`, la misma de
siempre) y *Ver el mes en el Plan Maestro*. En el celular, *Después, …* va en su propio renglón.

**Cabe sin desplazar** (Adán: *"aquí no quiero hacer scroll down, ponlo como en 2 columnas y que se
vea muy bien"*). El título es el corto (`tituloCorto`) y lo que el completo dice después del guion
va al lado en gris (`.blq-det`: *Rutina de la mañana · ducha, cabello, piel y suplementos*). **Los
pasos** (`pasosHtml()`; Adán: *"en rutina de la mañana aquí no se ve bien, quiero que mejores el diseño
de esta tarjeta, también la rutina de noche"*) van en **tres columnas**: una por sección —Ducha y
cabello, Piel y minoxidil, Suplementos—, con su cuenta (*2/5*) y su línea divisora; una sección con
muchos pasos toma dos columnas, y así la rutina de la noche va en dos filas. Sin secciones, una lista
en dos columnas. Cada paso es un renglón que **se palomea al tocarlo** (`marcarPaso()`, con clic,
espacio o Enter) y arriba a la derecha va el avance del bloque (`pasosAvanceHtml()`: *3 de 12 pasos*,
con su barra); con el último, el bloque queda hecho. Sin tarjetitas ni borde de color: en el tema claro
su fondo desaparecía y solo quedaba el borde cian, como un paréntesis. La rutina de gym, en una rejilla
de dos. El AHORA mide 34 vh como mucho —desde 1000 px de alto, hasta 372 px, para que la rutina de la
mañana quepa con su línea de dosis— y, si ni así cabe, `pintarBloqueDetalle()` le pone
**`.apretado`**: cada paso en una línea, con la imagen más chica, sin la línea de abajo y el *Qué es*
en su icono, y la indicación de cada ejercicio en una línea; en pantallas de 940 px de alto o menos,
además, recupera el tope de 34 vh. Si aun apretado no cabe —el gym con siete ejercicios, la caminadora y el abdomen
incluidos—, **`.muy-apretado`** lo pone en tres columnas, sin la indicación (está en su ficha, al tocar el ejercicio) y
con la imagen de 32 px. Se vuelve a decidir al cambiar el tamaño de la ventana. Es
contenedor (`ahora`): angosto en escritorio (menos de 1000 px), cada paso enseña solo su nombre. En el
celular va en una columna y sin tope, con el nombre en dos líneas. Medido con las rutinas de la mañana
(de 9 a 13 pasos) y de la noche: a 2048×1040, 2560×1440, 1920×1080 y 1600×1000 caben enteras, con su
línea de dosis; a 1440×900, 1366×768 y 1280×800, apretadas y sin desplazar. Los seis días de gym, de 5 a 7
ejercicios, caben sin desplazar de 2048×1040 a 390 px; el lunes y el sábado van `.muy-apretado` desde 1440×900.

### Los módulos

Rejilla de dos columnas que toma lo que queda de alto. **A la izquierda**, un tercio: *Entrenas* arriba y
*Hábitos de hoy* abajo, mitad y mitad. **A la derecha**, los dos tercios que quedan, a todo lo alto:
*Hoy aprendes*, que lleva *Qué invertir hoy* —la tarjeta *Tu dinero hoy*— como una de sus seis (Adán: *"quita esta sección
[Python] y pon ahí el recuadro que tenemos de qué invertir hoy y acomódalo como los demás recuadros"*).
**Ningún módulo deja hueco al pie**: el alto que sobra lo reparten sus renglones.

Tu dinero y la fase no están en Mi Día (Adán: *"todo eso ya está en la otra página de Coach y se
repite info, solo déjame lo de invertir hoy"*): sus cifras viven en Coach y en el Plan Maestro.
`renderHeroDinero()` y `renderHeroFase()` siguen en el archivo con su guarda, sin llamarse.

| Módulo | Qué muestra | Fuente |
|---|---|---|
| **Ejercicio** (*Lo que entrenas hoy*, debajo; *Abrir →* lleva a la página) | El día que se mira —hoy, o el que tocaste en la tira— en grande (si no es hoy, su nombre en verde arriba), **sus ejercicios** con series×reps y peso, en una línea los tres días que siguen y la tira de 7 días como chips de foto (`#heroWeekStrip`). El peso es el último que registró Ejercicio (naranja; mismo criterio que su `ejUltimo()`) o el inicial de `EJ_PESO_INI` (gris), solo en kg; un ejercicio con todas sus series hechas ese día va en verde, y tocar su nombre abre **su ficha** (ver *La ficha de un ejercicio*, abajo). *Ejercicio →* (`#diaEntrenaLink`) abre el día elegido con `?dia=N`. `.dia-entrena` es `display:contents`: **la lista y la tira se reparten el alto que sobra** —cada renglón crece con lo suyo al centro y la tira va de 52 a 92 px—, y bajo cada ejercicio va su indicación (`.de-ex-cue`, la misma de su `title`) donde cabe: `deAjustar()` la prueba en dos líneas, luego en una y, si ni así cabe la lista entera, la quita (al pintar y al cambiar el tamaño; en el teléfono no va). Medido: a 2048×1040 la tarjeta mide 427×346, sin indicaciones y con la tira en 85 px; a 2560×1440, 555×539, con las indicaciones en dos líneas; a 1366×768 y 1280×800 la lista ya no cabe entera y desplaza por dentro | `renderDiaEntrena()` sobre `D.gym.rutina` o `GYM_RUTINA_DEFAULT`; el ✅ sale de `gymSesiones()`, que normaliza `mirutina_v1.sesiones` (objeto por fecha desde el 1-sep-2026, lista antes) |
| **Hábitos** (*Los que tocan hoy*, debajo; *Abrir →* lleva a la pantalla) | Los que tocan hoy con ancla, racha (🔥 desde 3) y `2 de 5`; se marcan aquí mismo. **Caben todos sin desplazar**: letra chica (11.5 px el nombre, 9.5 px el ancla) con el ancla debajo y, si la lista no cabe así, `.compacto` pone el ancla en la misma línea, cortada con `…` y completa en el `title`. `renderDiaHabitos()` lo decide midiendo la lista, también al cambiar el tamaño de la ventana. **Los renglones se reparten el alto que sobra**, hasta 52 px cada uno (`.dh-list .dh-row`): sin hueco al pie. Medido con 10 hábitos: a 2048×1040, 1920×1080, 1600×1000 y 1440×900 en una línea, repartidos a todo lo alto; a 2560×1440, en dos líneas; a 1366×768 y 1280×800 todavía quedan dos abajo. Con 440 px de alto o más la letra y el aire de cada renglón suben (`@container`) | `HB.hoy()` / `HB.toggleHoy()`, la API que expone `habitos.js` — el mismo toggle de la cuadrícula |
| **Hoy aprendes** | Seis tarjetas iguales (Adán: *"estos 6 quiero que los dividas en partes iguales en el diseño de esta sección y que se vea bien, con info resumida pero importante"*): *Alemán*, *Audiolibro y podcast*, *Tu dinero hoy*, *Examen de certificación*, el *Ejercicio* de la habilidad del plan y *Habilidades para la vida*. **Cada una se entiende sin conocer la app** (abajo, *Las seis tarjetas de Hoy aprendes*) y lo que estudias **lo decide Coach** (abajo, *Lo decide Coach*) | `renderHeroAprender()` con `alemanHoyHtml()`, `escucharHoyHtml()`, `invertirHoyHtml()`, `istqbHtml()`, `pasoSemanaHtml()` y `fichaEnCursoHtml()`, todas por `apTarjeta()` —las del alemán y el ISTQB, por `apFila()`, que le pone ↻— |

**Tamaños.** Bajo 940 px de alto el AHORA baja a 30 vh (34 si va `.apretado`) y desde 1000 px puede llegar a 372 px; bajo 1280 px de ancho la agenda mide 360 px y los módulos siguen en sus dos columnas;
bajo 900 px, Entrenas y Hábitos van lado a lado y, debajo, a todo lo ancho, Hoy aprendes; bajo 600 px, uno por fila, en una columna `minmax(0,1fr)` —con `1fr`, el ancla más larga de un hábito ensanchaba la columna y los módulos se salían de la pantalla—. Medido a 390 px: sin desbordes.
**Al medir Mi Día, la hora importa**: el alto cambia con el bloque actual y los que
quedan, así que dos medidas a horas distintas no son comparables.

### Las seis tarjetas de Hoy aprendes

Adán, 19-oct-2026: *"si una persona que no sabe de mi app no va a saber ni de qué se trata, debe ser muy claro"*,
*"quería algo preciso y conciso"* y, sobre una versión llena de texto: *"no hay nada ordenado… nada visualmente
atractivo, con contenido simple, está muy saturado y no me aporta nada"*. Por eso **las seis tienen el mismo cuerpo
y en el mismo orden** (`apCuerpo()`), con poco texto:

1. **El título** (`.ap-mat`: 12.5 px en negritas y en el color de su materia) es **el nombre de la página o ventana
   que abre**, el mismo que lleva esa ventana arriba y el renglón de «Cómo lo decide Coach» (Adán, 25-oct-2026:
   *"estos títulos ni siquiera coinciden con los de la página de html… al menos pon ese título y abajo qué es más específico"*): *Alemán de hoy*, *Qué escuchar mientras manejas*, *Qué invertir hoy*,
   *Examen ISTQB CT-GenAI*, *Coach · Habilidades* y *Habilidades Base*.
2. **Lo específico**, debajo, en una línea gris (`.ap-sub`): qué es y para qué —*Ejercicio de mentalidad · elegido por
   ti · con el libro Atomic Habits*—.
3. **Lo de hoy, en su ficha** (`.ap-hoy`): un recuadro bajo, con fondo suave del color de su materia —el de la acción
   en *Tu dinero hoy*— y a su altura natural (Adán: *"hazlo muchísimo más pequeño"*), con lo de hoy en 16 px y la
   letra de los títulos (`.ap-big`; 14.5 px bajo 280 de ancho) y, debajo, **un solo detalle** en 11.5 px (`.ap-det`).
   Lo de hoy siempre es un nombre corto —el tema del alemán, el libro, la acción, el tema del examen, el paso o la
   guía—, nunca una instrucción, y **el detalle dice de qué se trata** (Adán: *"dime de qué se va a tratar… debe ser
   más descriptivo"*): una palabra suelta o *vale 2 puntos* no lo decían. A 2048×1040 la ficha mide 66 px de alto.
4. **El pie** (`.ap-pie`), pegado abajo —a la misma altura en las seis—: el avance con sus tramos o lo que sigue.

La foto ocupa el 40 % del alto de la tarjeta (el 44 % desde 440 px). Ningún renglón se corta con «…»: si uno no cabe
entero, `apAjustar()` lo quita: primero el pie y, si la ficha no cabe, su detalle y luego el *para qué es*; lo de hoy es
lo último que se va (medido de 1280×800 a 2560×1440, con la agenda abierta y plegada, y a 390 px: las seis fichas se
ven). Los textos están escritos para la tarjeta, nunca son un pedazo del catálogo: la
instrucción corta de cada paso de ejercicio (`corto` en `APRENDIZAJE`, en el maestro), de qué trata cada audio con su
título en español (`trata` en `DIDI_AUDIO`), la idea de cada paso de las guías que tocan primero —networking,
persuadir y dinero— (`HB_IDEA`; las demás dicen el nombre del paso), el tema de cada capítulo del examen, corto
(`IQ_CAP_LLANO`) y de qué trata (`IQ_CAP_TRATA`), de qué trata cada sección del vocabulario (`trata` en
`Aleman/vocab-datos.js`) y el nombre llano de tres habilidades (`SK_LLANO`: *escritura persuasiva*, *programación*,
*análisis de datos*). Nada de siglas sueltas: *K10 · 03* se lee *Lección 3 del capítulo 10* (`alNumTxt()`) y las
cuentas dicen de qué son. El control 34 del verificador exige que las seis usen `apCuerpo()`, el `corto` de cada
paso, el `trata` de cada audio, una idea por paso en `HB_IDEA` y que lo de hoy quepa en su ficha: temas del examen
de hasta 32 letras y nombres de paso de hasta 50. Y que cada sección del vocabulario y cada capítulo del examen
traigan su frase de qué trata.

| Título | Para qué es | Lo de hoy, en su ficha | El detalle | El pie | Tocarla abre |
|---|---|---|---|---|---|
| **Alemán de hoy** | *Para mudarte a Alemania · hoy, 10 palabras y una lección* | El tema de las diez palabras: *Trámites* | De qué trata: *Los papeles al llegar: empadronarte, extranjería, llenar formularios y conseguir cita* | Los tramos de la lección y *Lección: Practicar el pasado · 0 de 10* | Su ventana (`abrirAleman()`); arriba, *Practicar* o *✓ practicaste* y ↻ |
| **Qué escuchar mientras manejas** | *Audiolibro y podcast · de Thomas Stanley* | El libro, con su título en español (busca en Spotify) | De qué trata | *El libro, a las 07:40; hoy también, un video de IA* | La foto y *Qué escuchar*: su panel (`abrirDidi()`); ↻, el siguiente libro |
| **Qué invertir hoy** | *Tu dinero hoy: el colchón, el BYD y a invertir, en ese orden* | La acción en el color de su paso: *Manda $2,050 al colchón* (cian), *Todo al BYD, a capital* (naranja) o *Hoy inviertes …* (verde); con saldo en la BBVA, *Paga … a tu tarjeta* (rojo) | En qué paso vas y tus cifras: *Llevas … de $35,000; se llena el 15 ene 2027 y después todo va al BYD* | El siguiente envío con su día y su destino | El panel *Qué invertir hoy* (`abrirGBM()`). Sale de `pasoInversionHoy()` (`corto`, `det`, `pie`), la regla del panel; todo por `money()` |
| **Examen ISTQB CT-GenAI** | *La pregunta del día · lo presentas en ene 2027 · vale 2 puntos* | El tema de la pregunta, corto: *Cómo pedirle cosas a la IA* | De qué trata el capítulo (`IQ_CAP_TRATA`); contestada, el resultado va arriba (*✓ correcta*) | Tu marcador de la semana | Su ventana, con la pregunta completa (`abrirIstqb()`) |
| **Coach · Habilidades** —la habilidad del plan (`aprendeFoco()`)— | *Ejercicio de mentalidad · libro del mes: Atomic Habits*; la foto es la portada del libro del mes | El nombre del paso: *Lo alto no se mantiene solo* | Su instrucción corta (`corto`) | Los tramos y *Paso 1 de 6* y, a la derecha, la página del libro: *Hoy, hasta la pág. 12* (*El lunes…* si hoy no lees); en la última semana del mes, *En diciembre: Why We Sleep*, y *Terminado · sigue…* si ya lo acabaste; arriba, «‹» / «Siguiente ›» | Su ruta (`abrirSkillDetalle()`) |
| **Habilidades Base** | *Habilidades para la vida · guía paso a paso* | El nombre de la guía | La idea del paso que toca | Los tramos y *Paso 1 de 20*; arriba, «‹» / «Siguiente ›» | La guía completa (`abrirHabilidadDetalle()`) |

**Arriba**, *🎓 Hoy aprendes*, «Cómo lo decide Coach» (`abrirComoDecide()`), la fecha y *N de 6 hechas*, con
una barra de seis tramos, uno por tarjeta, que se llena con lo hecho hoy: el alemán al abrir su ventana, al
practicar sus palabras o al hacer un ejercicio de una lección (`alemanPracticoHoy()`), el audiolibro al tocar
lo que vas a escuchar, *Tu dinero hoy* al abrir su plan (`aprendeVisto('invertir')`), el examen al contestarlo, y
el ejercicio y la guía al abrirlos (`aprendeVisto('paso')`, `aprendeVisto('hb')`). En el ejercicio y la guía,
«‹» / «Siguiente ›» (`apSiguiente()`; Adán: *"si no me gusta alguna de las que me recomiendas, pon un botón como
que siguiente"*) pasan a otra opción y la elección se queda; mientras no sea la recomendada, el título dice
*elegido por ti* (o *elegida*) en su línea de abajo y «↺» vuelve a ella. Las ventanas dicen lo mismo arriba: la de
la habilidad, *Coach · Habilidades · …* (`abrirSkillDetalle`), la guía, *Habilidades Base* (`abrirHabilidadDetalle`), y
el examen, *Examen ISTQB CT-GenAI* con *La pregunta del día* debajo; en «Cómo lo decide Coach» cada renglón lleva el
nombre de su página y la capa 3 se llama *Coach · Habilidades: lo que más sube tu nivel*. El ejercicio recorre las habilidades que tienen ruta —primero las del plan, después por
retorno (`habConRuta()`)— sin tocar la ruta abierta en *En qué invertir tu tiempo*; lo que escuchas sigue ese
foco. Las dos elecciones se guardan en `dash-avance-v1`, que también decide «SIGUIENTE» en Habilidades Base.

**Todo lleva foto** (Adán: *"todo quiero que tenga imágenes, no dejes nada vacío y menos con solo iconos"*): el
alemán, la del tema de su vocabulario o de su familia (`apFotoAleman()`; en su ventana, la lección lleva la suya,
`apFotoLeccion()`, de `Aleman/fotos/`); el examen, la de su capítulo; el audiolibro y el ejercicio, la portada
del libro (`apFotoLibro()`) o, sin libro, la de su habilidad (`apFotoSk()`; Networking, Ventas, Liderazgo,
Finanzas y Mentalidad usan la de su ficha de Habilidades Base); la guía, la suya, y *Qué invertir hoy*, la de
su paso: la planta que crece de las monedas mientras pagas la tarjeta y la gráfica de bolsa en la laptop cuando toca
invertir (`inv-crece`, `inv-bolsa`, de Rawpixel, CC0, a 720 px; Adán, 26-oct-2026: *"usa una mucho mejor foto"*). La bandera es CSS (`.flag-de`): el emoji 🇩🇪 sale como «DE» en Windows.

**La rejilla se acomoda a su propio ancho** (es el contenedor `aprende`): desde 760 px, 3×2, con la foto arriba a
todo lo ancho —un libro, en su 2:3 sobre su propia portada desenfocada— y los controles encima de ella; desde
440 px, 2×3, con la foto a la izquierda (en una tarjeta de menos de 360 px, «Siguiente» se queda en su flecha para
que el título quepa a su lado; el título usa hasta dos líneas);
más angosto, una columna. **En escritorio las seis miden lo mismo** y toman el alto que le queda a la columna
(104 px como mínimo en 2×3 y 200 en 3×2; con menos, desplaza); en 3×2 la foto es el 34 % del alto de la tarjeta
(el 40 % en una tarjeta de 440 px de alto o más) y lo de apoyo (`.ap-opc`) solo sale en escritorio. `apAjustar()`
quita lo que no cabe entero y recorta el primer bloque que no cabe a las líneas que le quedan, con «…» —nunca a
media línea—, al pintar, al cambiar el tamaño de la ventana y al terminar de cargar cada fuente; en una tarjeta de
menos de 130 px de alto la frase de qué se trata se va, para que quepa el título. En el teléfono el texto va en el
flujo, con su tope de líneas. Medido: a 2048×1040 —la pantalla de Adán, 2560 al 125 %— cada tarjeta mide 401×307
y enseña lo esencial de cada una; a 1920×1080, 369×327; a 2560×1440, 529×500, con lo de apoyo; a 1600×1000,
289×288, y a 1440×900, 249×245, en 3×2; a 1366×768, 358×119, y a 1280×800, 326×130, en 2×3, con el título, la
foto y lo principal. En ninguno desplaza la columna; a 390 px va en una columna sin desbordes.

### Lo decide Coach

Adán: *"toda esa sección de hoy aprendes debe regirse por coach… pon de prioridad eso que deseo lograr y
lo que está planeando coach y subir mis habilidades, pero no quiero que quede al aire"*. Cada tarjeta
tiene un **orden con su porqué**, sacado del plan de Coach —las metas con fecha de la fase en curso
(`PHASES`), el foco de habilidades (`CIFRAS.HAB_FOCO`) y el nivel de cada una (`SK`)—, y cada día toca
**el primero de ese orden que todavía no haya salido**. ↻ (`aprendeOtra()`) y «Siguiente» pasan al que
sigue: nada sale al azar.

| Tarjeta | El orden de Coach | Dónde |
|---|---|---|
| **Alemán** | **La lección**: la del Kapitel que ve en clase (`ALEMAN_LECCIONES.kapitel()`, con `kapitelAleman` del maestro), con la regla del inicio de Alemán —la que dejó a medias y practicó por última vez; si no, la primera sin terminar en el orden en que conviene estudiar el Kapitel; con todo hecho, el minitest de K10·03—. No cambia cada día: sigue a lo que practicas, y «Siguiente», en su ventana, recorre el Kapitel, luego el A2 y el A1. **El vocabulario**: diez palabras al día (`AL_VOC_DIA`), en este orden: el nivel de la etapa —A2, el que pide Esslingen, hasta que empieza la Fase 2; desde ahí, B1— y, dentro, lo que vas a necesitar primero al llegar (`AL_COACH_TEMAS`: trámites, piso, dinero, salud, teléfono, ciudad, súper), luego la casa, la escuela y el trabajo; lo demás, al final. **Cada día, un solo tema** (`alemanTanda()`; Adán: *"quiero que las tarjetas de vocabulario sean de un tema en específico y no diferentes"*): el de la primera palabra de ese orden que no ha salido; salen las suyas, primero las del nivel y, si no llegan a diez, las de los otros niveles del mismo tema —si después de las diez le quedarían menos de cinco, salen todas, hasta 14—. Simulado en 14 días seguidos desde cero: Trámites, Buscar piso, Dinero y banco, Salud (dos días), Teléfono y correos, Ciudad (tres), En el súper (dos) y Casa, siempre uno por día. Y su repaso espaciado: vuelven al día siguiente y, si te las sabes, a los 3, 7, 14 y 30 días | `ALEMAN_LECCIONES.queToca()`, `alemanVocabHoy()`, `alemanTanda()`, `aprendeOrdenAleman()`, `aprendeEtapaAleman()`, `alemanRepasoHoy()` |
| **Audiolibro y podcast** | El foco de Hoy aprendes (`aprendeFoco()`: el del plan o el que eligió con «Siguiente» en el paso de la semana), luego el siguiente foco del plan y las demás por retorno; lo que está en pausa no entra. Si el foco tiene menos de dos opciones, se completa con lo que sigue. El audiolibro es de la semana: se decide el primer día que lo ves y se queda hasta el lunes aunque el orden cambie a media semana —el del paso de la semana si su libro está en el catálogo o, si no, el primero del orden que todavía no te haya tocado—; ↻ pasa al siguiente y también vale la semana. El podcast, el siguiente cada día | `didiHoy()`, `didiGruposOrden()`, `didiLibroSemana()` |
| **Tu dinero hoy** | No es un orden de estudio: es el paso del Plan Maestro para tu dinero de hoy, la misma regla que su panel (`pasoInversionHoy()`): con la BBVA en cero, el colchón, el BYD hasta cero y a invertir (`CIFRAS.pasoAhorro`). Lo que mandas hoy y los envíos que siguen salen de `CIFRAS.planAhorro` (`ahDia`, `ahSig`, `ahTxt`) | `pasoInversionHoy()`, `invertirHoyHtml()` |
| **Examen de certificación** (ISTQB) | El capítulo con más puntos en juego —lo que vale en el examen (`EXAMEN_GENAI.blueprint`: el 2 vale 16 de 46) por lo que falta de acierto ahí; con menos de tres respuestas cuenta la mitad— y, dentro, las de 2 puntos. Las contestadas no vuelven | `aprendeOrdenIstqb()`, `istqbEnJuego()` |
| **Ejercicio de habilidad** (el paso de la semana) | El foco del plan para hoy (`habRecomendada()`), paso a paso. **El libro va aparte, uno por mes** (abajo, *El libro del mes*) | `aprendeFoco()`, `libroMes()` |
| **Habilidades para la vida** (Habilidades Base) | `HB_PLAN`: lo que pide la Fase 1 (Networking por las cartas de recomendación, Persuadir por la palanca de ingreso, Dinero), lo de antes de irte, lo de Alemania y lo demás; vino, coctelería y citas esperan mientras dure la meta de alcohol. El grupo se mueve con la fase (`hbRango()`) y, a igual grupo, va primero la ya empezada | `hbEnCurso()` |

- **Sin repetir**: lo que salió vive en `dash-aprende-v1` → `salio`. Las palabras no vuelven hasta recorrer
  su orden entero, salvo en su repaso; una pregunta del ISTQB sin contestar vuelve a la semana
  (`APRENDE_MEMORIA`), porque su capítulo sigue siendo el que más puntos tiene en juego.
- **Fijo en el día**: lo de hoy se fija al primer vistazo (`hoy.fijo`); si lo estudias o lo contestas, se
  queda con su ✓. Con otra fecha se empieza en limpio.
- **Lo que sigue**: *Audiolibro y podcast* enseña, donde cabe, los audiolibros de las próximas semanas
  (`didiLibrosLuego()`) y el alemán, en su ventana, el tema que sigue mañana (`alemanTemaLuego()`), sin apuntarlo como salido.
- **El libro del mes** (`libroMes()`, en `dash_libromes_v1`; Adán, 26-oct-2026: *"cuando toque alguna habilidad que tenga que ver con un libro, cámbiala mes a mes, por ejemplo este mes compré Hábitos Atómicos y quiero leerlo todo el mes y ya a final de mes debes recomendarme otro de acuerdo a la habilidad"*): el
  ejercicio de Coach · Habilidades va paso a paso, pero el libro dura el mes entero, aunque avances o cambies de paso.
  Uno que empiezas después del día 20 cuenta para el mes siguiente —los días que sobran son de ventaja: *Atomic
  Habits*, empezado el 26 de octubre, es el de noviembre—. **Lo que dices que lees manda**: `PROYECTO.libroEnCurso`,
  en el maestro, se pone una vez como libro del mes (bandera `dicho`, con su id y su fecha) sobre lo que se eligió
  solo, aunque la ruta del ejercicio sea otra; lo que muevas después no se revierte. Sin libro dicho, el primero
  sale como el que sigue. **El que sigue** (`lmSiguiente()`) sale de la ruta del foco
  (`aprendeFoco()`) en el orden de sus pasos y, si ya no le quedan libros sin leer, de las siguientes en el orden de
  Coach (`habConRuta()`), sin las que están en pausa; ↻ *Otro* pasa al siguiente candidato (`lmOtro()`). En la última
  semana la tarjeta ya lo dice, para que alcances a comprarlo; el día 1 entra solo y el de antes pasa a los leídos.
  **El ritmo** (`lmRitmo()`) reparte las páginas de la biblioteca (`pags`) entre los días de lectura de su mes, que
  salen del bloque de lectura de la rutina (`lmBloque()`: la subtarea *Lectura* del cierre del día, de lunes a viernes
  a las 22:20, 10 minutos): *Atomic Habits*, 323 páginas en 26 noches, unas 13 por noche. En la ventana de la
  habilidad, arriba de Recursos (`lmLadoHtml()`): el libro con su barra, *hasta qué página vas hoy* y *Ya lo terminé*
  (`lmTerminar()`: lo marca y sigue siendo el de su mes), y el del mes que sigue con su porqué —de qué ruta y con qué
  paso va—, *Otro* y *Empezarlo ya* (`lmEmpezar()`: el que sigue arranca hoy; el de antes, si no lo terminaste,
  vuelve a la lista). En la agenda, el paso *Lectura* dice el libro y la página del día que miras (`lmLecturaTxt()`).
  Medido con la fecha simulada: el 31 de octubre (sábado) dice *El lunes, hasta la pág. 75*; el 25 de noviembre, *En
  diciembre: Why We Sleep*; el 2 de diciembre, *Why We Sleep* desde el 1, hasta la página 31 de 360.
- **El audiolibro, por semana** (`didiLibroSemana()`): se fija en `dash-aprende-v1` → `semana` con el número de
  semana, y lo que ya salió vive en `salio`. Medido con la fecha simulada del 10 de octubre al 2 de noviembre
  de 2026: el libro no cambia en la semana; ↻ un martes se queda hasta el domingo aunque el miércoles cambies
  de foco, y el lunes entra el siguiente del orden.
- **A medianoche** `tickClock()` repinta Mi Día (`renderDiaHero()`) aunque el Dashboard siga abierto.

**«Cómo lo decide Coach»** (`#comoDecideOverlay`, `comoDecideHtml()`), a pantalla completa: arriba, en tres columnas y con una foto en cada renglón, lo que manda y en qué
orden —tus metas con fecha (`CD_METAS`: ids de tareas de la Fase 1, con su mes y tachadas si ya están en
`coach_checks_v1`), el plan (la fase y el foco con su entregable) y las cinco habilidades con más
retorno, sin la IA—; abajo, tarjeta por tarjeta con su foto, en tres partes con su etiqueta: **hoy**, **lo que sigue** y **cómo
se decide** (Adán, 26-oct-2026: *"lo que me interesa es saber qué seguirá después y además cómo decides qué va"*). **Cómo se decide** va como lista (*"dale mucho mejor formato, se ve muy mal"*): una regla
por renglón, su nombre corto a la izquierda en el color de la tarjeta —*La lección*, *Las palabras*, *El repaso*,
*1 · Tu colchón*, *2 · El BYD*…— y una frase a la derecha (`.cd-rs`; en el teléfono, uno debajo del otro). Lo que sigue (`cdSigue`) sale de las mismas funciones que
eligen: las lecciones que quedan del Kapitel y los temas de las palabras con los días que les quedan; los audiolibros de
las semanas que vienen; los próximos envíos con su destino, el día en que se llena el colchón y el día en que el BYD queda en cero; los
capítulos del CT-GenAI por leer con su fecha; el libro del mes que sigue, los pasos que siguen de la ruta y, si la elegiste tú, cuál es la de Coach;
los pasos que siguen de la guía y las guías de después. Debajo de la del examen, la tabla de capítulos por puntos en
juego. Todo **en la misma rejilla que Hoy aprendes en Mi Día** (Adán, 25-oct-2026: *"ordénalos de la
misma forma que están originalmente en Mi Día, para no revolverlos"*): 3×2 —Alemán de hoy, Qué escuchar mientras
manejas y Qué invertir hoy arriba; Examen ISTQB CT-GenAI, Coach · Habilidades y Habilidades Base abajo—, 2×3 bajo
1180 px y una columna bajo 760, como allá. Las capas van en una columna bajo 1180 px. Sale de las mismas funciones que eligen. Mientras está abierto Mi Día no rota y
la brújula del prompt se oculta; se cierra con ✕, clic fuera o Escape.

Medido con la fecha simulada, 40 días seguidos desde el 10 de octubre de 2026 sin estudiar ni contestar
nada: las palabras, diez al día sin repetirse (ver *La ventana del alemán*); el ISTQB, del capítulo 2 y
nunca la pregunta de la víspera; el podcast, nunca el del día anterior, y el audiolibro cambia los
lunes. El vocabulario pasa al B1 en marzo de 2027, el mes de la tarea `a1-35` (tu plan a B1).

### La pregunta del ISTQB del día

Una de las 156 preguntas de los dos bancos del simulacro (`EXAMEN_GENAI` y `EXAMEN_GENAI_B`, los mismos
de Mis Metas), la primera del orden de Coach que no hayas contestado (*Lo decide Coach*), **o la del capítulo que
elijas, al azar** (ver *De qué capítulo*, en su ventana). En la columna va en dos
líneas con *Responder*, o el resultado cuando ya la contestaste, y lo contestado en los últimos 7 días con el último
simulacro (`istqbMarcador()`).

Tocarla abre su ventana, `#istqbOverlay` (`abrirIstqb()`): a pantalla completa, con el alto **que de
verdad se ve** (`dvh`), y opaca. **Para que el dedo desplace en el Safari del iPad** (Adán, 27-nov-2026: *"en examen
istqb no puedo hacer scroll down"*): el alto va en `dvh` —con `vh` Safari cuenta la pantalla sin su barra y el pie de la
ventana queda debajo de ella—, la tarjeta abierta va sin `transform` y las columnas piden el desplazamiento táctil
(`-webkit-overflow-scrolling`); el simulacro (`#xg-overlay`) lleva lo mismo, más `overscroll-behavior: contain` para no
pasarle el gesto al Dashboard de abajo. En Chrome, con gestos táctiles, ya desplazaba: el fallo es solo de Safari. Adán, 22-oct-2026: *"está muy saturada de información, quita la más
innecesaria, las preguntas hazlas más pequeñas pero dale un mejor formato de texto"*. Por eso lleva **dos columnas**
(`istqbPintar()`) bajo una franja a todo lo ancho, y bajo el título una sola línea con por qué Coach la eligió
(`iqPorQue`): los puntos en juego de su capítulo y si es el que más tiene.

- **El simulacro completo, arriba** (`istqbSimHtml`; Adán, 18-nov-2026: *"diferentes tipos de examen completo y mostrar
  la opción al principio de la ventana… no me da la opción de iniciar la simulación del examen completo"*): sus cuatro
  juegos —Examen A, Examen B, Mezcla y Tus fallos, ver *El simulacro del ISTQB CT-GenAI*—, cada uno en un botón con lo
  que es (el de Tus fallos, cuántas fallaste y cuántas no has visto), de cuatro en fila o, bajo 1000 px, de dos en dos,
  y el reloj: 75 minutos, tu caso, o 60
  (`istqbReloj`). **Tocar un juego empieza el examen** ahí mismo (`istqbSimulacro` → `XGenAI.iniciar`, con lo que dice
  `XGenAI.estado()`). Si hay uno a medias va primero *Reanudar*, a todo lo ancho, con lo que llevas y el tiempo que queda
  (`istqbAlSimulacro()`), y empezar otro pide confirmar, porque ese se pierde.
- **De qué capítulo** (`iqCapSelHtml`, `istqbElegirCap`; Adán, 27-nov-2026: *"solo me muestras preguntas de un capítulo
  en específico, debes poner un botón para que seleccione qué capítulo quiero que me hagas preguntas y recuerda que deben
  ser aleatorias"*): arriba de la pregunta, *Preguntas de* con siete botones —**Coach elige** (el capítulo con más puntos
  en juego, el orden de siempre), **Todos, al azar** y **Cap. 1** a **Cap. 5**, cada uno con su tema y cuántas le quedan
  sin contestar en el `title`— y debajo, de qué trata el elegido y cuántas quedan. Tocar uno trae al momento una pregunta
  de ese capítulo. Con un capítulo o con todos, `aprendeOrdenIstqb()` baraja el banco cada vez (`iqBarajar`), así que cada
  pregunta nueva sale al azar entre las que no has contestado y no salieron en la semana; contestadas todas, vuelven al
  azar. La elección vive en `dash-aprende-v1.istqbCap` (`istqbCapElegido()`: sin valor, Coach; 0, todos; 1 a 5, ese
  capítulo), y la línea bajo el título lo dice: *Practicas el capítulo 3, al azar: quedan 33 de 39 sin contestar*.
- **La pregunta** (`iqPreguntaHtml`), en una hoja centrada de 820 px (`.iqv-hoja`). Arriba, en etiquetas, su capítulo
  con el nombre oficial, su nivel K —el `title` dice qué pide ese nivel y cuántos puntos trae el examen de él (`IQ_K`,
  `iqKExamen`)— y lo que vale. Si trae caso, **el caso va aparte**, en su recuadro, y **la pregunta debajo, en
  negrita** (`iqPartes`: se parte en su último «¿»; 72 de las 156 traen caso). La pregunta mide 14.5 px y las opciones
  13 (Adán, 18-nov-2026: *"reduce el tamaño de la letra"*; el caso, el porqué y el glosario, 13 y 12). Se contesta tocando una opción o con 1 a 4 (o A a D), y **cada pregunta se contesta una vez**: la primera
  respuesta es la que cuenta, como en el examen. Contestada, la buena en verde con *Correcta*, la tuya en rojo con *Tu
  respuesta*, *Siguiente pregunta* (también Enter) y, debajo del glosario, **el porqué** y **lo que dice el syllabus**
  (`ctGenaiFuente`, con su objetivo): la sección, cada frase textual con su página del PDF y *Abrir el syllabus en la
  página N*. Antes de contestar no hay nada que la responda: primero se recuerda y después se lee.
- **El glosario de la pregunta** (`ctGenaiTerminos`, de examen-genai.js; Adán, 18-nov-2026: *"abajo de cada pregunta y
  su respuesta debemos tener el glosario de las palabras que se ocupan en la pregunta, para entender conforme a la
  marcha… subrayar de otro color las palabras claves y que tenga el mismo color en el glosario"*). Los términos del
  temario que salen en el caso o en la pregunta van subrayados, y el glosario va debajo de las opciones: cada término
  con qué es y por qué importa al probar, en llano, un ejemplo de pruebas —casi siempre automotriz— y, si el programa
  trae una frase que lo explica, esa frase textual con su página (Adán: *"hay algunas palabras del glosario que no
  están explicadas con más detalle y no se comprende del todo"*). Los tres más
  específicos (los que salen en menos preguntas) llevan color —azul, amarillo y magenta: la terna que pasa la
  validación de paleta en claro y en oscuro sin confundirse con el verde de *Correcta* ni el rojo de *Tu respuesta*— y
  el mismo color en su renglón del glosario; los demás, gris; hasta seis por pregunta. **Lo que se pregunta se explica
  al contestar** —el término en negritas, el de la misma sección del programa o el que sostiene su cita—: antes dice
  *Es lo que te preguntan*. Contestada, el glosario suma los términos de las opciones.
- **Cómo vas** (`iqVasHtml`), en 420 px y **contraíble** (`istqbLado`; Adán, 18-nov-2026: *"del lado derecho hazlo
  contraíble así para evitar ruido visual en mi iPad"*): su botón, arriba, dice *Cómo vas* con los capítulos leídos y
  cómo va la semana; cerrado, la columna queda en una franja de 46 px con eso en vertical —bajo 1100 px, en un
  renglón— y la pregunta toma todo el ancho. Empieza cerrado en el iPad (pantalla táctil) y en pantallas de menos de
  1200 px, y abierto en la PC; lo que eliges se recuerda en ese dispositivo (`dash-istqb-lado`). Abrirla o cerrarla repinta la ventana: en el
  Safari del iPad, una columna que se destapa sin repintarse se queda sin desplazamiento táctil. Dentro, arriba, **los capítulos que lees** (`iqLeeHtml`, `iqLectura`), los cinco en el
  orden del plan del CT-GenAI —sus pasos *Capítulo N leído* de `META_PLAN.istqbgenai`, con su fecha—, **contraídos**
  (Adán, 18-nov-2026: *"los capítulos que leo deben estar contraídos y tener info solamente necesaria"*): una línea por
  capítulo con su número, de qué trata en llano (`IQ_CAP_LLANO`, el nombre oficial en su `title`) y cómo va —*Lee este*
  el primero sin leer, *3 de 10* los demás y *✓ leído*, en verde y tachado, los leídos—. Al tocarlo se abre (`.iqv-cl`):
  su nombre oficial con el enlace al syllabus en su página (`iqPdf`: la copia local `CT_GENAI_SYLLABUS` o, sin ella —en
  el iPad o en la página publicada—, el PDF oficial de `meta.syllabusUrl`), lo que vale y para cuándo es, la casilla
  *Capítulo leído* (`iqCapLeido`: el mismo paso del plan en `metas_plan_v1`, el de Mis Metas) y sus subtemas
  (`iqSubsHtml`): las 37 secciones x.y.z del syllabus, cada una con su casilla (`iqSubLeido`, en `genaiLeido` de
  `dash-aprende-v1`, con su fecha), su número y su título, que abre el PDF en su página; el primero sin leer del
  capítulo que toca dice *Sigue*. Con el último subtema, el capítulo queda leído en el plan. Todos empiezan contraídos
  y se abren al tocarlos (`iqSubToggle`). Luego **tu meta** —presentar en el mes de la tarea a1-7 con el simulacro en su
  meta dos veces seguidas, la regla de `habSimulacro()`— con tus últimos diez simulacros en barras contra la meta y el
  corte; **esta semana**, una marca por respuesta, con lo contestado del banco y tu acierto; **dónde están los puntos**,
  cada capítulo en una línea con su nombre en llano, lo que llevas bien y sus puntos en juego (`istqbEnJuego`: lo que
  vale por lo que te falta de acierto, el orden de Coach), y **lo que fallaste** (`istqbHistorial()`), las seis más
  recientes con la buena, la tuya, el porqué y su sección: la ruta de IA pide que cada pregunta fallada vaya a una lista
  con su sección del syllabus.

Se quitaron la foto del capítulo, el recuadro de *Al contestar*, la lista de las secciones del capítulo con lo que
llevas en cada una y el plan de la meta (vive en Mis Metas): repetían lo de otra parte o se usaban poco, y empujaban
la pregunta fuera de la vista.

Mientras la ventana está abierta, Mi Día no rota, las teclas no lo mueven por detrás (`istqbTecla`) y la brújula
enseña el prompt de Entrevistas (la vista `#istqbOverlay.open`); se cierra con ✕, clic fuera o Escape. Bajo 1100 px
va en una columna, con *Cómo vas* debajo y la franja del simulacro desplazándose con todo, y bajo 640 px a pantalla
completa, sin brújula. Medido: la franja mide 96 px en la PC y 157 en el iPad vertical; a 1600×1000 las columnas miden
1050 y 420 px y la pregunta con caso, sus opciones y su glosario caben sin desplazar; a 1366×768, 835 y 420, y el
glosario asoma al pie; en el iPad horizontal (1194×834) *Cómo vas* empieza cerrado y la pregunta mide 1051 px —677
abierto—; en el vertical (834×1194) y a 390, una columna con *Cómo vas* en un renglón al final. Sin desplazamiento
horizontal en ninguno, en claro y en oscuro.

Las respuestas viven en `dash-aprende-v1` → `istqb`, una lista por fecha local (`hoyLocal()`) de
`{id, e, ok}`; una fecha con un objeto suelto es del primer formato y se lee igual. Se quedan los
últimos 120 días.

### La ventana del alemán

Adán, 14-oct-2026: *"cuando haga click aquí, debes mostrarme una ventana… ahí mismo quiero la información…
también agrega lecciones de alemán"*, y el 15: *"no me das suficiente vocabulario, mejora el diseño de la
ventana"*. Tocar la tarjeta abre `#alemanOverlay` (`abrirAleman()`) en el vocabulario, y tocar la lección de la
tarjeta, en la lección. Ocupa **toda la pantalla menos 8 px de orilla**, en cualquier ancho (Adán, 27-nov-2026: *"quiero que
esa ventana ocupe el mayor posible tamaño cuando se abra"*), con la brújula escondida mientras está abierta; opaca (es para
leer: con vidrio se veían las fotos de Mi Día detrás de cada tarjeta) y con **doce pestañas en dos grupos, en una franja**
(Adán, 2-dic-2026: *"son cosas que siempre tengo que aprender y son fundamentales en el alemán, entonces hazlas de mejor
manera o sepáralas mejor"* y *"agrega más temas a lo fundamental"*). A la izquierda **Hoy**: *Vocabulario · Trámites · 10
nuevas · 5 de repaso* y *Lección · K10 · 06 · Partizip I & II · 0 de 5*, que cambian cada día, en pestañas con su detalle
(bajo 1600 px, solo el nombre). Tras un filete, **Lo fundamental** (`.alv-fund`): los diez temas de consulta —*Casos*,
*Preposiciones*, *Verbos*, *Adjetivos*, *La frase*, *Preguntas*, *Género y plural*, *Pronombres*, *Números y hora* y
*Palabras pequeñas*—, cada uno una pastilla con el punto de su color que se llena al elegirla; de qué va y tu mejor ronda,
en su `title` (`alemanTabsTxt()`). Medido: a 2048 todo cabe en un renglón de 42 px; a 1327 y 1194 las pastillas van en dos
renglones (76 px); en el teléfono se quitan los rótulos y la franja se desliza de lado.

**El vocabulario de hoy** son diez palabras, no una (`AL_VOC_DIA`, `alemanVocabHoy()`), **todas de un mismo tema**:
las siguientes del orden de Coach que no han salido, por tema (`alemanTanda()`, ver *Lo decide Coach*), fijas en el día
(`hoy.fijo.voc` en `dash-aprende-v1`); un día fijado con temas mezclados y sin practicar se vuelve a tomar. **«Otro
tema»** (`.alv-otro`, bajo «Practicar», del mismo tamaño y en contorno; Adán: *"el botón de nuevo tema… hazlo mucho
más grande"*) trae las diez siguientes y dice qué trae: *Otro tema · Buscar piso* o, si al de hoy le quedan palabras,
*10 palabras más de Trámites*. **«Elegir tema»** (`.alv-elegir`, `alemanTemasVer`; Adán, 27-nov-2026: *"ponme un botón para ver qué
tipo de vocabulario quiero ver, porque solo hay botón de siguiente y no puedo decidir"*), debajo, abre los 37 temas por familia
(`alemanTemasHtml`), cada uno con la foto de su primera palabra y cuántas te quedan; el de hoy va marcado. Tocar uno
(`alemanVocTema`) trae las diez siguientes de ese tema que no han salido —si ya salieron todas, el tema vuelve a empezar—, que quedan
como las de hoy y entran al repaso; mañana se sigue con el orden de Coach. Arriba, su encabezado: la foto del tema, *Vocabulario de hoy · 10 palabras nuevas y 5 de repaso* y,
**como título, el tema del día** (*Trámites*, en Fraunces, sin emoji) y debajo **Hoy estudias**, sus subtemas en
fichas, en el orden de las tarjetas (*Formularios · Conseguir cita · Documentos · Empadronarse*; Adán: *"debe haber
un título claro que abarque el tema de las tarjetas y saber qué se estudiará ese día"*); después, cómo estudiarlas, cuánto va del nivel, el tema de mañana y **«Practicar»**. Debajo, una tarjeta por palabra
(`alemanTarjetaHtml()`): el color de su género a la izquierda —los de la app de Alemán: der azul, die rosa, das
verde, plural naranja—, su subtema (en el color de la ventana), qué es y su nivel, la palabra con su artículo, la
traducción y, a su derecha, **su foto** a 76 px (`alemanFoto()`, de `../Aleman/vocab-fotos.js`; Adán, 27-nov-2026:
*"pusiste emojis en las palabras, eso no lo quiero, quiero fotos en hd aunque las pongas en pequeño pero para todas"*):
una foto real elegida para esa palabra —quien rellena un formulario, la firma, la fila de espera—, que ancla el
significado sin traducir. Va recortada en cuadrado de 320 px, nítida también en pantallas de doble densidad, y al pasar
el ratón dice su crédito. 1,516 de las 4,637 palabras tienen la suya; las otras 3,121 esperan su foto y su tarjeta sale sin ella, sin hueco ni icono (`alemanFotoHtml()` no pinta nada si falta); ver `../Aleman/readme_aleman.md` → *Estructura*. Una
palabra compuesta de 14 letras o más baja a 21 px y de 20 o más a 17 (`alemanLargo()`), para caber entera junto a su
foto: a 2048, 1600, 1366 y 390 px ninguna se parte a media palabra. Sigue su gramática (el plural, o
las tres formas del verbo con su auxiliar, el régimen, el comparativo, lo raro), el ejemplo traducido y, si lo
tiene, el uso o fallo típico (*Ojo*). Debajo, **lo de más de la palabra** (`alemanMasHtml()`, de `ALEMAN_VOCAB_MAS` en
`../Aleman/vocab-mas.js`; Adán, 18-nov-2026: *"necesito mucha más información en cada sección"*): dos ejemplos más
con su audio, *Se dice así* (con qué se combina), *Familia* (palabras de su raíz, sinónimos o contrarios) y
*Gramática*, una nota de una línea. Lo traen hoy las 132 palabras de Trámites, Piso, Dinero y Salud, los temas que
salen primero; una palabra sin entrada se ve como antes. Las tarjetas toman el alto que sobra: a 2048×1040 van seis por fila y,
con lo de más de cada palabra, la lista se desplaza. Al pie, **el repaso de hoy**: lo que ya salió y toca, con el español a la vista
—tocar una enseña el alemán—.

**El repaso es espaciado** (`aleman_repaso_v1`; el prompt de Alemán pide repetición espaciada y recuperación
activa). Cada palabra que sale entra en la caja 1 y vuelve al día siguiente; la primera vez entran también las
que habían salido de una en una, antes de que hubiera repaso. Al practicar un repaso, «La sabía» lo sube de caja
—vuelve a los 3, 7, 14 y 30 días— y «Otra vez» lo regresa a la 1; las de hoy vuelven mañana pase lo que pase
(`alRepasoMarca()`). Con diez nuevas al día el repaso llega a unas 40–60 tarjetas diarias: en la práctica van
hasta `AL_REPASO_MAX` (30, unos 4 minutos), primero las más atrasadas (`alemanRepasoHoy()`); lo que quede se dice
en el encabezado y, al terminar, «Repasar N más» sigue con ello. La clave lleva el nombre de la app de Alemán para
que sus Tarjetas puedan usar el mismo repaso.

**«Practicar»** (`alemanPracticar()`): las de hoy y los repasos, una tarjeta a la vez, grande y centrada. Ves el
español —con su pista: *con su artículo y su plural*, *con su Perfekt*—, dices el alemán y la volteas (Espacio):
sale con su artículo, su gramática, el ejemplo y su audio. La tarjeta de la práctica lleva la misma foto, a 150 px (116 en el celular), sobre el español. Te calificas con «Otra vez» (1), que la devuelve al
final de la práctica —dos veces como mucho— y mañana al repaso, o «La sabía» (2); solo cuenta la primera
respuesta. Debajo, el mazo en español: cuál va, cuáles sabías y cuáles no. Al terminar, *Sabías N de M a la
primera* y dos listas, ya con su alemán: las que vuelven mañana y las que sabías. Practicar cuenta como lo hecho
hoy en la barra de Hoy aprendes, y la tarjeta dice *✓ practicaste*.

**La lección**, en su pestaña: la que toca, en su propia página de la app de Alemán dentro de un iframe
(`#alemanFrame`); `leccion.js` la reconoce enmarcada y la pone en modo ventana (`.embebida`: sin barra, pie,
«Anterior/Siguiente» ni brújula). Nada se copia: lo que practicas ahí lo guarda `k10-interactivo.js` en
`aleman_k10_v1`, donde lo leen el inicio de Alemán, la lección y esta ventana, que lo cuenta al momento por el
evento `storage`. Encima va su encabezado (`alemanLecCabHtml()`): por qué toca (*Sigue donde te quedaste*,
*Empieza el Kapitel 10*, *Elegida por ti*…), un tramo por ejercicio, cuántos llevas y tu último ejercicio, en
ámbar pasados dos días, y **«Todas las lecciones»**, con cuántas son (`.alv-todas-b`; Adán: *"es necesario poner un botón para
que te de todas las lecciones disponibles"*). Ese botón cambia la lección por la lista (`#alemanTodas`,
`alemanTodasHtml()`): Kapitel 10, A2 y A1, cada lección con su número, título, de qué trata, sus tramos de avance y
cuál está *Abierta* y cuál es *La del plan*. Tocar una la abre y la deja elegida (`alemanElegirLeccion()`), igual que
«Siguiente ›». Entre el encabezado y la lección va **su resumen** (`#alemanRes`, `alemanResHtml()`, de
`ALEMAN_LECCIONES_RESUMEN` en `../Aleman/lecciones-resumen.js`): *Qué aprendes* con tus ejercicios hechos, *La regla*
con su ejemplo en alemán tras la flecha y *Errores típicos*, tachado lo mal dicho y en verde lo bien dicho. Se
contrae; abierto o cerrado se recuerda en ese dispositivo (`dash-aleman-resumen`). **Al bajar por la lección, el
encabezado, el resumen y el título de la ventana se pliegan** (`.plegada`, `alemanPliega()`; Adán: *"me quita mucho
campo visual, cuando haga scroll down quiero que también se mueva"* y *"me sigue apareciendo el título de la lección y
pierdo espacio visual"*): la lección avisa cuánto bajó y 40 px abajo los pliega; quedan las pestañas en una línea y la
lección casi sin orilla. **Solo vuelven al regresar al principio** de la lección: subir un poco al leer, o el rebote del
dedo en el iPad, ya no los pone. Lo que llega en el medio segundo siguiente a un cambio no cuenta: al fondo de la
página, plegar agranda el marco y el navegador mueve el desplazamiento solo. Medido, el marco de la lección plegada:
757 px de alto en el iPad 1194×834 (antes 623) y 850 a 1327×927 (antes 709). Hasta que carga se ve
*Abriendo la lección…*. **Con el Dashboard en oscuro, la lección
y los casos también**: `leccion.js` lee `coach-theme` y la pinta con `../Aleman/oscuro.js`, que deriva cada color del
tema claro (ver `../Aleman/readme_aleman.md` → *En oscuro*). El marco (`.alv-lec-marco`) lleva el papel de la página
en cada tema —oscuro o claro—, para que no asome otro color en el borde ni mientras carga.

**Los casos**, en su pestaña (Adán, 21-oct-2026: *"crea otro subtab, pero para el dativ, akkusativ, nominativ, y todas
sus reglas, y ejemplos"*): la página `casos.html` de la app de Alemán en su propio iframe (`#alemanCasos`, en `.alv-cas`),
que se carga la primera vez que se abre la pestaña (`alemanTab('casos')`) y que `leccion.js` pone en modo ventana —con
el encabezado compacto—. Lo que se practica ahí lo guarda la página en `aleman_casos_v1` y la pestaña dice tu mejor ronda
al momento (evento `storage`); un enlace a una lección desde ahí la abre en la pestaña Lección. La página va **a todo lo
ancho**, sin nada a un lado (Adán, 3-dic-2026: *"esa pestaña que está contraída no me gustó, quítalas de lo demás de lo
fundamental, intégralo en los subtemas y de primera instancia muéstrame lo más importante de cada tema"*): lo que iba en
una franja plegable a su izquierda —qué pregunta responde cada caso, los artículos, los pronombres, las preposiciones, los
verbos con Dativ y los trucos— abre ahora su primera pestaña como **Lo más importante** (ver
`../Aleman/readme_aleman.md` → *Lo más importante*).

**Los temas a fondo** (Adán, 26-nov-2026: *"en alemán de hoy añade las preposiciones en otro subtab, todas y toda la info
completísima, también de otros temas que sean genéricos como este tipo, en otras subtabs, así como el subtab de casos"*):
los nueve temas además de Casos son `preposiciones.html`, `verbos.html`, `adjetivos.html`, `frase.html`, `preguntas.html`,
`genero.html`, `pronombres.html`, `numeros.html` y `particulas.html` de la app de Alemán (*Preguntas*, Adán, 2-dic-2026:
*"agrega lo de preguntas en alemán, la lección súper completa"*; los cuatro últimos: *"agrega más temas a lo fundamental"*),
cada uno en su iframe (`.alv-tem[data-tem]`: `#alemanTemPrep`, `#alemanTemVerbos`, `#alemanTemAdj`, `#alemanTemFrase`,
`#alemanTemPreguntas`, `#alemanTemGenero`, `#alemanTemPronombres`, `#alemanTemNumeros`, `#alemanTemParticulas`), como
Casos, **a todo lo ancho**: dentro, la página lleva su índice de sub-pestañas a la izquierda (ver
`../Aleman/readme_aleman.md` → *Los temas a fondo*). Medido a 1194×834: el tema mide 1130 px de ancho. Los diez, Casos
incluido, abren en **Lo esencial**, que empieza por **Lo más importante** —lo que antes iba en una tabla plegable a un lado
(`ALEMAN_TABLAS` y `ALEMAN_IMPORTANTE`, de `../Aleman/temas-tablas.js`, que cargan las páginas; la ventana ya no lo
carga)— y sigue con las seis ideas que más se usan, sus dibujos, trucos y frases de su vida para decir en voz alta.
El control del verificador de Alemán de hoy avisa si la tabla vuelve a un lado (`.alv-tab`) o si una página deja de cargar
`temas-tablas.js`. Igual que los casos, se cargan la primera vez que se abre su pestaña (`AL_TEMAS` en `alemanTab()`), `leccion.js` las pone
en modo ventana y en el tema del Dashboard, y su práctica se guarda en `aleman_prep_v1`, `aleman_verbos_v1`, `aleman_adj_v1`,
`aleman_frase_v1`, `aleman_preguntas_v1`, `aleman_genero_v1`, `aleman_pronombres_v1`, `aleman_numeros_v1` y
`aleman_particulas_v1`, que la pestaña cuenta al momento. Los mensajes de cualquiera de los iframes de la ventana (Escape,
abrir otra página) los atiende el mismo receptor. Medido: a 2048×1040 la tabla mide 400×813 y la página 1422×813; a
1600×1000, 400×776 y 1010×776; a 390, la tabla 368×338 encima de la página, 368×506 —las mismas medidas que Casos—, sin
desplazamiento horizontal ni tablas que se salgan de su panel.

**Tu examen** (Adán, 14-dic-2026: *"reúne estos temas para poder estudiar y pon un botón para que me des estos temas y
los estudie de golpe"*): la pestaña **Examen** va en el grupo de *Hoy*, después de la lección, con su punto rojo
(`data-alv-tab="examen"`), y abre `examen.html` de la app de Alemán en su iframe (`#alemanTemExamen`; `examen` en
`AL_TEMAS`), como los temas a fondo: Komparativ, Superlativ, la gran tabla, als y wie, dass y los modales, con su botón
**Todo de golpe** que los pone seguidos (ver `../Aleman/readme_aleman.md` → *`examen.html` — tu examen*). La pestaña dice tu
mejor simulacro (`aleman_examen_v1`, en `alemanTabsTxt()`). Medido a 2048×1040: el examen mide 2030×874; a 390, 372×704;
sin desplazamiento horizontal, por pestañas y todo de golpe.

**Qué lección toca** lo dice `ALEMAN_LECCIONES.queToca()`, de `../Aleman/lecciones-datos.js`: la misma regla
que el inicio de Alemán (ver *Lo decide Coach*). **«‹» / «Siguiente ›»** recorren el orden de Coach
(`ALEMAN_LECCIONES.orden()`: el Kapitel en curso, luego el A2 y el A1) y la elección se queda en
`aleman_leccion_v1`, que también lee el inicio de Alemán: la enseña como *Elegida por ti*, con *Volver a la
del plan*. «↺» vuelve a la del plan (`alemanLeccionOtra()`). Un enlace a otra lección desde dentro la abre
aquí mismo y queda elegida; uno a otra página (el vocabulario, la gramática) se abre aparte. La lección los
pide con `postMessage`, y Escape dentro de ella cierra la ventana.

Con voz alemana instalada, la palabra y el ejemplo llevan su botón para oírlos y, al voltear una tarjeta de la
práctica, suena sola (`alemanOir()`, SpeechSynthesis); sin ella no se pone ningún botón. Mientras la ventana
está abierta, Mi Día no rota y las teclas no lo mueven por detrás —en la práctica, Espacio, 1 y 2 son suyas—, y
la brújula del Dashboard enseña el prompt de Alemán (la vista `#alemanOverlay.open`). Al cerrarla se repinta la
tarjeta. Bajo 1100 px el encabezado baja sus botones a una fila, y bajo 640 px va a pantalla completa, sin
brújula, con las tarjetas una debajo de otra. Medido: a 2048×1040 la ventana mide 1884×957, las tarjetas 356×273
en cinco columnas y la lección 1836×730, en sus dos columnas; a 1600, cuatro columnas; a 1024, dos; a 390, una,
sin desplazamiento horizontal. Con la fecha simulada, 30 días seguidos: 300 palabras nuevas, ninguna repetida, y,
practicando a diario, 10 repasos al día la primera semana, 20 la segunda y 30 desde el día 12.

### La ficha de un ejercicio

Tocar un ejercicio —su nombre en **Entrenas**, o su nombre o su foto en la rutina de gym del **AHORA** (`gymBloqueHtml`)— abre
`verFichaEjercicio(id)` a pantalla completa (Adán, 28-nov-2026: *"cuando dé click en cada ejercicio, debes mostrarme una imagen en
HD del ejercicio que se va a hacer, pero solo en la ventana… pon más detalle a esas ventanas… debo llevar un registro muy específico
de cuánto voy aumentándole y cuánto cargo actualmente"*):

- **Arriba, el anterior y el siguiente de tu rutina del día** (`ejNavHtml`, `ejIr`, `_ejNav`; Adán, 29-nov-2026: *"pon botones para
  ver los siguientes ejercicios que me tocan"*): cada botón dice a cuál va, en medio la lista del día para saltar a cualquiera (✓ los
  que ya anotaste hoy) y ← → del teclado hacen lo mismo; en el último dice *Terminaste el día*. La ficha se queda en el día en que la
  abriste.
- **Debajo**, la foto en grande (`EJ_FOTOS`, con su crédito; 37 de los 62, fotos profesionales de hasta 2000 px) o, si no la tiene, su diagrama a 1280 px; el nombre, sus
  músculos y en qué días de tu rutina va, para qué sirve, el ritmo y cómo respirar (`.ejx-claves`), y **tus cuatro cifras**: cuánto
  cargas hoy, con cuánto empezaste, cuánto has subido (y el último aumento) y tu siguiente meta (`ejSiguiente`: la regla de `EJ_SUBIR`,
  con mancuernas al siguiente par).
- **Cómo se hace**: los pasos, el diagrama si arriba va la foto, el error que se ve siempre y lo que cuida tu cuerpo.
- **Tu registro** (`ejRegistro`, que lee con `gymSesiones(true)`): la gráfica de tus kilos sesión por sesión, el formulario para
  **anotar** el día, los kilos (por mano si son mancuernas), las series y las reps (`ejAnotar`), y cada sesión con lo que cambió contra
  la anterior y su ✕ para borrarla (`ejBorrarRegistro`). Escribe en `mirutina_v1.sesiones[día][id]` una serie hecha por renglón con
  sus kilos y reps, la forma de Ejercicio: lo ven Ejercicio, Entrenas (su último peso) y esta ficha. El cardio no lleva registro de kilos.
- **Ritmo, cuánto hacer y variantes**: tu rutina contra la guía de su tipo (`EJ_DOSIS`), cuándo subir de peso, la versión más fácil y
  la más difícil, y tres alternativas del mismo músculo por si la máquina está ocupada. *Abrir en Ejercicio →* lleva al día con `?dia=N`.

**El contenido no vive aquí**: sale de `CuidadoPersonal/ejercicios-datos.js` —`EJ_DB`, `EJ_MAS`, `EJ_DOSIS`, `EJ_SUBIR` y
`EJ_FOTOS`—, el mismo archivo que carga Ejercicio. `ejInfo(id)` lo combina con `EJ_PESO_INI` —lo único que es del Dashboard: el
peso inicial sugerido— y con los ejercicios propios de `mirutina_v1`. El control *biblioteca de ejercicios* impide que `EJ_DB`
vuelva a copiarse en un HTML y el **control 67** vigila el detalle, las fotos y el registro.

### La rutina

`RUTINA_TASKS` **no se declara aquí**: `CIFRAS.rutina('../Coach/Coach.html')` la pide a
`datos-maestros.js`; el argumento es el prefijo de los `href`, que en el maestro son anclas de
Coach. Los bloques `fijo:true` cuentan para "ahora/siguiente" pero no llevan checkbox ni suman al
progreso. `RUTINA_TASKS` pasa por `cifrarLiterales()` como `PHASES` y `META_DETALLE`, así que sus
`{{marcadores}}` (la meta de proteína, por ejemplo) salen resueltos.

**Cada paso de la rutina de piel, pelo y suplementos es el nombre simple del producto** —el del
maestro—, **con su foto** o, si no la tiene o no carga, **su envase dibujado** (`pfEnvaseSvg()`, el de
su ficha; las fotos van en chico, de 200 o 120 px), y el botón **ⓘ Qué es** —el mismo `.lc-info` de la
lista de la compra, abriendo con `pfAbrirId`—. Debajo, en gris, solo lo que hay que saber en ese
momento (`rpMeta()`): lo que la frase dice antes del nombre, hasta los dos puntos (*Hoy no lleva
champú*, *Champú*, *Retinoide*) o, si empieza por el nombre, la dosis o el cómo (*1 ml con el
gotero en cuero cabelludo seco*, *2000-4000 UI, con algo de grasa en la comida*); la frase entera, al
pasar el ratón. El cómo se aplica y para qué sirve están en la ficha. No hay enlace de compra: comprar
tiene su pantalla. Lo que no es un producto va como **nota**, con su icono en gris, o como **aviso**, en
ámbar, si empieza con ⚠️ o manda un NO: *Si hoy hay caspa, Darrow en
lugar del Pilexil*, que es una condición y no un paso (su *Qué es* abre la ficha de Darrow). *Skincare
AM* y *Skincare PM* juntan los productos de piel de ese momento (`am` / `pm` de `RUTINA_PIEL`).

`rtProducto(txt)` sabe qué producto es porque los **controles 11, 12 y 13** del verificador
garantizan que el `n` de cada producto de `RUTINA_PIEL`, `RUTINA_PELO` y `SUPLEMENTOS` aparece
literal en la subtarea que lo ejecuta: busca cuál de esos nombres está contenido en el texto y
gana el más largo. Segundo intento por aproximación con `pfPorNombre()` (normaliza y acepta
prefijo: "Omega 3" contra "Omega 3 (aceite de pescado)") sobre lo de antes del guion largo, lo de
después de los dos puntos y el primer `<b>`. Se muestra el nombre del maestro. Las subtareas que
no nombran un producto van como nota o como aviso.

---

## El rail de control

**Un rail a la izquierda**, cuatro bloques separados por filete: reloj y sync, las **siete
pantallas** con icono de trazo y su nombre, los controles de reproducción con barra de avance, y
la fila de sistema (menú, pantalla completa, ajustes, ayuda). El activo se marca con fondo y color,
sin taparse.

**Vive plegado**: una tira de **56 px** con el tirador, las siete pantallas sin nombre y el play.
El tirador lo abre a 198 px con nombres, reloj y ajustes. **Solo el tirador lo cierra**: elegir
una pantalla no lo pliega (`showSlide` no toca el rail), para poder saltar entre varias seguidas.
El estado se guarda en `dash-rail-abierto` (`RAIL_KEY`) y sobrevive a la recarga. Los siete
iconos de 38 px caben a 720 px de alto.

**El hueco sigue al rail**: `--pad-rail` cambia con la clase `rail-on` del `body` (84 px plegado,
230 abierto), así que el contenido pasa de 1354 a 1500 px a 1600 de ancho al cerrarlo. Plegado, el
contenido —en Mi Día, la tira de la agenda— arranca **a 12 px del rail en cualquier ancho** (Adán,
18-oct-2026: *"estas dos barras las quiero más pegadas"*; con `6vw` quedaban 51 px a 2048). **A la derecha
llega a 16 px del borde** —la distancia que deja el rail a la izquierda—: ahí no hay nada fijo, y con
`max(4vw, 42px)` quedaban 82 px vacíos a 2048 (Adán: *"no estamos aprovechando el lado derecho"*).

El menú ☰ (`navMenuList`) es un overlay modal aparte: sus ítems llaman `goTo(i);toggleMenu()` y
cerrarse al elegir es lo esperado de un modal.

**Por debajo de ~1100 px** el rail es una barra horizontal centro-abajo con los cinco controles a
40 px; la lista de pantallas vive ahí en el ☰ y en la barra de apps, y no hay tirador.

Al medir solapes con Playwright, `getBoundingClientRect()` incluye el `scale` de la animación de
entrada y da falsos solapes de ~20 px: mirar el borde de layout o esperar a que termine.

---

## Mis cifras — `cifras.html`

Adán, 18-nov-2026: *"revisa qué cifras puedes ponerlas manualmente como editar o agregar, esto para ya no depender de
Claude… si modificamos una, en general las demás se deben actualizar forzosamente"*. Una página aparte, con su prompt
(`cifras`, el controller del modelo del plan), a la que llevan **🎚️ Mis cifras** del Plan Maestro y el 🎚️ de la barra
de Finanzas. Qué se puede cambiar, su valor del plan y cómo se aplica viven en el maestro (`EDITABLES`, `CIFRAS.ajustes`;
ver `DATOS-MAESTROS.md` → *Las clases de dato*): la página solo pinta y guarda.

- **Arriba** (`#estado`): cuántas cifras son tuyas de las 51, cómo va cada quincena en su peor mes (*Día 1, con depa:
  sobran $22 en su peor mes (dic 2026)*; en rojo la que no alcanza), las de un ajuste vencido y que lo de la PC llega
  al iPad con el siguiente commit.
- **Las cifras, por grupo** (`#grupos`): Lo que entra, Casa, Celular y suscripciones, Ahorro de cada quincena, Tu
  gasto, Invertir, Metas, Tipo de cambio, Lo que cuesta irte, Allá, Salud —con tu meta de
  peso (`PESO.metaKg`), contra la que mide Salud— y Alemán. Cada una con su nota, su valor y,
  si es tuya, la etiqueta *tuya* y *el plan dice …*.
- **Tocar una abre su editor** (`abrir`): el campo en su unidad —la tasa en %—, *Guardar*, *Volver al plan* si es
  tuya y *Cancelar*. Al escribir sale la vista previa (`previa`): **lo que se ajusta para que cada quincena alcance**
  (`A.cuadrar`, en ámbar), **lo que se mueve con ella** con su antes y su después (`A.previa`; `junioVeredicto` no
  sale porque dice lo mismo que `junioCorto`) y si las cuatro quincenas alcanzan. Si lo que no cabe es la cifra que tú
  cambiaste, se dice en rojo. Enter guarda y Escape cierra.
- **Guardar** escribe tu cifra y lo que se cuadró con ella (`auto`) y recarga: el maestro aplica tus cifras al
  cargar, como en cualquier app. Tras recargar, un aviso dice qué cambió (*✓ Guardado: Renta del depa $11,250 →
  $12,000; El día 1, con depa $2,050 → $1,300*). **Volver al plan** es otro cambio con su vista previa: regresa la
  cifra y sube el ahorro que había bajado con ella.
- **La meta de la maestría** (`meta:g001`) se guarda en `finanzasmx_v2`: solo donde está Finanzas; en el iPad
  dice *se cambia en tu PC*.
- **Abajo, tres cajas**: *Se calculan solas* (`#derivadas`: cada derivada con nombre y de qué sale), *Se cambian en su
  app* (deudas, fondo, inversiones, Bitcoin, movimientos, hábitos) y *Todavía con Claude* (las fechas del plan, los
  precios del súper y un ingreso o gasto nuevo, con el porqué).

Medido: renta a $12,000 → el ahorro del día 1 baja a $1,300, se mueven 12 cifras y el Dashboard, Coach y Finanzas leen
lo mismo al abrirse; *Volver al plan* deja 0 cifras tuyas y el ahorro en $2,050. La vista previa tarda 43 ms. Sin
desbordes a 1600, en el iPad Pro 11 y a 390. El control 55 vigila las piezas.

## La barra de apps

Cada app lleva un **SVG de trazo** de 24×24 (`QA_ICO`), mismo grosor y terminaciones; los emojis
no servían (la bandera de Alemán sale como `DE` en Windows). Colores medidos contra los dos
fondos: peor contraste 5.43 en oscuro y 1.92 en claro.

**Cuatro grupos** separados por filete fino, 17 píldoras: lo que administras (Coach, Finanzas, **Laptop**, los proyectos para
que la laptop pague sola — ver `../Laptop/readme_laptop.md` —, y **Actriz IA**, la actriz digital creada con IA que Adán
empieza en paralelo, con su claqueta rosa y `en paralelo` de segunda línea — ver `../ActrizIA/readme_actriz.md`);
el cuerpo —las ocho pestañas de Cuidado Personal en su orden: Skincare, Cabello, Ojos, Dentista,
Salud, Ejercicio, Comida, Vestimenta—; lo que estudias (Alemán y Entrevistas: Alemán entra por su
hub `index.html`, que ya lleva a lecciones, vocabulario y gramática, así que esas tres no tienen
píldora propia); y **el negocio de su papá** (Aeroresinas, Heliescala y **Posts**, las plantillas
de LinkedIn de las dos — ver `../Posts/readme_posts.md`), que no son apps suyas y no van con las
otras. Todo HTML que se abre solo tiene su píldora. Las tres del negocio son la misma familia de
icono: el helicóptero de perfil (`heli`), sobre el pedestal de vitrina (`heliesc`) y con un
bocadillo (`posts`); Adán, sobre la de Posts: *"debe ser uno parecido pero al lado de estos y
similar descripción a estos"* — de ahí el subtítulo `linkedin`, como `reparación` y `maquetas`.

**Aeroresinas y Heliescala llevan además un enlace a su PDF real** (`qa-pill-wrap` > `.qa-pdf`,
icono `pdf` en `QA_ICO`), **al lado de su píldora** y con borde fino (Adán, 2026-09-21: *"ponme un icono
del pdf de cada uno"*, y 22-oct-2026: *"los pdfs que están abajo, ponlos mejor al lado de los botones"*) —
Posts no, porque no tiene PDF propio. Al subirlos a la fila, la barra baja de 65 a 54 px. Abre el `.pdf` en pestaña nueva —`Aeroresinas-dossier.pdf`,
`Heliescala-catalogo.pdf`—, no la web: el lector de PDF del navegador ya trae su propio botón de
descarga en la barra de herramientas, así que no hace falta uno aparte para cumplir *"cuando esté
en el pdf debe haber algo para poder descargar ese pdf"*. Por debajo de 1805 px se queda solo el
icono del PDF, sin el texto.

Van en un contenedor con `max-width:1590px`, con 2 px entre píldoras, 7 px de relleno lateral y 4 px a
cada lado del filete. La fila tiene **dos escalones**, porque a lo ancho de la pantalla compite con
los botones de refrescar, tema y privacidad, que van absolutos a la derecha (115 px), y si se partiera
en dos taparía el slide (que empieza fijo a 58 px):

| Viewport | Qué se ve | Fila medida |
|---|---|---|
| más de 1805 px | nombre, segunda línea verde (`.qa-stat`) y «PDF» | 1 575 px |
| 1596–1805 px | **el nombre**; se van la segunda línea, el texto «PDF» y parte del relleno (4 px, y 2 px a cada lado del filete) | 1 366 px |
| menos de 1596 px | solo iconos, con el nombre en `title` | 770 px |

El escalón de en medio existe para que a 1600 px —la pantalla de Adán— se lea cada app: con un solo
umbral arriba se quedaba en iconos y la píldora de Laptop no se distinguía (*"No veo el botón de la
página"*). Cada umbral es la fila medida (`.qa-grupos` con `flex-wrap:nowrap` y `max-width:none`) más
2×115 de los botones, porque la fila va centrada y reparte el sobrante a los dos lados: **si entra o
sale una app, o un botón del carril, volver a medir los dos**. Medido con Actriz IA: a 2048 px queda un hueco de
122 px con los botones; a 1806, de 1 px; a 1600, de 2 px; a 1596, de 0. Al entrar Actriz IA, el relleno del escalón de en
medio bajó de 5 a 4 px para que a 1600 px se sigan leyendo los nombres. Los dos `@media` van después de las reglas base de `.qa-pill` y
`.qa-sep`: a igual especificidad gana la última.

**Refrescar, tema y privacidad van juntos a la derecha**, en el carril `.qa-acciones`, como tres
píldoras `qa-pill` iguales de 31 px (6 px de relleno, 3 entre ellas; en el teléfono, 35):

- **Refrescar** (`refr-btn`, icono `refrescar`; Adán, 25-oct-2026: *"no quiero cerrar toda la ventana y
  abrirla de nuevo para que me agarre los últimos datos cambiados"*). `refrescarDashboard()` recarga la
  página entera —así entran también los archivos que llegan con un `git pull`, como un saldo nuevo en
  `datos-maestros.js`, y corren sus migraciones— y **vuelve a la pantalla donde estabas**: la guarda en
  `sessionStorage` (`dash-volver`) y el arranque la lee una sola vez y si es de hace menos de un minuto
  (`pantallaAlVolver`). Quita el hash de la dirección para que no mande a otra pantalla. Mientras recarga,
  el icono gira. Lo que otra app cambia con el Dashboard abierto en otra pestaña ya llega solo (evento
  `storage`); el botón cubre lo demás. Un F5 normal sigue arrancando como siempre.
- **El tema**, cuyo icono **enseña a dónde vas** (sol en oscuro, luna en claro; `luna` y `sol` en
  `QA_ICO`). `toggleTheme()` repinta la barra entera — el botón contiene un `<svg>`, no texto.
- **El ojo** (`priv-btn`), tachado y en rojo con las cifras ocultas, con `title` que dice lo que hace.

**Ninguno se pliega** con `.qa-collapsed`: son controles que se usan sin entrar a ninguna pantalla, y en
móvil la regla `position:static;order:-1` se aplica a los tres.
Bajo la barra corre una línea de acento en degradado que la separa del slide oscuro.

---

## Sin zoom en táctil — `sin-zoom.js`

**El `<meta viewport>` no basta**: Safari ignora `user-scalable=no` y `maximum-scale` desde iOS 10.
El bloqueo va por eventos, en un archivo que cargan las seis apps:

| Qué apaga | Cómo |
|---|---|
| Pellizco en Safari | cancela `gesturestart/change/end` |
| Pellizco en el resto | cancela `touchmove` **solo con 2+ dedos** |
| Doble toque | CSS `touch-action:manipulation` |
| Ctrl+rueda | cancela `wheel` con `ctrlKey` |

El doble toque va por CSS y no cancelando `touchend`, porque eso **rompería los clicks**. Todo lo
de un dedo sigue vivo: scroll y taps. El meta se cerró igual en las seis
apps: manda en Android y escritorio.

## Qué invertir hoy — sin IA

Se abre desde la tarjeta *Qué invertir hoy* de Mi Día (`invertirHoyHtml()` → `abrirGBM()`), desde *Tu estrategia de
hoy* o con `dashboard.html#invertir`, y ocupa casi toda la pantalla, 97 % × 97 % (`.gbm-card.inv-card`; las clases
`.gbm-*` las comparte el panel de los medidores del Plan Maestro). **Nada de lo que enseña lo escribe una IA** (Adán,
17-nov-2026: *"en qué invertir hoy también depende de la IA y eso ya no lo quiero, redesign esa sección y mejor busca
una página o ponle la habilidad de que me muestre noticias concretas de recomendaciones en qué invertir, ya no quiero
depender de mi suscripción a Claude"*): el dinero sale del plan, qué comprar lo decide su reparto y las noticias, de
Google Noticias. `renderGBMPanel()` pinta dos columnas (`.qi`); bajo 1100 px, una sola, con la ventana desplazándose
entera.

| Zona | Qué pinta | De dónde |
|---|---|---|
| **Este mes apartas** (`qiMesHtml`) | Lo que apartas en el mes —o en el que sigue, si ya no quedan envíos— partido en a dónde va, cada envío con su día, de dónde sale y su destino; los que pasaron, apagados, y el que sigue, en cian. Debajo, los tres pasos del plan con el de hoy marcado (`.qi-ruta`): el colchón, el BYD hasta cero y a invertir | `CIFRAS.gbmMes(mes)`, el mismo calendario del Plan de Inversiones de Finanzas; `CIFRAS.pasoAhorro()` |
| **Qué comprar con eso** (`qiRepartoHtml`) | Una barra con el reparto y un renglón por cosa: qué, dónde se compra, por qué, su porcentaje y sus pesos de este mes; mientras el BYD deba, con lo que vas a invertir al mes desde que quede en cero (`{{invertirMes}}`). Dice si es *tu reparto* o *el reparto de base del plan: escribe el tuyo* | `finanzasmx_v2.reparto`, o `CIFRAS.REPARTO_BASE` mientras no exista |
| **Cambiar mi reparto** (`qiEditar` → `qiEditorHtml`) | En su lugar, un renglón por cosa con qué, dónde y %, ✕ para quitarlo, *+ Otro renglón* y la suma en vivo (`qiCampo`: escribir no repinta, para no perder el foco); **Guardar** solo se activa cuando suman 100 % (`qiGuardar`). Solo donde Finanzas es propia (`tiEditable`): en el iPad, una nota dice que se cambia en la PC | escribe `finanzasmx_v2.reparto` |
| **Noticias para invertir** (`qiNoticiasHtml`) | Una pestaña por tema con cuántas trae (`qiTemaVer`) y sus titulares: primero los que recomiendan algo, con la etiqueta *Recomienda*, cada uno con su medio y *hace 2 h*, y abre la nota en otra pestaña. Debajo, *Ver más de «tema» en Google Noticias ↗* con la misma búsqueda (`qiGoogle`). Si tienen más de un día, la cabecera lo dice en naranja; sin noticias, cómo llegan y la búsqueda directa | la rama `datos-noticias` o `noticias-inversion.js`, la más nueva |
| Columna de al lado (`qiLadoHtml`) | **Precios ahora** (`qiPreciosHtml`, ver abajo): la tarjeta del que eliges, con su gráfica, y la lista de todos; *Lo que llevas invertido*, con **Registrar una compra →**, que abre Total invertido (ver *Total invertido, compra por compra*); *Dónde comprar* (`GBM_LINKS`: GBM+, sus fondos, Cetesdirecto y el FIX de Banxico), y *La regla*: nada se compra antes de que el BYD quede en cero y, desde ahí, el día que llega el dinero; las noticias informan y el reparto decide | la rama `datos-precios`, CoinGecko y open.er-api; `finanzasmx_v2.investments` |

**Tu reparto vive en Finanzas** (`finanzasmx_v2.reparto = [{n, donde, pct, porque}]`): el *En qué va* del Plan de
Inversiones de Finanzas lee el mismo, y la copia que sube cada commit (`habitos-exportar.js`) lo lleva al iPad. El de
base (`CIFRAS.REPARTO_BASE`, en el maestro) es un índice de bolsa (VOO) `PROYECTO.bolsaPct` % y Bitcoin el resto. Desde
febrero de 2028 (`LIQUIDO_DESDE`) lo de la cuenta bloqueada pasa a algo que no baje.

**Las noticias llegan por dos lados, y el panel usa las más nuevas** (`qiNoticias`). Una **tarea de GitHub**
(`.github/workflows/noticias-inversion.yml`, Adán: *"eso de cada 4 hrs estaría bien"*) corre `noticias-actualizar.js`
cada 4 horas y publica el resultado en la rama `datos-noticias` (`noticias.json`, un solo commit que se reescribe: main
no se toca); el panel lo pide al abrirse (`qiPedirNoticias`, de raw.githubusercontent.com, como mucho cada 10 minutos)
y guarda la última que llegó en `dash-noticias-v1` para verla sin red. Y **el hook de pre-commit de la PC** corre el
mismo script y deja `noticias-inversion.js`, que el panel carga con `<script src>`: es el respaldo cuando no hay red.
El navegador no puede leer Google Noticias directo (CORS), y los lectores de RSS gratuitos que lo harían, medidos el 17
nov 2026, fallan: uno responde que Google lo limita o que hace falta una llave, el otro no contesta. Node, desde la PC
o desde GitHub, sí puede.

El script hace una búsqueda por tema en Google Noticias (México, en español): **Recomendaciones** (*dónde invertir*,
*en qué invertir*, *conviene invertir*… de los últimos 30 días, solo titulares que recomiendan algo), **CETES y tasas**
(7 días), **Bolsa y ETFs** (7 días) y **Cripto** (3 días). Deja solo medios de México —cualquier dominio `.mx` y GBM,
Bloomberg Línea, Investing.com México, UnoTV, Milenio y El CEO; en cripto, cualquiera que no sea de otro país—, quita
lo de otros países y lo repetido, y guarda 12 por tema (`{generado, temas, items: [{t, u, f, fuente, dominio, tema,
rec}]}`). Desde la PC, si las que hay tienen menos de una hora no vuelve a pedirlas, y sin red o sin noticias deja las
anteriores: nunca detiene un commit; en GitHub, sin noticias la tarea falla sin publicar y se queda lo anterior. Las
búsquedas viven solo en el script: el panel toma los temas del archivo. Si las noticias que enseña tienen más de un
día, la cabecera lo dice en naranja. Medido el 17 nov 2026 con las búsquedas reales: 35 titulares, 3 de
recomendaciones, 8 de CETES, 12 de bolsa y 12 de cripto. Google permite su RSS para un lector personal y no
comercial, que es este uso.

**Precios ahora, con su gráfica** (Adán, 17-nov-2026: *"agrega más precios ahora, de diferentes empresas, nvidia,
Microsoft, Apple, Amazon, etc… si es con gráfica mucho mejor"*). Once, en este orden: S&P 500 (VOO), Bolsa Mexicana
(NAFTRAC), NVIDIA, Microsoft, Apple, Amazon, Alphabet, Meta, Tesla, Bitcoin y dólar. Arriba, la tarjeta del que eliges
(`qiPrecioSel`): qué es, su precio con el cambio de hoy, cuánto es en pesos, los periodos 1M · 6M · 1A · 5A
(`qiPrecioRango`; abre en 1A) y la gráfica (`qiGraficaHtml`): una línea con su relleno, el cierre más alto y el más bajo
del periodo a la derecha, y una cruz que sigue el ratón o el dedo con el precio y la fecha (`qiCruz`). Debajo
(`qiPiePrecio`), lo que cambió en el periodo —en lo que se cotiza en dólares, también en pesos, que es lo que de verdad
ganas: si el peso se fortalece, ganas menos— y qué tan abajo está de su mejor cierre del año, para que se vea cuánto se
mueve una sola acción. Luego la lista de todos con su línea del periodo, su precio y su cambio en ese periodo; el elegido,
en cian. Los precios informan; lo que compras lo sigue diciendo tu reparto.

Los de la bolsa los publica una **tarea de GitHub** (`.github/workflows/precios-acciones.yml`) cada media hora con Nueva
York abierta y una vez al día el fin de semana: corre `precios-actualizar.js`, que lee Yahoo Finanzas sin llave, y deja
`precios.json` en la rama `datos-precios` (un solo commit que se reescribe). Yahoo no deja que el navegador lo lea directo
—ni desde `file://` ni desde la página publicada: no da permiso CORS— y raw.githubusercontent.com sí. El panel lo pide al
abrirse (`qiPedirPrecios`, como mucho cada 5 minutos), guarda la última copia en `dash-precios-v1` y sin red enseña esa.
El Bitcoin (CoinGecko, al momento) y el dólar (open.er-api, una vez al día) siguen llegando en vivo (`cargarPreciosGBM`)
y mandan cuando son más nuevos que el archivo. Los símbolos, sus nombres y qué es cada uno viven solo en el script. Si
llega menos de la mitad de los precios, la tarea falla sin publicar y se queda lo anterior. Medido el 17 nov 2026: 11
precios en 9 s, 127 KB (34 KB comprimido); la gráfica mide 275 × 150 px en la PC y 264 × 150 px a 390 px, sin
desbordes ni errores, en claro y en oscuro.

**En la tarjeta de Mi Día no cambia nada de fondo**: `pasoInversionHoy()` sigue diciendo, con los saldos de Finanzas,
si hoy toca pagar la tarjeta o invertir, y ahora remite al reparto. Medido a 1600×1000 y 390×844, en claro y en oscuro:
sin desbordes ni errores, y Finanzas enseña el mismo reparto que se guardó aquí.

---

## El tablero del Plan Maestro

La pantalla 2, de arriba abajo: su rótulo pequeño, *Coach · Plan Maestro*, con **🎚️ Mis cifras** a la derecha
(`#pmCifras`, `.pm-cifras`: lleva a `cifras.html`; va aquí y no en la barra de apps, que a 1600 px y desde 1806 px ya no
tiene sitio para otra píldora); **la ruta de las cinco fases**; **el mes en
curso**; **los seis medidores** del dinero, y tres columnas: **el mes, el día que toques y la semana a la que
pertenece**. Diseño: Main de `diseno-planmaestro/` (Adán, 22-oct-2026: *"el diseño de las fases del dashboard no me
gusta porque no me muestra info útil… arregla todo el diseño, deja el calendario y lo de las cifras"*). **El detalle de
cada fase vive en su ventana, no en la pantalla** (Adán, 25-nov-2026: *"cuando haga click en cada fase, se abrirá una
ventana en grande y ahí me muestras toda la info y ya puedes extenderte más y no limitarte"*): en la pantalla quedan la
ruta, los medidores y el calendario; la ventana no repite nada de eso.

- **La ruta** (`#coachFaseBand`, `fzRutaHtml()`): una tarjeta por fase con su color, su nombre y sus fechas en un
  renglón, su título y cómo va: *2 meses · ✓ cerrada*, *día 21 de 182 · quedan 161 días* con su barra en la fase en
  curso, *empieza en 5 meses*—; el porqué de la fase (`explica`) va en su `title`. **Tocar una abre su ventana**
  (`cfbFase`). Bajo 1180 px se desplaza de lado.
- **La ventana de la fase** (`#faseOverlay`, `.fz-card`; `faseAbrir()` y `cerrarFase()`): hasta 1500 px de ancho y el
  94 % del alto, con un filete arriba en el color de la fase (`--fc`). En la cabecera, la etiqueta (*FASE 1*), el título y
  sus fechas (`#faseTitulo`, `#faseSub`); debajo, con su propio desplazamiento (`#faseBody`), el bloque de la fase
  (`#pmMes`, `pmMesHtml()`, pintado con la ruta por `pmPintar()`). Se cierra con ✕, Escape o tocando fuera; al cerrar, la
  ruta vuelve a marcar la fase de hoy (`_pmFase` en null). Mientras está abierta, Mi Día no rota.
- **El bloque de la fase**: la fase de hoy abre en el mes de hoy; otra fase, en su *Información general*, con
  **← Volver a hoy** (`pmVolverHoy`) junto al título. Arriba el nombre y el estado (*ESTE MES*, *AUDITADO · 92*,
  *SIN AUDITAR*), la fase, sus días y cuándo se audita (*se audita desde el 25 · en 4 días*), y las pestañas
  (`.fzm-tabs`): *Información general* y los meses de la fase agrupados por año, cada uno con el punto de su
  auditoría —verde auditado, rojo ya cerró sin auditar, el color de la fase el de hoy—. **Las pestañas cambian lo que
  se ve aquí mismo** (`pmVer`, `_pmVista`; Adán, 22-oct-2026: *"cuando quiero cambiar de mes, en los subtabs, no se
  actualiza la información"*).
- **Un mes** (`pmMesVistaHtml`) trae, si el anterior cerró sin auditar, el aviso con *Auditar octubre* (o *Seguir
  con la auditoría* si va a medias), y **columnas iguales** (Adán, 25-oct-2026: *"acomoda simétricamente las
  columnas"*; también en la información general). Van solo las que traen algo (`pmColumnas`): la Fase 0 no tiene
  checkpoint ni cosas de la salida y dejaba huecos en medio. Con dos, la tercera conserva el ancho de un tercio,
  como en las demás fases, y las tareas van en dos columnas parejas en el resto (`.pm-c2`); con una sola, también
  (`.pm-c1`). Las columnas: **lo que tiene que quedar hecho** —solo lo que falta: las tareas de la fase, las que
  pasaron del mes anterior y las correcciones de su auditoría; hasta cinco y, en el mes de hoy, la primera con *Te
  toca*—; **para la salida a Alemania** —tres de las que faltan— y *lo que sostienes todo el mes*; y **lo que ya
  hiciste**: lo palomeado del mes, de la fase y de la salida (con la etiqueta *salida*), con la misma casilla para
  desmarcarlo —auditado, con su ✅— y la auditoría al pie. **Lo hecho va contraído** (Adán, 25-nov-2026: *"ya cuando haya
  realizado las tareas, debes contraer las ya hechas, para evitar todo el ruido visual"*): *Ver lo que ya hiciste* con su número,
  y la lista se despliega en su lugar (`_pmTodo.hechas`). **Con todo hecho** —lo de la fase y lo de la salida—, las tres columnas se
  vuelven una franja verde (`.pm-listo`): *Todo lo de noviembre ya quedó hecho*, cuántas de la fase y de la salida, y dos botones que
  despliegan debajo *Lo que hiciste* (en dos columnas, con su casilla para desmarcar) y *Lo que sostienes*; la auditoría, al pie. Ahí iba tu dinero del mes (Adán, 3-nov-2026: *"quita esta
  sección y pon solo las cosas que ya hemos hecho ahí mismo donde quitaste lo de la imagen"*). Los encabezados cuentan
  lo hecho de lo total (*3 de 8*); cuando no falta nada, *✓ Todo lo de este mes ya quedó hecho*.
- **Ni el mes ni la información general llevan tarjetas de dinero contra el plan** (Adán, 3-nov-2026): las cifras
  viven en los seis medidores y en la auditoría de cada mes.
- **Las tareas se palomean aquí mismo**, en la misma casilla que Mi Día (`coach_checks_v1`): el mes de hoy en la
  semana de hoy (`pmCheck`), otro mes con `fzmCheck`; un mes ya auditado enseña lo que quedó (✅, ◐ o ❌), sin
  casilla. *Y 3 más…* y *Lo que sostienes* se despliegan en su lugar (`pmDespliega`).
- **La auditoría, al pie del mes** (`pmAudHtml`, `.pm-aud`): mientras no toca, nada —la cabecera ya dice desde
  cuándo—; desde siete días antes de que acabe el mes, *Ya se puede auditar: cinco pasos, todos con opciones* con
  **Auditar noviembre**, o *Tu auditoría de noviembre va a medias* con **Seguir con la auditoría**; auditado,
  *🧾 Auditado el 1 de noviembre · 92 mes cumplido* con **Ver la auditoría** y **Reabrir**. Un mes que cerró sin
  auditar lo dice su aviso, con su botón. Todos la abren **en el lugar del mes**, dentro de la ventana (ver *Los meses de cada fase y su
  auditoría*).
- **La información general** (`pmGenHtml`), en las mismas tres columnas que el mes (`.pm-gen`): la meta de la fase; el
  checkpoint —su fecha en su renglón, la prueba y sus dos salidas— y
  **cómo va la fase** (`fzvVaHTML`, `fzvAvance`: meses auditados, tareas cumplidas hasta hoy, la calificación de los
  meses y lo que sigue —*Auditar septiembre*, que abre esa auditoría aquí, o la fecha de la próxima—), solo si la
  fase ya empezó: en una que viene diría *aún no cierra ninguno* y su fecha, que ya están en la ruta; y **lo que ya
  hiciste en esta fase** (`pmHechoFase`; Adán, 3-nov-2026: *"en las demás fases también"*; ahí iba tu dinero en la
  fase): lo palomeado de cada mes —o lo cumplido, si se auditó—, sin repetir una tarea que pasó de un mes a otro, con
  el mes en que quedó hecha (*salida · oct*), en solo lectura: se marca y se desmarca en su mes. **Contraído**: *Ver lo
  que ya hiciste* con su número, y la lista se despliega en su lugar. Debajo, **lo que dejas de hacer**, una por renglón
  con su ✕ y su porqué debajo (`faseDejaHTML(t, false)`).
- **Por qué esta fase** (`faseRazonesHtml(f)`), al pie de la información general, con lo que antes no cabía: el lema
  de la fase; su ruta en tarjetas con foto, fecha, cifra y qué deja, unidas por flechas; y cada razón (`PHASES[i].razones`:
  el paso, el riesgo, la palanca, el plan B, la regla, el logro) en una rejilla de bloques con su foto, su tipo, su
  título, sus cifras y el texto entero (`.fzr-b`). Bajo 900 px va en una columna.
- **Sin recuadros** (Adán, 25-nov-2026: *"no me gustan esos recuadros grandes, porque me comen mucho espacio… estoy en
  iPad y todo se ve reducido y amontonado… debe verse excelente y muy clara visualmente"*): el checkpoint, cómo va la
  fase, lo que dejas de hacer, las etiquetas del mes (*noviembre*, *salida*), el aviso de un mes sin auditar, la
  auditoría y el mes cumplido van como líneas con un filete fino, sin marco ni fondo. Solo dentro de `.pm-mes`: la
  auditoría abierta no cambia.
- **Letra de ventana, no de tarjeta**: dentro de la ventana el título del mes va a 20 px, las tareas a 14, la prueba del checkpoint a 15 y las etiquetas a 11.
- **Cada tarea, con su texto entero** (`pmLargo`: solo le quita el «;» final): la ventana tiene sitio. El nombre corto
  (`pmCorto`) queda para los títulos de la ruta: la idea principal —lo que va antes del primer «: », « —», «; » o de
  la segunda oración, sin paréntesis— y, si aún pasa de 48 caracteres, hasta la primera coma (o «y») o antes de una
  preposición; una frase completa, nunca con «…» (Adán: *"no quiero que se corte texto"*).
- **Con el mismo formato en las cinco fases** (Adán: *"arregla con el mismo formato la fase 0 y las demás fases"*):
  lo que sostienes, la meta (`pmMetaHTML`: una frase por punto; la de la Fase 0, que es un párrafo, partida en sus
  oraciones y en cada ✅), el checkpoint (`pmCheckHTML`: la prueba y sus dos salidas) y lo que dejas de hacer.

Medido a 1327, 834 y 1600 px: la ventana abre la Fase 1 en noviembre y la Fase 2 en su información general, con los 9
bloques de *Por qué esta fase* y todas sus fotos cargadas, sin marcadores sin resolver ni desborde lateral; la
auditoría se abre dentro de ella y Escape la cierra.

*Tu estrategia de hoy* va arriba del panel de **Total invertido** y tu dinero, cuenta por cuenta, en el de **Patrimonio**
(Adán, 21-oct-2026: *"esta info va en las cifras que están arriba cuando das click, ahí se desglosan las
cantidades"*). Sin la ruta de deuda, el riel de la quincena ni *Te toca esta semana*.

Un mes de cada etapa renglón por renglón —lo que entra, lo que sale y lo que apartas— lo enseña Coach en cada fase
(*💰 Tu ahorro en esta fase*), y el plan hasta septiembre de 2028, la ventana de la **Maestría** (`MEDIDORES.maestria`).

Medido a 2048×1040: la ruta mide 69 px, el mes en curso 260, los medidores 44 y el tablero 467, con las tres columnas
sin desplazarse. El tablero no baja de 376 px: en una pantalla más baja (1366×768) la página baja en vez de
aplastarlo. Bajo 1180 px el mes en curso va en dos columnas y bajo 760, en una; a 390 px no hay desplazamiento
horizontal.

### Los meses de cada fase y su auditoría

Adán, 18-oct-2026: *"en cada fase debes crear diferentes subtabs de los meses y poner la información,
también debe ir como información general… al terminar cada mes debemos auditar qué cosas se cumplieron
y qué cosas no… en todas las fases cada mes tiene un plan completo"*, y que la auditoría *"deben ser
checklist o cifras"*, con la información bien acomodada y no *"mucho pero nada a la vez"*; y *"la auditoría
es con los checklist, no un text box… ve cómo hacerle para auditar bien bien"*. Por eso **cada mes lleva lo único
que se audita —su checklist y sus cifras—**, todos los meses lo llevan desde el principio, y **se audita como lo
haría un auditor**: en cinco pasos, todo con opciones y nada de texto libre.

**Lo que lleva un mes** sale de `CIFRAS.planMes(mes)` (ver `DATOS-MAESTROS.md`) y de lo que dejó la auditoría
anterior (`fzmFicha`): *lo que tiene que quedar hecho* —las tareas de la fase y lo que viene de antes, con su marca
*de octubre*—, *para la salida a Alemania*, *lo que sostienes todo el mes* —lo de cada semana o cada mes (`mensual`),
el foco de aprendizaje y lo de toda la fase— y las metas del mes (`metas`). Las tareas usan las casillas de
`coach_checks_v1` (`pmCheck` y `fzmCheck` → `toggleFaseCheck`); lo sostenido se marca por mes (`fzmSostuve`) y no se
puede marcar un mes que no ha empezado. Las cifras se miden con lo real de hoy (`ctCifrasHoy`) o con la foto que se
guardó al auditar; a media quincena no se pintan de rojo —todavía falta lo que el plan pone después—; desde la
última semana del mes, sí.

**Ligado, no copiado** (Adán, 1-nov-2026: *"lo que no estás poniendo es preparación para lo de genai, ganar dinero,
dejar de rentar, enfocarme en no tomar alcohol"*). Una tarea con `mp` —el CT-GenAI de cada mes— trae debajo los pasos
de ese mes del plan de su meta en Mis Metas, con su fecha (`fzmConMeta`, leídos de `META_PLAN` por `metaPlan`): las
fechas viven allá. Lo que se sostiene con `habito` lleva al lado lo que dice Hábitos de ese mes —*Hábitos: 26 de 31
días · 84 %*—, en el mes y en el paso 3 de la auditoría (`fzmMedida`, de `HB.resumen`), para contestar *siempre* o
*casi siempre* con el dato. Lo de cada mes con `desde` solo se pide desde ese mes (`planMes`): lo nuevo no se le exige a
un mes que ya se estaba auditando. El control 48 vigila que la meta tenga pasos fechados en el mes de la tarea y que el
hábito exista.

**La auditoría se abre en el lugar del mes** (`pmAuditar(i, mes)`, `FZA_ABIERTA`): desde el aviso de un mes que cerró
sin auditar, desde su renglón al pie del mes (`pmAudHtml`) o desde *cómo va la fase*, siempre dentro de la ventana de la
fase (si estaba cerrada, se abre); si el mes es de otra fase, la ventana pasa a esa fase. Arriba lleva **← Volver a octubre** (`fzaVolver`), el título y el marcador de la
calificación, y cada respuesta repinta solo su caja (`fzmPintar`). Un mes auditado se abre en solo lectura con *Ver
la auditoría* (`pmAuditar(i, mes, 1)`).

**Los cinco pasos** (`fzaHTML`):

1. **Verifica tus datos**: antes de calificar, que lo anotado sea verdad. Una casilla por cada control, con
   lo que hoy dice Finanzas al lado (`fzaDatos`): los movimientos anotados del mes, el saldo de la cuenta,
   lo que se debe de la BBVA y del BYD y lo de CETES e inversiones. Si algo no cuadra, se corrige en Finanzas.
2. **Cada tarea**: *✅ Cumplida*, *◐ A medias* o *❌ No*; si no, **¿por qué?** (*sin tiempo*, *sin dinero*,
   *dependía de alguien*, *se me olvidó*, *ya no aplica*) y **¿y ahora?** (*pasa al mes siguiente* o *no
   va*). Lo que trae su casilla marcada entra como cumplida; en una fase que ya cerró, lo no cumplido de
   entrada no va —el plan ya lo movió— (`fzmDecDef`).
3. **Lo que sostienes**: *siempre*, *casi siempre*, *a veces* o *nunca* (lo marcado durante el mes entra
   como *siempre*).
4. **Las cifras**: la meta contra lo real; la que no llegó pide **¿qué pasó?** (*gasté de más*, *entró
   menos*, *un gasto fuera del plan*, *el plan no era realista*, *aún no se refleja*).
5. **Lo que corriges**: acciones que salen de las causas marcadas (`FZA_POR`, `FZA_CAUSA`, y una para lo que
   se sostuvo a veces o nunca), cada una con su porqué; se marca a cuáles se compromete y **se vuelven
   tareas del mes siguiente** (*Lo que corriges*, con su casilla).

Cada respuesta se guarda al tocarla (`fzaTarea`, `fzaHabito`, `fzaCifra`, `fzaDato`, `fzaCorr`) y
`fzaEvalua` cuenta lo que falta. **La calificación** sale solo con todo contestado: las tareas pesan la
mitad (cumplida 1, a medias ½), lo sostenido un cuarto (siempre 1, casi siempre ¾, a veces 0.4) y las
cifras otro cuarto; lo que *ya no aplica* no cuenta. 85 o más es *mes cumplido*, de 60 a 84 *a medias* y
menos, *no se cumplió*. **Cerrar la auditoría** (`fzaCerrar`) deja cada tarea cumplida (con su casilla
marcada), pasada o fuera, guarda la foto de las cifras si es hasta diez días después del cierre, la
calificación y las correcciones, y la pantalla vuelve al mes con su renglón de auditado; **Reabrir**
(`fzmReabrir`) vuelve a la auditoría con lo contestado.

**Lo que pasa al mes siguiente y lo que se corrige** (`planArrastradas`) aparecen en el primer mes sin
auditar después del que los dejó —aunque se audite en desorden—, y
ahí se vuelven a auditar; un mes auditado conserva la lista que se auditó. Por mes, en
`plan_auditoria_v1` (y la hora en que se tocó cada mes, en `plan_auditoria_sinc`: con ella llega la de la PC a los
otros dispositivos, ver *Tu iPad y tu PC*): `siempre` (lo sostenido durante el mes), `aud` (las respuestas: `datos`, `t`, `h`, `c`,
`corr`) y, al cerrar, `cerrado`, `tareas` (`ok`, `pasa` o `no`), `cifras` (`real`, `meta`, `medido`),
`califica` y `correcciones` (cada una con su texto y un id que dice el mes y la causa); `reabierto` al reabrir. El **control 38** del
verificador vigila que los 63 meses de las fases 1 a 4 tengan plan completo y sus cifras, y que los `id` de
`mensual` no choquen.

Medido a 1600×1000 y a 2048×1040: la auditoría de octubre mide 1672 px de alto; al abrirla, el slide se desplaza por
dentro hasta su principio (`scrollIntoView`). Sin desborde lateral a 2048, 1600, 1366 ni 390 px, en claro y en
oscuro.

### Los seis medidores

Entre el mes en curso y el tablero, donde estaban la ruta de deuda y el riel (Adán, 21-oct-2026: *"todo esto,
ponlo en lo que acabas de quitar y quítalo de mis metas"*): **Fondo de emergencia, Fondo Maestría, Patrimonio hacia
$1M, Intereses este mes, Total invertido y Deuda total** (`#pmMedidores`, `tiles` en `renderMedidores()`, que pinta
`renderCoach()`; el precio del Bitcoin los refresca). No lleva Deuda cara (Adán, 17-nov-2026: *"elimina lo de deuda
cara, ya por fin no tengo deudas de tarjetas de crédito, solo mi crédito automotriz"*): lo que queda por pagar lo dice
**Deuda total**. Tampoco Camino a 2031 (Adán, 17-nov-2026: *"quita la barra y contenido de camino a 2031 y ajusta el
tamaño de las demás en lo que sobra de espacio"*): la fecha del millón la dice **Patrimonio hacia $1M**. Cada uno lleva el porcentaje en su línea de detalle y
abre su desglose (`abrirKpi` → `kpiDetalle`, ver Mis Metas); el de **Total invertido** lleva arriba *Tu estrategia de
hoy* (ver abajo). En **Deuda total** la barra es verde sobre rojo: lo verde es lo pagado y lo rojo lo que falta
(`fill`/`track` del tile; la pista es `--r` al 60 %), medido sobre lo que nació cada deuda, liquidadas incluidas.
Son **muy compactos** (Adán: *"en coach plan maestro, las cajas de las cifras que tenemos, hazlas muchísimo más
pequeñas"*): dos renglones, el nombre en palabras normales con un cuadrito de su color y debajo la cifra a 15 px con
su barra al lado (`.pm-med-fila`). La frase que explica el porcentaje —*26% menos que al inicio*, *65% del dinero de
la maestría*— va en el `title` de la caja (sin cifras si está en modo privado) y en su panel, que se abre al tocarla.
**Desde 1400 px van en una sola fila de seis**: en dos filas, a 2048×1040 la columna del día se quedaba corta. Bajo
1400 van en dos filas de tres y bajo 900, en tres de dos: siempre filas completas, sin huecos. Medido: cada caja mide
44 px de alto y 320 px de ancho a 2048×1040, 245 a 1600×1000, 418 a 1366×768 (dos filas, 95 px) y 178 a 390 px (tres
filas, 145 px); ningún nombre ni cifra se corta de 390 a 2048 px.

### Las ventanas de los medidores

Adán, 23-nov-2026: *"estos indicadores son los más importantes… quiero que mejores la presentación de todos, el contenido y
visualmente cómo se ve, debe ser claro y moderno… debe ser contenido relevante para mi día a día"*. Viven en `medidores.js`:
`kpiDetalle(id)` devuelve `MEDIDORES[id](D.fin)` —`{kv, titulo, sub, html, listo}`—, `abrirKpi` las pinta con
`MEDIDORES.pinta` y llama a `listo`, que dibuja las gráficas cuando la ventana ya tiene tamaño. **Ninguna cuenta vive
ahí**: salen del maestro y de las funciones del Dashboard. El fondo es opaco (translúcido, se veía el Dashboard detrás) y
las seis llevan el mismo orden —y **flechas arriba para pasar a la anterior o a la siguiente** (`kpiNavPintar`, `kpiIr`, `KPI_ORDEN`;
Adán, 28-nov-2026: *"en la ventana arriba pon 2 botones de flechas de siguiente o atrás, eso me llevará a las diferentes pantallas de
mis cifras"*): cada una dice a cuál va y cuál vas viendo (*4 de 6*), en vuelta completa, y ← y → del teclado hacen lo mismo—:
**la cifra y lo que significa** (`.kv-hero`), **cuatro datos** (`.kv-tiles`), **lo de hoy
con su botón** (`.kv-hoy`; naranja si algo pide revisarse), **una gráfica** (`.kv-g`) y **el detalle**, con lo largo plegado
(`.kv-d`, que recuerda si lo abriste).

| Ventana | Lo que responde |
|---|---|
| **Fondo** | Para cuántos días te alcanza si te quedas sin trabajo, cuánto falta para cada mes de tu meta, qué tienes a la mano y qué pagarías en un mes sin sueldo (ver *Fondo de emergencia, aportación por aportación*). No lleva la parte de hoy |
| **Maestría** | Cuánto tendrías en agosto de 2028 guardando lo que te queda y si alcanza, cuándo queda en cero el BYD, cuánto rinde lo invertido, la gráfica hasta irte, lo que pide la salida y qué hacer (ver *El Fondo Maestría*) |
| **Patrimonio** | Cuándo llegas al millón guardando lo que te queda, la ruta con sus paradas, qué pasa hasta cada una y qué te acerca (ver *El camino al millón*) |
| **Intereses** | Lo que se va en interés este mes y cada día, un cuadro por pago hasta acabar, y tu plan contra pagar solo la mensualidad o un poco más (ver *Los intereses, un cuadro por pago*) |
| **Total invertido** | A pantalla completa y con su propio acomodo (ver *Total invertido a pantalla completa*): lo que tienes por clase, si vas ganando, lo próximo, cuándo empiezas a invertir y el Bitcoin de hoy; tu plan paso a paso, la gráfica hasta irte y tus compras; abajo lo que apartas, el formulario, el reparto y el Bitcoin del último mes |
| **Deuda total** | A pantalla completa, como la carrera a cero (ver *Deuda total, la carrera a cero*): cuándo queda en cero el BYD con tu plan, cuánto antes y cuánto te ahorras; una barra por deuda; a dónde va tu pago; «¿Y si abono…?» con botones; lo que debes, y abajo anotar un abono, los datos del crédito y el contrato |

**Gráficas** (`lineas`): SVG al tamaño real de su caja, un solo eje, globo con el mes y cada serie al pasar el
ratón, el dedo o las flechas del teclado, y sus números también fuera de ella. Azul, naranja y verde (`--kv-1` a `--kv-3`)
pasan el validador de daltonismo en los dos temas; el verde, el rojo y la flecha solo dicen sube o baja. Dentro de la
ventana las teclas no mueven las pantallas y **Escape la cierra**. Modo privado tapa también los ejes y los globos.

**El crédito del auto** (Adán, 19-nov-2026: *"son 7 años y compré el carro en febrero del 2026"*; la primera mensualidad,
el 15 de marzo: migración `_autoInicio20261119`, que también quitó del seed dos pagos del 1 de enero y del 1 de febrero que
no existieron). La mensualidad se anota sola (`CIFRAS.aplicarPagosFijos`). **Un abono** (`prAbonoForm`, `prAbonoGuardar`,
con la vista previa de `prPrevia`) va todo a capital: queda en `finanzasmx_v2.transactions` como «Abono a capital» con
`prestamo: {id, delta}` y `origen: 'abono'`, y borrarlo aquí o en Finanzas devuelve el saldo. **Los datos** (`prDatosForm`,
`prDatosGuardar`, `CIFRAS.prestamoDatos`) se corrigen con el estado de cuenta; un saldo escrito manda desde hoy
(`saldoAl`, `pagosAl`). `cargos` es el IVA y los seguros de cada mensualidad, que no bajan la deuda: los restan la
mensualidad automática, la simulación y la proyección. Si con los datos no acaba cuando dice el contrato, la ventana
sugiere los `cargos` que harían que cuadre (`cargosSugeridos`, `prCargosUsar`): es un cálculo, no el dato del banco. Los
intereses ya pagados salen solo si cuadran con lo prestado; si no, el mínimo posible (`interesMin`).

**Diseño futurista y compacto** (Adán, 25-nov-2026: *"haz los iconos más chicos para que todo se vea en la pantalla, igual
la letra… y utiliza diseño futurista, así con todas esas ventanas de mis cifras"*). Un bloque al final de `medidores.css`,
todo bajo `#kpiOverlay.kv-on`, le pone a las seis un tablero tipo HUD: en oscuro, fondo con retícula de 28 px y dos halos,
filete y resplandor en cian (`--kv-neon`); el título en versalitas con un punto de luz y un filete degradado debajo; cada
caja con una escuadra de neón arriba a la izquierda (`::before`; la de la cifra, en el color de la ventana); los rótulos de
sección y de los datos en versalitas espaciadas, y las cifras en monoespaciada con un brillo de su color. En claro van la
misma forma, sin retícula ni brillos. **Todo un punto más chico**: la cifra de 54 a 40 px, los datos de 27 a 21, los textos
a 12.5–14, rellenos y separaciones de 16 a 12; los íconos también —la dona de los intereses de 250 a 158 px (136 a 1194), el
anillo del fondo de 236 a 180 y sus barras de 72 a 44 de alto—. En el teléfono el anillo baja a 128 y el título deja libre la
brújula.

**En el iPad** (Adán, 25-nov-2026: *"ajústalas para que se vean bien en mi iPad"*). Cada ventana se abre arriba: las seis
comparten `#kpiBody` y heredaban el scroll de la anterior; `abrirKpi` lo pone en 0 si se abre una nueva o una distinta, no al
repintar la misma tras guardar algo. Con el zoom de Safari abajo de 100 % el iPad Pro 11 dibuja a ~1327 px, entre los dos
acomodos: **de 1281 a 1520 px** la cifra toma 5 columnas y los cuatro datos van de dos en dos (en una fila de cuatro medían
~140 px y partían fechas y notas en cinco renglones; en el Fondo Maestría, igual), y una fila de 6 + 3 + 3 —la de Deuda
total— pone la gráfica arriba y el simulador y las deudas lado a lado, como bajo 1280. Una tabla de meses que se desliza de
lado (`.km-tw`) lleva una sombra en el borde mientras queda más.

Medido con los datos de Finanzas: a 2048×1040 y a 1600×1000 ninguna se desplaza más de 37 px salvo el Fondo Maestría (235 y 292); a 1327 (el iPad) caben
enteras el fondo y los intereses (Total invertido va a pantalla completa: ver abajo); Patrimonio se desplaza menos de 300 px (Deuda total también va a pantalla completa) y el Fondo Maestría,
por su gráfica alta, 561; a 1194, el iPad vertical y
390 px se desplazan enteras, sin textos partidos ni desbordes. Probado: los controles dan la cifra del maestro; anotar, corregir
y borrar un abono, aportar al fondo y registrar una compra mueven Finanzas; sin datos no se rompen; en el iPad van sin
formularios. El **control 57** prueba la cuenta del crédito y el **59**, estas ventanas.

### El Fondo Maestría

Adán, 24-nov-2026: *"pon más datos de lo que necesito y datos reales de cuánto llevo y calcula la proyección a ese ritmo… la
proyección debe variar… abajo dame consejos… futurista y muy entendible"* y *"me gusta la opción A… tenemos esta página de
indicadores financieros, ahí llevamos el registro histórico… pero de cada mes en la gráfica"*. `MEDIDORES.maestria` (`.km`), de
arriba abajo:

- **Tu dinero hoy** (`.kmd`, `dineroHtml`; Adán, 27-nov-2026: *"debes darme las cifras de mi dinero actualmente, al principio… en forma
  de barras para ver cuánto tengo y recuerda, si modifico algo aquí, es decir elimino o añado o edito, debe verse reflejado en todas
  las cifras de todas las apps"*): una barra por pieza —cada cuenta y el efectivo con la fecha de su saldo, los CETES, cada inversión
  (el depósito de la renta dice cuándo regresa), el Bitcoin en ₿ y a precio de hoy—, de la más grande a la más chica, con su
  porcentaje y el total. Las piezas son `CIFRAS.dineroLista` y suman lo mismo que `fondoMaestria`. **«Corregir»** (`MEDIDORES.dinEditar`)
  vuelve cada renglón editable: la cantidad, el nombre, **Quitar** y **+ Añadir** (una cuenta o efectivo, bolsa, un fondo, CETES, otra
  cripto u otra inversión). Al guardar, `CIFRAS.dineroPoner` lo escribe en Finanzas —la cuenta y el efectivo con la fecha de hoy, los
  CETES como aportación o retiro, una inversión cambia lo que vale y conserva lo que metiste, el Bitcoin se ajusta con una compra o una
  venta al precio de hoy para no descuadrar lo aportado— y `ceGuardar` repinta todo con el plan recalculado. La cuenta BBVA y el
  efectivo no se quitan: van en 0. El **control 66** lo prueba.
- **La respuesta** (`.km-hero`): lo que tendrías en agosto de 2028 guardando lo que te queda, contra lo que pide la salida, y si llegas.
- **Cuatro datos**: lo que llevas en todo contra lo que pedía el plan, el mes en que el BYD quedará en cero, lo que te queda cada mes y lo que
  rinden tus inversiones.
- **La gráfica** (`trayecto`): lo que tienes en blanco, lo que tendrías en cian y lo que debes del BYD en naranja, mes por mes hasta irte;
  punteado, mandando solo lo del calendario (la PROYECCION con los trámites sumados), y la línea de lo que pide la salida, rotulada con su
  monto. Adán, 25-nov-2026: *"la gráfica no es clara con las fechas y faltan muchos indicativos"*. **Las fechas llevan su año** (*feb
  2027*): si la tabla de abajo cabe entera, cada mes queda justo arriba de su columna —se mide en pantalla, con una guía punteada por
  columna—; si la tabla se desliza de lado, la gráfica lleva su propio eje cada tres meses. **Los hitos van en una franja arriba**, con
  nombre, fecha y una guía hasta su punto: *Colchón completo*, *BYD en cero*, *Juntas lo de la salida* (el primer mes en que lo que
  tendrías pasa lo que pide) y *Decides*; si dos chocan, el segundo baja de renglón (dos renglones, tres en una gráfica angosta). Hoy
  dice lo que tienes y lo que debes; el final, lo que tendrías y lo de solo el calendario, debajo de su línea para no cruzar la cian
  (en el teléfono, solo en el globo). **Alta** (Adán, 25-nov-2026: *"hazla más grande a lo alto para que se vea mejor"*): 460 px con
  la franja de hitos, unos 330 de dibujo entre $0 y la cima (480 en el teléfono); la regla compacta de las ventanas (190 px) no la toca.
- **El camino en ocho columnas, debajo de la gráfica y alineado con sus meses** (`.km-f`): hoy y el cierre de cada tres meses, con lo que te
  queda, lo que debes del BYD, lo que han rendido tus inversiones y lo que tienes. Al tocar una se abre **su desglose** (`.km-det`,
  `MEDIDORES.mesMae`), que se contrae y con las flechas pasa por todos los meses: lo que entra, en qué sale —los servicios, las
  suscripciones y las rutinas se abren producto por producto—, a dónde va lo que te queda (el colchón, el BYD, la bolsa, cripto) y lo que
  tendrías. Solo va lo documentado: nada de «lo demás».
- **Lo que pide la salida**, **plegable** (`.km-pl`, `MEDIDORES.maeLado`; Adán, 25-nov-2026: *"para que se vea mejor la gráfica, la
  sección de Todo lo que tienes hazla contraíble"*; lo que tienes, pieza por pieza, está arriba en *Tu dinero hoy*): cerrada es una
  barra con lo que pide la salida y lo que tienes, y la gráfica toma todo el ancho y se vuelve a dibujar —a 1327 px pasa
  de 697 a 1,109—. Empieza cerrada y recuerda en ese dispositivo cómo la dejaste (`dash-mae-tienes`). Los pagos de la
  salida (apostillas, vuelo, primera renta…) no van en este presupuesto (Adán: *"eso no lo voy a contemplar"*): se dice cuánto
  suman.
- **Qué hacer** (`.km-paso`): el paso del plan en que vas con su siguiente envío, anotar lo que no aparece o recortar rutinas, qué pasa si
  guardas 3 de cada 4 pesos y el día de decidir.

**La cuenta** (`CIFRAS.ritmoMaestria`): un mes que falta reparte lo que entra menos lo documentado en el orden del plan —el colchón, el BYD
y, en cero, la bolsa y cripto, que rinden—; el mes en curso va hasta hoy y cada cierre corre el punto de partida, así que la línea cambia
sola. `{parte}` guarda solo una parte de lo que queda. Didi entra con `didiEn(mes)`. El **control 63** la prueba.

### Los intereses, un cuadro por pago

Adán, 24-nov-2026: *"dame opciones para mejorar esta pantalla"* y *"me gusta la opción B"* (lienzo `diseno-intereses/`).
`MEDIDORES.intereses` (`.kn`), con el crédito de mayor saldo que cobra interés:

- **Lo que debes del BYD, arriba de todo** (`.kby`, `bydHtml`; Adán, 27-nov-2026: *"no me estás mostrando la deuda total de mi BYD, esa
  cifra debe ser principal, en forma de línea de barra y además debes dejarme editar esa cantidad y eso se refleje en todas las demás
  apps"*): el saldo en grande, cuándo queda en cero con tu plan y pagando solo la mensualidad, el interés que falta, y una línea con lo
  que ya pagaste (verde) y lo que te falta (naranja) de lo que te prestaron. **«Corregir»** (`MEDIDORES.bydEditar`) pide el saldo de tu
  estado de cuenta y lo guarda con `CIFRAS.prestamoDatos`, el mismo de *Los datos de tu crédito* en Deuda total: manda desde hoy, las
  mensualidades se siguen anotando solas, y tu plan y las otras formas de pagar se recalculan al guardar (cambia también en Deuda total,
  en Finanzas y en el Fondo Maestría).
- **La dona**: cuánto de tu próximo pago es interés, en pesos y en porcentaje, y cuánto es al día.
- **Tu plan contra otros pagos** (`MEDIDORES.pagoMas`): tu plan (`CIFRAS.abonosPlan`), solo la mensualidad y la mensualidad con tres
  montos de más. Cada opción dice, grande, **cuánto pagas al mes** (`alMes`: un monto, o *de … a …* si cambia, como tu plan, que va de
  $6,700 a $48,181) y abajo, **en cuatro barras chicas y translúcidas, cada una de su color** (`KN_BAR`, `.kn-b1`; Adán, 28-nov-2026: *"las
  cifras de aquí no son nada claras, pon las cifras que son importantes y ponlas en tipo de barra translúcida de diferentes colores"*),
  cuándo acabas con cuántos pagos (azul), el interés (naranja), lo que te ahorras (verde) y cuánto pagas en total (morado), cada barra
  medida contra las cinco opciones. Desde 1600 px la columna mide 500 px para que quepan.
- **Los pagos** (`pagosHtml`): una fila por año y un cuadro por mes. Lo naranja es interés, lo gris IVA y seguros (si los hay) y lo azul
  baja tu deuda, con los abonos del plan; los ya pagados van apagados. Los que te ahorras se vuelven verdes con borde punteado. **Cada
  cuadro lleva lo que pagas ese mes** (`pagoDe`: interés, IVA y seguros, capital y abono) en una pastilla oscura, en miles (`milK`:
  *$6.7k*, *$48k*; en un cuadro de 44 px o menos se va el $), y cada año dice su interés y **cuánto pagas** en él. Tocar un cuadro
  (`MEDIDORES.pagoVe`) dice sus números abajo, empezando por el total. Arriba, **el pago que tocaste** con su monto, cuántos faltan,
  cuándo acabas, el interés que falta y lo que te ahorras.
- **Cabe en una pantalla del iPad**: las opciones van en dos renglones apretados y cada año en una fila de al menos 40 px que
  crece con su texto; de 1100 a 1280 px las dos columnas se quedan (415 px la de la izquierda) en vez de apilarse. Con lo que
  debes del BYD arriba, a 2048×1040 cabe sin desplazar (896 de 896 px) y en el iPad se desplaza unos 100 (903 de 804 a 1327×927,
  837 de 716 a 1194×834); sin texto cortado ni fuera de la ventana a 2048, en el iPad y a 390 px.
- **Abajo**: si el contrato y los datos no acaban el mismo mes (`chocaC`), lo dice y cuánto sería el interés con los `cargos` que harían que
  cuadre. Si algo más cobra interés (una tarjeta), va en su lista.

Las cuentas son `CIFRAS.prestamoTabla` y `abonosPlan`, las mismas de Deuda total.

### El camino al millón

Adán, 24-nov-2026: *"dame opciones, claras, entendibles y futuristas"* y *"me gusta la opción A"* (lienzo `diseno-patrimonio/`).
`MEDIDORES.patrimonio` (`.kp`, sobre las piezas `.km` de la maestría), de arriba abajo:

- **La respuesta**: el mes del millón, cuántos faltan, en cuánto vas y cuándo pasas de cero.
- **Cuatro datos**: tu dinero, lo que debes, tus cosas y, con todo, tu patrimonio. Los tres primeros se abren (`MEDIDORES.patVe`) con
  su lista. Avisa si el bien más caro está a precio de compra.
- **La gráfica** (`rutaMillon`): tu dinero menos tus deudas, de tu primer cierre al millón. Adán, 25-nov-2026: *"la gráfica hacia 1 M
  no es muy clara, mejórala"*. **Los años van abajo**, con una guía en cada enero; **las paradas, en una franja arriba** con nombre,
  fecha y una guía hasta su punto —*Pasas de cero*, *El BYD es tuyo*, *Medio millón*, *El millón*—, bajando de renglón si chocan (tres
  renglones en el teléfono); **la maestría**, sombreada, con sus fechas al pie de la banda; **la meta** rotulada (*La meta:
  $1,000,000*) y hoy con lo que te queda. Debajo, una columna por parada de calendario —hoy, los diciembres y el millón—: si la tabla
  cabe entera, la gráfica se acomoda sobre sus columnas, medidas en pantalla; si se desliza de lado, va con su propio eje. Tocar una
  (`MEDIDORES.patMes`) cambia el panel de la derecha: **hoy**, qué cambió desde el último cierre; las demás, cuánto crece tu dinero,
  cuánto baja tu deuda y qué pasa en ese tramo.
- **Qué hacer**: este mes, la deuda más grande, cuánto adelanta guardar más y cómo vas contra mandar solo lo del calendario.

**La cuenta** (`CIFRAS.caminoMillon`): hasta la salida es el dinero del Fondo Maestría, para que las dos ventanas digan lo mismo;
después cambia lo que cambia `PROYECCION`, y los pagos de la salida, que allá no van, se descuentan al empezar la maestría. Las
deudas salen de `CIFRAS.deudaCamino`, la misma de Deuda total. El **control 64** lo prueba. La trayectoria de Mis Metas y la de
Coach son las del plan completo, y la ventana dice en qué mes llega ese plan.

**Los intereses al mes pasan por `tasaQueCorre(d)`**: una deuda con `noInterest` (una tarjeta que se paga completa
cada mes) cuenta con tasa 0 en el medidor **Intereses este mes**, en su detalle y en el desglose de Patrimonio, que la
marcan "sin intereses". La BBVA tampoco paga intereses mientras Adán cubre lo que pide el estado de cuenta
(`CIFRAS.PROYECTO.bbvaSinIntereses`), y Deuda total dice cuándo quedará en cero (`bbvaPlanTxt()`).

### Deuda total, la carrera a cero

Adán, 26-nov-2026: *"ahora mejora el diseño de deuda total, con los mismos requerimientos que la otra ventana"*; de las tres
opciones del lienzo (`diseno-deuda/`: A · Tablero, B · La carrera a cero, C · Mínima) eligió la B. Comparte la pantalla
completa de Total invertido y su primera vista (`.kd-uno`) llena el alto de la ventana: arriba, cuando el contrato y los
datos no cuadran, el aviso de *Revisa* con sus botones; el titular de la opción elegida —el día en que el BYD quede en
cero, cuántos meses antes que pagando solo la mensualidad, lo que te ahorras de interés y desde cuándo no debes nada— y
*Hoy debes*, con lo que llevas pagado.

- **La carrera a cero** (`.kd-car`): una barra por deuda, de hoy al día en que queda en cero, sobre la rejilla de los años y
  la línea de hoy. El crédito que cobra más va dos veces: con tu plan (azul) y pagando solo la mensualidad, de fantasma
  rayado, para ver lo que te adelantas; abajo, el día en que se llena el colchón y empiezas a abonar.
- **A dónde va tu pago** de la siguiente mensualidad: interés, IVA y seguros, y lo que baja la deuda, en una barra partida, y
  el interés de cada día.
- **¿Y si abono…?** (`.kd-op`, `MEDIDORES.dtOp`): cuatro botones —tu plan, dos abonos hoy y un extra cada mes— y *Otra
  cantidad hoy* (`MEDIDORES.dtOtra`). Al tocarlos, la barra del plan se acorta y el titular cambia ahí mismo (`dtPintar()`);
  cada uno dice su mes y lo que ahorra de más. **Anotar un abono** baja al formulario con el monto elegido.
- **Lo que debes**, deuda por deuda, con lo pagado, su tasa y su próximo pago, y lo que pagas cada mes.
- **Abajo**, a la vista: anotar un abono (con lo que tu plan abona y cuándo), los datos del crédito y lo que dice el
  contrato (`data-kv` *de-abono*, *de-datos* y *de-contrato*, que el aviso de *Revisa* abre).

**El ahorro es una sola cifra**: el de tu plan es el del maestro (`autoAhorra`, el de las demás pantallas) y cada opción le
suma lo que ahorra de más con la misma tabla del crédito (`dtCalc()`, `CIFRAS.prestamoTabla` con `abonosPlan`); *Sin ninguna
deuda* sale de todas juntas (`CIFRAS.deudaCamino`). **La fecha también es una**: *Solo tu plan* termina el día del calendario
(`planAhorro().cero`, el `{{autoCero}}` de Intereses, Total invertido, Coach y Finanzas); la tabla del crédito aplica el abono del
mes de un golpe el día de la mensualidad y la adelantaba unos días (decía el 15 de agosto contra el 23). Las opciones con abonos de
más sí salen de la tabla. El control 68 lo vigila. Bajo 1100 px el titular y lo que debes se apilan y las tarjetas van de
dos en dos; bajo 640, una columna. Medido: la primera vista termina en 817 de 834 px en el iPad de 1194×834 y en 817 de 820
en el de 1180, y en 988 de 1040 a 2048 con los formularios de la PC; a 1024, 834 y 390 px, sin desbordes; sin errores en
claro ni en oscuro.

### Total invertido a pantalla completa

Adán, 26-nov-2026: *"lo de total invertido mejora el diseño y que abarque toda la página y que sea entendible en mi iPad…
buena presentación con buenos colores que combinen"*; de las tres opciones del lienzo (`diseno-invertido/`: A · Tablero,
B · Una pregunta a la vez, C · Mínima) eligió la A, *"pero mucho más bonita la gráfica y más indicadores"*. Es la única de
las seis ventanas que ocupa toda la pantalla, sin margen ni esquinas, y su primera vista (`.ki-uno`) llena justo el alto
de la ventana (`#kpiBody` es su contenedor); lo demás queda abajo. Los colores dicen lo mismo en toda ella (`KI_COL`):
azul la bolsa, naranja la cripto, gris el depósito y verde lo demás.

- **Arriba** (`.ki-top`): *Hoy tienes*, con la barra por clase y cada una con su monto y su parte, y cuatro indicadores
  (`kiTile`): *¿Vas ganando?* (lo metido contra lo que vale, en barras), *Lo próximo* (el siguiente envío y el de después),
  *Empiezas a invertir* (la fecha, los días que faltan y lo de cada mes; cuando ya toca, lo de este mes contra lo
  registrado) y *Bitcoin hoy* (su precio, el cambio de 30 días, contra lo que pagaste y la línea del mes). *Tu estrategia
  de hoy* va encima, dentro de la primera vista, cuando hay saldo de la BBVA que seguir.
- **En medio** (`.ki-mid`): *Tu plan, paso a paso* (`kiPasos`): el colchón y el BYD con su avance real, invertir con su
  reparto, la decisión y la salida, con el paso de ahora encendido; al pie, los días que faltan para irte y cuánto llevas
  de lo que tendrías ese día (`kiCamino`). *Lo que tendrías al irte*, con fichas —bolsa, cripto, lo que metes, el
  rendimiento (el mismo de las demás ventanas) y desde cuándo cubres la salida— y la gráfica `apilada()`: bolsa y cripto
  apiladas, cada una con su degradado y en curva suave que no se pasa de los puntos (`suave()`), lo que metes en
  punteado, la línea de lo que pide la salida y los hitos del plan con su nombre; el globo da cada parte, el total, lo
  metido y lo que rinde ese mes. *Tus compras* (`.ki-c`), que se deslizan dentro, y **+ Registrar una compra**.
- **Abajo** (`.ki-bajo`): lo que apartas y a dónde va, el formulario (`#kiForm`; solo donde Finanzas es propia: en el iPad
  no sale y la nota de la copia va en las compras), en qué ponerlo y el Bitcoin del último mes contra tu promedio.

Todas las fechas salen del calendario del plan (`planAhorro`: el día en que se llena el colchón, el día en que el BYD
quede en cero y el primer envío a invertir), las mismas de los marcadores; la proyección mes a mes (`ritmoMaestria`) da los montos. Bajo 1100 px los
indicadores van de dos en dos y la gráfica arriba, a todo lo ancho; bajo 640, una columna. Medido: la primera vista
termina en 820 de 834 px en el iPad de 1194×834 y en 820 de 820 en el de 1180×820, y en 988 de 1040 a 2048 —también con
la estrategia de hoy—, con la gráfica de 952×568; a 1024, 834 y 390 px, sin desbordes ni nombres cortados. Agregar y
borrar una compra mueve *Hoy tienes*, su barra y la lista; sin errores, en claro y en oscuro.

### Total invertido, compra por compra

Adán, 17-nov-2026: *"en total invertido yo lo actualizaré esa cifra y añadiré mis inversiones en GBM, cuándo, cuánto
y qué compré… ya no debe depender nada de esto de mi suscripción de Claude, debe ser lo más autónomo posible,
editar, eliminar… todas estas cifras deben estar entrelazadas con la info de HTML finanzas"*. En la ventana
(`MEDIDORES.invertido`), **Tus compras** van de la más nueva a la más vieja (`.ki-c`: cuándo, qué, cuánto metiste, cuánto
vale hoy y la diferencia, con **Editar** y **Borrar**), y **+ Registrar una compra** baja a **Agregar una compra** (`tiFormHtml`: cuándo, qué precio
sigue, qué compraste, tipo, cuánto metiste y cuánto vale hoy —o, si sigue un precio, cuánto compraste—; vacío, vale lo que
metiste), que con **Editar** se llena con esa compra y pasa a **Guardar cambios** / **Cancelar**. **Lo invertido son tus inversiones más tu Bitcoin**: la cifra del panel y el medidor (`totalInvKpi`) suman las
dos cosas.

Las compras **son las de Finanzas**: `tiGuardar`, `tiEditar` y `tiBorrar` escriben en `finanzasmx_v2.investments` con
la misma forma que Finanzas · Inversiones (`{id, name, type, invested, value, date, rate}`, los tipos de `TI_TIPOS`),
salvo el Bitcoin, y `ceGuardar` repinta el medidor y el panel. Lo que se agrega aquí sale en
Finanzas y lo que se edita allá llega aquí: con las dos abiertas, el evento `storage` repinta la otra —el panel
abierto también, salvo mientras se escribe en su formulario—. Borrar pide confirmación y dice que también se borra
en Finanzas. **Solo se edita donde Finanzas es propia** (`tiEditable`): en el iPad, que usa la copia de la PC
(`FIN_REPO`), las compras se ven sin botones y una nota dice que se editan en la PC y llegan con el siguiente commit.
Medido con los datos de Finanzas: agregar, corregir y borrar una compra cambia el medidor, el panel y lo que lee
Finanzas, y a 390 px no se sale nada de la pantalla.

**Una compra que sigue su precio vale lo de hoy sola** (Adán, 18-nov-2026: *"puse bitcoin cuánto compré en pesos
mexicanos, pero puedes saber de acuerdo al día cuánto vale actualmente… esta info sale en qué invertir hoy en las
gráficas"*). *Sigue el precio de* liga la compra a uno de los activos de **Precios ahora** (`tiActivos`: todos menos el
dólar) y la guarda en `sym` (`'NVDA'`, `'VOO'`, `'NAFTRACISHRS.MX'`…). Con el cierre del día de la compra y el dólar de
ese día (`tiPrecioDia`: la historia diaria de un año o, más atrás, la semanal de cinco) se sabe cuánto compraste
(`qty`); si escribes la cantidad exacta que dice GBM o Bitso, manda esa (`qtyManual`). Vale hoy = cantidad × precio de
ahora × dólar de ahora, y `tiRevaluar` lo escribe en `value`, así que Finanzas, el medidor y el patrimonio dicen la
misma cifra. Lo pone al día al arrancar con los precios guardados (`tiArranque`), cuando llegan los de GitHub o el
Bitcoin en vivo (`tiPreciosLlegaron`, que mientras escribes en el formulario solo guarda) y al abrir el panel
(`tiPedirPrecios`). Escribir el nombre propone el activo (`tiAutoSym`: «Bitcoin», «BTC», «NVIDIA» por palabra
completa) y pone el tipo; una compra de acciones sin `sym` —de antes o agregada en Finanzas— se liga sola si su nombre
lo dice, y *No: escribo cuánto vale* (`sym: ''`) la deja a mano. El renglón dice cuánto tienes en cian (*Cripto ·
0.002398 BTC*).

**El Bitcoin tiene una sola libreta, la de la gráfica de Finanzas** (Adán, 18-nov-2026: *"también debe actualizarse en
la gráfica… de Finanzas en plan de inversiones, entonces la info va enlazada… dejaremos de depender de Claude"*). Una
compra con *Sigue el precio de: Bitcoin* no es una inversión: `tiGuardar` la anota en `btcHistory` con
`CIFRAS.btcCompra` —los pesos, el precio en dólares y el dólar de ese día (`tiBtcDia`), o la cantidad exacta
(`btcExacto`)—, la misma que dibuja la gráfica, llena la tabla y suma el patrimonio y la maestría. Sus renglones son las
operaciones desde la última vez que el Bitcoin quedó en cero (`tiBtcAbiertas`, con **Editar** y **Borrar** por
`'btc:' + id`; una venta sale sin botones: se edita en Finanzas), y lo que haya quedado de antes cuenta en lo que vale
con una nota. El Bitcoin que llegue como inversión —de antes o de Finanzas · Inversiones— se muda solo
(`CIFRAS.btcDeInversiones`, en `tiRevaluar`), y el precio del Bitcoin y el dólar de Finanzas se ponen al día con los de
Precios ahora cuando son más nuevos. Medido con los precios reales del 18 nov 2026 y el Dashboard y Finanzas abiertos a
la vez: los $2,880 del 17 nov son 0.002398 BTC y valen $2,852 (−$29); salen en la tabla y en la gráfica de Finanzas con
su marca +$2,880; una compra nueva aquí o un «BTC Bitso» anotado en Finanzas llega al otro lado sin recargar, y
corregir con la cantidad exacta o borrar, también. A 1600 y 390 px, sin desbordes ni errores.

### Fondo de emergencia, aportación por aportación

Adán, 17-nov-2026: *"en el fondo de emergencia también déjame hacer aportaciones y eso también se debe reflejar en el de
HTML finanzas, al igual que lo que habíamos hecho, no quiero depender de mi suscripción de Claude"*. En la ventana
(`MEDIDORES.fondo`, `.kf`), **Meter o sacar dinero** (`efFormHtml`: cuándo, qué fue, cuánto y una nota) va siempre a la vista y
un renglón por movimiento, del más nuevo al más viejo, con **Editar** y **Borrar**, en *Lo que has metido y sacado* (plegado). Un retiro mayor que el fondo no se anota: el aviso sale en el formulario (`.ef-error`) sin borrar lo escrito. El pie
pide no anotarlo también como compra en Total invertido: el mismo dinero contaría dos veces.

La cuenta es **una sola, la del maestro**: `efGuardar` y `efBorrar` llaman a `CIFRAS.fondoMovimiento` y
`CIFRAS.fondoBorrar`, que mueven `finanzasmx_v2.emergencyFund` (y `current` de la meta ef-001) y anotan el movimiento en
`finanzasmx_v2.efAportes`; corregir uno aplica solo la diferencia y borrarlo lo deshace. Finanzas usa las mismas
funciones en su bloque del fondo, así que lo que se anota en una sale en la otra —con las dos abiertas, el evento
`storage` repinta la otra sin recargar— y `ceGuardar` repinta el medidor y el panel. Como en Total invertido, **solo se
edita donde Finanzas es propia** (`tiEditable`): en el iPad los movimientos llegan con la copia de la PC, sin la nota, y
se ven sin botones. Medido: aportar, retirar, corregir y borrar desde cualquiera de las dos apps deja el fondo, la meta
ef-001 y el medidor en el mismo número, sin errores ni desbordes a 1600 y a 390 px.

La ventana responde una pregunta: *si te quedas sin trabajo, ¿para cuánto te alcanza?* (Adán, 24-nov-2026: *"mejórala más
futurista y más clara de info"*; y sobre la tira de 30 días con los pagos encima, *"esto no lo entiendo, pon otra cosa más
simple"*). De arriba abajo:

- **El anillo** (`.kf-hero`, `anillo`): 40 celdas, lo que hay contra la meta. Lo que hay es `CIFRAS.fondoHoy()`: la cuenta, el
  efectivo y los CETES (Adán: *"aquí tengo 7,000 pero no se muestra ese saldo"*); con esa misma cifra van los días, las barras,
  el medidor, Finanzas y Coach.
- **Para cuánto alcanza** (`.kf-ruta`, `ruta`): los días en grande (el fondo entre lo indispensable de un día), lo que cuesta un
  mes y **una barra por mes de la meta** (`.kf-bat`): cuántos de sus 30 días cubre y cuánto falta para llegar ahí. Sin
  calendario, sin carriles y sin escenarios.
- **La meta** es `CIFRAS.fondoMeta()`: `PROYECTO.fondoMeses` (3) meses de lo indispensable del mes que sigue
  (`CIFRAS.gastoEmergencia`), hacia arriba a miles (Adán: *"la meta de fondo de ahorro debe cubrir mis gastos mínimo 3
  meses"*); sin renta baja sola. Los meses se cambian en Mis cifras.
- **A la mano se edita ahí mismo**: *Editar* (`editarMano`) cambia los renglones por tres cantidades con su total en vivo, y
  *Guardar* (`guardarMano`) llama a `CIFRAS.saldosPoner`: la cuenta y el efectivo quedan con la fecha de hoy y CETES llega a su
  saldo con una aportación o un retiro, que sale en *Lo que has metido y sacado*. `ceGuardar` repinta la pantalla y la ventana;
  con Finanzas abierta, `storage` la repinta. Mueve el patrimonio, sus gráficas, lo que queda para gastar (`ctAnclaReal` ancla
  la quincena a ese día y suma todos los líquidos), el Fondo Maestría y Coach. **Sube con cualquier commit**: todo Finanzas se
  copia a `finanzas-sync.js` al correr `git status`, `git add` o un commit; la ventana lo recuerda al guardar. En el iPad se ve
  sin editar. El **control 62** lo vigila.
- **A la mano**: solo cuenta, efectivo y CETES —ni Bitcoin ni lo invertido cuentan en esta ventana (Adán: *"aquí solo va
  efectivo, cetes, y cuenta bbva, no va bitcoin"*)—, con aviso si el saldo dicho tiene más de 7 días; **Un mes sin sueldo**, lo
  que se paga, lo que se apaga y cuánto baja sin renta; y **Meter o sacar dinero**. No lleva las preguntas de emergencia ni
  *lo que juntas* (Adán las quitó).

No lleva la barra de *Hoy* (Adán la quitó). A 2048×1040 cabe sin desplazarse, con movimientos o sin ellos, en los dos temas; en el iPad va sin formulario y a 390 px todo
en una columna, sin desbordes. El **control 61** vigila la cuenta.

### De dónde sale cada cosa

Ningún importe está escrito en el código del tablero:

| Dato | Fuente |
|---|---|
| Gasto e ingreso de cada día | `finanzasmx_v2.transactions`, agrupadas por fecha en `ctMovs(ym)` |
| Color de cada categoría | `CT_COLOR`, los mismos hex que `CCOLORS` de Finanzas |
| Pagos programados de un día | `CIFRAS.CALENDARIO.cobros` + el `day` de cada deuda viva + los abonos de la BBVA de `CIFRAS.planBbva` (`ctAgenda`) |
| Tu estrategia de hoy | `CIFRAS.bbvaEstado()` (el saldo vivo de la BBVA y su plan) + la serie de la quincena (`ctTramo`) |
| Las cifras de hoy (tu dinero y la BBVA) | `ctCifrasHoy()` → `CIFRAS.cifrasHoy(f, gastar)`, con lo que la serie de la quincena dice que hay para gastar |
| Tareas y fase | `PHASES`, con su estado en `coach_checks_v1` |
| Costo de comer, por día | `CIFRAS.PRECIOS_SUPER` (aquí, `LISTA_COMPRAS_PRECIOS`) × `CIFRAS.LISTA_COMPRAS.comida` (`ctComida`) |

`ctAgenda()` es la misma fuente que el globo del calendario anual: dos
pantallas que dicen qué se paga un día no pueden discrepar. **Si `D.fin.debts` viene vacío**
(Finanzas nunca abierto en ese navegador) lee `CIFRAS.DEUDAS_SEED`: los 8 pagos del mes salen
idénticos con y sin Finanzas.

Los cobros aceptan `cada`, `desde` y `hasta` (la renta y los servicios del depa terminan en `rentaHasta`, enero de 2027; el gas es bimestral: aparece en agosto y octubre, no en
septiembre; en el presupuesto mensual entra por la mitad, `gasMensual`). El verificador comprueba
que **todo gasto fijo de `PROYECTO` con importe caiga algún día de `CALENDARIO.cobros`**: un
servicio nuevo sin día ya no sale de la cuenta sin que ninguna pantalla lo vea.

Desde octubre de 2026 el calendario trae también **el plan**: lo que apartas de cada quincena con su destino (*Ahorro → tu colchón*, *Abono al BYD*, *Ahorro → invertir*; en verde, `ahorro: true`) y, desde febrero de 2027, el aporte a tu familia del día 1. Salen de la quincena como cualquier cobro, así que lo que te queda (*Para gastar*) ya es tu gasto personal. **Mientras la BBVA tenga saldo**, lo que sobra de la quincena va a ella: el día 1 y el 15 sale *Tarjeta BBVA — lo que sobra de la quincena* y lo que apartas ese día baja en lo mismo; el día de pago, *el pago del 11, con lo de Didi* —lo que pide el estado de cuenta para no generar intereses—. Un día con el pago anotado dice lo que se mandó: *lo que mandaste de la quincena*, o *un abono de más*. El día que la liquida de un golpe (`PROYECTO.bbvaLiquida`) sale *Tarjeta BBVA — liquidarla, con todo lo que tienes*, por todo el saldo, y la quincena que le llegó antes para pagarla (`PROYECTO.quincenaAdelantada`), *lo que quedó de esta quincena, pagado el 31 de octubre*. Ya no se pinta el total de la tarjeta el día 11 (Adán: *"me estás diciendo de pagar mi tarjeta pero ni tengo dinero… eso debe ser cada quincena"*).

### El mes

**El calendario es bajo y ancho** (Adán, 21-oct-2026: *"hazlo la mitad de la altura"*; 25-nov-2026: *"el calendario
hazlo más ancho a la derecha"*): su columna mide 1.6 de las otras dos (`.coach-tablero`) —476 px a 1194, 535 a 1327
(el iPad), 656 a 1600 y 855 a 2048; nunca menos de 280—, y sus celdas, 30 px de alto (`.ct-celdas`; 34 en el
teléfono). El día y la semana, que traen pocos renglones, se quedan con 297 a 534 px sin cortar ningún texto. Cada celda dice
**lo que sale ese día** —lo que más pesa con su punto de color y su importe, *• 11.3k*; con el calendario ancho, también
su nombre (`ctCorto`) y **lo que entra** en verde (*+20.5k*); lo demás va en el título y en la columna del día— con su
**barra vertical** pegada al borde derecho: su alto es lo que sale ese
día —lo programado, lo anotado de contado y comer: la misma suma que la serie de la quincena— y su color, el del concepto
que manda (`ctColor`; *cena* va como palabra: *quincena* la contiene y la BBVA salía con el color de la cena).
Borde ámbar el día que entra la nómina. La columna es un contenedor (`.ct-cal`, `container-type`): bajo 640 px de
ancho la celda deja el nombre —desde 1600 px se ve—, bajo 430 lo que entra y bajo 380, el día y la barra; y bajo
300, las flechas van en su propio renglón y las celdas bajan a 24 px, para que las cifras del mes quepan sin desplazar
la columna. Con el ancho de hoy, de 1194 px para arriba cada celda trae lo que sale y lo que entra. Las flechas ‹ › cambian de mes (`.ct-nav`): botones de 36 px, y de 44 en el celular —el mínimo
cómodo para el dedo—, con la flecha en SVG. A su izquierda, **Hoy** (`ctVerHoy`), del mismo alto: regresa al mes y al
día de hoy, como entrar a la pantalla; va en cian y se apaga cuando ya estás en hoy. **Al abrir un mes que no es el actual se elige el primer día con
movimiento**.

**Al pie de las celdas, solo las cifras del mes** (`.ct-tot`; Adán, 28-oct-2026: *"lo de abajo del calendario solo
son cifras del mes, no de la semana y además ordénalas mejor"*), en dos renglones de tres, cada cifra con su nombre a la
izquierda y el importe a la derecha (`ctTotCel`; en el teléfono, el nombre arriba). **El dinero del mes**: *Entra* —tus
quincenas—, *Sale* —lo que pagas y gastas: lo programado, lo anotado de contado y comer, lo que suman las barras de
los días (`saleDe`) menos lo que apartas, que no es gasto (Adán: *"no quiero que lo de GBM salga en lo que sale"*)—
y *Te queda*: lo que entra menos lo que sale y lo que apartas de tus quincenas. **A dónde va**, mientras dure el plan en México: *A la BBVA* —todo lo que le toca ese mes: de las
quincenas, de Didi y el mínimo (`planBbva`); no sale el mes que ya no le toca nada—, *Apartas* —lo de las quincenas, lo de Didi y lo que se libera,
de `gbmMes`; no sale mientras el mes no aparte nada— y *Didi trae* (`didiMes`), la misma cuenta que la proyección de Coach. Sin título: el
mes lo dice el del calendario. En un mes de seis semanas (noviembre de 2026) la columna desplaza 18 px por dentro a 1600 y 1366.

**Cada cifra se toca y abre su desglose** (Adán: *"en lo que sale, cuando haga click, desglósame las cantidades, al
igual que las demás"*), en la ventana de los medidores: cada celda es un botón `.ct-tot-c` que llama
`abrirKpi('mes-<cifra>')`, y `kpiDetalle` lo manda a `ctMesDetalle`. Lee lo que el tablero acaba de pintar, que
`renderCoachTablero` deja en `CT_MES` —cada concepto del mes con su sección de `CT_SECC` y sus días, y las quincenas—,
así que el desglose suma exactamente lo que dice la cifra. *Sale* va por sección, de la que más pesa a la que menos,
con su barra y cada concepto con sus días, sin lo que apartas; *Entra*, quincena por quincena; *Te queda*, la cuenta
—entra, sale y lo que apartas de tus quincenas—; *A la BBVA*, abono por
abono de `planBbva` con su origen (`ABONO_DE`) y el día en que el plan la liquida; *Apartas*, por destino —el colchón, el
BYD, a invertir— y cada envío con su día (`gbmMes`); *Didi trae*, a dónde va: al colchón, al BYD, a invertir y lo que te queda para la carga y lo tuyo —si lo que apartas pasa de lo que trae (desde febrero de 2027, $10,000 contra los $10,000 que trae), lo dice en rojo en vez de dar un saldo negativo—.

### La quincena, una sola cuenta (`ctTramo`)

No se pinta como banda (Adán, 21-oct-2026, sobre el riel y la ruta de deuda: *"esto quítalo"*), pero es el único
cálculo del dinero de la quincena: `ctTramo(nSel, nDias, mov, ym)` recorre la quincena desde que entra la nómina,
arrastra el saldo día a día y devuelve la serie. De ahí salen lo que sale cada día en el mes, la resta de la semana,
lo que hay para gastar hoy (`ctCifrasHoy`) y la frase de la quincena en *Tu estrategia de hoy* (`ctQuincenaPlan`). Lo que entró y salió hasta
un día da el modelo; **si dijiste tu saldo real un día del tramo, la diferencia con el modelo ese día es un término
más** —*se fue sin anotar* o *tenías de más*—. Con los datos reales del 21-oct-2026: +$20,500 de nómina, −$15,077
que salió del 15 al 21 y −$1,445 sin anotar dan $3,978 para gastar; del 22 al 31 salen $1,110 y la quincena cierra
con $2,868. La cuenta cuadra al peso en 17 días de cinco meses.

**El saldo real manda sobre el modelo.** Los activos líquidos de Finanzas —la Cuenta BBVA (`ac013`) y el
Efectivo (`ac014`)— llevan la `fecha` de su saldo; los que caen dentro del tramo se suman y
`ctAnclaReal()` ancla la serie en el más reciente: ese día vale lo que tienes para gastar y de ahí en
adelante se resta lo previsto (antes de esa fecha sigue el modelo). La quincena que llegó antes
(`PROYECTO.quincenaAdelantada`, la del 1 de noviembre de 2026) arranca con el saldo que dijiste la víspera, que ya la
traía con lo fijo de ese día pagado: sin eso empezaba de cero y no contaba lo que tenías. La cuenta lo dice (*se fue sin anotar · tu
saldo real del 19*). Adán,
21-sep-2026: *"esa cifra está mal, ya te había dicho que me quedan 1200"*, y el 19-oct-2026: *"tengo en
mi tarjeta de débito 1,700 y 2500 en efectivo"*. Cuando reporta un saldo, va al maestro como migración
con su fecha; si lo edita en Finanzas, `saveActivo` pone la fecha sola.

**Cuando la quincena no cierra, la estrategia da el plan** (prompt de Plan Maestro: el hueco previsto se resuelve
antes de que llegue): cuánto falta para llegar al 15 (o al día 1), cuánto trae Didi de aquí al cierre al ritmo de
`didiMes` menos lo que ya aparta, más —si el pago del 11 de la BBVA cae en el tramo— lo que Didi aparta para él,
porque la serie ya lo resta, y, en la quincena en que vives de Didi después de liquidarla (`lunesDidiTuyos`), lo que
apartarías esos lunes; y si lo cubre o cuánto falta aún. Si cierra, *te sobran $287 al día hasta el 31:
cierras la quincena con $2,868* —lo que sobra al cierre entre los días que quedan—. La BBVA con plan sale con sus
abonos de `planBbva`, no con su mínimo ni su total (ver `agendaDia` en `DATOS-MAESTROS.md`).

**Didi queda fuera de la serie**: la pregunta es cuánto puedes gastar esta quincena, y un ingreso variable es un
colchón que puede no llegar; solo entra en el plan cuando la quincena no cierra.

### La pantalla se reinicia al entrar

Entrar al slide pone en `null` lo que se pueda haber dejado tocado —`ctYM` y `ctSel` del calendario, y la fase y la
pestaña del bloque de arriba (`_pmFase`, `_pmVista`)— y `renderCoachTablero()` los recalcula a hoy. Va en
`showSlide()` **antes** de `RENDERS[i]()`, para que el primer pintado ya salga en el mes actual.

### Elige el día

Tocar una celda elige el día (`ctVerDia`): la columna del día y la semana se recalculan para él. Cada
concepto de la semana que cae un día concreto también lo elige.

### El día: qué pagas

La columna dice **lo que pagas ese día** —comer y los pagos que caen, con el total del día—, lo cargado a una tarjeta
y lo que anotaste. No lleva los cobros que siguen (Adán, 27-oct-2026: *"quita la sección de lo que viene, eso solo me
confunde"*): los próximos pagos ya están en las celdas del mes y en la semana. Sus filas son compactas (`.ct-ev`:
unos 18 px de alto, letra de 10 px y el importe siempre en un renglón; Adán, 27-oct-2026: *"todas las cifras de ese
día, hazlas muchísimo más pequeñas"*), y lo anotado por categoría va al mismo tamaño. Tu estrategia y tu dinero no van aquí (Adán, 21-oct-2026: *"esta info va en las cifras que están arriba cuando das click, ahí se desglosan las cantidades"*):
la estrategia, con sus botones, va arriba del panel de **Total invertido**, y tu dinero, cuenta por cuenta, en el de
**Patrimonio**. Lo que te queda y de dónde sale lo dice la semana.

**Los gastos registrados en Finanzas que la agenda no conoce entran en la resta** (`ctTramo` los suma,
y de su serie salen para gastar, el mes y la semana), con **borde punteado**: un cobro programado va a caer, uno
punteado ya cayó.

**Una compra a crédito no es una salida de caja.** Sube el saldo de la tarjeta —Finanzas lo mueve
al anotarla— y se paga después; restarla el día de la compra sería contar dos veces. Salen en su
propio bloque bajo el total, en gris, con el pie *"No sale hoy: sube el saldo de BBVA (va en $3,450:
súmalo al próximo abono)"* —o el mínimo y su día, en otra tarjeta—. La regla es la del maestro,
`ctTarjetaDe()` → `CIFRAS.tarjetaDe`: la **nota** nombra una tarjeta de crédito viva (convención en
`readme_finanzas.md`); *débito* es la cuenta. ⚠️ **Excepción: la categoría `Deudas`** — ahí la nota
también nombra la tarjeta, pero es un PAGO a la tarjeta y sí sale del bolsillo.

### Las cifras de hoy, una sola cuenta

La banda decía *Tu dinero $21,513* y la columna del día *$21,291* (Adán, 21-oct-2026: *"revisa bien bien las
métricas de los números para que todo cuadre"*): una tomaba el efectivo de Finanzas del día en que lo dijiste y la
otra la serie de la quincena, con lo previsto desde entonces. Ahora todo el Dashboard pide lo de hoy a `ctCifrasHoy()`, que le pasa
al maestro (`CIFRAS.cifrasHoy(f, gastar)`) lo que la serie de la quincena dice que hay para gastar: las cifras del mes
—los medidores y la auditoría del mes— miden igual (*$21,291*). El control 42 vigila
que nadie más llame a `cifrasHoy`.

**El plan y tu dinero un día dan la misma cifra.** Lo que pide la fase y lo que da tu ritmo salen del plan
(`PROYECCION`, desde la foto del 1 oct): la meta y el checkpoint de la fase, Mis Metas y el panel de
la Maestría dicen la misma cifra. `estadoDia` —tu dinero un día, que usa Finanzas— proyecta desde lo de hoy y se mueve igual: lo que va al
colchón, al BYD y a invertir, lo que rinde y lo que cuesta la salida. Lo vigila el control 43.

### Tu estrategia de hoy

Adán, 15-oct-2026: *"cada día debo tener una estrategia para seguir bien en los números"*. Va arriba del
panel de **Total invertido** (`ctEstrategiaHoyHtml` → `ctEstrategiaHtml`, siempre con el día de hoy; Adán, 21-oct-2026:
*"esta info va en las cifras que están arriba cuando das click, ahí se desglosan las cantidades"*), con lo que hay que hacer; lo que se anota ahí
vuelve a pintar el panel y el medidor (`ceGuardar`);
el saldo y el plan salen de `CIFRAS.bbvaEstado()`, y la quincena, de `ctTramo`:

- **Con saldo en la BBVA** (ámbar): el saldo vivo, lo pagado desde los $15,000 con su barra y el día
  en que quedará en cero. **El abono del día ya se restó solo** (`CIFRAS.aplicarPlanBbva`; Adán,
  17-oct-2026: *"no se actualiza conforme a los días"*): *Hoy manda $6,950 a la BBVA: lo que sobra de
  la quincena. Ya va restado*, con el monto editable, **Corregir** (`bbvaCorregir`) y **No lo mandé**
  (`bbvaNoMande`: el saldo vuelve, el día queda en `omitidos` y esa quincena se queda en la cuenta).
  Lo restado los dos días de antes sale igual (*El jueves 15 se restaron $6,950*). Si con el abono
  completo la quincena no cierra, sugiere lo que la deja en cero, no en rojo. Un día sin abono dice el
  siguiente con su monto y de dónde sale, y ofrece **Abonar** (`ceAbonar` → `bbvaAnotar`); si el plan aún
  no restó lo de hoy, *Ya lo mandé*. Lo anotado o corregido hoy desde aquí se puede **Deshacer**
  (`bbvaDeshacer`: un abono corregido vuelve a lo que restó el plan). Al final, la quincena en una
  frase —*Fuera de lo fijo y la comida te sobran $287 al día hasta el 31: cierras la quincena con $2,868*, o, si no
  cierra, *nada fuera de lo fijo*, lo que falta y si Didi lo cubre (ver *La quincena, una sola cuenta*)—, lo cargado
  hoy a la BBVA (*súmalo al próximo abono*) y, si entró dinero que no es nómina, cuánto apartar: el porcentaje que el
  plan guarda de Didi (`didiAlAhorro` entre `didiMes`).
- **En cero** (verde): *Cancélala* —en la app o en sucursal, con su carta de no adeudo— y **Ya la
  cancelé** (`bbvaCancelar`, pone `cancelada` en `d001`); y lo que desde ya apartas según el plan, con los lunes en que lo de Didi es
  para vivir (`lunesDidiTuyos`: la quincena después de liquidarla con todo lo que tenías).
- **Cancelada**: lo que te falta apartar este mes, el envío de hoy o el siguiente con su destino (`ahDia`, `ahSig`), el paso del plan en que
  vas y *Ver el plan* (`abrirGBM`).

Lo que se anota aquí es lo mismo que deja «Pagar» en Finanzas: una transacción en `Deudas` y el
saldo de `d001` que baja, con `tarjeta`, `origen` y `anotado` (ver *La tarjeta se mueve con lo que se
anota* en `DATOS-MAESTROS.md`); `ceGuardar` la guarda, relee el maestro y repinta. Finanzas abierta en
otra pestaña la relee por el evento `storage`, y el Dashboard igual: su listener también refresca la
caché del maestro. **Con el Dashboard abierto de un día para otro**, el reloj (`tickClock`) nota el
cambio de fecha y `ceNuevoDia` resta los abonos que llegaron, anota las mensualidades fijas que tocaban
(`CIFRAS.aplicarPagosFijos`) y devuelve el Plan Maestro a hoy. Los
abonos que restó el plan no salen en *Lo que anotaste ese día* (`ctMovs` los salta): ya están en la
agenda de su día. Medido a 2048×1040: el bloque mide 512×205 px el día de pago y 512×261 el día
siguiente, y la columna no se desplaza; a 1600, 390×291; a 1366×768 la columna se desplaza 216 px (ya
lo hacía), y a 390 px no hay desborde horizontal.

### No contar dos veces

La renta está en la agenda **y** suele estar anotada. `ctYaContado()` descarta lo ya contado por
cuatro caminos:

| Regla | Caso real |
|---|---|
| `notes: '[recurrente]'` | los fijos que genera Finanzas |
| mismo nombre, en cualquier orden | "Agua y luz" es "Luz y agua"; el internet se anota el 1 y se cobra el 8 |
| dos palabras en común, aunque cambie el importe | "Plan de datos celular" $600 es "Plan de datos AT&T" $650 |
| una palabra en común **y** el importe clavado | "Gas" $179 |
| un pago a la BBVA posterior a su último saldo dicho | lo pone el plan en su día (`pagoBbva`), se llame como se llame |

Lo que no encaja en ninguna ("Tenis Tommy Hilfiger") es gasto real que la agenda no puede conocer.

**Un seed nuevo nace con todas las migraciones aplicadas**: `seedData()` marca al terminar las
banderas suyas y las del maestro (`CIFRAS.MIGRACIONES_FLAGS`), para que una corrección histórica
no pise un saldo más nuevo que ella.

### La semana: sus gastos por sección

**La columna dice solo en qué se va la semana, por sección** (Adán, 28-oct-2026: *"hazlo igual de pequeño que en las
cifras de ese día, pero aquí solo dame los totales de gastos de la semana separado en secciones"*), con las filas
compactas de *Ese día* (`.ct-ev`): **Deudas**, **Casa y servicios**, **Comida**, **Suscripciones**, **Lo que apartas**,
**Tu familia** y **Lo que anotaste**, de mayor a menor, cada una con su total y lo que lleva en corto (*Deudas · BBVA,
Auto −$13,650*); el desglose, concepto por concepto y con su día, va en su título. La sección sale del `grupo` de
cada cobro (`CT_GRUPO_SECC`; los anotados de contado van a *Lo que anotaste* y comer, a *Comida*), y las secciones
suman exactamente lo que sale en la semana según la serie de la quincena (`ctTramo`), que va al pie como *total de la
semana*. Adán, 21-oct-2026: *"revisa bien bien las métricas de los números para que todo cuadre"*
—la resta arrancaba en el saldo real del 19 y la lista era de toda la semana—. **Las semanas son bloques de siete
días desde el 1** (1–7, 8–14, 15–21, 22–28 y el resto), siempre dentro de una quincena, así que el cierre se
nombra con su día real (`ctDiaNombre()`), un tramo de un solo día se dice *el 14* (`ctRango()`), nunca *del 14 al
14*, y la esquina dice *semana 3 de 5*. Una semana que ya pasó dice *Salió* y *Cerraste*; una que viene, *En qué
se va a ir*.

Con los datos del 21-oct-2026, la semana del 15 al 21: *Deudas* −$13,650 (la BBVA y el auto), *Comida* −$777 (7 días)
y *Suscripciones* −$650 (el gym); *total de la semana*, −$15,077.

### Lo que cuesta comer

Una sola línea —`Comer · desayuno, comida y cena · −$111`— en el día y en la semana; el desglose
vive en el `title`. Sale de datos que ya existen, en el maestro: el costo de cada receta del recetario
(`CIFRAS.costoReceta`, sus gramos por la tarifa por gramo de `CIFRAS.PRECIOS_SUPER`) y la despensa
semanal.

| | De dónde sale | Vale |
|---|---|---|
| Desayuno | promedio de las 18 recetas de desayuno (`RECETARIO.costoDesayuno`) | $27 |
| Cena | promedio de las 18 recetas de cena (`RECETARIO.costoCena`) | $61 |
| Comida | lo que queda de la despensa del día | $23.15 |
| **Día** | **la despensa semanal entre 7** | **$111.15** |

Los tres suman exactamente el gasto diario del tablero. No hay recetas de comida, por eso ese
tiempo es el resto y no un promedio; si se añaden, se afina solo.

**En casa de tu familia** (de `PROYECTO.enCasaDesde` al último mes en México) la línea dice `Comer · tu desayuno; comida y cena, en casa` y vale `SUPUESTOS.comidaEnCasa` entre 30.4: `ctComeDe(ym)` se lo pide al maestro (`comerEnMes`), y de ahí lo toman para gastar, el mes y la semana.

### Las tareas de la fase

No van en el tablero (Adán, 21-oct-2026, sobre *Te toca esta semana*: *"también elimina esto"*): se palomean en el
mes de la pantalla (`pmCheck` el de hoy, `fzmCheck` otro) o en el *Te toca* del bloque del Plan Maestro en Mi
Día, que también usa `pmCheck`. `toggleFaseCheck(id, estado, semana)` guarda en `coach_checks_v1` en qué semana se cerró cada una
(`"2026-08#5"`); Mi Día marca siempre en la semana de hoy. Lo que la auditoría del mes anterior pasó a este
(`planArrastradas`) aparece en el primer mes sin auditar.

### La libreta de logros

La ruta de deuda —fondo, Banamex, BBVA— no va en el Plan Maestro (Adán, 21-oct-2026: *"esto quítalo"*): lo pagado
de la BBVA lo dicen *Tu estrategia de hoy* y *Tu año* (`CIFRAS.avanceBbva()`). La
libreta (`dash-logros-v1`) sigue: graba un hito con su fecha y no lo borra aunque el dato de origen desaparezca
(*"debes tener los registros siempre porque si no sentiré que no logro nada"*). Cada vez que una deuda quedó en $0
sale de ella y de `liquidaciones` en la deuda del maestro (`vecesLogro()`): la Banamex, el 13 ago y el 30 sep 2026;
*Tu año* las cita todas. La regla general —ninguna app afirma en presente lo que el saldo vivo
desmiente— vive en `DATOS-MAESTROS.md`; el control 22 la comprueba en la prosa.

### Medidas

A 2048×1040 el tablero se queda con los 467 px que dejan la ruta, el mes en curso y los medidores, y sus tres columnas
miden lo mismo (`align-items:stretch`, `flex:1`, nunca menos de 376 px). Cada una conserva su `overflow-y:auto`. El
slide de Coach scrollea **por dentro** (`.theme-coach .slide-inner`), no la página.

---

## El calendario del Plan Maestro

`abrirCalendario()` pinta el año por meses. El panel del mes elegido lleva hasta **tres
medidores**, en el orden que fija el propio Plan Maestro:

| Medidor | Qué mide | Color |
|---|---|---|
| Cierre de la fase | Días que quedan del tramo | según urgencia |
| Ritmo requerido | Lo que falta al día para cerrar el fondo de emergencia | cyan |
| Ritmo de la tarjeta | Lo que falta al día para liquidar la TC BBVA | rojo, o naranja si el mínimo cubre el interés |

### `calRitmo(fase)` — el fondo de emergencia

Devuelve `porDia` (lo que falta entre los días que restan), `pct` (avance real) y `esperado`
(avance por calendario); los días los da `CIFRAS.diasFase()`. La barra dibuja el avance y una marca en el esperado. Solo se pinta para
la fase que corre **ahora**: proyectar una cuota diaria sobre una fase cerrada sería falso.

### `calRitmoTC()` — la tarjeta

Lee la deuda `d001` de `finanzasmx_v2`; ningún importe está en el código. **Mientras corre el plan de
pago** (`bbvaPlan()`, que lee `CIFRAS.planBbva` hasta el día que queda en cero) devuelve `plan` y el
bloque sale en naranja, *Quincena a quincena*: el día que queda en cero, lo que cuesta en intereses
y los cuatro abonos que siguen; un ritmo a 12 meses contradiría al calendario. Si la tarjeta trae
`noInterest` (se paga completa cada mes), devuelve `totalero` y el bloque sale en verde "Sin
intereses": el pago, el día límite y el aviso de que la tasa vuelve si paga solo el mínimo. Sin
plan ni `noInterest` hace la cuenta de siempre:

- `interes` = saldo × tasa ÷ 12.
- `crece` = interés − mínimo. Si sale positivo, **pagando el mínimo el saldo sube**.
- `pmt` = cuota fija que la liquida en 12 meses, amortización francesa `P·i / (1 − (1+i)^⁻¹²)`.
  Dividir el saldo entre 12 daría un número optimista: se come el interés.
- `mesesMin` = lo que tardaría pagando solo el mínimo. Si el mínimo no cubre el interés el
  logaritmo no existe: **no se liquida nunca**, y eso dice el bloque.

La barra enfrenta el mínimo (relleno) contra el interés mensual (ancho total). Desaparece si la
tarjeta queda en $0, no hay deudas o no hay `finanzasmx_v2`. Todo pasa por `money()` (el modo
privado lo tapa); la **tasa no**, porque es una condición del producto.

### En un teléfono

La rejilla de meses es `repeat(auto-fill, minmax(290px, 1fr))` —290 px es lo que necesita un mes
para que sus siete columnas sean legibles—: 3 columnas en monitor, 2 en tablet, 1 en teléfono sin
un breakpoint por caso. Medido: celdas de 45×40 a 390 px, 37×23 de 1024 en adelante. A ≤560 px la
cabecera pegajosa pasa a fondo `--bg` opaco (`--card` es blanco al 6 % y dejaba ver lo que
scrolleaba debajo). Los meses cerrados se aplanan a una fila (`.mini`), y `abrirCalendario()`
desplaza al mes de hoy solo cuando hay una columna.

---

## Todas las ventanas, a pantalla completa

Adán, 28-nov-2026: *"a todas las ventanas que haga click y abren una ventana, hazlas de tamaño completo, esto para abarcar
toda la pantalla y no desperdiciar espacios"*. Cada una traía su tamaño —de 760 a 2200 px de ancho y del 90 al 94 % de
alto—; ahora todas miden **la pantalla que de verdad se ve menos 8 px de orilla** (`calc(100dvh - 16px)`; con `vh` o 100 %,
Safari del iPad deja el pie debajo de su barra), como la del alemán. Es una sola regla al final del CSS de `dashboard.html`,
con `!important` porque `habitos.js`, `examen-genai.js` y `ficha.css` inyectan sus tamaños después: los medidores y demás
paneles de `#kpiOverlay`, las fases, el ISTQB, el alemán, «Cómo lo decide Coach», Qué invertir hoy, el calendario, Qué
escuchar, el detalle de una meta o habilidad, la ficha de un ejercicio, el cierre de Hábitos, la ficha de un producto y el
simulacro del CT-GenAI. El panel de la brújula (`prompt-pagina.js`) mide igual en todas las apps. Medido con cada una abierta:
2032×1024 a 2048×1040, 1178×818 a 1194×834 y 374×828 a 390 px, sin desplazamiento lateral. El inicio del simulacro va en dos
columnas desde 1300 px para usar el ancho, y su resultado y su revisión llegan a 1700 px.

## Mis Metas — "panel de trayectoria"

Los seis medidores del dinero no van aquí: viven en el Plan Maestro (ver *Los seis medidores*), y
los paneles que abren, abajo.

**Las ventanas de los seis medidores** están en *Las ventanas de los medidores* (Plan Maestro): a pantalla completa, como
todas (ver *Todas las ventanas, a pantalla completa*). Los demás paneles de `kpiOverlay` —tu año (`taDetalle`) y los del mes (`ctMesDetalle`)— escriben su
HTML de corrido con `kpiSec`, `kpiBarra`, `kpiPaso` y `kpiNota`, y `kpiAcomodar()` lo reparte al abrir: `.kpi-cifra` y su sub
arriba (`.kpi-hero`) y cada sección en un `.kpi-grupo` dentro de `.kpi-cols` —columnas CSS que no parten un grupo: de una a
tres desde 1400 px (`.kpi-cols-3`); bajo 1024 px, una—.

El medidor **Patrimonio hacia $1M** (en el Plan Maestro) es todo lo suyo menos las deudas (`patrimonioNeto()`, que delega en `CIFRAS.patrimonio()` —la misma fórmula de Coach—: inversiones, fondo,
Bitcoin a precio de hoy, efectivo y cuenta, y los bienes), la misma cifra que el Patrimonio Neto de
Finanzas; la barra es el % del millón. La ventana separa
el dinero, las cosas y las deudas, y dice aparte el líquido sin bienes (`patrimonioLiquido()`), que es el que cuenta para el
millón del plan.
La meta del millón se fecha con el cierre de la última fase (`finDelPlan()`): el medidor dice
`meta 31 dic 2031`, leído de `PHASES`.

Clases `.mg-*`; de la familia anterior `.img-goal-*` solo sobreviven `.img-goal-pbar` y `-fill`,
que usa el overlay de detalle.

**Cada meta tiene un plan que se ejecuta** (`META_PLAN`; Adán: *"las metas, corto, mediano y largo,
no me ayudan a nada, no me das la suficiente información para ejecutar estos planes"*). Lo pide el
prompt de Mis Metas: resultado medible + fecha + sistema, y un siguiente paso con fecha. Por meta:
`meta` (el resultado), `fecha`, `sistema` (cuándo y qué, en bloques que ya tiene la rutina —sus horas
salen de `{{horaGym}}` y `{{horaPlanMaestro}}`, y una entrada con `bloque`, `dias` y `min` se enseña también en el
AHORA de ese bloque—: gym 15:00, *Negociar tu ingreso* el sábado 12:00, el Plan Maestro 22:00, la comida
de las 14:00, la revisión del sábado 14:50; nunca el domingo, que es de Didi, ni la última hora
de la noche, que es del sueño), `pasos` con fecha, `vas`
(cómo sabes que vas bien) y `si` (qué haces si te atrasas). Las fechas no se copian: `{tarea}` toma
fecha y texto de `PHASES` (y se palomea en la MISMA casilla del Plan Maestro, `coach_checks_v1`,
con la semana de hoy), `{clave}` lee el maestro (`maestriaInicio`), `{fase}` el
inicio o el cierre de una fase y `{viaje:[id, paso]}` es la MISMA casilla de Próximos viajes: la visa, que ya tiene, y el vuelo
se palomean una vez y valen para SpaceX y para Puerto Rico. Los demás pasos se guardan en `metas_plan_v1`. `metaPlan(id)` lo
resuelve todo: el estado de cada paso (`mpFalta`: hoy, esta semana, más adelante o atrasado) y lo
siguiente. Las metas de la Fase 4 (empresa, depa, Tailandia, Hong Kong, Cupra) van
**en pausa** con su fecha de arranque (`pausa`, `desde`): lo que no cabe en la semana se pausa con
fecha, no se abandona. Las dos logradas (11K y Básico 5) no llevan plan.

**Las logradas no ocupan ficha grande** (Adán: *"las metas ya logradas, haz los iconos mucho más pequeños
y los demás más grandes"*): `metaHechaHtml()` las saca del deck a una franja al pie de su columna
(`.mg-hechas`), una ficha chica cada una (`.mg-hecha`: miniatura de 26 px, título y ✓ pasos, borde
verde) que abre el mismo panel.

**Las de corto y mediano plazo van compactas** (`.mg-deck-mini`; Adán: *"las de corto y mediano, hazlas más pequeñas de
diseño y arriba pon otra sección de próximos viajes"*): la foto a la izquierda con la cuenta, el estado y el título, y a su
lado las marcas, el resultado y lo que sigue en dos renglones cada uno; el dinero de la maestría comparte el renglón de los
pasos. A 2048×1040 miden 126 px de alto, y las de los viajes, 248. Con menos de 980 px de alto la columna `.con-viajes`
desplaza entera y se desvanece abajo.

**La ficha** dice, bajo la foto, la fecha de la meta con el resultado y lo que sigue (`.mg-pl`,
un renglón cada uno; el texto completo en el `title`), y al pie los pasos y el día de lo siguiente,
en cian si es esta semana y en rojo si se pasó; sobre la foto, cuánto falta para la meta (`.mg-cuenta`:
*en 9 semanas*; en pausa, *desde 1 mar 2029*), con el borde rojo si tiene un paso vencido. **El indicador es una
marca por paso del plan** y
el conteo (`4 / 9 PASOS`); en las logradas, los de `META_DETALLE`. Las columnas de la rejilla son
`minmax(0,…)`: con `1fr` el texto de una línea ensanchaba la columna y sacaba de la pantalla la de
largo plazo. **Cuatro estados** con su color en una sola variable por ficha (`--mgc`), que tiñe
chip, marcas, conteo y borde:

| Estado | Clase | Color | Cuándo |
|---|---|---|---|
| LOGRADA | `.mg-card.ok` | `--g` verde | todos los pasos marcados |
| EN MARCHA | `.mg-card.on` | `--ac1` ámbar | avance real: un paso, dinero en Finanzas (la maestría, `METAS_MONEYBAR`) |
| EN PAUSA | *(ninguna)* | `--text3` | su plan arranca después de hoy |
| SIN EMPEZAR | *(ninguna)* | `--text3` | ninguno |

La franja los cuenta en cuatro —logradas, en marcha, en pausa y sin empezar—: las pausadas no se
suman a «sin empezar». **El dinero de la maestría** es `CIFRAS.fondoMaestria()` (el fondo, las
inversiones de Finanzas y el Bitcoin; Adán, 13-oct-2026, sobre los $17,250: *"esta cifra es la
correcta"*), el mismo número que `{{maestria}}`, Finanzas y Coach. En los medidores del Plan Maestro, **Total invertido** nombra lo que
suma y dice qué parte es del dinero de la maestría, y *con interés* es `CIFRAS.deudasConInteres()`. Si una lista no
cabe, desplaza por dentro y su borde de abajo se desvanece mientras haya más (`marcarDesborde()`).

**El panel de una meta abre en «Tu plan»** (`mdPintarPlan()`, `mdEstado.i = -1`): arriba el
resultado, la fecha y lo siguiente; *Tu sistema, cada semana*; *Los pasos, con fecha*, que se
palomean en su renglón (`toggleMetaPlan`), con la etiqueta *Plan Maestro* en los que son tareas
de fase; y *Cómo sabes que vas bien* / *Si te atrasas*. En el temario va primero (`mdIxPlan`) y
debajo *Lo que necesitas saber*, los pasos de `META_DETALLE`, que se siguen marcando como
dominados; *Anterior* desde el paso 1 vuelve al plan. En esa vista no hay *Marcar como dominado*
ni puntos (`.md-plan-on`). Habilidades Base y la barra de edad usan el mismo panel sin plan.
Medido a 2048×1040, 1366×768 y 390: 0 px de desborde; el panel desplaza su columna central.

**Lo que necesitas saber** es el *cómo* y el *porqué* de cada meta; las fechas viven en *Tu plan* y
no se repiten aquí (Adán: *"debes poner más info e imágenes que me ayuden muchísimo y que me motiven,
debe ser contenido de calidad"*). Cada una de las diez metas activas lleva de 7 a 12 temas: qué es, la
técnica o las reglas, los errores comunes (`⚠️`), lo que toca a Adán (`Tu caso`), los números que
importan en `cifras` y, al cierre, *✅ Ya lo dominas cuando…* con criterios comprobables y *📚 Qué
leer* donde aplica. 42 temas llevan foto: las de Wikimedia Commons (verificadas por su página de
archivo) y las locales de `fotos-aprende/`, `../Aeroresinas/fotos/` y `../Heliescala/fotos/`. Las
dos logradas siguen con un solo paso: uno más las sacaría de *logrado*. Un tema con `fotoLado` (los de SpaceX y el
helicóptero) lleva la foto a la derecha y *En detalle* a su lado, como Habilidades Base. Los datos que viven en el
maestro van con marcador (`{{colegiaturaEur}}`, `{{sperrkontoEur}}`, `{{werkstudentEur}}`,
`{{heliCosto}}`…); los de Alemania (seguro médico a partir de los 30, 140/280 días de trabajo, los 18
meses para buscar empleo) se comprobaron en fuentes universitarias y oficiales en octubre de 2026.

### El panel de una meta: la ruta, el ritmo y el avance real

Adán, 20-oct-2026: *"falta mucho contenido para las metas, pero debe ser contenido muuuy muy útil si no ni lo
pongas, si puedes hacer cosas más gráficas hazlas"*. Tres piezas en el plan de cada meta, todas con datos que ya
existen —lo que no tiene un dato real no se inventa—, con las marcas de la guía de visualización (delgadas, rejilla
de 1 px, texto en tinta y cada valor también fuera del tooltip):

- **Tu ruta** (`mpRutaHtml`, en el centro, bajo el resultado): los pasos sobre el tiempo, del primero a la meta,
  con hoy y la bandera de la meta. Verde lo hecho, rojo lo atrasado y cian el siguiente; las fechas van arriba y
  abajo por turnos y la que no cabe queda en su `title`. En pausa, rayado hasta que arranca.
- **El ritmo** (`mpRitmoHtml`, arriba de Recursos): cuánto falta —días, meses o años— o, en pausa, cuándo
  arranca; con el plan en marcha, el tiempo recorrido desde el primer paso contra los pasos hechos y el veredicto:
  los pasos atrasados con el primero, *vas al día* o *vas detrás del calendario*.
- **El avance real** (`mpRealHtml`), uno por meta:

| Meta | Qué enseña | De dónde |
|---|---|---|
| ISTQB CT-GenAI | Cada simulacro en columnas contra el corte y tu meta, y las preguntas de Hoy aprendes de 14 días, una celda por día | `examen_genai_v1.intentos`, `habSimulacro()`, `istqbRespuestas()` |
| SpaceX | Solo California: tu probabilidad de ver al menos uno en 4, 7 y 10 días con el ritmo de los últimos 100, y los próximos con su hora de Long Beach, qué tan firme es, si cae de viernes a lunes y cómo se vería desde la playa | `LANZAMIENTOS` (`lanzamientos.js`) |
| Maestría | Lo que el plan junta y lo que se debe del BYD al cerrar cada mes hasta irte (`.mpg-c i.debe`), contra lo que pide cada corte —el día de decidir, la cuenta bloqueada y la salida completa—; el día en que se llena el colchón y en que el BYD queda en cero, lo que tienes al irte y lo que sobra o falta; tu dinero hoy contra lo que el plan pide al cerrar el mes, y el alemán (la lección y el vocabulario del nivel) | `CIFRAS.PROYECCION`, `cortesSalidaDash()`, `ctCifrasHoy()` |
| Helicóptero | Lo que cuesta con 20, 30 y 35 de las 40 horas en vuelo, en qué se va el paquete (vuelo, simulador, teoría, trámites), lo que pide cada mes apartar, qué parte es de lo que la proyección junta ahí y cuántos meses le mueve al millón | `{{heliCosto}}`, `{{heliCosto30}}`, `{{heliCosto35}}`, `CIFRAS.PROYECCION` |
| Las de largo plazo | Tu patrimonio líquido contra la trayectoria del millón hasta la fecha de la meta, con hoy y la meta marcados: es lo que las habilita | `CIFRAS.PROYECCION.meses`, `patrimonioLiquido()` |

Sin datos (ni simulacros ni sesiones), su recuadro dice qué va a aparecer ahí. Medido a 2048×1040, en claro y
en oscuro, con SpaceX, el helicóptero, la maestría, el CT-GenAI y Tailandia: sin errores y sin desborde.

**SpaceX y el helicóptero** (Adán, 23-nov-2026: *"quita lo de ajedrez y el hyrox, pon en mediana ir a ver un lanzamiento de
SpaceX y otra de ser piloto privado de helicópteros… todas las cosas que me ayuden para lograrlo"*; 24-nov-2026: *"los
lanzamientos de SpaceX serían solo los de California ya que tengo familia en Long Beach… lo de piloto de helicópteros, solamente
quiero opciones en CDMX y dame más info valiosa"*).

- **SpaceX** es un viaje corto a Long Beach entre enero y marzo de 2027, sin hotel, que se compra cuando hay un lanzamiento de
  Vandenberg con fecha firme de viernes a lunes. `LANZAMIENTOS.pedir` trae los que vienen y los últimos 100 (cada 8 horas como
  mucho; sin internet, lo guardado o la foto del 24-nov-2026) y se queda con los de California. `sol(iso)` calcula el amanecer y
  el atardecer de Long Beach con la fórmula de la NOAA, y `vista(iso)` dice si ese día brilla en el crepúsculo (de 10 a 80 minutos
  después del atardecer o antes del amanecer), es de noche o es de día y toca ir a Lompoc. Se comprobó con el del 10 de junio de
  2024, que salió 44 minutos después del atardecer y se vio en todo el sur de California.
- **El helicóptero** son solo escuelas de CDMX, con una advertencia: la teoría sí se toma en la ciudad, pero ninguna vuela dentro
  de ella (Toluca, Temixco, Mérida o Campeche). El costo sale del folleto de Aeroanahuac; su paquete trae 20 horas de helicóptero y
  20 de simulador, y el artículo 58 suma de 30 a 35 de vuelo, así que el plan se calcula con 35. La ficha trae cada escuela con su
  teléfono, el mensaje para cotizar con doce preguntas (`copia`), el médico, Toluca a 2,580 m y las tres ventanas para hacerla. La
  meta va en diciembre de 2030, en temporada seca: con 35 horas es 78 % de lo que la proyección junta entre marzo de 2029 y
  entonces. Lo enseña su panel y **no** está en la PROYECCION, porque se decide en 2029.

**La franja de instrumentos** (`#metasBay`) trae el avance del conjunto **en pasos**, no
promediando porcentajes (promediar daba el mismo peso a una meta de 1 paso que a una de 11),
**la línea del tiempo de las metas** (`mgLineaHtml`) y los cuatro conteos; la regla de edad va dentro,
separada por filete, y abre *Tu año* (ver abajo). La línea pone cada meta que falta en su fecha, sobre las fases del Plan Maestro, de hoy al
cierre del plan: los próximos 15 meses ocupan el 58 % del ancho y de ahí al cierre el resto, con el corte
marcado. El punto lleva el estado (ámbar en marcha, gris sin empezar, hueco en pausa) y un anillo rojo si tiene
pasos atrasados; las que caen casi juntas van en un grupo —el cierre del plan junta Hong Kong, la empresa, el depa
y el Cupra— y cada nombre abre su panel. Los viajes con fecha van en la misma línea (`VIAJES.enLinea`). Las etiquetas van en tres
carriles para no encimarse y ninguna raya cruza la de otra; en el teléfono, solo el icono. **Hoy** es una línea cian que cruza las metas, el eje y las fases, con el día escrito arriba en una
etiqueta sólida (*HOY · 25 OCT*), y **las fechas del pie** van a 10.5 px en el gris de texto —cada tres meses hasta el
corte y cada año desde él, el del corte incluido—; las fases, a 9 px (Adán, 25-oct-2026: *"no se ven claramente las
fechas ni la fecha del día de hoy"*). **Dos columnas en las dos listas**: cuatro fichas compactas en corto y mediano plazo, con las logradas al final, y cinco en
largo plazo. Medido a 2048×1040: la franja mide 224 px (Adán, 21-oct-2026: *"hazlo 1/3 más grande a lo
alto"*), con la línea del tiempo a 138 px y sus carriles a 28, y ninguna lista desplaza; ni las 7 etiquetas, ni las
fechas del pie, ni la de hoy chocan a 2560, 2048, 1600, 1366, 1024 ni 390 (entre fechas del pie, 77 px a 1600 y 7 a 390).

**Tu año** (`abrirEdadDetalle()` → `abrirKpi('edad')` → `taDetalle()`; Adán, 25-oct-2026: *"esta página no tiene
nada de información relevante ni un buen diseño, arregla todo de esta ventana"*) va en el panel de los medidores:
- arriba, tres tarjetas: **te quedan** *249 días para cumplir 32* con la barra del año; **tus pasos de este año**
  —*0 de 44*, la barra de los pasos con una raya en lo que va del año y cuántos pasos tienen la fecha ya pasada— y
  **lo siguiente**, lo que vence primero con su fecha y su paso;
- **tu año, mes a mes**: de un cumpleaños al siguiente, con la línea de hoy y cada fecha en su punto, en tres
  carriles —las metas en cian, las fases en ámbar, las decisiones en morado, la BBVA en rojo y *Cumples 32* al
  final—; lo ya cerrado, con ✓;
- **lo que tienes que lograr antes de cumplir 32**, una tarjeta por cosa con su foto, de la más cercana a la más
  lejana: las metas con plan que vencen en el año (`metaPlan`: sus pasos, los atrasados y el siguiente), el cierre
  de las fases (sus tareas y la siguiente), la BBVA en cero (`CIFRAS.planBbva`: lo que falta y el próximo abono) y
  las decisiones del calendario (`CALENDARIO.hitos`, con lo que pide su corte y lo que da tu ritmo, de
  `cortesSalidaDash`). Tocar una abre su plan: la ficha de la meta, la fase en el Plan Maestro o el panel de Deuda
  cara o de la Maestría;
- **lo que ya lograste este año**: las fases cerradas y los logros de la libreta desde el cumpleaños.
Las metas las lee de `METAS_TODAS`, que llena `renderMetasSlide()`. Medido a 2048×1040: cabe sin desplazarse;
a 1366 y en el teléfono desplaza por dentro, y en el teléfono se oculta la línea.

**El dinero real** de la Maestría es una barra continua en `--ac2`, distinta de las marcas de
paso, con la cifra (`$2,500 ahorrado`): `METAS_MONEYBAR.maestria.short`; `.lbl` va en el `title`.

### Próximos viajes

Arriba de corto y mediano plazo (`VIAJES.seccion()`, en `viajes.js`): una ficha por viaje (`.vj-card`) con su foto, la cuenta de
días, las fechas, lo que ya está y lo que falta (`.vj-chip`), lo siguiente con su día, cuántos pasos van y lo que cuesta. Tocarla
abre su ventana en el panel de los medidores (`abrirKpi('viaje-…')` → `kpiDetalle` → `VIAJES.ventana`), con sus piezas `.kv`:

- **arriba**, la cuenta sobre la foto y cuatro datos (cómo vas, cómo vuelves, el clima, lo que cuesta); debajo, lo siguiente con
  sus botones —el de Kolors lleva la fecha elegida en el enlace—;
- **lo que se elige** (`elige`): en Guadalajara, el regreso del lunes 7 —el lunes ya está pedido en ALTEN y es el que conviene— o
  el del domingo 6, que cambia el gasto, las noches y los días; en Puerto Rico, las fechas, de viernes a lunes de la otra semana (10
  noches) o de viernes a viernes (7 exactas), con la luna de la bahía, los días de vacaciones de cada una y *Otras fechas*. El
  hospedaje, el auto, la comida y el día por día salen de las noches: de 1 a 5, de 6 a 9 o 10 en adelante (`nPr`, `autoPr`). Una
  opción guardada que ya no existe no cuenta;
- **lo que falta**, con fecha; nunca en domingo. Los pasos sin fecha fija cuentan hacia atrás desde la salida (`antes`);
- **cuánto cuesta**: lo estimado y, a la derecha, lo que pagaste, que lo sustituye en el total; debajo, qué parte es de tu gasto
  personal del mes (`{{gastoPersonalDepa}}`);
- **día por día** con foto; los bloques de cómo llegar, moverse y qué hacer si algo falla —el de Guadalajara avisa de los pasos de
  tus metas que caen esos días (`caen`), y el de Puerto Rico dice qué parte es de lo que falta para la salida (`dinero`) y cuántos
  domingos de Didi cruza y cuánto es (`didi`: `didiAhorroMas` desde `didiMasDesde`)—;
- **tu vuelo y tu hotel**, y de dónde sale cada dato, con cuándo se vio.

**Kolors** se consultó en su buscador: sale uno al día, 23:30, de López Mateos y Tenochtitlán; llega a Encuentro Fortuna 6:30, a
Reforma – Insurgentes 7:00 y a Oceanía 8:00; $599 el domingo 6 y $549 el lunes 7; el sábado 5 no hay.

**Se guarda** en `viajes_v1` (pasos, elecciones, lo pagado y los viajes propios), que viaja al iPad. Lo del vuelo y del hotel va en
`viajes_privado_v1`, y las cachés en `dash-clima-v1` y `dash-lanzamientos-v1`: las tres están en `NO_VIAJAN` porque el repositorio es
público. El clima de los próximos 16 días sale de Open-Meteo (cada 3 horas como mucho); antes, el promedio del mes.

**Agregar viaje** (`.vj-mas`) arma uno propio con su destino y sus fechas, sin tocar el código: su lista, su gasto, su cuenta y su
pronóstico. Se edita y se borra desde su ventana. Un viaje que ya pasó baja a una línea al pie (`.vj-ya`). El control 60 vigila que
cada uno traiga lo suyo. Medido a 2560, 2048×1040, 1600, 1180 y 390, en claro y en oscuro: nada se sale y, a 2048×1040, nada desplaza.

### El simulacro del ISTQB CT-GenAI

La meta `istqbgenai` trae en su paso 6 un **examen de verdad**: 40 preguntas, 46 puntos, reloj y
entrega automática. Vive en `examen-genai.js` + los dos bancos.

**Nada inventado**: las preguntas se responden desde el *Programa de Estudios CT-GenAI v1.0* en
español para Latinoamérica (25-jul-2025), con sus mismos términos —prompt, LLM, SLM, tokens, scripts,
testware, y los nombres exactos de cada lista y tabla—. Cada pregunta guarda en `ref` la sección y en
`cita` las frases **textuales** del programa que la sostienen, comprobadas contra el PDF (las de tabla,
celda por celda: *Nombre — descripción*, *Ejemplo: …*); `objetivos` trae el enunciado de los 37
objetivos de aprendizaje; `pag`, la página del PDF de cada frase citada, y `secciones`, el título y la página
donde empieza cada una de las 49 secciones (salen del PDF: las 248 frases se encontraron literales). Las citas son
reproducción parcial con su procedencia, como permite el aviso de copyright del programa (el repositorio es
público): el PDF y el texto completo de cada sección viven solo en la copia local `syllabus/`, que el dashboard
carga si está (`CT_GENAI_SYLLABUS`). Sin ella, las páginas y el botón abren el PDF oficial de gasq.org
(`meta.syllabusUrl`) en la misma página. La traducción LATAM tiene un error en 3.2.2: la
fila de la *manipulación de las solicitudes* repite la de la exfiltración; el porqué de 3.2.2c lo avisa.
El reparto sigue las *Exam Structure Tables v1.0*:

| Capítulo | Preguntas | Puntos |
|---|---|---|
| 1 · Introducción a la IA generativa | 7 | 7 |
| 2 · Ingeniería de prompts | 11 | 16 |
| 3 · Gestión de riesgos | 10 | 11 |
| 4 · Infraestructura impulsada por los LLM | 5 | 5 |
| 5 · Despliegue e integración | 7 | 7 |

Las 6 K3 valen 2 puntos, las 34 K1/K2 valen 1; corte oficial 30 (65 %). Reloj de 75 minutos (los
60 oficiales + 25 % por idioma) o 60.

**Cuatro juegos**: **A** (79), **B** (77) —mismo temario por caras distintas, como los exámenes de
muestra A y B de ISTQB—, **Mezcla** (156) y **Tus fallos** (los 156: en cada objetivo van primero las variantes que
fallaste la última vez que las viste —en la pregunta del día o en un simulacro, que guarda qué acertó en
`intentos[].r`—, luego las que no has visto y al final las que acertaste; `debiles()`). 0 enunciados y 0 respuestas correctas idénticas entre
bancos, ids sin solape. Cada intento recorre el blueprint objetivo por objetivo, elige variantes
al azar y baraja preguntas y opciones (300 exámenes simulados: 300 combinaciones distintas).
**Durante el examen solo se ve número y valor**, sin términos marcados ni glosario, como en el real; capítulo,
objetivo y nivel K se guardan para la revisión, que marca los términos de cada pregunta, pone su glosario bajo las
opciones (`terminos`, publicado como `ctGenaiTerminos`) y bajo cada porqué el objetivo y lo que dice el syllabus (`fuenteHtml()`, publicado como
`ctGenaiFuente`; un examen guardado antes de que hubiera citas las toma del banco por su id).

**Es una capa propia** (`#xg-overlay`, clases `.xg-*`) porque `mdPintar()` repinta el cuerpo del
panel entero al cambiar de paso y un examen incrustado perdería el DOM y el temporizador. Usa las
variables de tema del dashboard. Se guarda en `localStorage['examen_genai_v1']`: `curso` (el
examen a medias con el **instante** de finalización, para reanudar con el tiempo real que quedaba)
e `intentos` (puntos, %, minutos, desglose por capítulo, **qué juego** y qué acertó en cada pregunta). Los bloques de
arranque —el juego y *▶ Empezar · 75 minutos* o *60 minutos*— van arriba, bajo los cuatro datos del examen; la ventana
de la pregunta del día también lo empieza (`XGenAI.iniciar(juego, minutos)`, con lo que enseña de `XGenAI.estado()`).

**El glosario de las preguntas** (`examen-genai-glosario.js`, `EXAMEN_GENAI_GLOSARIO`): 64 términos del programa, cada
uno con cómo se reconoce en el texto, su sección, su explicación en llano, un ejemplo (`ej`) y —51 de ellos— la frase textual del programa que
lo explica, con su página, tomada de las citas de los bancos; los compuestos van antes que los sencillos («prompt de
sistema» antes que «prompt»). La línea en llano es explicación, no cita. El control 53 del verificador comprueba que
cada cita sea textual y de su página, y que cada término salga en alguna pregunta. Para que un paso dispare algo de la
app, `mdPintar()` pinta `paso.boton` (HTML nuestro, detrás de `linkHtml`) con `.md-paso-btn`.

---

## Habilidades Base

La pantalla no lleva título grande: debajo del rótulo *Habilidades Base* empieza la franja (Adán, 21-oct-2026:
*"elimina este título"*; lo mismo en *En qué invertir tu tiempo*, la Lista de Compras y Hábitos). La ficha
abierta lleva *Habilidades Base* como antetítulo.

**27 fichas, 383 pasos, 60 videos + la serie de vino**, en `HABILIDAD_DETALLE`. El avance va en
`habilidades_checklist_v1`; lo que Adán hace con cada ficha —las sesiones que anotó, los criterios de dominio que
palomeó y su mejor resultado en «Ponte a prueba»— en `hb_practica_v1`. Orden: `citas`, las cuatro sociales
(`networking`, `persuadir`, `relacionarte`, `sacarmejor`), las tres de leer y sostenerte (`leerpersonas`,
`leermujeres`, `caracter`) y las prácticas (`nadar`, `cocinar`, `armas`, `pelear`, `decirno`, `dinero`, `manejar`,
`recuperar`, `modales`, `fogata`, `vino`, `coctel`, `nudos`, `mecanica`, `auxilios`, `brujula`, `asado`,
`reparaciones`, `meditar`).

**La rejilla son solo las 27 fichas** y llenan el alto: a 2048×1040, tres filas de nueve. La leyenda
(*cada marca es un paso de su checklist*) va en el encabezado, junto a *toca una ficha para abrirla*;
como celda 28 caía sola en una cuarta fila y dejaba ~200 px vacíos. Las portadas son de Unsplash, verificadas con
curl y vistas antes de elegirlas.

**Sin emojis ni íconos** (Adán, 27-oct-2026: *"no me gusta con emojis, así como Coach · Habilidades que contiene
imágenes y contenido bueno… quiero imágenes de calidad, gráficas, contenido diferente, interactivo, etc, con
información valiosa"*): ni en la rejilla ni en los títulos, las etiquetas o los pasos. En el dato, `⚠️` (el error
común), `❌` y `✅` siguen como marcas que la ventana convierte en cajas; nunca se pintan.

**La ventana de una ficha es la de Coach · Habilidades** (Adán, 26-oct-2026: *"lo de coach habilidades, haz lo mismo
para habilidades base"*). Abre en **«Tu ruta»**, el -1 del temario (`hbResumenHtml`, pintado por `mdPintarResumen`):
arriba, **para qué te sirve** (`hbPlan()`: cuándo le toca en el plan de Coach y por qué), **tu práctica** (sesiones y
horas de la ficha; con alguna anotada, cuántos pasos llevas practicados y cuánto tiempo) y **lo siguiente**, que abre
el primer paso sin dominar; **la ruta** como tarjetas con la foto de cada paso (`.skr-p`, las de Coach · Habilidades),
sus minutos y cuántas veces lo practicaste, en columnas que llenan la fila (hasta diez a 2048 px, ocho a 1600, seis a
1366, cuatro en una tableta y dos en el celular); un paso que todavía no tiene foto enseña su número grande, nunca un
ícono; **la gráfica de la ficha** junto a **«Ponte a prueba»**; **lo que toca**, la sesión del paso siguiente, junto a
**«Ya lo dominas cuando…» para palomear** (`hbDominioHtml`: cada criterio se marca cuando ya lo comprobaste y, con
todos, ofrece marcar el paso de cierre); y **qué leer**. Recursos queda con los videos y *Tu avance*. Mi Día la abre en
el paso que toca (`abrirHabilidadDetalle(id, img, 1)`) y ‹ desde el primer paso vuelve a *Tu ruta*.

**Cada paso**, de arriba abajo: la foto real a la derecha de qué hacer y de **tres cifras** (`fotoLado`, en 3:2, con su
pie y su crédito); su **gráfica, calculadora o ritmo** (`hbVisHtml`; dos o más van lado a lado); **tu sesión con reloj**
(`mdSesionHtml(p, {id, k})`: *Empezar sesión* recorre los tres tiempos con la barra avanzando, el tiempo que toca
encendido y un tono al cambiar; al final pregunta si salió bien con su «sale bien si» y la anota; *Ya la hice* anota
una que se hizo sin el reloj; con la última bien, ofrece marcar el paso como dominado); «En detalle»; **«Así no / así
sí»** (`hbAsiFilas`) con los renglones que el dato marca con `❌` y `✅`; **tres subtemas** a fondo; las cajas de *Tu
caso* y el error común; **«Ponte a prueba»** del paso cuando lo trae; y **Para copiar** (un guion, una lista, una
receta o una tabla: 92 pasos). El paso «Ya lo dominas cuando…» se palomea en vez de leerse.

**Dónde vive cada cosa.** `habilidades-base-practica.js` (`HB_PRACTICA`): la sesión en tres tiempos, «sale bien si»,
los subtemas y «Para copiar», por ficha y por el título exacto del paso (344 sesiones, 1,032 subtemas).
`habilidades-base-visual.js` (`HB_VISUAL`): la foto, su crédito (autor · fuente · licencia), su pie y tres cifras de cada
paso, más sus gráficas, calculadoras, ritmos y preguntas, y la gráfica y la prueba de cada ficha; `HB_CALC` trae las
funciones de las calculadoras. `HB_DATO` da como número lo que una gráfica o una calculadora necesita de Adán —sus horas de sueño, su hora de dormir—, leído del maestro y nunca copiado. Los dos se suman a `HABILIDAD_DETALLE` al cargar sin tocar `pasos`: el número de pasos
y el avance guardado siguen iguales. Las fotos están en `fotos-base/<ficha>-<paso>.jpg`, a 1024 px, de Wikimedia
Commons y de Openverse (StockSnap, Rawpixel y Flickr) con licencia libre; las busca y las baja `hb-fotos.py`
(`buscar` arma hojas de contacto para elegirlas a ojo; `bajar` guarda las elegidas con su crédito). Openverse sin
cuenta da 200 búsquedas al día y tarda ~40 s en cada una: las escenas de gente se buscan ahí, los objetos y los lugares
en Commons. Las fichas de vino, coctelería y citas se practican sin tomar —vinos sin alcohol, versiones vírgenes, oler
y escupir—, por la meta de alcohol en curso.

**Las gráficas** (`HBG`, `hbGrafHtml`) son de diez tipos —barras, columnas, línea, escala, partes, capas, tiempo,
matriz, tabla y «así no / así sí»— y siguen la guía de visualización: marcas delgadas con su valor en la punta,
rejilla de 1 px, el texto en tinta y nunca del color de la serie, una sola serie en un color con la que importa
resaltada y las demás en gris, y leyenda desde dos. La paleta `--hbg1…4` pasó el validador de la guía en claro y en
oscuro contra la superficie de la ventana. Toda gráfica dice su fuente, y la que es criterio y no estudio lo dice.
**Las calculadoras** (`hbCalcHtml`) repintan solo su resultado al mover un deslizador; **los ritmos**
(`hbRitmoHtml`) laten a un tempo o respiran por fases, con un tono que se puede apagar, y se detienen al cambiar de
paso o al cerrar la ventana; **«Ponte a prueba»** (`hbQuizHtml`) va de una en una, con su porqué y, si fallas, el paso
que lo explica.

**El control 47** del verificador exige la práctica de cada paso, cero emojis y, en cada ficha que está en
`HB_VISUAL`, foto en disco, crédito, pie y tres cifras en cada paso, su gráfica con fuente y una prueba de cinco
preguntas o más que apunten a respuestas y pasos que existen; ninguna foto de `fotos-base/` puede sobrar. Las fichas
que aún no están salen como **aviso**, en el orden del plan de Coach: es por donde sigue la siguiente sesión.

**«SIGUIENTE» marca la ficha en curso de `hbEnCurso()`**, la misma que enseña *Hoy aprendes* en Mi Día:
la que Adán eligió ahí con «Siguiente» (`dash-avance-v1`) mientras siga a medias o sin empezar; si
no, la primera del orden de Coach (`HB_PLAN`: lo que pide la fase en curso, lo de antes de irte, lo de
Alemania y lo demás) y, a igual grupo, la ya empezada.

- **Citas en CDMX** (`citas`): la única atada a una ciudad, a propósito. Diez pasos, siete son
  listas de lugares (30 en total). **Cada lugar enlaza a una BÚSQUEDA de Google Maps por nombre**
  (`<a class="mapa">`), no a coordenadas ni `place_id`: no hay que inventar un identificador y el
  enlace sigue sirviendo si el local se muda. **Sin precios ni horarios**: cambian solos. Sí lleva
  el aviso de reservar con semanas (Pujol, Quintonil, Rosetta, Máximo, Contramar, Casa Barragán)
  y el de las terrazas (pedir baranda; de junio a septiembre llueve).
- **Leer a las personas** (`leerpersonas`, 16 pasos): de fuera hacia dentro —Navarro, Ekman,
  Pennebaker, los Cinco Grandes, Greene, Voss, Van Edwards—. Dos pasos para **bajar la soberbia**:
  el 54 % de acierto en mentiras (Bond y DePaulo) y el *truth-default* de Gladwell.
- **Leer la actitud de una mujer** (`leermujeres`, 16): **situaciones que se repiten**, y en cada
  una cómo se lee y qué hacer (Moore, Ury, Tannen, Gottman, Levine). Abre con Hyde 2005 y Manson;
  **sin técnicas de seducción**, consentimiento como sí claro en el paso 1.
- **Forjar carácter** (`caracter`, 17): timidez (Cain, Epicteto, exposición gradual), decisiones
  (Bezos, *Decídete*, Duke, Willink, Brown), la forma de hablar (Voss; el no remite a `decirno`),
  no dejarse intimidar (suspiro fisiológico, MAAN, Bandura, Grant). Sin «poses de poder».

### Un video por habilidad

Viven en `HABILIDAD_DETALLE[id].videos` como `{u, t, d}` y se pintan en la columna de Recursos del
panel de detalle. Todas menos vino llevan **dos o más**, y el segundo aporta el ángulo que al
primero le falta. La `d` dice **por qué está ahí**, no de qué trata.

**Van FUERA de `pasos`** para no cambiar el denominador de los checklists ni el avance guardado.
Cada enlace se comprobó con la API oEmbed de YouTube (responde y el título es el que dice la
ficha); duración y vistas no se pudieron comprobar y no se prometen. Criterio: formato largo sobre
clip, fuente identificable, coincidencia exacta con la ficha. Un enlace que no se puede verificar
no se publica.

**Vino lleva la serie entera**: `videos[0].serie` trae `{canal, nota, eps:[{n, u, t}]}` con 42
episodios verificados, pintados como **rejilla de números plegable** con el título en `title`.
Los huecos (26, 28, 29, 42-49) se declaran en la nota y se manda al canal. Es el patrón para
cualquier recurso que sea una serie.

---

## El panel de detalle — "tres apartados"

El overlay que abre una ficha de Habilidades Base, una habilidad de En qué invertir tu tiempo o una meta de Mis Metas
(`#metaDetailOverlay`; `pintarDetailOverlay()` → `mdPintar()`, **comparten los mismos ids**: al tocarlo se
verifican todos). Tu año ya no va aquí: es un panel de los medidores (ver Mis Metas). Diseño de `diseno-ficha/`.

**La tarjeta ocupa toda la pantalla menos 8 px de orilla**, como todas las ventanas: 2032×1024 a 2048×1040.

| Apartado | Ancho | Qué lleva |
|---|---|---|
| **Temario** | 300 px | Un paso por fila, número o ✓ verde, el activo en cian. Un filete separa los de cierre (Practicarlo, Qué leer, Ya lo dominas) |
| **El paso** | el resto | `Paso N de M` · título en Fraunces 34 px · la idea (`d`) 16.5 px · **En detalle**: los puntos como libro mayor numerado (`01`, `02`…) · los apartados |
| **Recursos** | 300 px | Videos (`Para escucharlo`), la barra de dinero de la Maestría, el ritmo y el avance real de una meta, lo que una habilidad de Coach pone en `lado` y **Tu avance** con el siguiente pendiente como botón (`mdAvanceHtml`) |

**En Habilidades Base y Mis Metas el temario va contraído** (Adán: *"contrae el menú y pon 2 botones, uno de
avance y otro de retroceso para los temas, esto para ahorrar espacio y quede mejor visualmente"*; después,
*"el temario de las metas también contráelo"*). `mdPintar()` pone `.md-contraible` y `.md-temario-min` cuando
el diccionario es `HABILIDAD_DETALLE` o `META_DETALLE`: la columna se va y arriba del paso queda la barra del
tema (`#metaDetailTema`, `.md-tema`, la pinta `mdTemaBar()`): ‹ tema anterior, el tema con su título (✓ verde
si está dominado), **☰ Temas** y tema siguiente ›. En una meta con plan la barra empieza en *Tu plan, con
fechas* (sus pasos hechos y el siguiente) y sigue con *Lo que necesitas saber · N de M*: ‹ desde el primer tema
vuelve al plan; una ficha de Habilidades Base o una habilidad de Coach empieza igual, en *Tu ruta*. ☰ vuelve a abrir la columna (`mdTemario(true)`) y *‹ Contraer*, en su cabecera, la cierra; al
cerrar la ficha vuelve contraído. El paso gana los 300 px: 1234 px de ancho en 1600×1000. Hasta 1180 px,
contraído, Recursos se queda al lado a 260 px en vez de bajar, y el paso usa todo el alto. En qué invertir tu
tiempo sigue con la columna.

Cabecera: frase de la ficha en cursiva y el avance en grande (`7 / 16 · Dominados · 44 %`). Pie a
lo ancho: **Marcar como dominado**, un punto por paso (tocable) y Anterior / Siguiente.

**Los puntos de un paso se reparten solos** en `mdPintar()` según cómo empiezan: `Tu caso`,
`Ejemplo`, `Plantilla` → cajas cian; `⚠️ …` → caja ámbar con su rótulo (*Ojo* si no trae); los
`<a class="mapa">` → rejilla de lugares; en Habilidades Base, los que el dato marca con `❌` y `✅` → «Así no / así sí»; el resto es la teoría. Un `(1)` al frente se quita
(el libro mayor ya numera) y los emojis del título (📚, ✅) se quitan en temario y título grande.
Nada de esto toca `HABILIDAD_DETALLE` ni `META_DETALLE`.

**Foto y cifras de un paso.** Un paso con `foto` pinta una figura (`.md-foto`) justo bajo la idea, con
su `pie`. Si la dirección es de Wikimedia (`Special:FilePath/…?width=1280`), el pie enlaza a la ficha
del archivo, donde están autor y licencia; si la foto no carga, `onerror` quita la figura. Las web van
a 16:7 y hasta 880 px; las locales (`.md-foto-loc`, de 480 px) a 3:2 y 480 px, para no pixelarse; con
`alta:1` (fotos verticales) el marco pasa a 4:3 (`.md-foto-alta`). `cifras: [[valor, qué es], …]` pinta
un renglón de datos grandes (`.md-cifras`); en el celular, de dos en dos. Un paso con `fotoLado` (las rutas de Coach · Habilidades y los pasos de Habilidades Base: su foto de `fotos-base/`
o la `img` que ya traía) pone la foto a la derecha de qué hacer y sus cifras (`.md-paso-top`), en 3:2; bajo 1100 px vuelve
a ir a lo ancho, en 16:9, y si no carga, el texto toma el ancho. La sesión (`mdSesionHtml`) y los videos de Recursos
(`mdVideosHtml`) son funciones aparte porque también los pinta *Tu ruta*; en Habilidades Base la sesión lleva su reloj.

**Tamaños.** Hasta 1180 px Recursos baja bajo el temario (260 px). En el celular los tres se
apilan y la ficha desplaza como una sola página: temario en tira de chips, frase a dos líneas,
puntos del pie ocultos, Marcar y Siguiente a 44 px. Se verifica en 1600, 1366, 1024 y 390, en los
dos temas, con una ficha de mapas (Citas), una de serie (Vino) y una con barra de dinero (la Maestría).

---

## En qué invertir tu tiempo — la interfaz de Habilidades Base

Adán: *"la interfaz de habilidades debe ser como la misma interfaz de habilidades base, pero con sus
indicadores… qué tanto tengo de cada sección… al abrir la información debe ser una ventana así como en
habilidades base"*. `renderSkills()` pinta en `#skBay`, `#skGrid` y `#skPlan` con las piezas `.hb-*` de
Habilidades Base (la franja, la ficha con foto y las marcas por paso). Gobierna el prompt `skills`. Todo
lleva foto (`apFotoSk()`, la misma de *Hoy aprendes*).

| Pieza | Qué lleva |
|---|---|
| **La franja** (`#skBay`) | Los indicadores del prompt: el **nivel general** con la jugada que más lo sube (`calcOVRcon()`: *IA de 45 a 55 lo sube a 51*); **el nivel de cada una**, una columna por habilidad en el orden de las fichas, con su nombre (tocarla abre su ruta); **el entregable del foco** con los días que le quedan a su tramo y, si es el CT-GenAI, los simulacros (`habSimTxt()`); **tu semana de estudio** (`habSemana()`: el foco más el mantenimiento de todas, incluida la pausada que conserva horas a propósito —Ventas, la media hora del martes para negociar tu ingreso—) con el rato al volante, que abre *Qué escuchar*; y los **pasos** dominados de todas las rutas y las que están **en pausa** |
| **Las 12 fichas** (`#skGrid`) | Seis por fila, por retorno —peso por lo que falta: dónde una hora sube más tu nivel—. Cada una: su foto; arriba su **nivel** (`45/100`) y, si toca, *FOCO · 4 H* con los ángulos encendidos, *EN PAUSA* o, si conserva horas, *PAUSA · SOLO 0,5 H* (la foto se apaga); abajo el nombre, el escalón (`skLevel()`), la barra del nivel y **lo que toca esta semana** (el tramo del foco o el `mant` de las demás); debajo, una marca por paso de su ruta y `hechos/total` |
| **El plan de foco** (`#skPlan`) | Un tramo de `CIFRAS.HAB_FOCO` por habilidad, ancho según los meses que dura: foto, fechas, horas, el entregable y *Ahora · N días*, *Pasó* o *Desde…*. Tocar uno abre su ruta. *Ajustar en Coach →* |

**La ventana** (`abrirSkillDetalle(id)`) es la de Habilidades Base y Mis Metas (`pintarDetailOverlay`, ver *El
panel de detalle*) **con su misma distribución** (Adán, 26-oct-2026: *"en coach habilidades mejora el diseño y déjalo como los demás, misma distribución, y mejora el contenido de todos, más cosas gráficas, más explicaciones, más fotos"*): el temario se pliega
(`md-contraible`) y arriba van *Tema N de M* y *Temas*. El temario es la ruta de `APRENDIZAJE` (`habPasos()`), y
**abre en «Tu ruta»**, el -1 del temario, igual que una meta abre en *Tu plan* (`skResumenHtml`, pintado por
`mdPintarResumen`; Adán, 26-oct-2026: *"la columna de la derecha se ve muy saturada de información"*): arriba, **su
papel en el plan**, **se demuestra con** (`prueba`) y **lo siguiente**, que abre el primer paso sin dominar; **la
ruta** como tarjetas con la foto de cada paso, su versión corta (`corto`), los minutos de su sesión y cuántos subtemas
trae, en columnas que
llenan la fila (cuatro para tres pasos, una por paso hasta seis y en dos filas desde siete); **tu nivel, escalón por
escalón** (`skNivelHtml`: los seis tramos de `skLevel()` sobre 0–100, tú y el siguiente escalón punteado, y cuánto
sube el nivel general) junto a **por qué esta habilidad** (`porQue`) y **dónde estás** (`desc`); y **dónde se
practica** con **los libros de su ruta**, con portada, título y autor. Mi Día la abre en el paso de la semana
(`abrirSkillDetalle(id, 1)`); ‹ desde el primer paso vuelve a *Tu ruta*.

**Cada paso** se lee como una ficha de Mis Metas, en el formato que arma `skillDetalle()`: arriba, **Qué hacer** y
**tres cifras** grandes con **la foto al lado** (`fotoLado`), en 3:2 para que se vea entera, con su pie y su crédito
—autor · fuente · licencia— (`Dashboard/fotos-habilidades/`, 68 fotos de Rawpixel, Flickr y StockSnap con licencia
libre, a 1280 px); debajo, **tu sesión** (`sesion`): una barra con sus tres tiempos en minutos —*Arranca*, *El
bloque*, *Cierra*— y qué se hace en cada uno, con **sale bien si** (`sale`); **En detalle**, tres puntos numerados con
el método; **Subtemas** (`subtemas`; Adán, 26-oct-2026: *"quiero información más detallada de más subtemas, pero que
sean muy importantes y que me ayuden muchísimo"*): tres tarjetas numeradas como el paso —1.1, 1.2, 1.3—, cada una con
el concepto explicado (de dónde sale y por qué importa) y tres claves que se aplican esa semana; van en tres columnas
desde unos 1,100 px de ancho para el paso, en dos en una laptop y en una en el celular (`.md-subs`); tres cajas: **Por qué este paso**, **Tu caso** (cian) y **el error común** (ámbar); **Para copiar**
(`copia`): el guion, la plantilla, el código o la lista que se usa tal cual, con su botón (`mdCopiar`); y al final,
**Con qué** (el libro con su portada y *Qué es*, o el recurso con `pfRecursoHtml()`). El contenido vive en el maestro
(`APRENDIZAJE_DETALLE`, `APRENDIZAJE_PRACTICA` y `APRENDIZAJE_SUBTEMAS`, por el nombre del paso: 204 subtemas,
unas 13,500 palabras) y el control 45 exige que ningún paso se quede sin él. En Recursos (`lado`) queda solo lo que se consulta desde cualquier paso: **tu libro del mes** en la del foco y
en la de la habilidad del libro (`lmLadoHtml()`, ver *Lo decide Coach*), **tu nivel** con la marca del siguiente
escalón y **esta semana**, y debajo *Tu avance* (`mdAvanceHtml`). Medido a 2048×1040 en las 12 habilidades: la
columna llevaba de 807 a 1,440 caracteres y de 896 a 1,403 px en 785 visibles —en todas había que desplazarla—; ahora
lleva de 244 a 659 y cabe en diez; en Inglés y Mentalidad, con el libro del mes, sobran 30 px. El primer paso pasa de
1,000–1,550 caracteres a 1,800–2,400. La frase de la cabecera dice su papel en el plan: el foco de hoy con su
entregable y sus días, cuándo llega su foco, en mantenimiento o en pausa.

**Cada paso se marca como dominado**, igual que una ficha (`toggleSkillPaso()`, en `dash_habpasos_v1`). La
primera vez se siembra con lo que ya habías avanzado con «Siguiente paso»: los pasos anteriores al tuyo
cuentan como hechos. **El paso de la semana es el primero sin dominar** (`habSincronizaPaso()` lo escribe en
`dash_habfoco_v1.paso`): es el que enseña Mi Día, y su tarjeta abre esta misma ventana en ese paso.

**El foco lo pone el plan** (prompt de la página: *una habilidad en foco a la vez; las demás, en
mantenimiento*). `CIFRAS.HAB_FOCO` es una lista de tramos —IA de oct 2026 a ene 2027 (el CT-GenAI, que se presenta en
enero), Código de feb a may 2027 (el repositorio que enseñas en ALTEN y en Alemania), Inversión de jun a ago 2027 (tu política, antes del
primer envío), Inglés de sep 2027 a ene 2028 (la solicitud a Esslingen) y Networking de feb a ago 2028 (el traslado en ALTEN y tu red)— con horas, el paso de la semana, el
entregable y cuándo cambia. `habPlanHoy()` da el tramo de hoy y el siguiente; `habCandidatas()`
son esos dos (si el plan ya terminó, manda el retorno), **sin las que llevan `porExamen`**: la IA se sube con el
examen ISTQB CT-GenAI —la pregunta del día y los capítulos del syllabus—, no con su ruta de ejercicios (Adán,
26-oct-2026: *"esa habilidad no me interesa subirla, de momento la abarcaremos con las preguntas diarias de
GenAI"*). Por eso, de octubre a enero, la de Coach es la del tramo siguiente, Código; tampoco entra en «Siguiente»
(`habConRuta`) ni en las de más retorno, y su ruta dice *Se sube con el examen ISTQB CT-GenAI*. Mi Día va con el foco del plan (`aprendeFoco()`) o
con la que eligió ahí con «Siguiente». Los `{{marcadores}}` de las rutas se resuelven al cargar
(`cifrarLiterales(APRENDIZAJE)`).

**Tamaños.** A 2048×1040 —la pantalla de Adán— cabe sin desplazar, igual que Habilidades Base. Bajo 1280 px
las fichas van de cuatro en cuatro; bajo 1024, de tres, y la pantalla desplaza; en el celular, de dos. La
ventana se apila como las fichas.

---

## Qué escuchar mientras manejas

El panel que abren *Tu semana de estudio* en *En qué invertir tu tiempo*, el AHORA en un bloque de Didi y *Audiolibro y
podcast* de Hoy aprendes (`abrirDidi()`). Lo gobierna el prompt `didi`; su armado —trayectos a la izquierda, *Esta
semana* arriba— es la dirección Main de `diseno-escuchar/`, y el catálogo va por formato (Adán, 26-oct-2026: *"acomoda muchísimo mejor los podcast, las listas, se ve muy mal así"*).

**A lo grande** (Adán: *"hazla en pantalla más grande que abarque más ancho y alto"*): toda la
pantalla menos 8 px de orilla, como todas las ventanas; el cuerpo desplaza por dentro. A 2048×1040 (su
pantalla) mide 2032×1024; en el teléfono va a una columna, con el título a todo lo ancho y las dos cifras debajo.

| Zona | Qué lleva |
|---|---|
| **Esta semana**, arriba | `didiSemanaHtml()`: el audiolibro de la semana —fijo de lunes a domingo (`didiLibroSemana()`): el del paso de la semana cuando su libro está en el catálogo (`didiLibroDelPaso()`) o el primero del orden que no te haya tocado; con la portada de la biblioteca (`habLibro()`)—, y el episodio de hoy, con Spotify, Apple y YouTube. Es lo mismo que dice *Al volante* (`didiHoy()`). El alemán no va aquí: es lo siguiente de *Tu lista*, justo debajo |
| **Tu lista, en orden**, debajo | `didiListaHtml()` (Adán, 2-nov-2026: *"no sé si puedas hacerme una playlist para todos estos o me ordenes episodios, etc pero desde mi app"*): una columna por idioma con su avance (*3 de 24*), **lo siguiente** en grande —serie, nivel, de qué trata, ▶ YouTube (o Spotify, Apple y YouTube si es podcast) y **✓ Ya lo escuché**, que pasa al que sigue (`didiListaMarca()`)—, los tres que vienen y, plegada, la lista completa, donde se marca o desmarca cualquiera. Lo escuchado vive en `didi_lista_v1` (`{id: fecha}`), en este navegador; lo siguiente es el primero sin marcar (`didiListaSig()`). Al marcar se repinta solo la lista y la completa sigue abierta si lo estaba. Lado a lado desde 1301 px; abajo, una sobre otra |
| **Tus trayectos**, a la izquierda | `didiViajes()`: los bloques de la rutina que empiezan por «Didi» (`esDidi()`) con su duración hasta el bloque siguiente, los días iguales juntos, qué cabe en cada trayecto y el total de la semana (27 h 30, el mismo de la franja). Debajo, las reglas al volante, con el nivel de inglés vivo de `SK`. Desde 1101 px de ancho y 1000 de alto se queda a la vista mientras bajas por el catálogo (`position:sticky`; mide 807 px y el cuerpo, 878), así no queda una columna vacía |
| **Audiolibros**, debajo | El estante (`didiCatalogoHtml()`, `didiLibroHtml()`): una fila por habilidad en el orden de Coach (`didiGruposOrden()`: el foco de Hoy aprendes —`aprendeFoco()`— con su marca *Tu foco*, luego el siguiente foco del plan y las demás por retorno, `skRetorno()`) y al final *En español*. A la izquierda de cada fila, su etiqueta (`didiFilaH()`): la habilidad con su nivel vivo de `SK` y su porqué; a la derecha, sus libros, cada uno con la portada de la biblioteca (`habLibro()`), título, autor, de qué trata (`trata`, entero) y dónde escucharlo (`didiLinks()`). El de la semana lleva *Esta semana*. Las tarjetas llenan la fila sea cual sea su número (`auto-fit`) |
| **Podcasts y canales**, debajo | La lista (`didiPodHtml()`), con las mismas filas por habilidad, después el alemán (`DIDI_ALEMAN`), el inglés (`DIDI_INGLES`) y el español (`DIDI_ESPANOL`); el porqué solo sale aquí si la habilidad no tiene libros (IA, alemán). Cada renglón en columnas fijas, alineado como una tabla: el tipo, el nombre y quién lo hace, de qué trata, **cuándo cabe** (`didiCuandoCabe()`, de tus trayectos: *Corto · Lunes a viernes, 19:30* o *Largo, 1 h o más · Sábado y domingo*) y dónde escucharlo. Lo que dice *Esta semana* —el podcast y el alemán de hoy— va marcado *Hoy*. Bajo 1500 px cada renglón se parte en dos y la etiqueta va arriba; en el teléfono, apilado |
| **En pausa**, al final | Plegado (`.dd-pausa`): el estante y la lista de lo que está en pausa (Ventas, Marketing), con el mismo formato |

**Los datos.** `DIDI_AUDIO` agrupa por habilidad y cada audiolibro apunta a su ficha de la biblioteca
(`lib`), de donde sale la portada; `largo:true` marca los podcasts de una hora o más. Los libros de las habilidades
van con su título original (*The Psychology of Money*) y su nombre en español al inicio de `trata`; las ediciones
en español van en *En español* (`DIDI_ESPANOL`), que el alemán y el español describen con `d`. Los porqués no
llevan la calificación escrita: la tarjeta la lee viva de `SK`. Networking trae los tres
libros de su ruta. El alemán va de su nivel hacia arriba (Adán: *"mi nivel es A2 principiante… Coffee Break German
es muy básico para mí, me está gustando Easy German"*): Super Easy German y el Deutschlandlabor de la DW y el
Goethe-Institut (A2), Slow German (A2–B1), el Easy German Podcast (B1) y DW Doku para cuando el B1 fluya. El inglés,
documentales de DW Documentary y Acquired. Las series que solo están en YouTube llevan `soloYt` y abren solo
YouTube. Los enlaces son búsquedas, no episodios, para que no caduquen.

**La lista** (`DIDI_LISTA`) trae 24 episodios de alemán y 10 de inglés, cada uno con `id` (la llave de lo escuchado),
`serie`, `nivel`, `tipo` (`yt` o `pod`), `n`, `d` y `q`, la búsqueda del título exacto; `largo` en los de una hora o más.
En el alemán, cada tercero o cuarto sube un paso (B1) y lo demás es A2. Los títulos se comprobaron en noviembre de
2026 en listados de los episodios; las descripciones dicen el tema, no lo que no se pudo escuchar. Lo vigila el
verificador: ids únicos y ningún campo vacío.


---

## La Lista de Compras

Siete categorías (`LISTA_CAT_META`), una activa a la vez. **Comida** es la única con precios y
contador; el resto son checklists con dos precios de plataforma. Links de tienda en
todas: Comida con Walmart Súper + Amazon, el resto Amazon + Mercado Libre.

**El contador cuenta piezas.** Los precios viven en el maestro (`CIFRAS.PRECIOS_SUPER`; aquí se leen como
`LISTA_COMPRAS_PRECIOS`). Cada producto declara un `paso` —lo que
suma un `+`— con `monto` y `g`; `base` dice cuántos `paso` son una semana y es lo que mete el
checkbox de un clic (marcar Plátano pone 6).

| Cifra | Cómo se calcula |
|---|---|
| **Ticket de hoy** | `Σ monto × cantidad` |
| **Costo al mes** | `Σ importe × 4.33 / dura`, con `dura = max(1, cantidad / base)` |

`dura` se deriva de lo que llevas: 6 plátanos duran una semana y 12 duran dos, así que los dos
carritos cuestan lo mismo al mes.

**Los frescos por clase.** Verduras, frutas y almidones son tres pasillos; `lcClase()` les da su
clase (`LC_ITEM_CLASE` es la excepción del aguacate, que cuenta como grasa) y `LC_CLASE_COL` el
color de la regla del pasillo. `lcTotalComida()` prorratea los gramos de cada uno por semana
(`g × cantidad / dura`) y de ahí sale el chip de fruta+verdura por día del HUD, contra el mínimo
de 400 g de la OMS.

**La proteína no se pinta.** Los productos que la traen declaran `prot` —gramos por paso,
aproximados por etiqueta—: es el dato para medir la proteína por peso gastado que pide el prompt.

**Comida va sin leyenda y sin bloque de proporciones** (Adán: *"en compras quítame todo esto"*):
debajo del HUD empiezan los pasillos. Lo que decía la leyenda —ticket o estimado, qué suma un
`+`— está en el `title` de cada píldora. Las demás categorías conservan su `.lc-price-leyenda`.

**Comida y el Kit de Higiene van por columnas** (Adán: *"lo de comida, ordénalo por columnas, se ve
muy mal así"* y *"igual en kit de higiene"*): cada pasillo es un bloque con sus productos uno debajo
de otro, y `.lc-aisles` reparte los pasillos en tantas columnas como quepan, parejas de alto y sin
partir un pasillo (`break-inside:avoid`). `LC_COLUMNAS` dice qué categorías van así: Comida en
columnas de 440 px; el kit, con `ancho`, en columnas de 620 px (`.lc-ancho`), porque sus nombres son
frases y su renglón lleva *Qué es*, dos tiendas y *Ya lo tengo*. En los dos el nombre largo baja de
renglón y se lee entero, nunca con puntos suspensivos. Medido: Comida da 4 columnas a 2048 px, 3 a 1600
y 2 a 1366; el kit, 3 a 2282, 2 a 2048 y 1600 y una a 1366; los dos, una en iPad y celular, sin
desborde. Las demás categorías no llevan `.lc-aisles`: sus pasillos van a todo lo ancho. En todas, los
renglones de un pasillo son una sola columna (`.lc-grid.lc-grid-1col`) de pista `minmax(0,1fr)`: con
`1fr` la pista no bajaba del ancho del nombre sin cortar, y en Comida «Bolsa de verduras (brócoli, col y
zanahoria)» hacía de su pasillo uno de 559 px en una columna de 451 —el contador y el subtotal se metían
en la columna de al lado— (Adán, 21-oct-2026: *"se ve algunas cosas muy descuadradas"*).

**El renglón cabe en una línea** —checkbox · nombre · píldora · precio unitario · contador ·
tiendas · subtotal— en los 440 px de una columna; solo un nombre muy largo baja de renglón.

**Las tiendas, del mismo ancho.** Fuera de Comida cada tienda ocupa el ancho de la más larga de su
categoría, con precio o sin él (`lcAlinearTiendas` la mide al pintar y la deja en `--lc-tienda`; `.lc-tienda`),
y *Ya lo tengo* 80 px: *Qué es*, las dos tiendas y *Ya lo tengo* quedan en columnas parejas renglón a
renglón —antes *Qué es* brincaba según si la tienda traía precio—. La de receta (`.doble`) va sola y ocupa
las dos. Los precios llevan coma de miles (*≈ $1,560 Amazon*). La píldora lleva punto lleno si el precio salió
del ticket de Walmart y hueco si es estimado. En celular (`≤760px`) el renglón va a dos líneas de
46 px.

**Dónde se guarda.** `dash-lista-compras` (producto → número de `paso`) y `dash-lista-tengo` (solo
fuera de Comida). Los `true` de listas anteriores al contador se leen como 1.

---

## Hábitos — la cadena que no se rompe

Vive entero en `habitos.js` — semilla, motor, gráficas, pintado y estilos —; `dashboard.html`
solo aporta el `<section>`, las seis capas del fondo, el tema y la entrada en las listas de
pantallas. Diseño de `diseno-habitos/`.

### Noche y día, con el mismo HUD

La pantalla fija sus propias variables de superficie. El **modo de noche** es el de por defecto
(`--bg:#04040c`, neón cian/violeta, glows). El **modo de día** entra con `data-theme="light"`: el
mismo HUD en tinta sobre `#eef2f7`, acentos en los pasos oscuros del tema claro del Dashboard,
paneles más claros que el fondo, glows a halo corto. Casi todo sale del juego de variables (`--ov`
pasa de blanco a tinta); lo que no cubren va en un bloque propio (manchas, panel, velo, tarjeta
de la ficha, `color-scheme` del input de hora). Los colores de cada hábito son neón y en día se
oscurecen al pintar con `filter:brightness(.68) saturate(1.35)`, sin tocar el dato.

El fondo son **seis capas CSS**: retícula fina, dos manchas, malla en fuga con horizonte y un
barrido. Van en el `<section>`, no en `#habitosSlide`, para llegar a los bordes.

### Cuatro estados, no dos

| Estado | Qué significa | Cuenta |
|---|---|---|
| `ok` | Cumplido | Suma |
| `no` | Tocaba y no se hizo | Resta y rompe la racha |
| `off` | Ese día no tocaba | Neutro |
| `pre` | Aún no llevabas el hábito | Neutro |
| `hoy` / `hoyok` | Hoy, sin marcar / marcado | Hoy sin marcar **todavía no es un fallo** |
| `fut` | No ha llegado | No se puede marcar |

Sin `off`, un hábito de días alternos parecería un desastre. `pre` resuelve el arranque en frío:
nada anterior a `desde` cuenta, y esa fecha **se guarda en la primera carga**, no al primer toggle.

### Las dos gráficas

| Gráfica | Qué responde |
|---|---|
| **Anillo** | Qué % del mes llevas cumplido |
| **Perfil por día de la semana** | **Dónde** se cae, que es lo accionable |
| *(fila al pie de la cuadrícula)* | Cuántos de los que tocaban cerraste cada día |

El perfil: siete columnas de lunes a domingo (`DOW_ORDEN`) sobre retícula de 25 en 25, cada una
con su %, barra en color de estado (rojo < 60, amarillo < 80, verde) y `hechos/total`; hoy con
fondo cian; la media punteada en un carril propio a la derecha. Al lado, el **hallazgo**: el peor
día y el hábito que más cae ese día (`acum[w].hab[id]`), y el mejor. Solo entran días con dos
marcas o más, y si hasta el peor pasa del 80 % lo dice en verde. Mira los últimos 90 días.

### El cierre del mes

Adán, 1-nov-2026: *"lo de mis hábitos debes poner estadísticas, por ejemplo ya acabé octubre y no me dice nada de
estadísticas finales de eso y como un resumen de cómo puedo mejorar"*. `resumenMes(ym)` cuenta de cada hábito los días
hechos de los que tocaban (los extras de un flexible suman; hoy sin marcar todavía no cuenta), su racha más larga del
mes, los días que se cayó, las veces que falló dos seguidas y cómo le fue cada día de la semana; del mes, el total, los
días redondos, cada semana (1–7, 8–14…) y el mes anterior para comparar. `consejosMes` lo convierte en hasta cinco
consejos, cada uno con el dato que lo justifica: cero alcohol (qué días se rompió y si fue en fin de semana), lo que no
se marcó ni un día, el más bajo de los que sí se hacen (qué día se le cae), el que más veces falló dos seguidas, cómo
terminó el mes por semanas y, siempre que lo haya, uno de lo que funcionó (la mayor subida contra el mes anterior).

Los primeros diez días del mes la cabecera trae *Cierre de octubre · 73 %* (`HB.cierre(ym)`), y un mes pasado lo
resume al pie, en lugar del aviso de ayer (`cierreMiniHTML`). La ventana (`pintarCierre`, en la capa de la ficha, hasta
1500 px) lleva el titular, cinco cifras —el mes, contra el anterior, días redondos, la racha más larga y cero alcohol—,
cada hábito con su barra, su cambio y su racha (tocarlo abre su ficha en ese mes, `HB.cierreFicha`), el mes por semana
y por día de la semana, y *Cómo mejorar en noviembre*. El Plan Maestro lee lo mismo con `HB.resumen(ym)`.

### Los hábitos siguen el horario

Los nueve de `SEMILLA` salen de `RUTINA_TASKS`: Construir esta app, Posts del negocio de tu papá
(lun/mié/vie, `flex`, en el hueco del CT-GenAI: Aeroresinas y Heliescala en LinkedIn y Facebook, con la app
Posts; la migración 12 le cambió nombre y pasos, y el plan de cada fase lo pide), Clase de alemán,
Gimnasio, Plan Maestro · 30 min, Leer 10 páginas, Rutina de la noche, Dormir 7 h, Agua 3 litros. Cada
uno lleva `hora` y **la lista se pinta ordenada por ella** (se ordena una copia; el orden guardado
es el de creación). La hora se edita en la ficha (`time`).

**El Gimnasio toca los días con sesión de la rutina del gym** (`GYM_RUTINA_DEFAULT`): de lunes a sábado; el
domingo es descanso. El miércoles era natación y desde el 10-oct-2026 son intervalos en el gym, pero el hábito
siguió sin él y su celda no se podía marcar (Adán, 15-oct-2026: *"los miércoles sí voy al gym, solo que ya no
hago natación"*). La migración 11 se lo devolvió (`DOW_PREVIOS`: solo a quien seguía con los días de la
semilla anterior; unos días puestos a mano no se tocan) y el **control 35** compara los días del hábito con
los de la rutina, para que el próximo cambio de rutina no vuelva a dejar un día sin marcar.

**La noche está ordenada para dormir 7 h** (Adán, 13-oct-2026: *"corrige el tiempo de sueño"*):
el Plan Maestro, la rutina de la noche en 15 minutos a las `{{horaRutinaNoche}}`, el cierre del día —sus 15 minutos de
lectura y diario son los que pide el minoxidil para secar antes de acostarte— y *Dormir 7 h* con *Luz fuera a las
23:00*. *Construir esta app* va 10 minutos al despertar y media hora el sábado a las `{{horaApp}}`: desde la rutina sin
ALTEN (25-dic-2026), entre semana mandan la búsqueda de trabajo y el estudio para entrevistas. Los
pasos de esos hábitos citan los marcadores del maestro; el nombre, el anclaje y la hora van escritos
porque Adán los puede editar, y el **control 31** comprueba que la semilla diga lo mismo que la rutina.
Cada migración mueve la hora, el anclaje y los pasos de los que siguen como los dejó una semilla anterior
(`HORAS_PREVIAS`, `PREVIO` y `PASOS_PREVIOS`, que guarda una versión de los pasos o varias); los que Adán editó, no. La cuadrícula desplaza por
dentro cuando no caben los doce y su borde de abajo se desvanece mientras haya más (`marcarDesborde()`).

**`flex:true`**: toca ciertos días pero **se puede marcar cualquier día** (Construir esta app y el
Plan Maestro son de lunes a viernes y a veces se hacen en fin de semana). Un día que no toca sin marcar
sigue neutro; marcado es un **extra** que suma a racha, % y lectura vertical. En la cuadrícula la
celda lleva punteado cian; en el pie el hábito sale como chip "extra". **Los días anteriores al
arranque también se pueden marcar** en cualquier hábito (historial que Adán recuerda). `tocable()`
decide qué celdas responden: hechas, falladas, hoy, anteriores al arranque, y "no toca" solo en un
flexible; ni el futuro ni "no toca" en un rígido, porque guardarían marcas que `estado()` nunca
miraría.

**`meta`** parte un hábito en tramos: el agua son tres litros y se marca litro a litro; al tercero
cuenta como cumplida y el siguiente vuelve a cero. La celda se rellena desde abajo con lo que
llevas, el chip lleva `2/3`, y **la barra del día cuenta pasos** mientras el contador de al lado
cuenta hábitos cerrados. Lo guardado sigue siendo un número.

### La cuadrícula

Diez hábitos × los días del mes, con menos padding lateral que el resto. **Celdas fluidas**:
`flex:1` entre 30 y 44 px con `aspect-ratio:1` (36 px a 1600 con el rail abierto, 44 a 1920, 31
con scroll a 1366); cabecera, hábitos y totales comparten contenedor y padding, alineados al
píxel. Nombre 168 px, racha 98, hueco 2. Número del día dentro y palomita en la esquina; franja
gris en fin de semana; columna de hoy iluminada; icono de trazo (nunca emoji) y racha con barra
hacia el récord.

**El pasado va apagado, hoy encendido**: los días anteriores se marcan igual (corregir un olvido)
pero en tenue, y se encienden al pasar el ratón. La celda cumplida es verde translúcido con borde
encendido, para que la palomita se vea. **Los dos ejes de scroll están separados**: el horizontal
envuelve la tabla entera y el vertical solo las filas, así la fila de totales sigue a la vista.

### El resto

- El anclaje vive junto al nombre ("23:10, después de lavarme los dientes").
- **El rótulo** *Hábitos · sistema de constancia* (`.hb2-rotulo`) mide lo que el de las demás pantallas
  (`.eyebrow`): 14 px a 2048 y 11 en el celular, en su cian.
- **Una frase al día** de dieciséis, elegida por la fecha; solo autores comprobables.
- **Un solo aviso**: "Nunca falles dos veces seguidas" solo cuando algo se cayó ayer y hoy sigue
  sin marcar; si no, "cadena intacta". Con más de tres nombres, tres y "y N más".
- **La ficha** (clic en el nombre, capa propia `#hb2Ficha` porque marcar repinta el slide) abre
  con **Qué hacer**, leído de donde ya vive:

| Campo | De dónde sale | Quién lo usa |
|---|---|---|
| `gym:true` | `GYM_RUTINA_DEFAULT[día]`: nombre y `foco` del día, más la semana | Gimnasio |
| `rutina` (+ `sec`) | Las subtareas de ese bloque de `RUTINA_TASKS`, por sección | Leer, Rutina de la noche, Meditar |
| `pasos` | Lista propia, una línea por paso; los marcadores los resuelve `CIFRAS.texto()` | El resto y cualquier hábito nuevo |

  Ocupa toda la pantalla, en dos columnas (lo que se lee a la izquierda, calendario y gráfica a la derecha;
  una columna bajo 900 px); el editor conserva 520 px. El consejo del perfil por día solo sale con
  3 días con datos y alguno bajo el 70 %.

### Dónde viven los datos

`localStorage['dash-habitos-v1']` con `rawGet`/`rawSet`: `def` (los hábitos, editables desde la
pantalla), `marcas` (indexado por **fecha ISO local** — nunca `toISOString()`, que en México
adelanta el día desde las 18:00), `desde`, `mig` y, para la sincronía por el repositorio, `editado` (la
última vez que se tocó algo en este dispositivo, `tocado()`) y `sincAl` (la exportación de la PC que ya
se trajo).

**Coach también la lee**, sin escribir: la pestaña *Tus referentes* cuenta los días del hábito con
"alcohol" en el nombre con la misma regla de racha (`refRacha()` en Coach.html). Un cambio de forma
de `def` o de `marcas` se revisa también allá. Desde Coach se llega a esta pantalla con
`dashboard.html#habitos`.

Las migraciones van por versión (`MIG = 11`), corren una sola vez y en orden, y **lo que Adán
editó a mano manda**: un hábito cuyo nombre o anclaje no son los de la semilla anterior solo
recibe lo nuevo (hora, icono, meta, qué hacer, flex). Los retirados salen de la lista y de su
historial; los nuevos entran con arranque en hoy. Si el guardado trae `marcas` pero no `def`, el
historial se conserva.

### Tu iPad y tu PC, con las mismas marcas

`localStorage` es una caja por navegador: el Safari del iPad y el Chrome de la PC nunca se ven,
aunque abran la misma página. **Sincronizar** (`HB.sync()`, el botón de la cabecera, junto al mes)
abre una ficha con el código de este dispositivo —`HABITOS1:` y el estado en base64 de UTF-8:
`def`, `marcas` y `desde`—, con *Copiar* y, donde el navegador lo tiene (el iPad), *Compartir…*.
Abajo se pega el código del otro y se **funde**, no se reemplaza (`fundir()`):

- Por cada día y hábito queda **lo más avanzado de los dos** (el agua en 3 de 3 gana a 2 de 3): una
  marca nunca se borra al fundir, y desmarcar en un dispositivo no viaja al otro.
- Los hábitos que solo tiene el otro se agregan (menos los retirados); los que están en los dos
  conservan la definición de aquí. El arranque (`desde`) queda en el más antiguo.
- Fundir otra vez lo mismo no cambia nada, y un código cortado lo dice sin tocar los datos.

Hecho en los dos sentidos, los dos quedan iguales.

**Y cada commit los lleva solos a los otros dispositivos** (Adán, 19-oct-2026: *"yo los actualizaré desde
mi pc… pero quiero que se reflejen las actualizaciones en mis otros dispositivos, entonces crea un hook…
que cada día cuando haga algún commit, de cualquier cosa se actualicen los hábitos"*). El hook de
pre-commit (`.githooks/pre-commit`, activo con `git config core.hooksPath Claude_Proyecto/.githooks`)
corre `habitos-exportar.js`: copia el almacenamiento del Chrome de la PC a una carpeta temporal, lo lee
con el mismo Chrome en modo invisible y con un perfil aparte —el navegador abierto no se toca— y, si las
marcas cambiaron, escribe `habitos-sync.js` (`window.HABITOS_SYNC = {exportado, datos}`, una línea por
hábito y una por día) y lo agrega al commit. Tarda menos de un segundo y nunca detiene un commit: si
no encuentra Chrome o los hábitos, lo dice en una línea. La página publicada lo carga antes que
`habitos.js`, y `delRepo()` lo trae una sola vez por exportación y solo si es más nuevo que lo último
que se tocó en ese dispositivo (`exportado` es la última marca de la PC; `editado`, la de aquí): así la
PC no se reimporta ni resucita una marca que acaba de quitar. Un dispositivo sin hábitos, o que no tocó
nada desde la última vez, queda **igual a la PC** —también lo desmarcado—; uno con cambios propios lo
**funde** como el código de Sincronizar, sin perder nada. El **control 39** del verificador vigila las
piezas. El repositorio es público: lo que viaja ahí —los nombres de los hábitos y sus marcas— se puede
leer sin sesión, como `datos-maestros.js`.

**Y tus cifras de Mis cifras**: el mismo exportador lee `maestro_ajustes_v1` y escribe `ajustes-sync.js`
(`window.AJUSTES_SYNC = {exportado, valores}`, una cifra por línea, con su valor, el del plan y cuándo; una devuelta al
plan viaja como `quitado`). Cada página que carga el maestro lo carga antes, y por cifra gana el cambio más reciente:
el de la PC o el del iPad. Lo que cambias en el iPad no sube solo: se queda ahí.

**La auditoría de cada mes viaja igual** (Adán, 1-nov-2026: *"sube los datos de mis hábitos y auditoría"*).
El mismo `habitos-exportar.js` lee `plan_auditoria_v1` y escribe `auditoria-sync.js`
(`window.AUDITORIA_SYNC = {exportado, meses, datos}`, un mes por línea) con la hora en que se tocó cada mes en
la PC: `plan_auditoria_sinc`, que `fzmTocado` anota en cada guardado de `fzmGuardaAud`. El Dashboard lo carga
junto a `habitos-sync.js`, y la primera lectura de la auditoría (`fzmAud` → `fzmDelRepo`) trae **mes por mes**
solo el que es más nuevo que el de este dispositivo: lo que se auditó en el iPad después no se pisa, los meses
que solo tiene el iPad se quedan y la PC no se reimporta a sí misma. Al cerrar un mes viajan también sus
cifras (`real` y `meta`), públicas como las de `datos-maestros.js`. El control 39 vigila estas piezas también.

**Y todo Finanzas** (Adán, 18-nov-2026: *"haz que pueda hacer esos cambios yo mismo con comandos de git, pero todos los
datos de finanzas"*; eligió subirlo sin cifrar, sabiendo que el repositorio es público y que cualquiera puede leerlo). El
mismo exportador escribe `finanzas-sync.js` (`window.FINANZAS_SYNC = {exportado, fecha, gastar, datos}`) con
`finanzasmx_v2` tal cual —movimientos, notas, presupuestos, deudas, inversiones, activos, metas, el fondo con sus
aportaciones, cada compra de Bitcoin y el historial de indicadores— más `gastar`: lo que queda en la cuenta de la
quincena, que `ctCifrasHoy` guarda en `fin_resumen_v1` cada vez que cambia en la PC. Es el respaldo de Finanzas en git
—cada subida queda en el historial— y **lo que manda fuera de la PC** (Adán, 18-nov-2026: *"¿por qué en mi iPad no se ven
las cosas que invertí?"*: el iPad ya tenía su propio Finanzas de una vez que lo abrió, y la copia solo entraba donde no
había nada). Cada página que usa el maestro carga `finanzas-sync.js` al principio, y fuera de la PC —la PC es la que
abre los archivos con file:// (`CIFRAS.ES_PC`)— `datos-pc.js` pone la copia en `finanzasmx_v2` cada vez que llega una
más nueva que la última aplicada (`fin_pc_aplicada`), después de las banderas de sus migraciones (ver *Y todo lo
demás*, abajo); al abrir, además, la pide sin la caché de GitHub Pages (que la guarda hasta 10 minutos) y, si trae una
nueva, recarga con ella. Ahí `finCargar` la marca como
copia (`FIN_REPO`): Total invertido se ve sin Editar ni Borrar, con la nota de la fecha de la copia, y Finanzas avisa que
lo que se cambie ahí se reemplaza con la siguiente. En la PC no cambia nada. Medido sirviendo la carpeta por HTTP con un
Finanzas viejo guardado: el Dashboard y Finanzas enseñan las dos compras de Bitcoin, la de nvidia y los 143 movimientos;
en file://, `fin_pc_aplicada` ni se escribe. Medido con los datos reales del 18 nov 2026: 144 movimientos, 10 deudas y 7
operaciones de Bitcoin, 116 KB. El control 39 revisa que lleve los movimientos.

**Y todo lo demás** (Adán, 18-nov-2026: *"ahora esto para las demás cifras, pero todas, no quiero que haya errores"*). El
mismo exportador escribe `datos-sync.js` (`window.DATOS_SYNC = {exportado, claves}`) con cada dato que las apps guardan
en el navegador de la PC —Alemán, Coach, la rutina, Salud, Comida, la lista de compras, metas, logros, Cuidado personal,
Vestimenta, Posts, Entrevistas…—, una clave por línea con la hora en que cambió (`cambiado`); una que desapareció de la
PC viaja como `borrado`. **Solo pasan las claves que usa el código del proyecto** (`clavesDelProyecto`, que lo busca en
cada `.html` y `.js` al exportar: el Chrome guarda en el mismo sitio lo de cualquier archivo abierto con file://, y nada
ajeno debe llegar al repositorio público), más sus banderas (`clave_algo`, como `finanzasmx_v2_banamex9k` o
`mirutina_v1_base_20261027`: las migraciones que ya corrieron en la PC, para que otro dispositivo no las repita sobre su
copia y pise un saldo), menos las preferencias de pantalla y las cachés (`NO_VIAJAN`: tema, idioma, barra, precios,
noticias…). **Cada página del proyecto carga `datos-sync.js` y `datos-pc.js` antes que cualquier otro script**, y
fuera de la PC `datos-pc.js` pone cada clave que la PC cambió desde la última vez (`datos_pc_aplicado`, por clave): una
que solo cambió el iPad se queda. Lo que se anota en el iPad no sube: se anota en la PC. Medido con un iPad lleno de
datos viejos —otra rutina, otro peso, Finanzas sin banderas— en diez páginas (Dashboard, Finanzas, Coach, Salud,
Ejercicio, Comida, Alemán, Mis cifras, Vestimenta y Posts): las 66 claves quedaron iguales a la PC, las diez deudas
también —ninguna migración vieja pisó un saldo— y la clave que solo tenía el iPad se quedó; sin errores. 34 KB. El
**control 56** vigila que cada página lo cargue primero, que `datos-sync.js` solo lleve claves del proyecto y que el
maestro no vuelva a aplicar Finanzas por su cuenta.

**Y en `git status`, como cualquier archivo, sin correr nada** (Adán, 18-nov-2026: *"yo quiero usar el git status y que
me marque los cambios de esa cifra y ya con git add . y git commit -m quiero subirlos… no quiero correr ese comando cada
vez"*). Git no tiene un hook para `status`, pero sí un monitor de archivos: `core.fsmonitor` apunta a
`.githooks/fsmonitor-datos`, que git corre antes de `git status`, `git add`, `git diff` y del panel de Git de VS Code. Corre
`habitos-exportar.js` sin `--add` —si algo cambió en el navegador, el `*-sync.js` que le toca queda modificado— y le dice
a git que revise todo como siempre (`/`, el protocolo del monitor). Así `git status` lo marca en esa misma salida, y
`git add .` y `git commit -m` lo suben como cualquier cambio. Como mucho exporta una vez cada 3 segundos (VS Code pregunta
seguido; la marca va en `.git/fsmonitor-datos.ultimo`), y el `git add` del propio exportador no lo vuelve a disparar
(`DATOS_EXPORTANDO`). **Se activa solo**: el hook de pre-commit pone `core.fsmonitor` si esta copia no lo tiene, y el
control 39 avisa si falta. La primera vez, git estrena el monitor sin llamarlo; desde el segundo `git status`, siempre.
Medido: un solo `git status` —desde la raíz o desde `Dashboard/`— tarda 1.2 s y marcó
`M Claude_Proyecto/Dashboard/finanzas-sync.js` con el cambio de $1,500 a $1,600 de una compra de Bitcoin; otro enseguida,
0.4 s.

**Sin que nadie haga un commit: `git datos`, un doble clic o cada noche** (Adán, 18-nov-2026: *"agregué esta compra de
bitcoin, pero mi git no registró nada… recuerda que debemos ya no depender de Claude esta app"*). Lo que se anota en el
navegador no es un archivo: git no lo ve hasta que el exportador lo copia, y eso solo pasaba dentro de un commit —y un
`git commit` sin nada preparado se detiene en *nothing to commit* antes de llevárselo—. **`git datos`** (un alias de
este clon: `git config alias.datos '!node Claude_Proyecto/Dashboard/subir-mis-datos.js'`) o doble clic en
`Claude_Proyecto/subir-mis-datos.bat` corren `subir-mis-datos.js`: trae lo último de GitHub, corre `habitos-exportar.js
--add` —y agrega los `*-sync.js` que ya estaban escritos sin subir— y, si algo cambió, hace el commit (*Mis datos de la
PC: Finanzas…*) y el push; si no, dice que no hay
nada nuevo. Si ya había algo preparado para otro commit, no lo mezcla: avisa y se detiene. `subir-mis-datos.bat
/instalar` registra la tarea de Windows **Subir mis datos**, que lo corre cada noche a las 23:30 —o al prender la PC si
estaba apagada—, y `/quitar` la borra.

**Y cada dispositivo dice qué versión tiene** (Adán, 2-nov-2026: *"pon cuál es la última vez que se subió un commit, esto
debido a que a veces no sé cuándo mi app está actualizada porque mi iPad tarda en jalar cambios"*). El mismo hook corre
`version-escribir.js`, que deja en `version.js` la hora de cada commit (`window.APP_VERSION = {commit}`) y lo agrega al commit.
Mi Día la enseña junto a la semana —*Último commit · hoy 20:31*— y la compara con el último commit de `main` en GitHub
(`verGitHub`: la API pública, sin sesión, al abrir y cada 10 minutos con la app a la vista): *✓ al día* en verde; *hay uno
más nuevo, hoy 21:05 ↻* en ámbar, que recarga al tocarlo —GitHub tarda unos minutos en publicarlo—; o *sin subir a GitHub*,
la PC con un commit sin push. Sin red, queda solo la hora. Bajo 900 px, donde la semana se oculta y la frase queda bajo la
agenda, la línea va arriba, bajo la fecha (`#diaVersionM`). El **control 49** vigila las piezas y avisa si el último commit
se hizo sin el hook: entonces `version.js` queda atrás y el iPad diría que hay uno más nuevo aunque esté al día.

---

## Los datos no se declaran aquí

```js
const RUTINA_TASKS  = CIFRAS.rutina('../Coach/Coach.html');
const SK            = CIFRAS.SK;
const PHASES        = CIFRAS.PHASES;
const APRENDIZAJE   = CIFRAS.APRENDIZAJE;
const LISTA_COMPRAS = CIFRAS.LISTA_COMPRAS;
```

**`GYM_RUTINA_DEFAULT` es la excepción**: no es una copia, es el *respaldo* para un navegador que
nunca abrió `ejercicio.html`; si esa app se usó, gana `D.gym.rutina`. Por eso un cambio de rutina
en el código no se refleja solo y hay migraciones `fix*IfNeeded()` sobre el dato guardado. El
verificador compara los 7 días.

---

## Migraciones de datos

Las correcciones de saldo van a `MIGRACIONES` en `datos-maestros.js`, **no aquí**. En este archivo
solo quedan `fixTasaTCIfNeeded()` y las de rutina y gimnasio (`fixMiercolesNatacionIfNeeded()` y
compañía). Las de saldo de agosto que vivían aquí como espejo de Finanzas ya no están: el maestro
sella sus banderas, así que no podían volver a correr, y si corrían en un navegador sin bandera
pisaban un saldo más nuevo. Patrón de todas: bandera propia, una sola pasada, **nunca revierten** un
cambio hecho a mano. `CIFRAS.refrescar()` se llama **después** de los `fix*IfNeeded()` locales:
sin el refresco la prosa mostraría el saldo previo.

---

## Prosa con variables

La prosa vive en constantes JS (`PHASES`, `META_DETALLE`, `RUTINA_TASKS`) inyectadas con
`innerHTML`, así que `CIFRAS.aplicarDOM()` no basta: cada repintado traería el `{{marcador}}` del
literal. **`cifrarLiterales(obj)`** sustituye dentro del literal una sola vez al arrancar,
recursiva y **en el sitio**, para no romper las referencias que otras partes guardan.

---

## Trampas conocidas

- **Finales de línea mixtos**: 11 851 líneas CRLF y 250 LF sueltas. Leer y escribir con
  `newline=''` y `\r\n` en lo insertado, anclar por línea y no por bloque; commitear con
  `git -c core.autocrlf=false add`.
- **`String.replace` de JS interpreta `$&` y `$1`** en el reemplazo; como casi todo lleva `$`,
  pasar una **función**.
- **Comillas en literales JS**: un `"` dentro de una cadena con `"` rompe el archivo y no se ve
  hasta abrirlo. `node --check` sobre los `<script>` extraídos, siempre.
- **Un `ReferenceError` dentro de un render no rompe la página**: solo deja ese panel en blanco.
  Se verifica cada slide en navegador.
- **Un array vacío es truthy**: `.length ?`, no `||`.
- **Un `{{marcador}}` dentro de una cadena de JS no se sustituye solo**: `cifrarLiterales()` pasa por
  `PHASES`, `META_DETALLE` y `RUTINA_TASKS`, no por el HTML que arman las funciones. Ahí se escribe
  `money(metaEf)`; un `{{fondoMeta}}` en un `kpiNota` salió crudo en pantalla.

---

## Verificar un cambio

```bash
node Dashboard/verificar-sincronia.js          # nada duplicado ni desincronizado; sale 1 si falla
```

Y en navegador con Playwright desde la caché de npx (ver `../../CLAUDE.md`), a **1600 px y
390 px** (1366 y 1024 cuando el cambio es de layout), en los dos temas: geometría real, elementos
desbordados y errores de consola. Se abre con `file:///` y los datos se siembran con
`page.addInitScript`. Terminar las animaciones antes de medir.
