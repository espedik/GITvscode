/* ══════════════════════════════════════════════════════════════════════════
   HÁBITOS — la pestaña de la cadena que no se rompe
   ══════════════════════════════════════════════════════════════════════════

   El slide 8 del Dashboard. Sale del diseño acordado en `diseno-habitos/`.

   POR QUÉ ES UN MÓDULO APARTE, como examen-genai.js: dashboard.html ya pesa
   1.1 MB y esto son ~900 líneas entre datos, motor, gráficas, pintado y
   estilos. El HTML solo aporta el <section>, las capas del fondo, el tema de
   color y la entrada en las cuatro listas de pantallas.

   LAS TRES DECISIONES DE DISEÑO QUE HAY QUE RESPETAR AL TOCAR ESTO:

   1. CUATRO ESTADOS, NO DOS. Hecho, fallé, NO TOCABA y futuro (más `pre`,
      abajo). Un hábito que no toca un día —el gimnasio no toca el domingo— no
      falla ese día. `estado()` es donde vive esa distinción y es el corazón del módulo.

   2. EL ANCLAJE VIVE JUNTO AL NOMBRE. "23:10, después de lavarme los dientes"
      es lo que hace que el hábito ocurra, así que va en la fila.

   3. UN SOLO AVISO, Y SOLO CUANDO TOCA. "Nunca falles dos veces seguidas"
      aparece únicamente cuando algo se cayó ayer y hoy sigue sin marcar.

   LAS TRES GRÁFICAS, cada una con un trabajo distinto — ninguna repite lo que
   dice otra, que es lo que las haría ruido:
     · El ANILLO es el titular: el % del mes.
     · CÓMO VA EL MES es el acumulado día a día: dice si vas a mejor o a peor.
       (Antes era "% por semana" y salía plana: con 11 días de mes no hay
       material para cinco semanas. Se midió y se cambió.)
     · El PERFIL POR DÍA dice DÓNDE se cae, que es lo accionable: un total
       global solo dice que te va mal.
   La fila al pie de la cuadrícula añade la cuarta lectura, la vertical:
   cuántos de los que tocaban cerraste cada día.

   DÓNDE VIVEN LOS DATOS: `localStorage['dash-habitos-v1']`, con la misma
   pareja rawGet/rawSet del resto del Dashboard. Dos cosas distintas dentro:
   `def` son los hábitos (los edita Adán desde la pantalla) y `marcas` es el
   registro vivo, indexado por fecha ISO local — no por número de día — para
   que cruzar de mes no desplace nada.
   ══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const LS = 'dash-habitos-v1';

  /* ── Iconos de trazo, uno por hábito ───────────────────────────────────
     Cada uno comprimido a UN solo atributo `d` (los subtrazos se encadenan
     con M). A 14px un emoji es una mancha; un trazo se lee y recolorea. */
  const ICO = {
    pesa:  'M6.5 8v8M17.5 8v8M3.5 10v4M20.5 10v4M6.5 12h11',
    onda:  'M2.5 8.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5' +
           'M2.5 14c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5' +
           'M2.5 19.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5',
    pasos: 'M8.5 4.5c1.6 0 2.6 1.2 2.6 3 0 2.4-1.3 3.6-1.3 5.4 0 1.1-.6 1.8-1.6 1.8s-1.8-.8-1.8-2c0-2 1-3.2 1-5.2 0-1.8.5-3 1.1-3Z' +
           'M15.5 10c1.5 0 2.4 1.1 2.4 2.8 0 2.2-1.2 3.4-1.2 5 0 1-.6 1.7-1.5 1.7s-1.7-.7-1.7-1.8c0-1.9.9-3 .9-4.8 0-1.7.5-2.9 1.1-2.9Z',
    habla: 'M20 4.5H4a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 16.5h3v4l4.5-4H20a1.5 1.5 0 0 0 1.5-1.5V6A1.5 1.5 0 0 0 20 4.5Z',
    chip:  'M7.5 7.5h9v9h-9zM4.5 4.5h15v15h-15z' +
           'M9.5 4.5v-2M14.5 4.5v-2M9.5 21.5v-2M14.5 21.5v-2M4.5 9.5h-2M4.5 14.5h-2M21.5 9.5h-2M21.5 14.5h-2',
    libro: 'M3.5 5.5A2 2 0 0 1 5.5 3.5H11v16H5.5a2 2 0 0 0-2 2V5.5Z' +
           'M20.5 5.5a2 2 0 0 0-2-2H13v16h5.5a2 2 0 0 1 2 2V5.5Z',
    loto:  'M12 20.5c-4.5 0-8-2.8-8-6 2.4 0 4.3.8 5.6 1.9' +
           'M12 20.5c4.5 0 8-2.8 8-6-2.4 0-4.3.8-5.6 1.9' +
           'M12 20.5c-2.5-2-3.8-4.6-3.8-7.2 0-3 1.4-5.6 3.8-7.8 2.4 2.2 3.8 4.8 3.8 7.8 0 2.6-1.3 5.2-3.8 7.2Z',
    luna:  'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z',
    nocar: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17M6 6l12 12',
    moneda:'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 1 0 0-17' +
           'M12 7.5v9M14.6 9.8c-.6-.7-1.5-1-2.6-1-1.5 0-2.5.7-2.5 1.8 0 2.6 5.2 1.2 5.2 3.8 0 1.1-1 1.9-2.7 1.9-1.2 0-2.1-.4-2.7-1.1',
    gota:  'M12 3.5c3.2 3.6 6 6.4 6 9.6a6 6 0 0 1-12 0c0-3.2 2.8-6 6-9.6Z',
    chispa:'M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9Z' +
           'M18.5 15.5l.7 2.2 2.3.8-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.8Z',
    sol:   'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8',
    codigo:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
    diana: 'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 11.5a.5.5 0 1 0 0 1 .5.5 0 1 0 0-1',
    pluma: 'M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4ZM13.5 6.5l3 3M4 20h6',
    punto: 'M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15'   // el de los hábitos nuevos
  };
  const ICO_NOMBRES = Object.keys(ICO);

  /* ── Los hábitos de arranque ──────────────────────────────────────────
     Salen del horario real de Adán (RUTINA_TASKS en datos-maestros.js, los 58
     bloques de la semana): la hora, el anclaje y los días son los de ahí.
     `hora` ordena la lista; 'todo el día' (vacío) va al final. `dow` son los
     días en que toca (0=domingo) o 'todos'. Es solo la semilla: se editan
     desde la propia pantalla. */
  const SEMILLA = [
    /* `flex:true`: toca de lunes a viernes, pero se puede marcar cualquier día.
       Adán rompe la rutina a veces y lo hace en fin de semana; ese extra suma. */
    { id:'app',    nombre:'Construir esta app',     ancla:'10 min antes de arrancar · y el sábado de 15:30 a 16:00', hora:'06:05', color:'#22d3ee', ico:'codigo', dow:[1,2,3,4,5], flex:true,
      pasos:[
        'Por la mañana, 10 min: abre el proyecto y anota UNA mejora concreta.',
        'El sábado, de {{horaApp}} a las 16:00: constrúyela, pruébala en el navegador y súbela a GitHub.',
        'Si no cabe en media hora, pártela: entre semana mandan la búsqueda de trabajo y el estudio para entrevistas.'
      ] },
    /* La búsqueda de trabajo y el estudio para entrevistas (Adán, 25-dic-2026: "arma un plan para rehacer mi rutina y poder
       encontrar trabajo, estudiar para entrevistas y trabajar de Didi"). Van en horario de oficina, entre los dos bloques de
       Didi; la ficha enseña los pasos de su bloque de la rutina (`rutina`). */
    { id:'busqueda', nombre:'5 solicitudes de trabajo', ancla:'Después del desayuno · en horario de oficina', hora:'10:15', color:'#00e0c0', ico:'diana', dow:[1,2,3,4,5], flex:true, rutina:'wd07' },
    { id:'entrev', nombre:'Estudio para entrevistas · 2 h', ancla:'Después de la búsqueda · un tema, un problema y una historia', hora:'12:00', color:'#3b82f6', ico:'chip', dow:[1,2,3,4,5], flex:true, rutina:'wd12c' },
    /* Sustituyó al CT-GenAI en el mismo hueco (Adán, 21-sep-2026: "quita lo de genAI y en su lugar pon hacer post en
       LinkedIn de Aeroresinas"), y desde el 21-oct-2026 son las dos empresas de su papá, en LinkedIn y en Facebook: "no
       dejes de lado lo de publicar en LinkedIn o FB acerca de la empresa de mi papá de reparar helicópteros y vender
       helicópteros a escala… si llega un cliente, nos ahorraremos mucho tiempo y ganaremos mucho dinero". Los posts salen
       listos de la app Posts; el plan de cada fase lo pide (`m1-4`). Lunes, miércoles y viernes, con `flex`. */
    { id:'linkedin', nombre:'Posts del negocio de tu papá', ancla:'Al cerrar la búsqueda de trabajo · 20 min', hora:'11:40', color:'#4ade80', ico:'pluma', dow:[1,3,5], flex:true,
      pasos:[
        'Abre Posts: trae listo el post de hoy de Aeroresinas —reparación de helicópteros— y el de Heliescala —helicópteros a escala—.',
        'Publica los dos en LinkedIn —en la página de cada empresa, y compártelos desde el perfil de tu papá— y su versión corta en Facebook.',
        'Cada uno cierra con el WhatsApp de su web: el cliente que llegue ya sabe dónde escribir.',
        'Contesta comentarios y mensajes ese mismo día. 20 min y fuera.'
      ] },
    { id:'ale',    nombre:'Clase de alemán',        ancla:'CENLEX · ESCA Santo Tomás, hasta las 18:00',  hora:'17:00', color:'#ffd93d', ico:'habla',  dow:[1,2,3,4,5],
      pasos:[
        'Del gimnasio sales a las 16:40 y manejas unos 20 min al CENLEX.',
        'Clase de 17:00 a 18:00 · vas por el Kapitel {{kapitelAleman}}.',
        'Lleva anotadas las 3 palabras que no te salieron en la clase anterior.',
        'A las 18:00, del CENLEX directo a Didi: es la hora pico de la tarde.'
      ] },
    /* `gym:true`: la ficha lee el día de GYM_RUTINA_DEFAULT que toca hoy (nombre y
       foco) en vez de copiarlo aquí. El detalle de cada ejercicio vive en Ejercicio. Toca los días
       con sesión de esa rutina —de lunes a sábado; el domingo es descanso—: el control 35 del
       verificador los compara. */
    { id:'gym',    nombre:'Gimnasio',               ancla:'Después de comer · el sábado a las 08:30',   hora:'15:00', color:'#ff8a3d', ico:'pesa',   dow:[1,2,3,4,5,6], gym:true,
      pasos:['Series, reps y peso de cada ejercicio: en Ejercicio, en la barra de arriba.'] },
    { id:'fase0',  nombre:'Plan Maestro · 30 min',  ancla:'La tarea de la fase que te toca',          hora:'22:00', color:'#8b5cf6', ico:'diana',  dow:[1,2,3,4,5], flex:true,
      pasos:[
        'Media hora en la tarea de la fase que te toca: la que el tablero del Plan Maestro marca con «Te toca» y Mi Día enseña al abrir el bloque.',
        'Lunes, miércoles y jueves, los primeros 15 minutos son del CT-GenAI: un objetivo del syllabus.',
        'Antes de empezar, decide qué vas a tener hecho al terminar. Una cosa, no tres.',
        'Sin Didi ni celular en este bloque: es el único hueco de trabajo profundo del día.'
      ] },
    /* `rutina` + `sec`: la ficha enseña las subtareas de ese bloque de RUTINA_TASKS,
       solo la sección indicada. Aquí, la lectura del cierre del día. */
    { id:'leer',   nombre:'Leer 10 páginas',        ancla:'En el cierre del día',                        hora:'22:45', color:'#b06eff', ico:'libro',  dow:'todos', rutina:'wd-cierre', sec:'Lectura',
      pasos:['10 páginas, unos 10 minutos: es la lectura del cierre del día, que dura 15.'] },
    { id:'piel',   nombre:'Rutina de la noche',     ancla:'Piel, minoxidil y suplementos',               hora:'22:30', color:'#fb7185', ico:'chispa', dow:'todos', rutina:'wd-pm' },
    { id:'sueno',  nombre:'Dormir 7 h',             ancla:'Luz fuera a las 23:00',                       hora:'23:00', color:'#818cf8', ico:'luna',   dow:'todos',
      pasos:[
        'Pantallas fuera a las {{horaRutinaNoche}}: la rutina de la noche va sin celular, y lo que queda hasta la luz fuera es para que se seque el minoxidil.',
        'Luz fuera a las {{horaDormir}}: son {{horasSueno}} hasta las {{horaDespertar}}, justo el mínimo. Cada media hora que te pases se nota al día siguiente.',
        'Celular fuera del cuarto: es lo que hace que despertar sin snooze funcione.'
      ] },
    /* `meta` parte el hábito en pasos: el agua se marca litro a litro y solo
       cuenta como cumplida al tercero. Sin hora: es de todo el día. */
    { id:'agua',   nombre:'Agua · 3 litros',        ancla:'Botella llena al salir',                      hora:'',      color:'#00b8d9', ico:'gota',   dow:'todos', meta:3,
      pasos:[
        'Litro 1: la botella llena al salir de casa, terminada antes de comer.',
        'Litro 2: después de comer, antes del gimnasio.',
        'Litro 3: en Didi por la tarde, con la botella en el auto.',
        'Marca un litro cada vez que termines la botella: tres toques y el día está.'
      ] },
    /* «Cero alcohol»: la cadena que no se rompe. Sostiene la meta de conducta del plan común (cero alcohol); su
       racha es el conteo de días limpios, que también lee Coach en Tus referentes. */
    { id:'alcohol', nombre:'Cero alcohol',          ancla:'Todo el día · si se antoja, agua mineral o té', hora:'', color:'#4ade80', ico:'loto', dow:'todos',
      pasos:[
        'Se marca al cerrar el día si no tomaste nada: ni una.',
        'Si se antoja: agua mineral con limón o un té, y cambia de lugar si hace falta.',
        'Si recaes, márcalo como fallado y anota qué lo disparó y qué cambias en el entorno. Mañana sigue la cadena.'
      ] }
  ];

  /* ── Migraciones ──────────────────────────────────────────────────────
     `S.mig` guarda la última aplicada. Cada una corre una sola vez y en orden.
     La regla de todas: lo que Adán editó a mano manda. Un hábito se considera
     "suyo" si su nombre o su anclaje no son los que le puso la semilla anterior
     — entonces se le añade solo lo nuevo (la hora) y no se le toca nada más. */
  const MIG = 15;
  const RETIRADOS = { 2: ['azucar', 'gasto'], 3: ['pasos'], 4: ['snooze', 'diario'], 5: ['nata'], 7: ['genai', 'medi'] };
  /* Los días que traía la semilla anterior. La migración 11 le devuelve el miércoles al Gimnasio:
     era natación, y desde el 10-oct-2026 son intervalos en el gym (Adán, 15-oct-2026: "aparece que no
     puedo modificar los miércoles, pero los miércoles sí voy al gym, solo que ya no hago natación"). Si
     Adán cambió los días a mano, no se tocan. */
  const DOW_PREVIOS = { gym: [[1, 2, 4, 5, 6]] };
  /* Lo que decía la semilla anterior de cada hábito, para saber si Adán lo tocó */
  const PREVIO = {
    gym:   [['Gimnasio', '19:00 · después de comer'], ['Gimnasio', 'Tras el CENLEX · el sábado a las 07:35']],  /* migración 15: sin ALTEN, a las 15:00 */
    nata:  [['Natación', 'Miércoles, 20:00'], ['Natación', 'Alberca del Fitsi Buenavista']],
    app:   [['Construir esta app', '10 min antes de arrancar · y de 23:30 a 00:00'], ['Construir esta app', '10 min antes de arrancar · y de 22:30 a 23:00'],
            ['Construir esta app', '10 min antes de arrancar · y de 22:35 a 23:05 lun, mié y vie']],
    fase0: [['Fase 0 · 1h15', 'Negocio de tu papá o plantilla GBM'], ['Plan Maestro · 1h15', 'Primer ingreso real: negocio de tu papá o plantilla GBM'],
            ['Plan Maestro · 1h15', 'La tarea de la fase que toca esta semana'], ['Plan Maestro · 1 h', 'La tarea de la fase que te toca'],
            ['Plan Maestro · 30 min', 'La tarea de la fase que te toca']],
    ale:   [['Alemán · 15 min', 'Antes del café'], ['Clase de alemán', 'CENLEX · ESCA Santo Tomás, hasta las 18:00']],
    linkedin: [['Post de Aeroresinas en LinkedIn', 'Al llegar a ALTEN, antes del correo · 20 min'], ['Posts del negocio de tu papá', 'Al llegar a ALTEN, antes del correo · 20 min']],
    leer:  [['Leer 10 páginas', 'Al acostarme'], ['Leer 10 páginas', 'En el cierre del día']],
    sueno: [['Dormir 7 h', 'Luz fuera a las 23:40'], ['Dormir 7 h', 'Apagar pantallas al cerrar la app']],
    agua:  [['Agua · 3 litros', 'Botella llena al salir'], ['3 litros de agua', 'Botella llena al salir']],
    piel:  [['Skincare noche', 'Después de la ducha'], ['Rutina de la noche', 'Piel, minoxidil y suplementos']]
  };
  /* Los pasos que traía la semilla anterior. La migración 9 (las fases del Plan Maestro se
     redefinieron el 3 oct 2026) cambia los de `fase0`, que mandaban a la plantilla GBM: solo
     si siguen tal cual — si Adán los editó, mandan los suyos. */
  const PASOS_PREVIOS = {
    /* Migración 12 (2026-10-21): el post de Aeroresinas pasa a los posts de las dos empresas de su papá, en LinkedIn y
       Facebook. El nombre lo cambia PREVIO (si sigue el de antes); estos son los pasos de antes. */
    linkedin: ['Un tema por post: uno de los 14 trabajos de aeroresinas.html, una foto de antes/después o un dato del proceso (material, horas, técnica).',
               'Foto real + tres líneas: qué se hizo, en qué aeronave (sin nombrar al cliente) y qué problema resolvió.',
               'Cierra con una puerta: el WhatsApp o el correo de Aeroresinas, o la pregunta que abre conversación.',
               'Publica desde la página de empresa y comparte desde el perfil de tu papá; responde los comentarios ese mismo día. 20 min y fuera.'],
    fase0: [['1h15 de avance en la prioridad activa: el negocio de tu papá o la plantilla GBM.',
             'Antes de empezar, decide qué vas a tener hecho a las 21:15. Una cosa, no tres.',
             'Sin Didi ni celular en este bloque: es el único hueco de trabajo profundo del día.'],
            /* Migración 13 (2026-10-27): el gimnasio pasa a hora y media y el Plan Maestro a una hora. */
            ['1h15 de avance en la tarea de la fase que toca esta semana: la marca el tablero del Plan Maestro.',
             'Antes de empezar, decide qué vas a tener hecho a las 21:15. Una cosa, no tres.',
             'Sin Didi ni celular en este bloque: es el único hueco de trabajo profundo del día.'],
            /* Migración 14 (2026-10-27): Didi pasa a una hora y el Plan Maestro a media. */
            ['Una hora en la tarea de la fase que te toca: la que el tablero del Plan Maestro marca con «Te toca» y Mi Día enseña al abrir el bloque.',
             'Lunes, miércoles y jueves, la primera media hora es del CT-GenAI: un objetivo del syllabus.',
             'Antes de empezar, decide qué vas a tener hecho al terminar la hora. Una cosa, no tres.',
             'Sin Didi ni celular en este bloque: es el único hueco de trabajo profundo del día.']],
    ale:   [['Sales de ALTEN a las 16:40 y manejas unos 20 min al CENLEX.',
             'Clase de 17:00 a 18:00 · vas por el Kapitel {{kapitelAleman}}.',
             'Lleva anotadas las 3 palabras que no te salieron en la clase anterior.',
             'A las 18:00, del CENLEX al gimnasio: unos 15 min.'],
            /* Migración 15 (2026-12-25): sin ALTEN, del gimnasio al CENLEX y de ahí a Didi. */
            ['Sales de ALTEN a las 16:40 y manejas unos 20 min al CENLEX.',
             'Clase de 17:00 a 18:00 · vas por el Kapitel {{kapitelAleman}}.',
             'Lleva anotadas las 3 palabras que no te salieron en la clase anterior.',
             'A las 18:00, del CENLEX al gimnasio: unos 35 min.']],
    leer:  [['10 páginas es el mínimo para marcarlo; el bloque completo son 30 min.']],
    /* Migración 10 (2026-10-13): la noche se reordenó para dormir 7 h. */
    app:   [['Por la mañana, 10 min: abre el proyecto y anota UNA mejora concreta para hoy.',
             'De 23:30 a 00:00: constrúyela, pruébala en el navegador y súbela a GitHub.',
             'Si no cabe en 30 min, pártela. Lo que suba hoy tiene que funcionar.'],
            /* Migración 15 (2026-12-25): la app pasa al sábado. */
            ['Por la mañana, 10 min: abre el proyecto y anota UNA mejora concreta para hoy.',
             'De {{horaApp}} a {{horaRutinaNoche}}: constrúyela, pruébala en el navegador y súbela a GitHub. Es la última pantalla del día.',
             'Si no cabe en 30 min, pártela. Lo que suba hoy tiene que funcionar; lo demás espera a mañana, no al sueño.']],
    agua:  [['Litro 1: la botella llena al salir de casa, terminada antes de comer.',
             'Litro 2: en ALTEN por la tarde, antes de salir al CENLEX.',
             'Litro 3: entre el gimnasio y la cena.',
             'Marca un litro cada vez que termines la botella: tres toques y el día está.']],
    sueno: [['Apaga pantallas en cuanto cierres la app: entre 00:00 y 01:00.',
             'Son 5h40 a 6h40 de sueño hasta las 06:40. Cada media hora que te pases se nota al día siguiente.',
             'Celular fuera del cuarto: es lo que hace que despertar sin snooze funcione.'],
            ['Pantallas fuera a las {{horaRutinaNoche}}, al cerrar la app: la rutina de la noche y la meditación van sin celular.',
             'Luz fuera a las {{horaDormir}}: son {{horasSueno}} hasta las {{horaDespertar}}, justo el mínimo. Cada media hora que te pases se nota al día siguiente.',
             'Celular fuera del cuarto: es lo que hace que despertar sin snooze funcione.']]
  };
  /* Un hábito puede traer una versión de pasos o varias ([[...], [...]]): cualquiera de ellas, intacta, toma la nueva. */
  const pasosPrevios = function (id) {
    const p = PASOS_PREVIOS[id];
    return !p ? [] : Array.isArray(p[0]) ? p : [p];
  };
  /* La hora que traía la semilla anterior: si sigue en esa, toma la nueva; si Adán la movió, manda la suya. */
  const HORAS_PREVIAS = { sueno: ['23:59', '23:40'], piel: ['22:30', '23:00', '23:05'], gym: ['18:15', '18:35'], fase0: ['20:00', '20:50', '21:20'], leer: ['21:45', '22:20'],
    app: ['06:43'], linkedin: ['08:30'] };   /* las de la migración 15: la rutina sin ALTEN */
  const intacto = function (h) {
    const p = PREVIO[h.id];
    if (!p) return false;
    return p.some(function (v) { return h.nombre === v[0] && h.ancla === v[1]; });
  };
  const semillaDe = function (id) {
    return SEMILLA.filter(function (x) { return x.id === id; })[0];
  };

  const PALETA = ['#ff8a3d','#00e0c0','#ffd93d','#b06eff','#00e87a','#3b82f6',
                  '#00b8d9','#f472b6','#ff5c5c','#8b5cf6','#4ade80','#22d3ee','#818cf8','#fb7185','#fb923c'];
  const DOW_N = ['D','L','M','M','J','V','S'];
  const DOW_LARGO = ['domingos','lunes','martes','miércoles','jueves','viernes','sábados'];
  const DOW_3 = ['DOM','LUN','MAR','MIÉ','JUE','VIE','SÁB'];
  /* Las gráficas por día van de lunes a domingo, que es como Adán piensa la
     semana; getDay() sigue dando domingo = 0, de ahí este orden. */
  const DOW_ORDEN = [1, 2, 3, 4, 5, 6, 0];
  const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio',
                 'agosto','septiembre','octubre','noviembre','diciembre'];

  /* ── Frases para formar hábitos ───────────────────────────────────────
     Una por día, elegida por la fecha (no al azar: la misma todo el día). Solo
     autores comprobables; las que no llevan nombre son de la casa. */
  const FRASES = [
    ['No subes al nivel de tus metas. Caes al nivel de tus sistemas.', 'James Clear, Hábitos atómicos'],
    ['Cada acción que tomas es un voto por el tipo de persona en que quieres convertirte.', 'James Clear'],
    ['Los hábitos son el interés compuesto de la superación personal.', 'James Clear'],
    ['Somos lo que hacemos repetidamente. La excelencia, entonces, no es un acto sino un hábito.', 'Will Durant, sobre Aristóteles'],
    ['Primero hacemos nuestros hábitos, y luego nuestros hábitos nos hacen a nosotros.', 'John Dryden'],
    ['La motivación es lo que te pone en marcha. El hábito es lo que te mantiene.', 'Jim Ryun'],
    ['No rompas la cadena.', 'Jerry Seinfeld'],
    ['Nunca falles dos veces seguidas. Un fallo es un accidente; dos es el principio de un hábito nuevo.', 'James Clear'],
    ['Hazlo tan fácil que no puedas decir que no.', 'James Clear, la regla de los dos minutos'],
    ['Un uno por ciento mejor cada día es treinta y siete veces mejor en un año.', 'James Clear'],
    ['La motivación te va a fallar la mayoría de los días. Exígete el hábito, no la motivación.', ''],
    ['El día que no tienes ganas es el único que cuenta de verdad.', ''],
    ['No se trata de hacerlo perfecto. Se trata de no dejar el hueco.', ''],
    ['La racha no es el premio. El premio es en quién te conviertes mientras la sostienes.', ''],
    ['Cinco minutos hoy valen más que una hora que nunca llega.', ''],
    ['Le exiges rigor a un sistema en el trabajo. Exígeselo a tus hábitos.', '']
  ];
  function fraseDelDia() {
    const d = new Date();
    const inicio = new Date(d.getFullYear(), 0, 0);
    const dia = Math.floor((d - inicio) / 86400000);
    return FRASES[dia % FRASES.length];
  }

  /* ── Estado ───────────────────────────────────────────────────────────── */
  let S = null;            // { def:[], marcas:{}, desde:'YYYY-MM-DD', mig:n }
  let mesVisto = null;
  let fichaId = null;

  /* ── Lo que llega del repositorio (habitos-sync.js) ─────────────────────────────────────────
     Adán, 19-oct-2026: "yo los actualizaré desde mi pc… pero quiero que se reflejen las
     actualizaciones en mis otros dispositivos". Cada commit en la PC copia las marcas de su Chrome a
     `habitos-sync.js` (el hook de pre-commit, `habitos-exportar.js`), y la página publicada lo trae
     como `window.HABITOS_SYNC = {exportado, datos}`. `exportado` es la última vez que se tocó algo en
     la PC; aquí `editado` es la última vez que se tocó algo en este dispositivo y `sincAl`, la
     exportación que ya se trajo. Se trae una sola vez y solo si es más nueva que lo último que se tocó
     aquí: así la PC no se vuelve a importar a sí misma ni resucita una marca que acaba de quitar. En un
     dispositivo sin hábitos, o si desde la última vez aquí no se tocó nada, se copia tal cual —el iPad
     queda igual a la PC, también lo que se desmarcó—; si se tocó algo, se funde como el código de
     «Sincronizar» y ninguna marca se pierde. */
  let porFundir = null;
  function delRepo(g) {
    const X = window.HABITOS_SYNC, d = X && X.datos;
    if (!d || !X.exportado || !Array.isArray(d.def) || !d.def.length || !d.marcas || typeof d.marcas !== 'object') return g;
    const loc = g || {};
    if (X.exportado <= (loc.sincAl || '') || (loc.editado && X.exportado <= loc.editado)) return g;
    const fresco = !Array.isArray(loc.def) || !loc.def.length;
    const sinTocar = !!loc.sincAl && (!loc.editado || loc.editado <= loc.sincAl);
    if (fresco || sinTocar)
      return { def: d.def, marcas: d.marcas, desde: d.desde || loc.desde, mig: d.mig || loc.mig, editado: loc.editado, sincAl: X.exportado, repo: true };
    porFundir = d;
    return Object.assign({}, loc, { sincAl: X.exportado, repo: true });
  }
  // Lo último que se tocó en este dispositivo: decide si lo que llega del repositorio es más nuevo.
  function tocado() { S.editado = new Date().toISOString(); }

  function cargar() {
    const g = delRepo((typeof rawGet === 'function')
      ? rawGet(LS, null)
      : (function () { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } })());

    let nuevo = false;
    if (g && g.def && g.def.length) {
      S = g;
      if (!S.marcas) S.marcas = {};
      /* La bandera vieja `retirado` equivale a la migración 2 */
      if (!S.mig) S.mig = S.retirado ? 2 : 1;

      for (let m = S.mig + 1; m <= MIG; m++) {
        /* 1) Los retirados salen de la lista y de su historial */
        const fuera = RETIRADOS[m] || [];
        if (fuera.length) {
          S.def = S.def.filter(function (h) { return fuera.indexOf(h.id) < 0; });
          Object.keys(S.marcas).forEach(function (f) {
            fuera.forEach(function (id) { delete S.marcas[f][id]; });
            if (!Object.keys(S.marcas[f]).length) delete S.marcas[f];
          });
        }
        /* 2) Los que siguen: si Adán no los tocó, toman la semilla nueva entera;
              si los tocó, solo reciben lo que no tenían (hora, icono, meta). */
        S.def.forEach(function (h) {
          const sem = semillaDe(h.id);
          if (!sem) { if (!h.ico || !ICO[h.ico]) h.ico = 'punto'; return; }
          if (intacto(h)) {
            h.nombre = sem.nombre; h.ancla = sem.ancla; h.dow = sem.dow;
            h.color = sem.color; h.ico = sem.ico;
          } else if (DOW_PREVIOS[h.id] && DOW_PREVIOS[h.id].some(function (d) { return JSON.stringify(d) === JSON.stringify(h.dow); })) {
            h.dow = sem.dow.slice();
          }
          if (h.hora === undefined) h.hora = sem.hora;
          else if (HORAS_PREVIAS[h.id] && HORAS_PREVIAS[h.id].indexOf(h.hora) !== -1) h.hora = sem.hora;
          if (h.pasos === undefined && sem.pasos) h.pasos = sem.pasos.slice();
          else if (sem.pasos && pasosPrevios(h.id).some(function (p) { return JSON.stringify(h.pasos) === JSON.stringify(p); })) h.pasos = sem.pasos.slice();
          if (h.rutina === undefined && sem.rutina) { h.rutina = sem.rutina; if (sem.sec) h.sec = sem.sec; }
          if (h.gym === undefined && sem.gym) h.gym = true;
          if (h.flex === undefined && sem.flex) h.flex = true;
          if (!h.ico || !ICO[h.ico]) h.ico = sem.ico;
          if (sem.meta && !h.meta) h.meta = sem.meta;
        });
        /* 3) Los nuevos de la semilla entran con su arranque en hoy */
        SEMILLA.forEach(function (sem) {
          if (S.def.some(function (h) { return h.id === sem.id; })) return;
          S.def.push(Object.assign({}, sem, { desde: hoyISO() }));
        });
        S.mig = m;
        nuevo = true;
      }
      delete S.retirado;
    } else {
      /* Sin lista de hábitos, pero `marcas` y `desde` se conservan: pueden venir
         de una versión anterior o de una restauración a medias, y son historial
         real. Reemplazar el objeto entero los borraría sin avisar. */
      S = {
        def: SEMILLA.map(function (h) { return Object.assign({}, h); }),
        marcas: (g && g.marcas) || {},
        desde: g && g.desde,
        mig: MIG
      };
      /* Ese historial puede traer marcas de hábitos ya retirados: como aquí no
         corren las migraciones, se limpian de una vez. */
      const todosFuera = Object.keys(RETIRADOS).reduce(function (a, k) { return a.concat(RETIRADOS[k]); }, []);
      Object.keys(S.marcas).forEach(function (f) {
        todosFuera.forEach(function (id) { delete S.marcas[f][id]; });
        if (!Object.keys(S.marcas[f]).length) delete S.marcas[f];
      });
      nuevo = true;
    }
    if (!S.marcas) S.marcas = {};

    /* EL ARRANQUE EN FRÍO. Sin esta fecha, el primer día que se abre la pestaña
       el mes entero sale pintado de rojo: días en que "tocaba y no se marcó"
       porque no existía el registro. Un hábito no puede fallar antes de
       existir, así que nada anterior a `desde` cuenta. Se persiste en el acto
       y no al primer toggle: si se abre hoy, no se marca nada y se vuelve en
       una semana, el arranque tiene que seguir siendo hoy. */
    if (!S.desde) { S.desde = hoyISO(); nuevo = true; }
    if (g && g.repo) { delete S.repo; if (!S.sincAl) S.sincAl = g.sincAl; nuevo = true; }
    if (nuevo) guardar();
    if (porFundir) { const d = porFundir; porFundir = null; fundir({ v: 1, def: d.def, marcas: d.marcas, desde: d.desde }); }
    return S;
  }

  /* La lista en el orden en que se vive el día. Los sin hora (el agua) al final.
     Se ordena una copia: el orden guardado es el de creación y no se toca. */
  function ordenados() {
    return S.def.slice().sort(function (a, b) {
      const ha = a.hora || '99:99', hb = b.hora || '99:99';
      return ha < hb ? -1 : (ha > hb ? 1 : 0);
    });
  }

  function guardar() {
    if (typeof rawSet === 'function') rawSet(LS, S);
    else { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }
  }

  /* ── Fechas ───────────────────────────────────────────────────────────
     Todo se indexa por 'YYYY-MM-DD' en hora local. Nada de toISOString(),
     que convierte a UTC y en México adelanta el día a partir de las 18:00. */
  function iso(d) {
    return d.getFullYear() + '-' +
           String(d.getMonth() + 1).padStart(2, '0') + '-' +
           String(d.getDate()).padStart(2, '0');
  }
  function hoyISO() { return iso(new Date()); }
  function desdeISO(s) { const p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function sumaDias(d, n) { const x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }

  /* ── El corazón: en qué estado está un hábito un día dado ──────────────
     'off'   no tocaba ese día de la semana   → neutro
     'pre'   aún no llevabas el hábito        → neutro
     'fut'   todavía no ha llegado
     'hoy'   toca hoy y sigue sin marcar      → aún NO es un fallo
     'hoyok' toca hoy y ya está marcado
     'ok'    día pasado cumplido
     'no'    día pasado en que tocaba y no se hizo                        */
  function toca(h, fecha) {
    if (h.dow === 'todos') return true;
    return h.dow.indexOf(desdeISO(fecha).getDay()) >= 0;
  }
  /* Un hábito puede pedir varios pasos (el agua, tres litros). `valor` es
     cuántos llevas ese día y `marcado` solo es cierto al llegar a la meta.
     Lo guardado sigue siendo un número, así que el historial viejo (1) se lee
     igual en un hábito de un solo paso. */
  function meta(h) { return h.meta > 1 ? h.meta : 1; }
  function valor(h, fecha) {
    const v = S.marcas[fecha] && S.marcas[fecha][h.id];
    return typeof v === 'number' ? v : (v ? 1 : 0);
  }
  function marcado(h, fecha) { return valor(h, fecha) >= meta(h); }
  function estado(h, fecha) {
    if (!toca(h, fecha)) {
      /* Flexible y marcado un día que no tocaba: es un extra y cuenta como
         hecho. Sin marcar, sigue siendo neutro — nunca un fallo. */
      if (h.flex && marcado(h, fecha)) return fecha === hoyISO() ? 'hoyok' : 'ok';
      return 'off';
    }
    const arranque = h.desde || S.desde;
    /* Antes del arranque no hay fallos (no existía el registro), pero si Adán
       marca un día de esos a posteriori, cuenta: es historial que él recuerda. */
    if (arranque && fecha < arranque) return marcado(h, fecha) ? 'ok' : 'pre';
    const hoy = hoyISO();
    if (fecha > hoy) return 'fut';
    if (fecha === hoy) return marcado(h, fecha) ? 'hoyok' : 'hoy';
    return marcado(h, fecha) ? 'ok' : 'no';
  }
  /* 'pre' y 'off' son lo mismo para todo el mundo: neutros. Ni suman, ni
     restan, ni rompen una racha. Se separan porque significan cosas distintas
     ("aún no lo llevabas" contra "ese día no tocaba"). */
  function neutro(e) { return e === 'off' || e === 'pre'; }
  /* Qué celdas responden al clic: las de días que cuentan (hechas, falladas,
     hoy), las anteriores al arranque (marcarlas cuenta), y en un flexible
     también las de días que no tocan. El futuro nunca, y "no toca" en un
     rígido tampoco: guardaría una marca que estado() nunca miraría. */
  function tocable(h, e) {
    return e === 'ok' || e === 'no' || e === 'hoy' || e === 'hoyok' || e === 'pre' || (e === 'off' && !!h.flex);
  }
  function cuenta(e) { return e === 'ok' || e === 'no' || e === 'hoyok'; }
  function logrado(e) { return e === 'ok' || e === 'hoyok'; }

  function racha(h) {
    let n = 0, d = new Date();
    for (let i = 0; i < 400; i++) {
      const e = estado(h, iso(d));
      if (neutro(e)) { d = sumaDias(d, -1); continue; }
      if (logrado(e)) n++;
      else if (e === 'hoy') { d = sumaDias(d, -1); continue; }
      else break;
      d = sumaDias(d, -1);
    }
    return n;
  }

  function record(h) {
    const fechas = Object.keys(S.marcas).sort();
    if (!fechas.length) return 0;
    let mejor = 0, run = 0;
    let d = desdeISO(fechas[0]);
    const fin = new Date();
    while (d <= fin) {
      const e = estado(h, iso(d));
      if (logrado(e)) { run++; if (run > mejor) mejor = run; }
      else if (neutro(e) || e === 'hoy' || e === 'fut') { /* no corta */ }
      else run = 0;
      d = sumaDias(d, 1);
    }
    return mejor;
  }

  function enRiesgo() {
    const ayer = iso(sumaDias(new Date(), -1)), hoy = hoyISO();
    return S.def.filter(function (h) {
      return estado(h, ayer) === 'no' && toca(h, hoy) && !marcado(h, hoy);
    });
  }
  function delDia(fecha) { return ordenados().filter(function (h) { return toca(h, fecha); }); }

  function toggle(id, fecha) {
    if (fecha > hoyISO()) return;
    const h = S.def.filter(function (x) { return x.id === id; })[0];
    if (!h) return;
    if (!tocable(h, estado(h, fecha))) return;   // ni futuro, ni pre-arranque, ni 'no toca' en un rígido
    /* Con meta > 1 cada toque suma un paso; al completar, el siguiente vuelve
       a cero. Con meta 1 es el interruptor de siempre. */
    const m = meta(h), v = valor(h, fecha);
    const n = v >= m ? 0 : v + 1;
    if (!S.marcas[fecha]) S.marcas[fecha] = {};
    if (n === 0) delete S.marcas[fecha][id];
    else S.marcas[fecha][id] = n;
    if (!Object.keys(S.marcas[fecha]).length) delete S.marcas[fecha];
    tocado();
    guardar();
    pintar();
    if (fichaId) pintarFicha();
  }

  function diasDelMes(base) {
    const y = base.getFullYear(), m = base.getMonth();
    const n = new Date(y, m + 1, 0).getDate(), out = [];
    for (let i = 1; i <= n; i++) out.push(iso(new Date(y, m, i)));
    return out;
  }

  function statsMes(base) {
    const dias = diasDelMes(base), hoy = hoyISO();
    let ok = 0, tot = 0, redondos = 0;
    dias.forEach(function (f) {
      if (f > hoy) return;
      let todo = true, alguno = false;
      S.def.forEach(function (h) {
        const e = estado(h, f);
        if (neutro(e) || e === 'fut') return;
        if (e === 'hoy') { todo = false; return; }
        tot++; alguno = true;
        if (logrado(e)) ok++; else todo = false;
      });
      if (alguno && todo) redondos++;
    });
    return { ok: ok, tot: tot, pct: tot ? Math.round(ok / tot * 100) : 0, redondos: redondos };
  }

  /* ── El cierre de un mes ───────────────────────────────────────────────
     Adán, 1-nov-2026: "lo de mis hábitos debes poner estadísticas, por ejemplo ya acabé octubre y no me dice
     nada de estadísticas finales de eso y como un resumen de cómo puedo mejorar". `resumenMes('2026-10')` da,
     de cada hábito, los días hechos de los que tocaban (los extras de un flexible suman; hoy sin marcar
     todavía no cuenta), su racha más larga del mes, los días que se cayó, cuántas veces falló dos veces
     seguidas y cómo le fue por día de la semana; del mes, el total, los días redondos, cada semana y el mes
     anterior para comparar. `consejosMes` lo convierte en qué hacer el mes que entra, siempre con el dato
     que lo justifica. Lo usan el cierre (HB.cierre) y, por HB.resumen, el mes y la auditoría del Plan Maestro. */
  const DOW_C = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const ymDe = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const baseDe = function (ym) { const p = ym.split('-').map(Number); return new Date(p[0], p[1] - 1, 1); };
  const pctDe = function (ok, tot) { return tot ? Math.round(ok / tot * 100) : null; };
  function resumenMes(ym, sinAnterior) {
    if (!S) cargar();
    const base = baseDe(ym), dias = diasDelMes(base);
    const H = S.def.map(function (h) {
      let ok = 0, tot = 0, run = 0, best = 0, dobles = 0, cayoAntes = false;
      const fallos = [], dow = [0, 0, 0, 0, 0, 0, 0].map(function () { return { ok: 0, tot: 0 }; });
      dias.forEach(function (f) {
        const e = estado(h, f);
        if (neutro(e) || e === 'fut' || e === 'hoy') return;
        const w = desdeISO(f).getDay();
        tot++; dow[w].tot++;
        if (logrado(e)) { ok++; dow[w].ok++; run++; if (run > best) best = run; cayoAntes = false; }
        else { run = 0; fallos.push(f); if (cayoAntes) dobles++; cayoAntes = true; }
      });
      return { id: h.id, nombre: h.nombre, color: h.color, ico: h.ico, ancla: h.ancla || '', hora: h.hora || '',
               ok: ok, tot: tot, pct: pctDe(ok, tot), rachaMax: best, fallos: fallos, dobles: dobles, dow: dow };
    });
    let ok = 0, tot = 0, redondos = 0;
    H.forEach(function (x) { ok += x.ok; tot += x.tot; });
    const semanas = [];
    dias.forEach(function (f, i) {
      const k = Math.floor(i / 7);
      if (!semanas[k]) semanas[k] = { desde: f, hasta: f, ok: 0, tot: 0 };
      semanas[k].hasta = f;
      let todo = true, alguno = false;
      S.def.forEach(function (h) {
        const e = estado(h, f);
        if (neutro(e) || e === 'fut' || e === 'hoy') return;
        alguno = true; semanas[k].tot++;
        if (logrado(e)) semanas[k].ok++; else todo = false;
      });
      if (alguno && todo) redondos++;
    });
    semanas.forEach(function (w) { w.pct = pctDe(w.ok, w.tot); });
    const dow = [0, 0, 0, 0, 0, 0, 0].map(function (z, w) {
      let o = 0, t = 0; H.forEach(function (x) { o += x.dow[w].ok; t += x.dow[w].tot; });
      return { w: w, ok: o, tot: t, pct: pctDe(o, t) };
    });
    const antYm = ymDe(new Date(base.getFullYear(), base.getMonth() - 1, 1));
    const ant = sinAnterior ? null : resumenMes(antYm, true);
    const mejorRacha = H.reduce(function (a, x) { return x.rachaMax > a.rachaMax ? x : a; }, { rachaMax: 0, nombre: '' });
    return { ym: ym, nombre: MESES[base.getMonth()], anio: base.getFullYear(), cerrado: ym < ymDe(new Date()),
             habitos: H, ok: ok, tot: tot, pct: pctDe(ok, tot), redondos: redondos, semanas: semanas, dow: dow,
             mejorRacha: mejorRacha, ant: ant && ant.tot ? ant : null };
  }
  const corto = function (f) { const d = desdeISO(f); return DOW_C[d.getDay()] + ' ' + d.getDate(); };
  const yLista = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; };
  const esAlcohol = function (x) { return x.id === 'alcohol' || /alcohol/i.test(x.nombre); };
  // Qué hacer el mes que entra: cada consejo sale de un dato del mes, en este orden de peso.
  function consejosMes(R) {
    const out = [], usados = {};
    const conDatos = R.habitos.filter(function (x) { return x.tot >= 5; });
    // 1. El alcohol, primero: es la conducta que sostiene a todo lo demás.
    const al = conDatos.filter(esAlcohol)[0];
    if (al) {
      usados[al.id] = 1;
      if (!al.fallos.length) out.push({ tono: 'g', t: 'Cero alcohol: el mes completo', d: al.tot + ' de ' + al.tot + ' días. Lo que hiciste este mes es la plantilla del siguiente.' });
      else {
        const n = al.fallos.length, finde = al.fallos.filter(function (f) { const w = desdeISO(f).getDay(); return w === 5 || w === 6 || w === 0; }).length;
        out.push({ tono: al.pct >= 90 ? 'w' : 'r', t: 'Cero alcohol: ' + al.ok + ' de ' + al.tot + ' días',
          d: 'Se rompió ' + (n === 1 ? 'una vez' : n + ' veces') + ': ' + yLista(al.fallos.map(corto)) + '. ' +
             (finde * 2 >= n ? finde + ' de ' + n + ' en viernes, sábado o domingo: el fin de semana es donde se decide. Antes de salir, decide qué vas a pedir y a qué hora te vas.'
                             : 'No hay un día fijo: piensa qué pasó cada vez —con quién estabas, a qué hora— y ten la respuesta lista antes de la próxima.') +
             ' Tu racha más larga del mes: ' + al.rachaMax + ' días.' });
      }
    }
    // 2. Lo que no se marcó nunca: o no se hizo o no se anota.
    conDatos.filter(function (x) { return !x.ok && !usados[x.id]; }).slice(0, 2).forEach(function (x) {
      usados[x.id] = 1;
      out.push({ tono: 'r', t: x.nombre + ': 0 de ' + x.tot,
        d: 'No se marcó ni un día: o no lo hiciste o no lo anotas. Si lo haces, márcalo al terminar; si no, su ancla' +
           (x.ancla ? ' («' + esc(x.ancla) + '»)' : '') + ' no está funcionando: pégalo justo después de algo que ya haces sin falta.' });
    });
    // 3. El más bajo de los que sí se hacen: dónde se cae.
    const bajo = conDatos.filter(function (x) { return x.ok && x.pct < 80 && !usados[x.id]; }).sort(function (a, b) { return a.pct - b.pct; })[0];
    if (bajo) {
      usados[bajo.id] = 1;
      const porDia = [0, 0, 0, 0, 0, 0, 0]; bajo.fallos.forEach(function (f) { porDia[desdeISO(f).getDay()]++; });
      const max = Math.max.apply(null, porDia), peores = DOW_ORDEN.filter(function (w) { return max >= 2 && porDia[w] === max; });
      const finde = peores.length && peores.every(function (w) { return w === 6 || w === 0; });
      out.push({ tono: 'w', t: bajo.nombre + ': ' + bajo.pct + ' %, ' + bajo.ok + ' de ' + bajo.tot,
        d: (peores.length ? 'Los ' + yLista(peores.map(function (w) { return DOW_LARGO[w]; })) + ' se te cae: ' + (max * peores.length) + ' de sus ' + bajo.fallos.length + ' fallos. ' : 'Los fallos van repartidos en la semana. ') +
           (finde ? 'El fin de semana no tiene la rutina de entre semana: ponle una hora fija ese día.'
                  : 'Ese día algo le gana: muévelo antes de eso o haz la versión mínima —la mitad, pero hecha— para no romper la cadena.') });
    }
    // 4. Nunca dos veces seguidas.
    const dos = conDatos.filter(function (x) { return x.ok && x.dobles >= 2 && !usados[x.id]; }).sort(function (a, b) { return b.dobles - a.dobles; })[0];
    if (dos) {
      usados[dos.id] = 1;
      out.push({ tono: 'w', t: 'Nunca falles dos veces seguidas',
        d: dos.nombre + ' se cayó dos días seguidos ' + dos.dobles + ' veces. El primer fallo es un accidente; el segundo es el principio de dejarlo: el día después de fallar, hazlo aunque sea en su versión mínima.' });
    }
    // 5. Lo que funcionó: la mejor subida contra el mes anterior, o lo que ya es automático.
    if (R.ant) {
      const sube = conDatos.map(function (x) {
        const a = R.ant.habitos.filter(function (y) { return y.id === x.id; })[0];
        return a && a.tot >= 5 ? { x: x, a: a, d: x.pct - a.pct } : null;
      }).filter(function (z) { return z && z.d >= 15; }).sort(function (a, b) { return b.d - a.d; })[0];
      if (sube) out.push({ tono: 'g', t: sube.x.nombre + ': de ' + sube.a.pct + ' % a ' + sube.x.pct + ' %',
        d: 'Lo que cambiaste funciona' + (sube.x.ancla ? ' —«' + esc(sube.x.ancla) + '»—' : '') + ': una señal fija, siempre a la misma hora. Copia esa fórmula en el que más te cuesta.' });
    } else {
      const top = conDatos.filter(function (x) { return x.pct >= 90; }).sort(function (a, b) { return b.pct - a.pct; })[0];
      if (top) out.push({ tono: 'g', t: top.nombre + ': ' + top.pct + ' %', d: 'Ya es automático. Lo que lo sostiene' + (top.ancla ? ' —«' + esc(top.ancla) + '»—' : '') + ' es el modelo para los demás.' });
    }
    // 6. Cómo terminó el mes: la primera semana completa contra la última.
    const sem = R.semanas.filter(function (w) { return w.tot >= 10; });
    if (sem.length >= 3) {
      const a = sem[0], b = sem[sem.length - 1], dlt = b.pct - a.pct;
      if (dlt <= -15) out.push({ tono: 'w', t: 'Se fue apagando', d: 'La primera semana cerraste el ' + a.pct + ' % y la última el ' + b.pct + ' %. Al arrancar el mes que entra, repasa las anclas antes de que se enfríen.' });
      else if (dlt >= 15) out.push({ tono: 'g', t: 'Fuiste de menos a más', d: 'La primera semana cerraste el ' + a.pct + ' % y la última el ' + b.pct + ' %: llegas con inercia al mes que entra.' });
    }
    const bien = out.filter(function (c) { return c.tono === 'g'; }), mal = out.filter(function (c) { return c.tono !== 'g'; });
    return mal.slice(0, bien.length ? 4 : 5).concat(bien.slice(0, 1));
  }

  const esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  };
  const colRacha = function (r) { return r >= 7 ? 'var(--g)' : (r >= 3 ? 'var(--w)' : 'var(--text3)'); };
  const svgIco = function (nombre, color, px) {
    const d = ICO[nombre] || ICO.punto;
    return '<svg viewBox="0 0 24 24" width="' + (px || 14) + '" height="' + (px || 14) + '" fill="none" ' +
      'stroke="' + esc(color) + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="' + d + '"></path></svg>';
  };

  /* ══════════════════════════════════════════════════════════════════════
     PINTADO
     ══════════════════════════════════════════════════════════════════════ */
  function pintar() {
    const raiz = document.getElementById('habitosSlide');
    if (!raiz) return;
    if (!S) cargar();
    if (!mesVisto) mesVisto = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

    const hoy = hoyISO();
    const dias = diasDelMes(mesVisto);
    const st = statsMes(mesVisto);
    const hoyEnMes = dias.indexOf(hoy) >= 0;
    const deHoy = delDia(hoy);
    const hechosHoy = deHoy.filter(function (h) { return marcado(h, hoy); }).length;
    /* El CONTADOR cuenta hábitos cerrados (dos litros de tres no es un hábito
       hecho), pero la BARRA cuenta pasos: así cada litro la mueve un poco en vez
       de dejarla quieta hasta el tercero. */
    const pasosHoy = deHoy.reduce(function (a, h) {
      return a + Math.min(valor(h, hoy) / meta(h), 1);
    }, 0);
    const pctHoy = deHoy.length ? Math.round(pasosHoy / deHoy.length * 100) : 0;
    const riesgo = enRiesgo();

    const mejor = S.def.reduce(function (a, h) {
      const r = racha(h);
      return r > a.r ? { r: r, n: h.nombre } : a;
    }, { r: 0, n: '—' });

    /* ── Cabecera de días: la letra; el número va dentro de cada celda ── */
    const cabDias = dias.map(function (f) {
      const d = desdeISO(f), w = d.getDay(), fin = w === 0 || w === 6;
      const col = f === hoy ? 'var(--w)' : (fin ? 'rgba(var(--ov),.3)' : 'var(--text3)');
      return '<div class="hb2-dn" style="color:' + col + '">' + DOW_N[w] + '</div>';
    }).join('');

    /* ── Filas ─────────────────────────────────────────────────────────── */
    const filas = ordenados().map(function (h) {
      const r = racha(h), rec = Math.max(record(h), r);
      const peligro = riesgo.some(function (x) { return x.id === h.id; });
      const celdas = dias.map(function (f) {
        const e = estado(h, f), d = desdeISO(f), w = d.getDay();
        const cls = e === 'pre' ? 'off' : e;
        const fondo = f === hoy ? ' hb2-colhoy' : ((w === 0 || w === 6) ? ' hb2-finde' : '');
        /* Tocable si ya llegó el día y, o toca, o el hábito es flexible. Una
           celda "no tocaba" de un hábito rígido no responde: antes guardaba una
           marca que estado() nunca miraba. */
        const clic = tocable(h, e) ? ' onclick="HB.toggle(\'' + h.id + '\',\'' + f + '\')"' : '';
        /* En un flexible, la celda de un día que no toca es tocable: lleva un
           borde punteado tenue que la distingue de una neutra de verdad. */
        const flexoff = h.flex && (e === 'off' || e === 'pre') && f <= hoy ? ' hb2-flexoff' : '';
        /* Con meta > 1, un día a medias se pinta con el relleno subiendo desde
           abajo: dos litros de tres se ven como dos tercios de celda. Sin esto,
           beber dos litros y beber cero se verían exactamente igual. */
        const m = meta(h), v = valor(h, f);
        const parcial = m > 1 && v > 0 && v < m
          ? '<u style="height:' + Math.round(v / m * 100) + '%"></u>' : '';
        const tit = h.nombre + ' · ' + d.getDate() + ' ' + MESES[d.getMonth()] +
          (m > 1 ? ' · ' + v + ' de ' + m : '');
        return '<div class="hb2-c hb2-' + cls + (parcial ? ' hb2-parc' : '') + flexoff + fondo + '"' +
          clic + ' title="' + esc(tit) + '">' + parcial + '<span>' + d.getDate() + '</span></div>';
      }).join('');

      return '<div class="hb2-fila' + (peligro ? ' peligro' : '') + '">' +
        '<button class="hb2-nom" onclick="HB.ficha(\'' + h.id + '\')" title="Ver la ficha de este hábito">' +
          '<span class="hb2-ico">' + svgIco(h.ico, h.color, 14) + '</span>' +
          '<span class="hb2-nom-t">' +
            '<span class="hb2-nom-n">' + esc(h.nombre) + '</span>' +
            '<span class="hb2-nom-a">' +
              (h.hora ? '<b>' + esc(h.hora) + '</b>' : '<b>Todo el día</b>') +
              (h.ancla ? ' · ' + esc(h.ancla) : '') + '</span>' +
          '</span>' +
        '</button>' +
        '<div class="hb2-celdas">' + celdas + '</div>' +
        '<div class="hb2-rac">' +
          '<span class="hb2-rac-n"><b style="color:' + colRacha(r) + '">' + r + '</b>' +
            '<i><u style="width:' + (rec ? Math.round(Math.min(r / rec, 1) * 100) : 0) + '%;' +
            'background:' + colRacha(r) + '"></u></i></span>' +
          '<span class="hb2-rec">' + rec + '</span>' +
        '</div>' +
      '</div>';
    }).join('');

    /* ── La lectura vertical: cuántos cerró cada día ───────────────────── */
    const MAXH = 22;
    const totales = dias.map(function (f) {
      let ok = 0, tot = 0;
      S.def.forEach(function (h) {
        const e = estado(h, f);
        if (neutro(e) || e === 'fut') return;
        tot++;
        if (logrado(e)) ok++;
      });
      if (!tot || f > hoy) return '<div class="hb2-tt"><span></span><i><u style="height:2px;' +
        'background:rgba(var(--ov),.05)"></u></i></div>';
      const p = ok / tot;
      const bg = p === 1 ? 'rgba(var(--g-rgb),.85)' : (p >= .6 ? 'rgba(var(--w-rgb),.8)' : 'rgba(var(--r-rgb),.7)');
      const col = p === 1 ? 'var(--g)' : (p >= .6 ? 'var(--w)' : 'var(--r)');
      return '<div class="hb2-tt"><span style="color:' + col + '">' + ok + '</span>' +
        '<i><u style="height:' + Math.max(3, Math.round(p * MAXH)) + 'px;background:' + bg + '"></u></i></div>';
    }).join('');

    /* ── Chips de hoy ──────────────────────────────────────────────────── */
    /* Los flexibles que hoy no tocan salen al final como EXTRA: se pueden
       marcar, pero no entran en el contador ni en la barra del día. */
    const extras = ordenados().filter(function (h) { return h.flex && !toca(h, hoy); });
    const chipsExtra = extras.map(function (h) {
      const hecho = marcado(h, hoy);
      return '<button class="hb2-chip hb2-chip-x' + (hecho ? ' on' : '') + '" onclick="HB.toggle(\'' + h.id + '\',\'' + hoy + '\')" ' +
        'title="Hoy no toca, pero si lo haces cuenta">' +
        '<span class="hb2-box">' + (hecho ? '<svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></svg>' : '') + '</span>' +
        esc(h.nombre) + '<i class="hb2-chip-n" style="color:var(--text3)">extra</i></button>';
    }).join('');
    const chips = (deHoy.length ? deHoy.map(function (h) {
      const hecho = marcado(h, hoy), m = meta(h), v = valor(h, hoy);
      /* El de varios pasos lleva su cuenta al lado y la casilla a medio llenar:
         es la señal de que falta poco, que es justo lo que empuja a cerrarlo. */
      const caja = hecho
        ? '<svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></svg>'
        : (m > 1 && v > 0 ? '<u style="height:' + Math.round(v / m * 100) + '%"></u>' : '');
      return '<button class="hb2-chip' + (hecho ? ' on' : '') + '" onclick="HB.toggle(\'' + h.id + '\',\'' + hoy + '\')">' +
        '<span class="hb2-box">' + caja + '</span>' + esc(h.nombre) +
        (m > 1 ? '<i class="hb2-chip-n">' + v + '/' + m + '</i>' : '') + '</button>';
    }).join('') : '<div class="hb2-vacio">Hoy no toca ninguno. Día libre de verdad, no un fallo.</div>') + chipsExtra;

    /* ── Aviso: solo existe si de verdad hay algo en riesgo ────────────── */
    const nomR = riesgo.slice(0, 3).map(function (h) { return h.nombre; }).join(', ') +
      (riesgo.length > 3 ? ' y ' + (riesgo.length - 3) + ' más' : '');
    const aviso = riesgo.length ? (
      '<div class="hb2-panel hb2-hot hb2-aviso">' +
        '<div class="hb2-aviso-h">' + ICO_ALERTA + '<span>Nunca falles dos veces seguidas</span></div>' +
        '<div class="hb2-aviso-d"><b>' + esc(nomR) + '</b> ' +
        (riesgo.length > 1 ? 'se cayeron' : 'se cayó') + ' ayer. Un fallo es un accidente; ' +
        'dos seguidos es el principio de dejarlo.</div>' +
      '</div>'
    ) : (
      '<div class="hb2-panel hb2-aviso">' +
        '<div class="hb2-aviso-h" style="color:var(--g)">' + ICO_ESCUDO + '<span>Cadena intacta</span></div>' +
        '<div class="hb2-aviso-d">Nada se cayó ayer. El día que algo falle, aparece aquí — ' +
        'y ese día es el que decide si el hábito sobrevive.</div>' +
      '</div>'
    );

    const finMes = new Date(mesVisto.getFullYear(), mesVisto.getMonth() + 1, 1) <= new Date();
    /* El cierre: de un mes que ya terminó se ve al pie, en lugar del aviso de ayer; y los primeros diez días
       del mes, la cabecera trae el botón del cierre del anterior. */
    const ymVisto = ymDe(mesVisto), ymHoy = ymDe(new Date());
    const ymAnt = ymDe(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1));
    const Rv = ymVisto < ymHoy ? resumenMes(ymVisto) : null;
    const Ra = ymVisto === ymHoy && new Date().getDate() <= 10 ? resumenMes(ymAnt, true) : null;
    const btnCierre = Ra && Ra.tot ? '<button class="hb2-sync hb2-cierre-b" onclick="HB.cierre(\'' + ymAnt + '\')" title="Las estadísticas finales de ' + Ra.nombre + ' y cómo mejorar">' +
      ICO_CIERRE + '<span>Cierre de ' + Ra.nombre + ' · ' + Ra.pct + ' %</span></button>' : '';

    raiz.innerHTML =
      /* ── Cabecera ─────────────────────────────────────────────────── */
      '<div class="hb2-hd">' +
        '<div>' +
          '<div class="hb2-eyebrow hb2-rotulo"><span class="hb2-dot"></span>' +
            '<span class="hb2-k" style="color:var(--cy)">Hábitos · sistema de constancia</span>' +
            '<span class="hb2-linea"></span></div>' +
          fraseHTML() +
        '</div>' +
        '<div class="hb2-hd-r">' + btnCierre +
          '<button class="hb2-sync" onclick="HB.sync()" title="Junta las marcas de tu iPad y de tu PC">' +
            ICO_SYNC + '<span>Sincronizar</span></button>' +
          '<div class="hb2-panel hb2-mes">' +
            '<button class="hb2-mb" onclick="HB.mes(-1)" title="Mes anterior">‹</button>' +
            '<span>' + MESES[mesVisto.getMonth()].slice(0, 3) + ' ' + mesVisto.getFullYear() + '</span>' +
            '<button class="hb2-mb" onclick="HB.mes(1)" title="Mes siguiente"' + (finMes ? '' : ' disabled') + '>›</button>' +
          '</div>' +
          (hoyEnMes ? '<div class="hb2-panel hb2-hoypill">' +
            '<span class="hb2-k" style="color:var(--w)">Hoy</span>' +
            '<span class="hb2-hoypill-n"><b>' + hechosHoy + '</b><i>/' + deHoy.length + '</i></span></div>' : '') +
        '</div>' +
      '</div>' +

      /* ── Telemetría ───────────────────────────────────────────────── */
      '<div class="hb2-tel">' +
        anilloHTML(st) +
        perfilHTML() +
        '<div class="hb2-kpis">' +
          kpi(mejor.r, 'días', 'Racha viva', 'var(--o)') +
          kpi(st.redondos, 'días', 'Redondos', 'var(--p)') +
          kpi(st.ok, 'marcas', 'Este mes', 'var(--cy)') +
          kpi(riesgo.length, 'en riesgo', riesgo.length ? 'Falló ayer' : 'Nada colgando', 'var(--r)', riesgo.length > 0) +
        '</div>' +
      '</div>' +

      /* ── Cuadrícula ───────────────────────────────────────────────── */
      '<div class="hb2-panel hb2-grid">' +
        '<div class="hb2-grid-hd">' +
          '<div class="hb2-grid-t">' +
            '<span class="hb2-k" style="color:var(--cy)">Cuadrícula del mes</span>' +
            '<span class="hb2-linea"></span>' +
            '<span class="hb2-k" style="font-size:8.5px">' + S.def.length + ' hábitos · ' + dias.length + ' días · toca un día pasado para corregirlo</span>' +
          '</div>' +
          '<button class="hb2-add" onclick="HB.nuevo()">' + ICO_MAS + ' Hábito</button>' +
          '<div class="hb2-leg">' +
            leg('ok', 'Hecho') + leg('no', 'Fallé') + leg('off', 'No tocaba') + leg('hoy', 'Hoy') +
          '</div>' +
        '</div>' +
        '<div class="hb2-scroll"><div class="hb2-tabla">' +
          '<div class="hb2-cab"><div class="hb2-nom-sp"></div>' +
            '<div class="hb2-celdas">' + cabDias + '</div>' +
            '<div class="hb2-rac"><span class="hb2-k" style="font-size:8.5px">Racha</span>' +
            '<span class="hb2-k" style="font-size:8.5px;opacity:.55">Récord</span></div></div>' +
          '<div class="hb2-filasw"><div class="hb2-filas">' + filas + '</div></div>' +
          '<div class="hb2-tot"><div class="hb2-nom-sp">' +
            '<span class="hb2-k" style="color:var(--cy);font-size:8px">Cuántos cerraste ese día</span></div>' +
            '<div class="hb2-celdas">' + totales + '</div>' +
            '<div class="hb2-rac"></div></div>' +
        '</div></div>' +
      '</div>' +

      /* ── Pie ──────────────────────────────────────────────────────── */
      '<div class="hb2-pie">' +
        (Rv && Rv.tot ? cierreMiniHTML(Rv) : aviso) +
        '<div class="hb2-panel hb2-hoy">' +
          '<div class="hb2-hoy-n"><span class="hb2-k">Lo de hoy</span>' +
            '<span><b>' + hechosHoy + '</b><i>/' + deHoy.length + '</i></span>' +
            '<div class="hb2-barra"><u style="width:' + pctHoy + '%"></u></div></div>' +
          '<div class="hb2-sep"></div>' +
          '<div class="hb2-chips">' + chips + '</div>' +
        '</div>' +
      '</div>';
    if (typeof marcarDesborde === 'function') requestAnimationFrame(function () { marcarDesborde(raiz.querySelector('.hb2-filasw')); });
  }

  /* ── El cierre de un mes: el panel corto del pie y la ventana completa ─── */
  const tonoDe = function (pct) { return pct === null ? 'var(--text3)' : (pct < 60 ? 'var(--r)' : (pct < 80 ? 'var(--w)' : 'var(--g)')); };
  const rgbDe = function (pct) { return pct < 60 ? 'var(--r-rgb)' : (pct < 80 ? 'var(--w-rgb)' : 'var(--g-rgb)'); };
  const contra = function (R) {
    if (!R.ant || R.pct === null) return '';
    const d = R.pct - R.ant.pct;
    return (d > 0 ? '+' : '') + d + ' puntos contra ' + R.ant.nombre + ' (' + R.ant.pct + ' %)';
  };
  function cierreMiniHTML(R) {
    return '<div class="hb2-panel hb2-aviso hb2-cierre-mini">' +
      '<div class="hb2-aviso-h" style="color:var(--cy)">' + ICO_CIERRE + '<span>Cierre de ' + R.nombre + '</span></div>' +
      '<div class="hb2-cm-n"><b style="color:' + tonoDe(R.pct) + '">' + R.pct + ' %</b><i>' + R.ok + ' de ' + R.tot + (R.ant ? ' · ' + contra(R) : '') + '</i></div>' +
      '<button class="hb2-b hb2-cm-b" onclick="HB.cierre(\'' + R.ym + '\')">Ver el cierre y cómo mejorar</button>' +
    '</div>';
  }
  function pintarCierre(ym) {
    const ov = document.getElementById('hb2Ficha');
    if (!ov) return;
    const R = resumenMes(ym), C = consejosMes(R);
    const al = R.habitos.filter(function (x) { return esAlcohol(x) && x.tot; })[0];
    const kpis = [
      ['Del mes', R.pct + ' %', R.ok + ' de ' + R.tot + ' que tocaban', tonoDe(R.pct)],
      [R.ant ? 'Contra ' + R.ant.nombre : 'Mes anterior', R.ant ? ((R.pct - R.ant.pct > 0 ? '+' : '') + (R.pct - R.ant.pct)) : '—', R.ant ? 'puntos · ' + R.ant.nombre + ' cerró en ' + R.ant.pct + ' %' : 'sin datos para comparar', R.ant ? (R.pct >= R.ant.pct ? 'var(--g)' : 'var(--r)') : 'var(--text3)'],
      ['Días redondos', String(R.redondos), 'todo lo que tocaba, hecho', 'var(--p)'],
      ['Racha más larga', R.mejorRacha.rachaMax + ' días', esc(R.mejorRacha.nombre), 'var(--o)'],
    ].concat(al ? [['Cero alcohol', al.ok + ' de ' + al.tot, al.fallos.length ? 'se rompió ' + al.fallos.length + (al.fallos.length === 1 ? ' vez' : ' veces') : 'el mes completo', tonoDe(al.pct)]] : []);
    const kpiH = kpis.map(function (k) {
      return '<div class="hb2-panel hb2-ck"><span class="hb2-k">' + k[0] + '</span><b style="color:' + k[3] + '">' + k[1] + '</b><i>' + k[2] + '</i></div>';
    }).join('');
    const filas = R.habitos.filter(function (x) { return x.tot; }).sort(function (a, b) { return b.pct - a.pct || b.ok - a.ok; }).map(function (x) {
      const a = R.ant && R.ant.habitos.filter(function (y) { return y.id === x.id; })[0];
      const d = a && a.tot >= 5 ? x.pct - a.pct : null;
      return '<button class="hb2-cr" onclick="HB.cierreFicha(\'' + x.id + '\',\'' + R.ym + '\')" title="Ver la ficha de ' + esc(x.nombre) + '">' +
        '<span class="hb2-cr-n">' + svgIco(x.ico, x.color, 13) + '<span>' + esc(x.nombre) + '</span></span>' +
        '<span class="hb2-cr-bar"><u style="width:' + Math.max(x.pct, 1.5) + '%;background:rgba(' + rgbDe(x.pct) + ',.8)"></u></span>' +
        '<b style="color:' + tonoDe(x.pct) + '">' + x.pct + ' %</b>' +
        '<span class="hb2-cr-c">' + x.ok + '/' + x.tot + '</span>' +
        '<span class="hb2-cr-d" style="color:' + (d === null ? 'var(--text3)' : d >= 0 ? 'var(--g)' : 'var(--r)') + '">' + (d === null ? '—' : (d > 0 ? '▲ +' : d < 0 ? '▼ ' : '= ') + d) + '</span>' +
        '<span class="hb2-cr-r">' + x.rachaMax + ' d</span>' +
      '</button>';
    }).join('');
    const mini = function (arr, etiqueta) {
      return '<div class="hb2-cmini">' + arr.map(function (w) {
        return '<div class="hb2-cm-col" title="' + esc(etiqueta(w)) + ': ' + (w.pct === null ? 'sin datos' : w.ok + ' de ' + w.tot) + '">' +
          '<span style="color:' + tonoDe(w.pct) + '">' + (w.pct === null ? '—' : w.pct) + '</span>' +
          '<i><u style="height:' + (w.pct === null ? 2 : Math.max(w.pct, 3)) + '%;background:' + (w.pct === null ? 'rgba(var(--ov),.08)' : 'rgba(' + rgbDe(w.pct) + ',.75)') + '"></u></i>' +
          '<em>' + etiqueta(w) + '</em></div>';
      }).join('') + '</div>';
    };
    const semH = mini(R.semanas, function (w) { return desdeISO(w.desde).getDate() + '–' + desdeISO(w.hasta).getDate(); });
    const dowH = mini(DOW_ORDEN.map(function (w) { return R.dow[w]; }), function (w) { return DOW_C[w.w]; });
    const sig = MESES[new Date(R.anio, baseDe(R.ym).getMonth() + 1, 1).getMonth()];
    ov.innerHTML =
      '<div class="hb2-ficha-card hb2-cierre" onclick="event.stopPropagation()">' +
        '<button class="hb2-x" onclick="HB.cerrarFicha()" aria-label="Cerrar">✕</button>' +
        '<div class="hb2-eyebrow"><span class="hb2-dot"></span><span class="hb2-k" style="color:var(--cy)">Cierre del mes · hábitos</span><span class="hb2-linea"></span></div>' +
        '<div class="hb2-ficha-t"><span>' + R.nombre.charAt(0).toUpperCase() + R.nombre.slice(1) + ' ' + R.anio + ' en números</span></div>' +
        '<div class="hb2-c-lead">' + (R.cerrado ? 'Cerró' : 'Va') + ' en <b style="color:' + tonoDe(R.pct) + '">' + R.pct + ' %</b>: ' + R.ok + ' de ' + R.tot + ' días que tocaban' + (R.ant ? ', ' + contra(R) : '') + '.</div>' +
        '<div class="hb2-cks">' + kpiH + '</div>' +
        '<div class="hb2-c-cols">' +
          '<div class="hb2-c-der">' +
          '<div class="hb2-panel hb2-c-p">' +
            '<span class="hb2-k" style="color:var(--cy)">Cada hábito</span>' +
            '<div class="hb2-ficha-sub">Días hechos de los que tocaban · contra ' + (R.ant ? R.ant.nombre : 'el mes anterior') + ' · racha más larga del mes. Toca uno para ver su ficha.</div>' +
            '<div class="hb2-crs">' + filas + '</div>' +
          '</div>' +
            '<div class="hb2-c-dos">' +
              '<div class="hb2-panel hb2-c-p"><span class="hb2-k" style="color:var(--cy)">Por semana</span>' + semH + '</div>' +
              '<div class="hb2-panel hb2-c-p"><span class="hb2-k" style="color:var(--cy)">Por día de la semana</span>' + dowH + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="hb2-c-der">' +
            '<div class="hb2-panel hb2-c-p">' +
              '<span class="hb2-k" style="color:var(--cy)">Cómo mejorar en ' + sig + '</span>' +
              '<div class="hb2-cons">' + (C.length ? C.map(function (c) {
                return '<div class="hb2-con hb2-con-' + c.tono + '"><b>' + esc(c.t) + '</b><span>' + c.d + '</span></div>';
              }).join('') : '<div class="hb2-ficha-sub">Nada que corregir: todo pasó del 80 %.</div>') + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hb2-ficha-sub" style="margin-top:12px">Cuenta solo los días que tocaba cada hábito; lo que un hábito flexible hizo de más, suma. Los consejos salen de estos mismos datos.</div>' +
      '</div>';
    ov.classList.add('open');
  }

  /* ── Gráfica 1 · El anillo: el titular del mes ───────────────────────── */
  function anilloHTML(st) {
    const R = 50, C = 2 * Math.PI * R;
    const arco = (C * st.pct / 100).toFixed(1) + ' ' + C.toFixed(1);
    return '<div class="hb2-panel hb2-anillo">' +
      '<div class="hb2-k">Cumplido · ' + MESES[mesVisto.getMonth()].slice(0, 3) + '</div>' +
      '<div class="hb2-anillo-w">' +
        '<svg viewBox="0 0 120 120">' +
          '<circle cx="60" cy="60" r="50" fill="none" stroke="rgba(var(--ov),.08)" stroke-width="11"></circle>' +
          '<circle cx="60" cy="60" r="50" fill="none" stroke="var(--cy)" stroke-width="11" ' +
            'stroke-linecap="round" stroke-dasharray="' + arco + '"></circle>' +
        '</svg>' +
        '<div class="hb2-anillo-c"><b>' + st.pct + '</b><i>' + st.ok + '/' + st.tot + '</i></div>' +
      '</div></div>';
  }

  /* ── Gráfica 2 · Perfil por día de la semana ─────────────────────────
     El único dato de la pantalla que dice DÓNDE se cae, no solo cuánto — un
     total global solo dice que te va mal. Siete columnas de lunes a domingo
     sobre una retícula de 25 en 25, la media del periodo punteada y, a la
     derecha, el hallazgo: el día que peor va con el hábito que más cae ahí,
     y el mejor. Una sola serie, así que no lleva leyenda: el título la
     nombra. Últimos 90 días. (La gráfica de acumulado que iba aquí se quitó:
     no decía nada que la fila de totales del pie no dijera ya.) */
  function perfilHTML() {
    const acum = [0,0,0,0,0,0,0].map(function () { return { ok: 0, tot: 0, hab: {} }; });
    const hoy = hoyISO();
    let pOk = 0, pTot = 0;
    let d = sumaDias(new Date(), -90);
    while (iso(d) < hoy) {
      const f = iso(d), w = d.getDay();
      S.def.forEach(function (h) {
        const e = estado(h, f);
        if (!cuenta(e)) return;
        const x = acum[w].hab[h.id] || (acum[w].hab[h.id] = { ok: 0, tot: 0, h: h });
        acum[w].tot++; x.tot++; pTot++;
        if (logrado(e)) { acum[w].ok++; x.ok++; pOk++; }
      });
      d = sumaDias(d, 1);
    }
    const cab = '<div class="hb2-pf-hd"><span class="hb2-k">Perfil por día de la semana</span>' +
      (pTot ? '<span class="hb2-k" style="font-size:8.5px">Últimos 90 días · ' + pTot + ' marcas</span>' : '') + '</div>';
    if (!pTot) {
      return '<div class="hb2-panel hb2-perfil">' + cab +
        '<div class="hb2-sindatos">Con una semana marcada sabrás qué día se te cae.</div></div>';
    }

    /* El peor y el mejor día, entre los que tienen al menos dos marcas: con
       una sola no hay perfil, hay anécdota. */
    const H = 66, hoyW = new Date().getDay();
    let peor = -1, peorP = 101, mejor = -1, mejorP = -1;
    DOW_ORDEN.forEach(function (i) {
      const x = acum[i];
      if (x.tot < 2) return;
      const p = x.ok / x.tot * 100;
      if (p < peorP) { peorP = p; peor = i; }
      if (p > mejorP) { mejorP = p; mejor = i; }
    });

    const cols = DOW_ORDEN.map(function (i) {
      const x = acum[i];
      const pct = x.tot ? Math.round(x.ok / x.tot * 100) : null;
      const rgb = pct === null ? null : (pct < 60 ? 'var(--r-rgb)' : (pct < 80 ? 'var(--w-rgb)' : 'var(--g-rgb)'));
      const bg = pct === null ? 'rgba(var(--ov),.08)' : (pct < 80 ? 'rgb(' + rgb + ')' : 'rgba(var(--g-rgb),.85)');
      /* El día etiquetado en rojo es el peor (con el hallazgo al lado como
         etiqueta: nunca color solo); el de hoy, en cian y con fondo. */
      const col = i === peor && peorP < 80 ? 'var(--r)' : (i === hoyW ? 'var(--cy)' : 'var(--text3)');
      return '<div class="hb2-pf-col' + (i === hoyW ? ' hb2-pf-hoy' : '') + '" title="' +
          DOW_LARGO[i] + (x.tot ? ' · ' + x.ok + ' de ' + x.tot : ' · sin datos') + '">' +
        '<span class="hb2-pf-pct">' + (pct === null ? '—' : pct + '%') + '</span>' +
        '<div class="hb2-pf-bw"><u style="height:' + (pct === null ? 3 : Math.max(4, Math.round(pct / 100 * H))) + 'px;background:' + bg +
          (rgb ? ';box-shadow:0 0 12px rgba(' + rgb + ',.35)' : '') + '"></u></div>' +
        '<span class="hb2-pf-d" style="color:' + col + '">' + DOW_3[i] + '</span>' +
        '<span class="hb2-pf-n">' + (x.tot ? x.ok + '/' + x.tot : '') + '</span>' +
      '</div>';
    }).join('');

    /* La retícula va debajo de las columnas; la media, punteada, con su
       etiqueta en un carril propio a la derecha para no caer sobre el domingo. */
    const mediaPct = Math.round(pOk / pTot * 100);
    const mediaTop = Math.round(H - mediaPct / 100 * H);
    const reticula = '<div class="hb2-pf-ret">' +
      '<i style="top:0"></i><i style="top:25%"></i><i style="top:50%"></i><i style="top:75%"></i><i class="hb2-pf-base"></i>' +
      '<b style="top:' + mediaTop + 'px"></b>' +
      '<span style="top:' + (mediaTop < 11 ? mediaTop + 2 : mediaTop - 10) + 'px">media ' + mediaPct + '%</span></div>';

    /* El hallazgo. Si hasta el peor día pasa del 80 %, no hay caída que señalar
       y el panel lo dice en verde en vez de inventar una alarma. */
    let hallazgo;
    if (peor < 0) {
      hallazgo = '<div class="hb2-pf-call">' +
        '<div class="hb2-pf-call-h" style="color:var(--text3)">' + ICO_BOMBILLA + '<span class="hb2-k">Dónde se te cae</span></div>' +
        '<div class="hb2-pf-call-t">Con dos semanas marcadas se ve qué día falla.</div></div>';
    } else {
      let hb = null, hp = 101;
      Object.keys(acum[peor].hab).forEach(function (id) {
        const x = acum[peor].hab[id], p = x.ok / x.tot * 100;
        if (p < hp) { hp = p; hb = x; }
      });
      const bien = peorP >= 80;
      hallazgo = '<div class="hb2-pf-call">' +
        '<div class="hb2-pf-call-h" style="color:' + (bien ? 'var(--g)' : 'var(--r)') + '">' + (bien ? ICO_ESCUDO : ICO_ALERTA) +
          '<span class="hb2-k" style="color:inherit">' + (bien ? 'Ningún día se cae' : 'Dónde se te cae') + '</span></div>' +
        '<div class="hb2-pf-call-d"><b>' + DOW_3[peor] + '</b>' +
          '<i style="color:' + (bien ? 'var(--text3)' : 'var(--r)') + '">' + Math.round(peorP) + '%</i></div>' +
        (hb ? '<div class="hb2-pf-call-t">Lo que más cae: <b>' + esc(hb.h.nombre) + '</b> <span>' + hb.ok + ' de ' + hb.tot + '</span></div>' : '') +
        (mejor >= 0 && mejor !== peor ? '<div class="hb2-pf-call-m"><span class="hb2-k" style="font-size:8.5px">Mejor</span>' +
          '<b>' + DOW_3[mejor] + '</b><i>' + Math.round(mejorP) + '%</i></div>' : '') +
      '</div>';
    }

    return '<div class="hb2-panel hb2-perfil">' + cab +
      '<div class="hb2-pf-body">' +
        '<div class="hb2-pf-g">' + reticula + '<div class="hb2-pf-cols">' + cols + '</div></div>' +
        '<div class="hb2-pf-sep"></div>' + hallazgo +
      '</div></div>';
  }

  /* La frase del día. Está debajo del título, que es donde se lee antes de
     mirar ningún número — y cambia con la fecha, no con cada repintado. */
  function fraseHTML() {
    const f = fraseDelDia();
    return '<div class="hb2-frase">' +
      '<span class="hb2-frase-t">' + esc(f[0]) + '</span>' +
      (f[1] ? '<span class="hb2-frase-a">' + esc(f[1]) + '</span>' : '') +
    '</div>';
  }

  function kpi(n, uni, lbl, col, alerta) {
    return '<div class="hb2-panel hb2-kpi' + (alerta ? ' hb2-hot' : '') + '">' +
      '<div class="hb2-kpi-v"><b style="color:' + col + '">' + n + '</b>' +
      '<span class="hb2-k" style="font-size:8.5px' + (alerta ? ';color:var(--r)' : '') + '">' + uni + '</span></div>' +
      '<div class="hb2-k" style="font-size:8.5px' + (alerta ? ';color:var(--r)' : '') + '">' + esc(lbl) + '</div></div>';
  }
  function leg(cls, txt) {
    return '<span class="hb2-leg-i"><i class="hb2-c hb2-' + cls + '"></i>' + txt + '</span>';
  }

  /* ══════════════════════════════════════════════════════════════════════
     LA FICHA — donde vive lo que de verdad ayuda a sostener un hábito
     ══════════════════════════════════════════════════════════════════════ */
  function pintarFicha() {
    const ov = document.getElementById('hb2Ficha');
    if (!ov || !fichaId) return;
    const h = S.def.filter(function (x) { return x.id === fichaId; })[0];
    if (!h) { cerrarFicha(); return; }

    const hoy = hoyISO();
    const r = racha(h), rec = Math.max(record(h), r);
    const base = mesVisto || new Date();
    const dias = diasDelMes(base);

    const primero = desdeISO(dias[0]).getDay();
    let cal = '';
    for (let i = 0; i < primero; i++) cal += '<div class="hb2-fd"></div>';
    dias.forEach(function (f) {
      const e = estado(h, f), cls = e === 'pre' ? 'off' : e;
      const clic = tocable(h, e) ? ' onclick="HB.toggle(\'' + h.id + '\',\'' + f + '\')"' : '';
      cal += '<div class="hb2-fd hb2-f-' + cls + (h.flex && (e === 'off' || e === 'pre') && f <= hoy ? ' hb2-f-flex' : '') + '"' + clic + '>' + desdeISO(f).getDate() + '</div>';
    });

    /* Cumplimiento por día de la semana: dice DÓNDE se cae este hábito */
    const porDow = [0,0,0,0,0,0,0].map(function () { return { ok: 0, tot: 0 }; });
    let d = sumaDias(new Date(), -90);
    while (iso(d) < hoy) {
      const f = iso(d), e = estado(h, f);
      if (cuenta(e)) { const k = d.getDay(); porDow[k].tot++; if (logrado(e)) porDow[k].ok++; }
      d = sumaDias(d, 1);
    }
    const conDatos = porDow.filter(function (x) { return x.tot > 0; });
    const MAXH = 92;
    const barras = DOW_ORDEN.map(function (i) {
      const x = porDow[i];
      const pct = x.tot ? Math.round(x.ok / x.tot * 100) : null;
      const bg = pct === null ? 'rgba(var(--ov),.08)'
        : (pct < 60 ? 'var(--r)' : (pct < 80 ? 'var(--w)' : 'rgba(var(--g-rgb),.8)'));
      const col = pct === null ? 'var(--text3)' : (pct < 60 ? 'var(--r)' : 'var(--text3)');
      return '<div class="hb2-pb"><span style="color:' + col + '">' + (pct === null ? '—' : pct + '%') + '</span>' +
        '<u style="height:' + (pct === null ? 4 : Math.max(6, Math.round(pct / 100 * MAXH))) + 'px;background:' + bg + '"></u>' +
        '<i style="color:' + col + '">' + DOW_N[i] + '</i></div>';
    }).join('');

    let consejo = '';
    if (conDatos.length >= 3) {
      let peor = -1, peorPct = 101;
      porDow.forEach(function (x, i) {
        if (x.tot < 3) return;
        const p = Math.round(x.ok / x.tot * 100);
        if (p < peorPct) { peorPct = p; peor = i; }
      });
      if (peor >= 0 && peorPct < 70)
        consejo = '<div class="hb2-consejo">' + ICO_BOMBILLA +
          '<div>Los <b>' + DOW_LARGO[peor] + '</b> caes al ' + peorPct + '%. ' +
          'Ahí el problema no es la fuerza de voluntad, es la hora: mueve el bloque ese día.</div></div>';
    }

    const ayer = iso(sumaDias(new Date(), -1));
    const peligro = estado(h, ayer) === 'no' && toca(h, hoy) && !marcado(h, hoy);

    ov.innerHTML =
      '<div class="hb2-ficha-card" onclick="event.stopPropagation()">' +
        '<button class="hb2-x" onclick="HB.cerrarFicha()" aria-label="Cerrar">✕</button>' +
        '<div class="hb2-eyebrow"><span class="hb2-dot" style="background:' + esc(h.color) + ';box-shadow:0 0 10px ' + esc(h.color) + '"></span>' +
          '<span class="hb2-k" style="color:' + esc(h.color) + '">Ficha del hábito</span>' +
          '<span class="hb2-linea"></span></div>' +
        '<div class="hb2-ficha-t">' + svgIco(h.ico, h.color, 20) + '<span>' + esc(h.nombre) + '</span></div>' +
        '<div class="hb2-ficha-a">' + ICO_ANCLA + '<span>' +
          (h.ancla ? esc(h.ancla) : '<i style="color:var(--text3)">Sin anclaje — añádele uno, es lo que hace que ocurra</i>') +
        '</span></div>' +
        '<div class="hb2-ficha-dow">' + (h.hora ? '<b>' + esc(h.hora) + '</b> · ' : '') +
          (h.dow === 'todos' ? 'Todos los días'
          : 'Toca los ' + h.dow.map(function (i) { return DOW_LARGO[i]; }).join(', ')) +
          (h.flex ? ' · <span style="color:var(--cy)">se puede marcar cualquier día</span>' : '') + '</div>' +
        '<div class="hb2-ficha-cols">' +
        '<div class="hb2-ficha-col">' +
        queHacerHTML(h) +

        '<div class="hb2-panel hb2-ficha-rac">' +
          '<div class="hb2-ficha-rac-r">' +
            '<div><span class="hb2-k">Racha ahora</span>' +
              '<div class="hb2-ficha-big" style="color:var(--o)">' + r + '<i>días</i></div></div>' +
            '<div style="text-align:right"><span class="hb2-k">Tu récord</span>' +
              '<div class="hb2-ficha-big" style="color:var(--w);font-size:20px">' + rec + '</div></div>' +
          '</div>' +
          '<div class="hb2-ficha-bar"><u style="width:' + (rec ? Math.round(Math.min(r / rec, 1) * 100) : 0) + '%"></u></div>' +
        '</div>' +

        (peligro ? '<div class="hb2-panel hb2-hot hb2-aviso">' +
            '<div class="hb2-aviso-h">' + ICO_ALERTA + '<span>Hoy es el día que cuenta</span></div>' +
            '<div class="hb2-aviso-d">Fallaste ayer. Hacerlo hoy corta la caída en un día; ' +
            'saltártelo lo convierte en la primera semana de haberlo dejado.</div></div>' : '') +
        '</div>' +
        '<div class="hb2-ficha-col">' +
        '<div class="hb2-panel hb2-ficha-cal">' +
          '<div class="hb2-ficha-cal-hd"><span class="hb2-k" style="color:var(--cy)">' +
            MESES[base.getMonth()] + '</span>' +
            '<span class="hb2-k" style="font-size:8.5px">Toca un día para corregirlo</span></div>' +
          '<div class="hb2-fdow">' + DOW_N.map(function (n) { return '<span>' + n + '</span>'; }).join('') + '</div>' +
          '<div class="hb2-fcal">' + cal + '</div>' +
        '</div>' +

        '<div class="hb2-panel hb2-ficha-bars">' +
          '<span class="hb2-k" style="color:var(--cy)">Dónde se te cae</span>' +
          '<div class="hb2-ficha-sub">Cumplimiento por día de la semana, últimos 90 días.</div>' +
          '<div class="hb2-pbs">' + barras + '</div>' + consejo +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div class="hb2-ficha-pie">' +
          '<button class="hb2-b" onclick="HB.editar(\'' + h.id + '\')">' + ICO_LAPIZ + ' Editar</button>' +
          '<button class="hb2-b hb2-b-r" onclick="HB.borrar(\'' + h.id + '\')">' + ICO_BOTE + ' Borrar</button>' +
        '</div>' +
      '</div>';
    ov.classList.add('open');
  }

  /* ── QUÉ HACER: el detalle del hábito, leído de donde ya vive ────────
     Tres fuentes, en este orden: el día de GYM_RUTINA_DEFAULT que toca hoy
     (gym), las subtareas del bloque de RUTINA_TASKS (rutina, filtrado por sec)
     y los `pasos` propios. Ninguna se copia: si Adán cambia un producto en la
     rutina o un ejercicio en Ejercicio, la ficha lo refleja sola. */
  const resuelve = function (t) {
    return (typeof CIFRAS !== 'undefined' && CIFRAS.texto) ? CIFRAS.texto(t) : t;
  };
  function queHacerHTML(h) {
    const partes = [];

    if (h.gym && typeof GYM_RUTINA_DEFAULT !== 'undefined') {
      const w = new Date().getDay();
      const hoyToca = toca(h, hoyISO());
      const dia = GYM_RUTINA_DEFAULT[w];
      if (hoyToca && dia && dia.foco) {
        partes.push('<div class="hb2-qh-hoy"><span class="hb2-k" style="color:var(--o)">Hoy · ' +
          DOW_LARGO[w].replace(/s$/, '') + '</span>' +
          '<b>' + esc(dia.nombre) + '</b><p>' + esc(dia.foco.replace(/<[^>]+>/g, '')) + '</p></div>');
      }
      const semana = (h.dow === 'todos' ? [1,2,3,4,5,6,0] : h.dow).map(function (d) {
        const x = GYM_RUTINA_DEFAULT[d];
        return x ? '<li><b>' + DOW_N[d] + '</b> ' + esc(x.nombre) + '</li>' : '';
      }).join('');
      if (semana) partes.push('<ul class="hb2-qh-sem">' + semana + '</ul>');
    }

    if (h.rutina && typeof CIFRAS !== 'undefined' && CIFRAS.rutina) {
      const bloque = CIFRAS.rutina('').filter(function (t) { return t.id === h.rutina; })[0];
      if (bloque && bloque.subtareas && bloque.subtareas.length) {
        let sec = null, html = '';
        bloque.subtareas.forEach(function (st) {
          if (st.sec) sec = st.sec;
          if (h.sec && sec !== h.sec) return;
          if (st.sec && !h.sec) html += '<li class="hb2-qh-sec">' + esc(st.sec) + '</li>';
          html += '<li>' + resuelve(st.txt) + '</li>';
        });
        if (html) partes.push('<ul class="hb2-qh-lista">' + html + '</ul>');
      }
    }

    if (h.pasos && h.pasos.length) {
      partes.push('<ul class="hb2-qh-lista">' +
        h.pasos.map(function (p) { return '<li>' + esc(resuelve(p)) + '</li>'; }).join('') + '</ul>');
    }

    if (!partes.length) {
      partes.push('<div class="hb2-qh-vacio">Sin detalle todavía. Edítalo y escribe, una línea por paso, ' +
        'qué haces exactamente cuando toca.</div>');
    }

    return '<div class="hb2-panel hb2-qh">' +
      '<div class="hb2-qh-hd"><span class="hb2-k" style="color:var(--cy)">Qué hacer</span>' +
      '<span class="hb2-linea"></span></div>' + partes.join('') + '</div>';
  }

  /* ══════════════════════════════════════════════════════════════════════
     EDITOR
     ══════════════════════════════════════════════════════════════════════ */
  function editor(h) {
    const ov = document.getElementById('hb2Ficha');
    const nuevo = !h;
    const v = h || { id:'', nombre:'', ancla:'', hora:'', color: PALETA[S.def.length % PALETA.length],
                     ico: 'punto', dow: 'todos' };
    const todos = v.dow === 'todos';

    ov.innerHTML =
      '<div class="hb2-ficha-card hb2-ed" onclick="event.stopPropagation()">' +
        '<button class="hb2-x" onclick="HB.cerrarFicha()" aria-label="Cerrar">✕</button>' +
        '<div class="hb2-eyebrow"><span class="hb2-dot"></span>' +
          '<span class="hb2-k" style="color:var(--cy)">' + (nuevo ? 'Nuevo hábito' : 'Editar hábito') + '</span>' +
          '<span class="hb2-linea"></span></div>' +
        '<div class="hb2-ficha-t" style="margin-bottom:16px"><span>' +
          (nuevo ? '¿Qué vas a sostener?' : esc(v.nombre)) + '</span></div>' +

        '<label class="hb2-lbl">Nombre</label>' +
        '<input class="hb2-in" id="hbEdN" value="' + esc(v.nombre) + '" placeholder="Leer 10 páginas" maxlength="40">' +

        '<div class="hb2-ed-2">' +
          '<div><label class="hb2-lbl">Hora <i>— ordena la lista</i></label>' +
          '<input class="hb2-in" id="hbEdH" type="time" value="' + esc(v.hora || '') + '"></div>' +
          '<div style="flex:1"><label class="hb2-lbl">Anclaje <i>— después de qué cosa que ya haces</i></label>' +
          '<input class="hb2-in" id="hbEdA" value="' + esc(v.ancla) + '" placeholder="Al acostarme, tras dejar el móvil" maxlength="60"></div>' +
        '</div>' +

        '<label class="hb2-lbl">Qué hacer <i>— una línea por paso</i></label>' +
        '<textarea class="hb2-in hb2-ta" id="hbEdP" rows="4" placeholder="Abre el proyecto y anota una mejora&#10;Constrúyela y súbela">' +
          esc((v.pasos || []).join('\n')) + '</textarea>' +
        (v.rutina || v.gym ? '<div class="hb2-lbl-nota">Además, la ficha enseña ' +
          (v.gym ? 'el día de gimnasio que toca (desde Ejercicio)' : 'los pasos de tu rutina (desde datos maestros)') +
          ', que se editan allí.</div>' : '') +
        '<label class="hb2-lbl">Qué días toca</label>' +
        '<div class="hb2-dows">' +
          '<button class="hb2-dow' + (todos ? ' on' : '') + '" data-d="todos" onclick="HB.edDow(\'todos\')">Todos</button>' +
          DOW_N.map(function (n, i) {
            const on = !todos && v.dow.indexOf(i) >= 0;
            return '<button class="hb2-dow' + (on ? ' on' : '') + '" data-d="' + i + '" onclick="HB.edDow(' + i + ')">' + n + '</button>';
          }).join('') +
        '</div>' +
        '<label class="hb2-flex-l"><input type="checkbox" id="hbEdF"' + (v.flex ? ' checked' : '') + '>' +
          '<span>Se puede marcar cualquier día, aunque no toque</span>' +
          '<i>Los días que no tocan no cuentan como fallo; si lo haces igual, suma.</i></label>' +

        '<label class="hb2-lbl">Icono</label>' +
        '<div class="hb2-icos">' +
          ICO_NOMBRES.map(function (n) {
            return '<button class="hb2-icb' + (n === v.ico ? ' on' : '') + '" data-i="' + n + '" ' +
              'onclick="HB.edIco(\'' + n + '\')">' + svgIco(n, 'currentColor', 15) + '</button>';
          }).join('') +
        '</div>' +

        '<label class="hb2-lbl">Color</label>' +
        '<div class="hb2-cols">' +
          PALETA.map(function (c) {
            return '<button class="hb2-col' + (c === v.color ? ' on' : '') + '" data-c="' + c + '" ' +
              'style="background:' + c + '" onclick="HB.edCol(\'' + c + '\')"></button>';
          }).join('') +
        '</div>' +

        '<div class="hb2-ficha-pie" style="margin-top:18px">' +
          '<button class="hb2-b hb2-b-g" onclick="HB.guardarEd(' + (nuevo ? 'null' : "'" + v.id + "'") + ')">' +
            ICO_CHECK + ' ' + (nuevo ? 'Crear' : 'Guardar') + '</button>' +
          '<button class="hb2-b" onclick="HB.cerrarFicha()">Cancelar</button>' +
        '</div>' +
      '</div>';
    ov.classList.add('open');
    ov.dataset.dow = todos ? 'todos' : v.dow.join(',');
    ov.dataset.col = v.color;
    ov.dataset.ico = v.ico;
    setTimeout(function () { const n = document.getElementById('hbEdN'); if (n) n.focus(); }, 40);
  }

  /* ── Iconos de interfaz ────────────────────────────────────────────── */
  const sv = function (d, w) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  };
  const ICO_ALERTA = sv('<path d="M12 3.5 22 20H2L12 3.5Z"/><path d="M12 10v4.5M12 17.3v.2"/>', 2);
  const ICO_ESCUDO = sv('<path d="M12 3 20 6v6c0 4.4-3.2 7.8-8 9-4.8-1.2-8-4.6-8-9V6l8-3Z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>');
  const ICO_CIERRE = sv('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', 2);
  const ICO_MAS = sv('<path d="M12 5v14M5 12h14"/>', 2);
  const ICO_SYNC = sv('<path d="M4.5 10a7.5 7.5 0 0 1 13.2-3.6L20 8.5"/><path d="M20 4v4.5h-4.5"/>' +
                      '<path d="M19.5 14a7.5 7.5 0 0 1-13.2 3.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>');
  const ICO_ANCLA = sv('<path d="M9 6.5H6a3.5 3.5 0 0 0 0 7h3M15 17.5h3a3.5 3.5 0 0 0 0-7h-3"/><path d="M8.5 12h7"/>');
  const ICO_BOMBILLA = sv('<path d="M9.5 18h5M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.6.7.6 1.1h5.8c0-.4.2-.8.6-1.1A6 6 0 0 0 12 3Z"/>');
  const ICO_LAPIZ = sv('<path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="M14.5 7.5 16.5 9.5"/>');
  const ICO_BOTE = sv('<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>');
  const ICO_CHECK = sv('<path d="M5 12.5 10 17.5 19 7"/>', 2.4);

  /* ══════════════════════════════════════════════════════════════════════
     API PÚBLICA
     ══════════════════════════════════════════════════════════════════════ */
  /* ── Sincronizar el iPad y la PC, sin servidor ──────────────────────────
     Cada navegador guarda sus marcas por su cuenta: el Safari del iPad y el Chrome de la PC nunca
     se ven, aunque abran la misma página. Aquí lo de un dispositivo se copia como un código y se
     FUNDE en el otro, no lo reemplaza: por cada día y hábito queda lo más avanzado de los dos (el
     agua en 3 de 3 gana a 2 de 3), así que ninguna marca se borra. Los hábitos que solo tiene el
     otro se agregan; los que existen en los dos conservan la definición de aquí. Hecho en los dos
     sentidos, quedan iguales. */
  const SYNC_PRE = 'HABITOS1:';
  function codigoSync() {
    const json = JSON.stringify({ v: 1, def: S.def, marcas: S.marcas, desde: S.desde });
    const b = new TextEncoder().encode(json);     // los nombres llevan acentos: base64 de UTF-8
    let bin = '';
    for (let i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]);
    return SYNC_PRE + btoa(bin);
  }
  function leerCodigo(txt) {
    const t = String(txt || '').replace(/\s+/g, '');
    if (t.indexOf(SYNC_PRE) !== 0) throw new Error('eso no es un código de Hábitos: empieza con ' + SYNC_PRE);
    let d;
    try {
      const bin = atob(t.slice(SYNC_PRE.length)), b = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
      d = JSON.parse(new TextDecoder().decode(b));
    } catch (e) { throw new Error('el código llegó cortado; cópialo otra vez completo'); }
    if (!d || d.v !== 1 || typeof d.marcas !== 'object' || !Array.isArray(d.def)) throw new Error('el código está incompleto');
    return d;
  }
  function fundir(d) {
    const fuera = Object.keys(RETIRADOS).reduce(function (a, k) { return a.concat(RETIRADOS[k]); }, []);
    const ids = {};
    S.def.forEach(function (h) { ids[h.id] = true; });
    const habs = [];
    d.def.forEach(function (h) {
      if (!h || !h.id || ids[h.id] || fuera.indexOf(h.id) >= 0) return;
      S.def.push(h); ids[h.id] = true; habs.push(h.nombre || h.id);
    });
    let nuevas = 0, dias = 0;
    Object.keys(d.marcas).forEach(function (f) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f) || f > hoyISO()) return;
      const otro = d.marcas[f] || {};
      let toco = false;
      Object.keys(otro).forEach(function (id) {
        if (!ids[id]) return;
        const v = typeof otro[id] === 'number' ? otro[id] : (otro[id] ? 1 : 0);
        const a = S.marcas[f] && S.marcas[f][id];
        const va = typeof a === 'number' ? a : (a ? 1 : 0);
        if (v > va) { if (!S.marcas[f]) S.marcas[f] = {}; S.marcas[f][id] = v; nuevas++; toco = true; }
      });
      if (toco) dias++;
    });
    if (d.desde && (!S.desde || d.desde < S.desde)) S.desde = d.desde;
    guardar();
    return { nuevas: nuevas, dias: dias, habs: habs };
  }
  function pintarSync(msg) {
    const ov = document.getElementById('hb2Ficha');
    if (!ov) return;
    fichaId = null;
    const nDias = Object.keys(S.marcas).length;
    const nMarcas = Object.keys(S.marcas).reduce(function (a, f) { return a + Object.keys(S.marcas[f]).length; }, 0);
    ov.innerHTML =
      '<div class="hb2-ficha-card hb2-ed hb2-sync-card" onclick="event.stopPropagation()">' +
        '<button class="hb2-x" onclick="HB.cerrarFicha()" aria-label="Cerrar">✕</button>' +
        '<div class="hb2-eyebrow"><span class="hb2-dot"></span>' +
          '<span class="hb2-k" style="color:var(--cy)">Sincronizar</span><span class="hb2-linea"></span></div>' +
        '<div class="hb2-ficha-t" style="margin-bottom:8px"><span>Tu iPad y tu PC, con las mismas marcas</span></div>' +
        '<p class="hb2-sync-p">Cada uno guarda lo suyo y no se ven. Copia el código en uno y fúndelo en el otro: ' +
          'por cada día queda lo más avanzado de los dos, así que ninguna marca se borra. Hazlo en los dos sentidos y quedan iguales.</p>' +
        '<label class="hb2-lbl">1 · El código de este dispositivo <i>— ' + nMarcas + ' marcas en ' + nDias + ' días</i></label>' +
        '<textarea class="hb2-in hb2-ta hb2-sync-code" id="hbSyncYo" rows="3" readonly onclick="this.select()">' + codigoSync() + '</textarea>' +
        '<div class="hb2-ficha-pie" style="margin-top:8px">' +
          '<button class="hb2-b hb2-b-g" id="hbSyncCopiar" onclick="HB.syncCopiar()">' + ICO_CHECK + ' Copiar</button>' +
          (navigator.share ? '<button class="hb2-b" onclick="HB.syncCompartir()">Compartir…</button>' : '') +
        '</div>' +
        '<label class="hb2-lbl" style="margin-top:16px">2 · Pega aquí el código del otro</label>' +
        '<textarea class="hb2-in hb2-ta hb2-sync-code" id="hbSyncOtro" rows="3" placeholder="' + SYNC_PRE + '…"></textarea>' +
        '<div class="hb2-ficha-pie" style="margin-top:8px">' +
          '<button class="hb2-b hb2-b-g" onclick="HB.syncFundir()">' + ICO_SYNC + ' Fundir con lo de aquí</button></div>' +
        (msg ? '<div class="hb2-sync-msg">' + msg + '</div>' : '') +
      '</div>';
    ov.classList.add('open');
  }

  const HB = {
    sync: function () { cargar(); pintarSync(''); },
    syncCopiar: function () {
      const t = document.getElementById('hbSyncYo');
      if (!t) return;
      const listo = function () { const b = document.getElementById('hbSyncCopiar'); if (b) b.innerHTML = ICO_CHECK + ' Copiado'; };
      const aMano = function () { t.focus(); t.select(); try { document.execCommand('copy'); } catch (e) {} listo(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t.value).then(listo, aMano);
      else aMano();
    },
    syncCompartir: function () {
      const t = document.getElementById('hbSyncYo');
      if (t && navigator.share) navigator.share({ title: 'Mis hábitos', text: t.value }).catch(function () {});
    },
    syncFundir: function () {
      const t = document.getElementById('hbSyncOtro');
      if (!t || !t.value.trim()) return;
      let r;
      try { r = fundir(leerCodigo(t.value)); }
      catch (e) { pintarSync('<b style="color:var(--r)">No se pudo fundir:</b> ' + esc(e.message) + '.'); return; }
      tocado(); guardar();
      pintar();
      const pl = function (n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); };
      pintarSync(r.nuevas || r.habs.length
        ? '<b style="color:var(--g)">Listo.</b> ' + pl(r.nuevas, 'marca nueva', 'marcas nuevas') + ' en ' + pl(r.dias, 'día', 'días') +
          (r.habs.length ? ', y ' + pl(r.habs.length, 'hábito', 'hábitos') + ' que solo tenía el otro: ' + esc(r.habs.join(', ')) : '') +
          '. El código de arriba ya lo lleva todo: fúndelo en el otro dispositivo para que queden iguales.'
        : '<b style="color:var(--g)">Ya estaban iguales:</b> el otro no tenía nada que aquí faltara.');
    },
    render: function () {
      cargar();
      if (!mesVisto) mesVisto = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      pintar();
    },
    toggle: function (id, f) { toggle(id, f); },
    /* Para Mi Día (2026-09-13): los hábitos que tocan hoy con su estado y su racha, el
       toggle de hoy y el icono de trazo. Lectura pura sobre el mismo S de siempre. */
    hoy: function () {
      cargar();
      const f = hoyISO();
      return delDia(f).map(function (h) {
        return { id: h.id, nombre: h.nombre, ancla: h.ancla, hora: h.hora, color: h.color, ico: h.ico, estado: estado(h, f), racha: racha(h) };
      });
    },
    toggleHoy: function (id) { cargar(); toggle(id, hoyISO()); },
    /* La racha de un hábito por su id, o null si no existe: Mis Metas la usa para contar los
       días seguidos sin alcohol con las marcas reales, no con una fecha supuesta. */
    racha: function (id) {
      cargar();
      const h = S.def.filter(function (x) { return x.id === id; })[0];
      return h ? racha(h) : null;
    },
    ico: function (nombre, color, px) { return svgIco(nombre, color, px); },
    mes: function (n) {
      const m = new Date(mesVisto.getFullYear(), mesVisto.getMonth() + n, 1);
      if (m > new Date()) return;
      mesVisto = m;
      pintar();
      if (fichaId) pintarFicha();
    },
    ficha: function (id) { fichaId = id; pintarFicha(); },
    cierre: function (ym) { if (!S) cargar(); fichaId = null; pintarCierre(ym); },
    // Desde el cierre, la ficha del hábito se abre en ese mes.
    cierreFicha: function (id, ym) { mesVisto = baseDe(ym); pintar(); fichaId = id; pintarFicha(); },
    resumen: function (ym) { return resumenMes(ym); },
    cerrarFicha: function () {
      const ov = document.getElementById('hb2Ficha');
      if (ov) { ov.classList.remove('open'); ov.innerHTML = ''; }
      fichaId = null;
    },
    nuevo: function () { fichaId = null; editor(null); },
    editar: function (id) { editor(S.def.filter(function (h) { return h.id === id; })[0]); },

    edDow: function (d) {
      const ov = document.getElementById('hb2Ficha');
      let cur = ov.dataset.dow;
      if (d === 'todos') cur = 'todos';
      else {
        let arr = cur === 'todos' ? [] : cur.split(',').filter(function (x) { return x !== ''; }).map(Number);
        const i = arr.indexOf(d);
        if (i >= 0) arr.splice(i, 1); else arr.push(d);
        arr.sort();
        cur = arr.length ? arr.join(',') : 'todos';
      }
      ov.dataset.dow = cur;
      ov.querySelectorAll('.hb2-dow').forEach(function (b) {
        const v = b.dataset.d;
        b.classList.toggle('on', cur === 'todos' ? v === 'todos'
          : v !== 'todos' && cur.split(',').indexOf(v) >= 0);
      });
    },
    edCol: function (c) {
      const ov = document.getElementById('hb2Ficha');
      ov.dataset.col = c;
      ov.querySelectorAll('.hb2-col').forEach(function (b) { b.classList.toggle('on', b.dataset.c === c); });
    },
    edIco: function (n) {
      const ov = document.getElementById('hb2Ficha');
      ov.dataset.ico = n;
      ov.querySelectorAll('.hb2-icb').forEach(function (b) { b.classList.toggle('on', b.dataset.i === n); });
    },
    guardarEd: function (id) {
      const ov = document.getElementById('hb2Ficha');
      const nom = (document.getElementById('hbEdN').value || '').trim();
      if (!nom) { document.getElementById('hbEdN').focus(); return; }
      const ancla = (document.getElementById('hbEdA').value || '').trim();
      const hora = (document.getElementById('hbEdH').value || '').trim();
      const flex = !!document.getElementById('hbEdF').checked;
      const pasos = (document.getElementById('hbEdP').value || '').split('\n')
        .map(function (x) { return x.trim(); }).filter(function (x) { return x; });
      const dowS = ov.dataset.dow;
      const dow = dowS === 'todos' ? 'todos' : dowS.split(',').map(Number);
      const color = ov.dataset.col || PALETA[0];
      const ico = ov.dataset.ico || 'punto';

      if (id) {
        S.def.forEach(function (h) {
          if (h.id === id) { h.nombre = nom; h.ancla = ancla; h.hora = hora; h.dow = dow; h.color = color; h.ico = ico; h.pasos = pasos; h.flex = flex; }
        });
      } else {
        let base = nom.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) || 'h';
        let nid = base, k = 2;
        while (S.def.some(function (h) { return h.id === nid; })) nid = base + (k++);
        S.def.push({ id: nid, nombre: nom, ancla: ancla, hora: hora, color: color, ico: ico, dow: dow, pasos: pasos, flex: flex, desde: hoyISO() });
      }
      tocado();
      guardar();
      HB.cerrarFicha();
      pintar();
    },
    borrar: function (id) {
      const h = S.def.filter(function (x) { return x.id === id; })[0];
      if (!h) return;
      if (!confirm('¿Borrar «' + h.nombre + '»? Se pierde también su historial de marcas.')) return;
      S.def = S.def.filter(function (x) { return x.id !== id; });
      Object.keys(S.marcas).forEach(function (f) {
        delete S.marcas[f][id];
        if (!Object.keys(S.marcas[f]).length) delete S.marcas[f];
      });
      tocado();
      guardar();
      HB.cerrarFicha();
      pintar();
    }
  };

  window.HB = HB;
  window.renderHabitos = function () { HB.render(); };

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const ov = document.getElementById('hb2Ficha');
    if (ov && ov.classList.contains('open')) { e.stopPropagation(); HB.cerrarFicha(); }
  }, true);

  /* ══════════════════════════════════════════════════════════════════════
     ESTILOS — prefijo hb2- porque hb- ya es de Habilidades Base.
     Usa las variables del tema del Dashboard, así que sigue el modo
     claro/oscuro sin una sola regla extra.
     ══════════════════════════════════════════════════════════════════════ */
  const CSS = `
/* ── MODO DE NOCHE (el de por defecto) ─────────────────────────────────
   El HUD nació sobre un fondo casi negro: la retícula, las manchas y el glow
   de las celdas viven de eso. El slide fija sus propias variables de
   superficie en vez de heredar las del tema, porque las del Dashboard oscuro
   son otras (fondo #05050a, grises distintos). El modo de día va más abajo. */
.theme-habitos,.hb2-ficha-ov{
  --bg:#04040c; --text:#f4f4f8; --text2:#9a9db3; --text3:#7d8199;
  --ov:255,255,255;
  --g:#00e87a; --o:#ff8a3d; --w:#ffd93d; --r:#ff5c5c; --cy:#00e0c0; --p:#b06eff;
  --g-rgb:0,232,122; --o-rgb:255,138,61; --r-rgb:255,92,92; --w-rgb:255,217,61;
  --cy-rgb:0,224,192;
}
.theme-habitos{background:#04040c;padding-right:max(1.6vw,18px)}
.theme-habitos .slide-title,.theme-habitos .eyebrow{color:var(--text)}

/* ── MODO DE DÍA ───────────────────────────────────────────────────────
   Adán: "debe haber un modo de día, el de noche ya está". Sigue el sol/luna
   de la barra (data-theme="light"). Sigue siendo el mismo HUD: misma
   retícula, mismas esquinas cortadas, misma malla en fuga — pero sobre un
   blanco frío con tinte cian, los acentos en los pasos oscuros del tema claro
   del Dashboard (los mismos que usan las demás pantallas, así el verde de
   aquí es el verde de allá) y la luz convertida en tinta: donde de noche
   brilla, de día se subraya. Los paneles son más claros que el fondo, no
   más oscuros, que es lo que hace que lean como tarjetas a plena luz. */
:root[data-theme="light"] .theme-habitos,:root[data-theme="light"] .hb2-ficha-ov{
  --bg:#eef2f7; --text:#12141c; --text2:#4d5266; --text3:#666b82;
  --ov:8,14,30;
  --g:#00a758; --o:#b8632c; --w:#a8790a; --r:#c81e3a; --cy:#047a6b; --p:#7f4fb8;
  --g-rgb:0,167,88; --o-rgb:184,99,44; --r-rgb:200,30,58; --w-rgb:168,121,10;
  --cy-rgb:4,122,107;
}
:root[data-theme="light"] .theme-habitos{background:#eef2f7}
/* El fondo: las manchas bajan de intensidad y la violeta pasa al violeta del
   tema claro; la retícula sube un punto porque la tinta oscura sobre claro
   se ve menos que la luz sobre negro. */
:root[data-theme="light"] .hb2-bg-net{
  background-image:linear-gradient(rgba(var(--cy-rgb),.075) 1px,transparent 1px),
    linear-gradient(90deg,rgba(var(--cy-rgb),.075) 1px,transparent 1px)}
:root[data-theme="light"] .hb2-bg-a{background:radial-gradient(ellipse at center,rgba(var(--cy-rgb),.13),transparent 68%)}
:root[data-theme="light"] .hb2-bg-b{background:radial-gradient(ellipse at center,rgba(127,79,184,.12),transparent 68%)}
:root[data-theme="light"] .hb2-bg-h{
  background:linear-gradient(90deg,transparent,rgba(var(--cy-rgb),.45),rgba(127,79,184,.35),transparent);
  box-shadow:0 0 18px rgba(var(--cy-rgb),.25)}
:root[data-theme="light"] .hb2-bg-f{opacity:.5}
/* Paneles: blanco casi opaco sobre el fondo gris-azul, sombra suave en vez de negra */
:root[data-theme="light"] .hb2-panel{
  background:linear-gradient(160deg,rgba(255,255,255,.93),rgba(255,255,255,.74));
  border-color:rgba(var(--cy-rgb),.22);
  box-shadow:0 10px 30px rgba(20,30,60,.10),inset 0 1px 0 #fff}
:root[data-theme="light"] .hb2-hot{border-color:rgba(var(--r-rgb),.4);
  background:linear-gradient(160deg,rgba(var(--r-rgb),.10),rgba(var(--r-rgb),.03))}
:root[data-theme="light"] .hb2-hoypill{
  background:linear-gradient(160deg,rgba(var(--w-rgb),.14),rgba(var(--w-rgb),.04))}
/* Los glows de texto y del anillo: de día se quedan en un halo corto */
:root[data-theme="light"] .hb2-hoypill-n b{text-shadow:none}
:root[data-theme="light"] .hb2-anillo-w circle:last-child{filter:drop-shadow(0 0 4px rgba(var(--cy-rgb),.35))}
:root[data-theme="light"] .hb2-dot{box-shadow:0 0 6px rgba(var(--cy-rgb),.5)}
:root[data-theme="light"] .hb2-pf-ret span{background:#f7f9fc}
/* Los colores propios de cada hábito son neón (nacieron para el negro): un
   icono amarillo #ffd93d sobre blanco no se ve. Se oscurecen al pintar, sin
   tocar el dato, que sigue siendo el mismo en los dos modos. */
:root[data-theme="light"] .hb2-ico svg,:root[data-theme="light"] .hb2-ficha-t svg,
:root[data-theme="light"] .hb2-ficha-card .hb2-eyebrow{filter:brightness(.68) saturate(1.35)}
/* La ficha: velo gris-azul en vez de negro, tarjeta blanca */
:root[data-theme="light"] .hb2-ficha-ov{background:rgba(20,26,40,.45)}
:root[data-theme="light"] .hb2-ficha-card{background:linear-gradient(160deg,#ffffff,#f3f5fa);
  box-shadow:0 24px 60px rgba(20,30,60,.28)}
:root[data-theme="light"] .hb2-in[type=time]{color-scheme:light}

/* ── EL FONDO: cuatro capas, todas CSS, ni una imagen ──────────────────
   Va en el <section> y no dentro de #habitosSlide, porque .slide-inner está
   limitado a 1400px y el fondo tiene que llegar a los bordes de la pantalla.
   Las manchas por defecto del slide se apagan: aquí manda esta retícula. */
.theme-habitos::before,.theme-habitos::after{display:none}
.hb2-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.hb2-bg i{position:absolute;display:block}
.hb2-bg-net{inset:0;
  background-image:linear-gradient(rgba(var(--cy-rgb),.055) 1px,transparent 1px),
    linear-gradient(90deg,rgba(var(--cy-rgb),.055) 1px,transparent 1px);
  background-size:46px 46px;
  -webkit-mask-image:radial-gradient(ellipse 120% 85% at 50% 30%,#000 30%,transparent 78%);
  mask-image:radial-gradient(ellipse 120% 85% at 50% 30%,#000 30%,transparent 78%)}
.hb2-bg-a{width:1100px;height:760px;left:-240px;top:-380px;filter:blur(18px);
  background:radial-gradient(ellipse at center,rgba(var(--cy-rgb),.2),transparent 68%)}
.hb2-bg-b{width:1000px;height:700px;right:-220px;bottom:-320px;filter:blur(18px);
  background:radial-gradient(ellipse at center,rgba(176,110,255,.19),transparent 68%)}
.hb2-bg-h{left:0;right:0;bottom:210px;height:1px;
  background:linear-gradient(90deg,transparent,rgba(var(--cy-rgb),.55),rgba(176,110,255,.4),transparent);
  box-shadow:0 0 22px rgba(var(--cy-rgb),.45)}
/* La malla en fuga: la que da la sensación de estar dentro de algo */
.hb2-bg-f{left:-30%;right:-30%;bottom:-46px;height:300px;opacity:.72;
  transform:perspective(340px) rotateX(62deg);transform-origin:50% 100%;
  background-image:linear-gradient(rgba(var(--cy-rgb),.3) 1px,transparent 1px),
    linear-gradient(90deg,rgba(var(--cy-rgb),.22) 1px,transparent 1px);
  background-size:56px 40px;
  -webkit-mask-image:linear-gradient(to top,#000,transparent 72%);
  mask-image:linear-gradient(to top,#000,transparent 72%)}
.hb2-bg-s{inset:0;background:repeating-linear-gradient(0deg,rgba(var(--ov),.018) 0 1px,transparent 1px 3px)}

#habitosSlide{display:flex;flex-direction:column;gap:11px;height:100%;min-height:0}

/* ── Panel con esquinas cortadas ──────────────────────────────────────── */
.hb2-panel{position:relative;
  background:linear-gradient(160deg,rgba(var(--ov),.055),rgba(var(--ov),.022));
  border:1px solid rgba(var(--cy-rgb),.16);
  clip-path:polygon(0 12px,12px 0,calc(100% - 12px) 0,100% 12px,100% calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,0 calc(100% - 12px));
  box-shadow:0 10px 40px rgba(0,0,0,.45),inset 0 1px 0 rgba(var(--ov),.06)}
.hb2-hot{border-color:rgba(var(--r-rgb),.4);
  background:linear-gradient(160deg,rgba(var(--r-rgb),.13),rgba(var(--r-rgb),.05))}

.hb2-k{font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--text3)}
.hb2-linea{width:44px;height:1px;flex-shrink:0;display:block;
  background:linear-gradient(90deg,rgba(var(--cy-rgb),.5),transparent)}
.hb2-dot{width:7px;height:7px;border-radius:50%;background:var(--cy);flex-shrink:0;
  box-shadow:0 0 12px var(--cy);display:block}
.hb2-eyebrow{display:flex;align-items:center;gap:9px;margin-bottom:5px}
/* El rótulo de la pantalla mide lo que los de las demás (.eyebrow del Dashboard): 14 px a 2048, 11 en el celular. */
.hb2-rotulo{gap:10px;margin-bottom:8px}
.hb2-rotulo .hb2-k{font-family:var(--font);font-size:clamp(11px,1.1vw,14px);letter-spacing:.22em}
.hb2-rotulo .hb2-dot{width:8px;height:8px}

/* ── Cabecera ─────────────────────────────────────────────────────────── */
.hb2-hd{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-shrink:0}
.hb2-titulo{font-family:var(--font-title);font-size:clamp(21px,2.4vw,32px);font-weight:600;
  letter-spacing:-.01em;line-height:1.06;color:var(--text)}
.hb2-hd-r{display:flex;align-items:center;gap:10px;flex-shrink:0}
/* La frase del día: itálica bajo el título, con el autor en mono pequeño */
.hb2-frase{display:flex;align-items:baseline;gap:9px;margin-top:6px;max-width:760px}
.hb2-frase-t{font-size:12.5px;font-style:italic;color:var(--text2);line-height:1.4}
.hb2-frase-a{font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:.14em;
  text-transform:uppercase;color:var(--text3);white-space:nowrap;flex-shrink:0}
.hb2-frase-a::before{content:'— '}
.hb2-mes{padding:7px 12px;display:flex;align-items:center;gap:8px;
  font-family:var(--mono);font-size:11.5px;font-weight:700;color:var(--text2);
  letter-spacing:.1em;text-transform:uppercase}
.hb2-mb{width:19px;height:19px;border:0;background:transparent;color:var(--text3);
  cursor:pointer;font-family:var(--mono);font-size:14px;line-height:1;padding:0}
.hb2-mb:hover:not(:disabled){color:var(--cy)}
.hb2-mb:disabled{opacity:.25;cursor:default}
.hb2-hoypill{padding:8px 15px;display:flex;align-items:center;gap:12px;
  border-color:rgba(var(--w-rgb),.4);
  background:linear-gradient(160deg,rgba(var(--w-rgb),.14),rgba(var(--w-rgb),.04))}
.hb2-hoypill-n{display:flex;align-items:baseline;gap:2px;font-family:var(--mono)}
.hb2-hoypill-n b{font-size:24px;font-weight:700;color:var(--w);text-shadow:0 0 18px rgba(var(--w-rgb),.6)}
.hb2-hoypill-n i{font-size:12px;font-style:normal;font-weight:700;color:var(--text3)}

/* ── Telemetría ───────────────────────────────────────────────────────── */
.hb2-tel{display:flex;gap:11px;flex-shrink:0;height:156px}
.hb2-anillo{width:184px;flex-shrink:0;padding:13px 15px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;gap:7px}
.hb2-anillo .hb2-k{align-self:flex-start}
.hb2-anillo-w{position:relative;width:88px;height:88px}
.hb2-anillo-w svg{width:88px;height:88px;transform:rotate(-90deg)}
.hb2-anillo-w circle:last-child{filter:drop-shadow(0 0 7px rgba(var(--cy-rgb),.75))}
.hb2-anillo-c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
  justify-content:center;font-family:var(--mono)}
.hb2-anillo-c b{font-size:24px;font-weight:700;color:var(--cy);line-height:1}
.hb2-anillo-c i{font-size:9px;font-style:normal;font-weight:700;color:var(--text3);margin-top:2px}

.hb2-sindatos{flex:1;display:flex;align-items:center;justify-content:center;
  font-size:11px;color:var(--text3);text-align:center;line-height:1.4}

/* El perfil por día de la semana ocupa todo lo que dejan el anillo y las
   cifras. La gráfica a la izquierda, el hallazgo a la derecha. */
.hb2-perfil{flex:1;min-width:0;padding:13px 17px 10px;display:flex;flex-direction:column;gap:5px}
.hb2-pf-hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.hb2-pf-body{display:flex;gap:15px;flex:1;min-height:0}
.hb2-pf-g{flex:1;min-width:0;position:relative}
/* La retícula, debajo de las columnas: cuatro líneas tenues y la base firme;
   la media punteada en cian. Empieza a 14px, justo bajo la fila de porcentajes. */
.hb2-pf-ret{position:absolute;left:0;right:0;top:14px;height:66px;pointer-events:none}
.hb2-pf-ret i,.hb2-pf-ret b{position:absolute;left:0;right:0;border-top:1px solid rgba(var(--ov),.09)}
.hb2-pf-ret i.hb2-pf-base{bottom:0;border-top-color:rgba(var(--ov),.18)}
.hb2-pf-ret b{border-top:1px dashed rgba(var(--cy-rgb),.6)}
.hb2-pf-ret span{position:absolute;right:0;font-family:var(--mono);font-size:8.5px;font-weight:700;
  letter-spacing:.14em;text-transform:uppercase;color:var(--cy);background:var(--bg);padding:0 4px;line-height:1.2}
.hb2-pf-cols{position:relative;display:flex;gap:7px;height:100%;padding-right:64px}
.hb2-pf-col{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;border-radius:8px}
.hb2-pf-hoy{background:rgba(var(--cy-rgb),.07)}
.hb2-pf-pct{font-family:var(--mono);font-size:10.5px;font-weight:700;color:var(--text);height:11px;line-height:1}
.hb2-pf-bw{width:100%;height:66px;display:flex;align-items:flex-end;justify-content:center}
.hb2-pf-bw u{display:block;width:34px;max-width:60%;border-radius:4px 4px 2px 2px;text-decoration:none}
.hb2-pf-d{font-family:var(--mono);font-size:8.5px;font-weight:700;letter-spacing:.2em;margin-top:2px;line-height:1.2}
.hb2-pf-n{font-family:var(--mono);font-size:8px;font-weight:700;color:var(--text3);line-height:1}
.hb2-pf-sep{width:1px;align-self:stretch;background:rgba(var(--cy-rgb),.18);flex-shrink:0}
.hb2-pf-call{width:206px;flex-shrink:0;display:flex;flex-direction:column;justify-content:center;gap:6px}
.hb2-pf-call-h{display:flex;align-items:center;gap:6px}
.hb2-pf-call-h svg{width:12px;height:12px;flex-shrink:0}
.hb2-pf-call-d{display:flex;align-items:baseline;gap:7px;font-family:var(--mono);font-weight:700}
.hb2-pf-call-d b{font-size:22px;color:var(--text);line-height:1}
.hb2-pf-call-d i{font-size:12px;font-style:normal}
.hb2-pf-call-t{font-size:10.5px;line-height:1.4;color:var(--text2)}
.hb2-pf-call-t b{color:var(--text)}
.hb2-pf-call-t span{font-family:var(--mono);font-size:9.5px;font-weight:700;color:var(--text3)}
.hb2-pf-call-m{display:flex;align-items:baseline;gap:6px;font-family:var(--mono);font-weight:700;margin-top:1px}
.hb2-pf-call-m b{font-size:10.5px;color:var(--g)}
.hb2-pf-call-m i{font-size:9px;font-style:normal;color:var(--text3)}

/* Las barras chicas de la ficha ("Dónde se te cae") */
.hb2-pbs{display:flex;align-items:flex-end;justify-content:space-between;gap:5px;flex:1;min-height:0}
.hb2-pb{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;
  justify-content:flex-end}
.hb2-pb span{font-family:var(--mono);font-size:8.5px;font-weight:700}
.hb2-pb u{display:block;width:100%;border-radius:4px 4px 2px 2px;text-decoration:none}
.hb2-pb i{font-family:var(--mono);font-size:8px;font-style:normal;font-weight:700;letter-spacing:.1em}

.hb2-kpis{width:238px;flex-shrink:0;display:grid;grid-template-columns:1fr 1fr;
  grid-template-rows:1fr 1fr;gap:7px}
.hb2-kpi{padding:9px 11px;display:flex;flex-direction:column;justify-content:center;gap:3px}
.hb2-kpi-v{display:flex;align-items:baseline;gap:4px;font-family:var(--mono)}
.hb2-kpi-v b{font-size:21px;font-weight:700;line-height:1}

/* ── Cuadrícula ───────────────────────────────────────────────────────── */
.hb2-grid{flex:1;min-height:0;padding:13px 16px;display:flex;flex-direction:column;gap:7px}
.hb2-grid-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0}
.hb2-grid-hd .hb2-leg{order:1;margin-left:auto}
.hb2-grid-t{display:flex;align-items:center;gap:9px}
.hb2-leg{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.hb2-leg-i{display:flex;align-items:center;gap:5px;font-size:9.5px;color:var(--text3)}
.hb2-leg-i .hb2-c{flex:none;width:12px;min-width:12px;max-width:12px;height:12px;aspect-ratio:auto;
  border-radius:3px;font-size:0;cursor:default}
/* El scroll HORIZONTAL envuelve la tabla entera para que cabecera, filas y
   totales scrollen juntos y nunca se desalineen. El VERTICAL vive solo en
   .hb2-filasw: si la ventana es baja, scrollean los hábitos y la fila de
   totales sigue a la vista, que es donde tiene que estar. */
.hb2-scroll{flex:1;min-height:0;overflow-x:auto;overflow-y:hidden;display:flex}
.hb2-tabla{flex:1;min-width:max-content;width:100%;min-height:0;display:flex;flex-direction:column}
.hb2-filasw{flex:1;min-height:0;overflow-y:auto}
/* Mismo padding lateral que .hb2-fila (5px): sin él la cabecera arrancaba 5px
   antes que las celdas y las letras de los días no caían sobre su columna. */
.hb2-cab{display:flex;align-items:flex-end;gap:10px;flex:none;padding:0 5px 3px}
.hb2-nom-sp{width:168px;flex-shrink:0}
.hb2-dn{flex:1 1 0;min-width:30px;max-width:44px;text-align:center;font-family:var(--mono);
  font-size:8px;font-weight:700;padding-bottom:2px}
.hb2-filas{display:flex;flex-direction:column;min-height:100%}
/* flex:1 0 33px - crece si sobra alto, pero NUNCA por debajo de 33px. Con 12
   hábitos y poco alto, antes se comprimían hasta solaparse con los totales. */
.hb2-fila{display:flex;align-items:center;gap:10px;padding:1px 5px;border-radius:9px;
  flex:1 0 33px;border-bottom:1px solid rgba(var(--ov),.04);transition:background .15s}
.hb2-fila:hover{background:rgba(var(--ov),.03)}
.hb2-fila.peligro{background:rgba(var(--r-rgb),.055)}
.hb2-nom{width:168px;flex-shrink:0;min-width:0;display:flex;align-items:center;gap:7px;
  background:none;border:0;padding:0;cursor:pointer;font-family:inherit;text-align:left}
.hb2-ico{width:26px;height:26px;border-radius:8px;flex-shrink:0;display:flex;align-items:center;
  justify-content:center;background:rgba(var(--ov),.05);border:1px solid rgba(var(--ov),.1)}
.hb2-nom-t{min-width:0;display:flex;flex-direction:column}
.hb2-nom-n{font-size:12px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis}
.hb2-nom:hover .hb2-nom-n{color:var(--cy)}
.hb2-nom-a{font-size:9px;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hb2-nom-a b{font-family:var(--mono);font-weight:700;color:var(--cy);letter-spacing:.04em}
/* Las tres filas (cabecera, hábitos, totales) comparten este contenedor con
   flex:1, y cada celda se reparte el ancho entre 30 y 42px con aspect-ratio 1.
   Así la cuadrícula crece con la pantalla en vez de quedarse en 30px fijos. */
.hb2-celdas{display:flex;gap:2px;flex:1;min-width:0}
.hb2-rac{width:98px;flex-shrink:0;display:flex;align-items:center;justify-content:flex-end;
  gap:8px;padding-right:2px}
.hb2-rac-n{text-align:right}
.hb2-rac-n b{display:block;font-family:var(--mono);font-size:15px;font-weight:700;line-height:1}
.hb2-rac-n i{display:block;width:34px;height:2.5px;border-radius:2px;margin-top:3px;
  background:rgba(var(--ov),.1);overflow:hidden}
.hb2-rac-n u{display:block;height:100%;border-radius:2px;text-decoration:none}
.hb2-rec{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--text3);
  min-width:18px;text-align:right}
.hb2-cab .hb2-rac,.hb2-tot .hb2-rac{gap:13px}

/* ── La celda ─────────────────────────────────────────────────────────── */
.hb2-c{flex:1 1 0;min-width:30px;max-width:44px;aspect-ratio:1;border-radius:8px;display:flex;
  align-items:center;justify-content:center;position:relative;cursor:pointer;
  font-family:var(--mono);font-size:11px;font-weight:700;
  transition:transform .12s,box-shadow .12s}
.hb2-c:hover{transform:translateY(-2px) scale(1.08);z-index:4}
/* EL PASADO VA APAGADO, HOY ENCENDIDO. Las celdas de días anteriores se pueden
   marcar y desmarcar igual que la de hoy (se te olvidó anotar ayer, lo corriges),
   pero con el mismo brillo no se distinguía qué día era el vivo. Un día pasado
   cumplido es verde tenue sin glow; fallado, rojo tenue. Al pasar el ratón se
   encienden: es la señal de que se pueden tocar. Hoy conserva el brillo entero. */
.hb2-ok{background:rgba(var(--g-rgb),.11);color:rgba(var(--g-rgb),.72);
  border:1px solid rgba(var(--g-rgb),.36)}
.hb2-ok:hover{background:rgba(var(--g-rgb),.22);color:var(--g);border-color:rgba(var(--g-rgb),.75);
  box-shadow:0 0 12px rgba(var(--g-rgb),.3)}
.hb2-no{background:rgba(var(--r-rgb),.06);color:rgba(var(--r-rgb),.62);border:1px solid rgba(var(--r-rgb),.26)}
.hb2-no:hover{background:rgba(var(--r-rgb),.12);color:var(--r);border-color:rgba(var(--r-rgb),.48)}
/* Hoy cumplido: el verde entero, con borde encendido y glow — el único que brilla */
.hb2-hoyok{background:rgba(var(--g-rgb),.24);color:var(--g);
  border:1px solid rgba(var(--g-rgb),.8);
  box-shadow:0 0 12px rgba(var(--g-rgb),.3),inset 0 0 12px rgba(var(--g-rgb),.15)}
.hb2-off{background:rgba(var(--ov),.026);color:rgba(var(--ov),.15);cursor:default}
.hb2-off:hover{transform:none}
/* Una celda neutra que sí responde (anterior al arranque, o flexible): el
   cursor y el hover lo dicen aunque en reposo no se distinga */
.hb2-off[onclick]{cursor:pointer}
.hb2-off[onclick]:hover{transform:translateY(-2px) scale(1.08);color:var(--cy);
  background:rgba(var(--cy-rgb),.08);border:1px solid rgba(var(--cy-rgb),.4)}
.hb2-fut{background:rgba(var(--ov),.038);color:rgba(var(--ov),.19);
  border:1px solid rgba(var(--ov),.045);cursor:default}
.hb2-fut:hover{transform:none}
.hb2-hoy{background:rgba(var(--w-rgb),.09);color:var(--w);border:1.5px dashed rgba(var(--w-rgb),.85)}
.hb2-hoyok{box-shadow:0 0 0 2px rgba(var(--w-rgb),.9),0 0 16px rgba(var(--g-rgb),.55),
  inset 0 1px 0 rgba(255,255,255,.4)}
/* La palomita dentro de la celda cumplida: a este tamaño el color solo no basta */
.hb2-ok::after,.hb2-hoyok::after{content:'';position:absolute;right:11%;bottom:11%;
  width:13%;height:23%;border:solid var(--g);border-width:0 2px 2px 0;
  transform:rotate(42deg);filter:drop-shadow(0 0 3px rgba(var(--g-rgb),.9))}
.hb2-ok::after{border-color:rgba(var(--g-rgb),.6);filter:none}
.hb2-ok:hover::after{border-color:var(--g);filter:drop-shadow(0 0 3px rgba(var(--g-rgb),.9))}
/* Un día a medias en un hábito por pasos: el relleno sube con lo que llevas.
   El número se queda por encima, para que siga leyéndose. */
.hb2-parc{border:1px solid rgba(var(--g-rgb),.45);color:var(--g)}
.hb2-no.hb2-parc{border-color:rgba(var(--g-rgb),.3);color:rgba(var(--g-rgb),.65)}
.hb2-parc u{position:absolute;left:0;right:0;bottom:0;display:block;text-decoration:none;
  background:rgba(var(--g-rgb),.3);z-index:0}
.hb2-c span{position:relative;z-index:1}
/* Flexible, día que no toca: tocable. El punteado tenue lo distingue de una
   neutra de verdad sin gritar; al pasar el ratón se ve que responde. */
.hb2-flexoff{cursor:pointer;border:1px dashed rgba(var(--cy-rgb),.22);color:rgba(var(--ov),.22)}
.hb2-flexoff:hover{transform:translateY(-2px) scale(1.08);border-color:rgba(var(--cy-rgb),.55);
  color:var(--cy);background:rgba(var(--cy-rgb),.08)}
.hb2-finde{background:rgba(var(--ov),.03)}
.hb2-colhoy{background:linear-gradient(180deg,rgba(var(--w-rgb),.16),rgba(var(--w-rgb),.04));
  box-shadow:0 0 0 1px rgba(var(--w-rgb),.22)}

/* La lectura vertical */
.hb2-tot{display:flex;align-items:flex-end;gap:10px;flex:none;padding:6px 5px 0;
  border-top:1px solid rgba(var(--cy-rgb),.14)}
.hb2-tt{flex:1 1 0;min-width:30px;max-width:44px;display:flex;flex-direction:column;align-items:center;gap:2px}
.hb2-tt span{font-family:var(--mono);font-size:8px;font-weight:700;min-height:10px}
.hb2-tt i{width:100%;height:22px;display:flex;align-items:flex-end;font-style:normal}
.hb2-tt u{width:100%;border-radius:3px 3px 1px 1px;text-decoration:none;display:block}

.hb2-add{flex-shrink:0;display:flex;align-items:center;gap:5px;order:2;
  padding:5px 11px;border-radius:9px;border:1px dashed rgba(var(--ov),.18);background:transparent;
  color:var(--text3);font-family:inherit;font-size:10.5px;font-weight:600;cursor:pointer;
  transition:border-color .15s,color .15s,background .15s}
.hb2-add:hover{border-color:var(--cy);color:var(--cy);background:rgba(var(--cy-rgb),.06)}
.hb2-add svg{width:12px;height:12px}

/* ── Pie ──────────────────────────────────────────────────────────────── */
.hb2-pie{display:flex;gap:11px;flex-shrink:0}
.hb2-aviso{width:340px;flex-shrink:0;padding:10px 14px}
.hb2-aviso-h{display:flex;align-items:center;gap:7px;margin-bottom:5px;color:var(--r)}
.hb2-aviso-h svg{width:13px;height:13px;flex-shrink:0}
.hb2-aviso-h span{font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:.16em;
  text-transform:uppercase}
.hb2-aviso-d{font-size:11px;line-height:1.45;color:var(--text2)}
.hb2-aviso-d b{color:var(--text)}
.hb2-hoy{flex:1;min-width:0;padding:10px 14px;display:flex;align-items:center;gap:12px}
.hb2-hoy-n{flex-shrink:0}
.hb2-hoy-n span:first-child{display:block}
.hb2-hoy-n>span:last-child{display:flex;align-items:baseline;gap:2px;margin-top:3px;font-family:var(--mono)}
.hb2-hoy-n b{font-size:18px;font-weight:700;color:var(--w)}
.hb2-hoy-n i{font-size:11px;font-style:normal;font-weight:700;color:var(--text3)}
.hb2-barra{width:78px;height:4px;border-radius:3px;background:rgba(var(--ov),.1);
  overflow:hidden;margin-top:6px}
.hb2-barra u{display:block;height:100%;border-radius:3px;text-decoration:none;
  background:linear-gradient(90deg,var(--g),var(--cy));
  box-shadow:0 0 8px rgba(var(--g-rgb),.55);transition:width .3s}
.hb2-sep{width:1px;align-self:stretch;background:rgba(var(--cy-rgb),.18);flex-shrink:0}
.hb2-chips{display:flex;gap:6px;flex:1;min-width:0;flex-wrap:wrap;overflow-y:auto;max-height:64px}
.hb2-chip{display:flex;align-items:center;gap:7px;padding:6px 10px;border-radius:9px;cursor:pointer;
  background:rgba(var(--ov),.035);border:1px solid rgba(var(--ov),.09);font-family:inherit;
  font-size:11px;font-weight:600;color:var(--text2);transition:background .15s,border-color .15s}
.hb2-chip:hover{background:rgba(var(--ov),.07)}
.hb2-chip.on{background:rgba(var(--g-rgb),.1);border-color:rgba(var(--g-rgb),.32);color:var(--text)}
.hb2-box{width:15px;height:15px;border-radius:5px;flex-shrink:0;display:flex;align-items:center;
  justify-content:center;background:rgba(var(--ov),.04);border:1.5px solid rgba(var(--ov),.22);
  transition:background .16s,border-color .16s}
.hb2-chip.on .hb2-box{background:rgba(var(--g-rgb),.18);border-color:var(--g);
  box-shadow:0 0 10px rgba(var(--g-rgb),.35)}
/* La palomita va en VERDE sobre fondo tenue, no en negro sobre verde sólido. */
.hb2-box svg{width:11px;height:11px;fill:none;stroke:var(--g);stroke-width:3.4;
  stroke-linecap:round;stroke-linejoin:round;
  filter:drop-shadow(0 0 4px rgba(var(--g-rgb),.7))}
/* La casilla hace de vaso: el relleno sube con cada paso dado. */
.hb2-box{position:relative;overflow:hidden}
.hb2-box u{position:absolute;left:0;right:0;bottom:0;display:block;text-decoration:none;
  background:rgba(var(--g-rgb),.5)}
.hb2-chip-n{font-family:var(--mono);font-size:9.5px;font-style:normal;font-weight:700;
  color:var(--g);margin-left:1px}
.hb2-chip-x{border-style:dashed;opacity:.8}
.hb2-chip-x.on{opacity:1}
.hb2-flex-l{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-top:11px;cursor:pointer}
.hb2-flex-l input{width:15px;height:15px;accent-color:var(--cy);margin:0}
.hb2-flex-l span{font-size:12px;font-weight:600;color:var(--text)}
.hb2-flex-l i{flex-basis:100%;font-style:normal;font-size:10px;color:var(--text3);line-height:1.4;padding-left:23px}
.hb2-vacio{font-size:11px;color:var(--text3);line-height:1.5}

/* ── La ficha ─────────────────────────────────────────────────────────── */
.hb2-ficha-ov{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.68);backdrop-filter:blur(7px);
  display:none;align-items:center;justify-content:center;padding:24px}
.hb2-ficha-ov.open{display:flex}
/* 1040px: el doble de antes. Con ese ancho el contenido va en dos columnas y
   la ficha entera cabe sin scrollear en 950px de alto. El editor (.hb2-ed)
   conserva 520px: un formulario no gana nada con inputs de un metro. */
.hb2-ficha-card{position:relative;width:100%;max-width:1040px;max-height:100%;overflow-y:auto;
  padding:22px 26px;border:1px solid rgba(var(--cy-rgb),.2);
  clip-path:polygon(0 14px,14px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 14px),calc(100% - 14px) 100%,14px 100%,0 calc(100% - 14px));
  box-shadow:0 24px 70px rgba(0,0,0,.6)}
/* color explícito: el overlay es position:fixed fuera del <section> y heredaba el
   texto oscuro del tema claro — el título salía negro sobre negro. */
.hb2-ficha-card{background:linear-gradient(160deg,#0b0b18,#07070f);color:var(--text)}
.hb2-ficha-card.hb2-ed{max-width:520px}
.hb2-ficha-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;margin-top:2px}
.hb2-ficha-col{min-width:0}
.hb2-ficha-col>.hb2-panel:last-child{margin-bottom:0}
.hb2-x{position:absolute;top:15px;right:15px;width:28px;height:28px;border-radius:50%;
  border:1px solid rgba(var(--ov),.12);background:rgba(var(--ov),.05);color:var(--text2);
  cursor:pointer;font-size:12px;font-family:inherit;line-height:1;z-index:2}
.hb2-x:hover{background:rgba(var(--ov),.12);color:var(--text)}
.hb2-ficha-t{display:flex;align-items:center;gap:10px;font-family:var(--font-title);font-size:27px;
  font-weight:600;line-height:1.15;margin:6px 0 8px;padding-right:34px}
.hb2-ficha-t svg{flex-shrink:0}
.hb2-ficha-a{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--text2)}
.hb2-ficha-a svg{width:13px;height:13px;color:var(--cy);flex-shrink:0}
.hb2-ficha-dow{font-size:10.5px;color:var(--text3);margin:5px 0 14px}
.hb2-ficha-dow b{font-family:var(--mono);color:var(--cy)}
/* Qué hacer: va lo primero después del anclaje, porque es lo que se abre a leer */
.hb2-qh{padding:13px 15px;margin-bottom:11px}
.hb2-qh-hd{display:flex;align-items:center;gap:9px;margin-bottom:9px}
.hb2-qh-hoy{padding:10px 12px;border-radius:9px;background:rgba(var(--o-rgb),.08);
  border:1px solid rgba(var(--o-rgb),.28);margin-bottom:9px}
.hb2-qh-hoy b{display:block;font-size:12.5px;font-weight:700;color:var(--text);margin:4px 0 5px}
.hb2-qh-hoy p{font-size:11px;line-height:1.5;color:var(--text2)}
.hb2-qh-sem{list-style:none;display:flex;flex-wrap:wrap;gap:5px 12px;margin-bottom:9px}
.hb2-qh-sem li{font-size:10.5px;color:var(--text3)}
.hb2-qh-sem li b{font-family:var(--mono);color:var(--cy);margin-right:3px}
.hb2-qh-lista{list-style:none;display:flex;flex-direction:column;gap:6px}
.hb2-qh-lista li{position:relative;padding-left:14px;font-size:11.5px;line-height:1.5;color:var(--text2)}
.hb2-qh-lista li::before{content:'';position:absolute;left:0;top:8px;width:5px;height:5px;
  border-radius:50%;background:var(--cy);box-shadow:0 0 6px rgba(var(--cy-rgb),.6)}
.hb2-qh-lista li b{color:var(--text)}
.hb2-qh-lista li.hb2-qh-sec{padding-left:0;margin-top:4px;font-family:var(--mono);font-size:8px;
  font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--text3)}
.hb2-qh-lista li.hb2-qh-sec::before{display:none}
.hb2-qh-lista + .hb2-qh-lista{margin-top:8px;padding-top:8px;border-top:1px solid rgba(var(--ov),.07)}
.hb2-qh-vacio{font-size:11px;color:var(--text3);line-height:1.5}
.hb2-ta{resize:vertical;min-height:72px;line-height:1.45;font-size:12px}
.hb2-lbl-nota{font-size:10px;color:var(--text3);margin-top:5px;line-height:1.4}
.hb2-ficha-rac{padding:13px 15px;margin-bottom:11px}
.hb2-ficha-rac-r{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:9px}
.hb2-ficha-big{font-family:var(--mono);font-size:28px;font-weight:700;line-height:1;margin-top:5px;
  display:flex;align-items:baseline;gap:5px}
.hb2-ficha-big i{font-family:var(--mono);font-size:8px;font-style:normal;font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--text3)}
.hb2-ficha-bar{height:5px;border-radius:3px;background:rgba(var(--ov),.08);overflow:hidden}
.hb2-ficha-bar u{display:block;height:100%;text-decoration:none;
  background:linear-gradient(90deg,var(--o),var(--w))}
.hb2-ficha-cal{padding:13px 15px;margin-bottom:11px}
.hb2-ficha-cal-hd{display:flex;align-items:center;justify-content:space-between;gap:10px;
  margin-bottom:9px;text-transform:capitalize}
.hb2-fdow,.hb2-fcal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.hb2-fdow span{text-align:center;font-family:var(--mono);font-size:8.5px;font-weight:700;
  color:var(--text3);letter-spacing:.1em;margin-bottom:3px}
.hb2-fd{height:25px;border-radius:6px;display:flex;align-items:center;justify-content:center;
  font-family:var(--mono);font-size:9.5px;font-weight:700;color:rgba(var(--ov),.2);
  background:rgba(var(--ov),.04);cursor:pointer;transition:transform .12s}
.hb2-fd:hover{transform:scale(1.08)}
.hb2-fd:empty{background:transparent;cursor:default}
.hb2-fd:empty:hover{transform:none}
.hb2-f-ok{background:rgba(var(--g-rgb),.12);color:rgba(var(--g-rgb),.75);border:1px solid rgba(var(--g-rgb),.36)}
.hb2-f-ok:hover{background:rgba(var(--g-rgb),.24);color:var(--g);border-color:rgba(var(--g-rgb),.75)}
.hb2-f-hoyok{background:rgba(var(--g-rgb),.26);color:var(--g);border:1px solid rgba(var(--g-rgb),.8);
  box-shadow:0 0 10px rgba(var(--g-rgb),.3)}
.hb2-f-no{background:rgba(var(--r-rgb),.07);color:rgba(var(--r-rgb),.65);border:1px solid rgba(var(--r-rgb),.28)}
.hb2-f-no:hover{background:rgba(var(--r-rgb),.13);color:var(--r);border-color:rgba(var(--r-rgb),.48)}
.hb2-f-hoy{background:rgba(var(--w-rgb),.1);color:var(--w);border:1.5px dashed rgba(var(--w-rgb),.85)}
.hb2-f-hoyok{box-shadow:0 0 0 2px rgba(var(--w-rgb),.7)}
.hb2-f-off{background:rgba(var(--ov),.03);color:rgba(var(--ov),.13);cursor:default}
.hb2-f-flex{cursor:pointer;border:1px dashed rgba(var(--cy-rgb),.25);color:rgba(var(--ov),.22)}
.hb2-f-flex:hover{transform:scale(1.08);border-color:rgba(var(--cy-rgb),.55);color:var(--cy)}
.hb2-f-off:hover{transform:none}
.hb2-f-fut{cursor:default}
.hb2-f-fut:hover{transform:none}
.hb2-ficha-bars{padding:13px 15px}
.hb2-ficha-bars .hb2-pbs{height:132px;margin-top:11px}
.hb2-ficha-sub{font-size:10.5px;color:var(--text3);line-height:1.4;margin-top:3px}
.hb2-consejo{display:flex;align-items:flex-start;gap:8px;margin-top:12px;padding-top:11px;
  border-top:1px solid rgba(var(--cy-rgb),.14);font-size:11px;color:var(--text2);line-height:1.45}
.hb2-consejo svg{width:14px;height:14px;color:var(--w);flex-shrink:0;margin-top:1px}
.hb2-consejo b{color:var(--text)}
.hb2-ficha-pie{display:flex;gap:8px;margin-top:13px}
.hb2-b{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 14px;
  border-radius:9px;border:1px solid rgba(var(--ov),.13);background:rgba(var(--ov),.05);
  color:var(--text2);font-family:inherit;font-size:11px;font-weight:700;cursor:pointer;
  transition:background .15s}
.hb2-b:hover{background:rgba(var(--ov),.11);color:var(--text)}
.hb2-b svg{width:13px;height:13px}
.hb2-b-r:hover{background:rgba(var(--r-rgb),.14);border-color:rgba(var(--r-rgb),.35);color:var(--r)}
.hb2-b-g{background:rgba(var(--g-rgb),.13);border-color:rgba(var(--g-rgb),.35);color:var(--g)}
.hb2-b-g svg{filter:drop-shadow(0 0 4px rgba(var(--g-rgb),.6))}
.hb2-b-g:hover{background:rgba(var(--g-rgb),.2);color:var(--g)}

/* ── Editor ───────────────────────────────────────────────────────────── */
.hb2-lbl{display:block;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:.2em;
  text-transform:uppercase;color:var(--text3);margin:13px 0 6px}
.hb2-lbl i{font-style:normal;text-transform:none;letter-spacing:0;font-size:9.5px;opacity:.8}
.hb2-in{width:100%;padding:10px 13px;border-radius:9px;border:1px solid rgba(var(--ov),.13);
  background:rgba(var(--ov),.04);color:var(--text);font-family:inherit;font-size:13px}
.hb2-in:focus{outline:none;border-color:var(--cy);background:rgba(var(--ov),.07)}
.hb2-in[type=time]{width:112px;font-family:var(--mono);color-scheme:dark}
.hb2-ed-2{display:flex;gap:10px;align-items:flex-start}
.hb2-dows,.hb2-cols,.hb2-icos{display:flex;gap:6px;flex-wrap:wrap}
.hb2-dow{padding:7px 12px;border-radius:8px;border:1px solid rgba(var(--ov),.13);
  background:rgba(var(--ov),.04);color:var(--text2);font-family:var(--mono);font-size:11px;
  font-weight:700;cursor:pointer;transition:background .15s,border-color .15s}
.hb2-dow:hover{background:rgba(var(--ov),.09)}
.hb2-dow.on{background:rgba(var(--g-rgb),.15);border-color:rgba(var(--g-rgb),.4);color:var(--g)}
.hb2-icb{width:30px;height:30px;border-radius:8px;border:1px solid rgba(var(--ov),.13);
  background:rgba(var(--ov),.04);color:var(--text3);cursor:pointer;display:flex;
  align-items:center;justify-content:center;transition:background .15s,border-color .15s,color .15s}
.hb2-icb:hover{background:rgba(var(--ov),.09);color:var(--text2)}
.hb2-icb.on{background:rgba(var(--cy-rgb),.15);border-color:rgba(var(--cy-rgb),.45);color:var(--cy)}
.hb2-col{width:25px;height:25px;border-radius:7px;border:2px solid transparent;cursor:pointer;
  transition:transform .12s}
.hb2-col:hover{transform:scale(1.12)}
.hb2-col.on{border-color:var(--text);transform:scale(1.12)}

/* ── Angosto ──────────────────────────────────────────────────────────── */
@media (max-width:1200px){
  /* El perfil necesita ancho: se queda junto al anillo y las cuatro cifras
     bajan a una fila. */
  .hb2-tel{flex-wrap:wrap;height:auto}
  .hb2-anillo{width:160px;height:150px}
  .hb2-perfil{min-width:520px;height:150px}
  .hb2-kpis{width:100%;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr;height:62px}
}
@media (max-width:900px){
  .hb2-ficha-cols{grid-template-columns:1fr}
}
@media (max-width:760px){
  /* En vertical la telemetría se apila y el contenido pasa del alto de la
     pantalla: sin esto el pie queda cortado y no hay forma de llegar a él. */
  #habitosSlide{overflow-y:auto;height:auto;max-height:100%}
  .hb2-grid{flex:none}
  .hb2-scroll{overflow-x:auto;overflow-y:visible}
  .hb2-filasw{overflow-y:visible}
  .hb2-hd{flex-direction:column;align-items:flex-start;gap:11px}
  .hb2-tel{flex-direction:column}
  .hb2-anillo,.hb2-perfil,.hb2-kpis{width:100%}
  .hb2-anillo{height:auto}
  .hb2-kpis{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;height:auto}
  /* La gráfica encima, el hallazgo debajo */
  .hb2-perfil{min-width:0;height:auto}
  .hb2-pf-body{flex-direction:column;gap:10px}
  .hb2-pf-g{flex:none;height:108px}
  .hb2-pf-cols{padding-right:58px}
  .hb2-pf-sep,.hb2-pf-call{width:100%}
  .hb2-pf-sep{height:1px}
  .hb2-pie{flex-direction:column}
  .hb2-aviso{width:100%}
  .hb2-nom,.hb2-nom-sp{width:132px}
  .hb2-leg{display:none}
}
/* Sincronizar (HB.sync): el botón de la cabecera y su ficha */
.hb2-sync{display:flex;align-items:center;gap:7px;padding:8px 13px;border-radius:10px;cursor:pointer;
  border:1px solid rgba(var(--cy-rgb),.28);background:rgba(var(--cy-rgb),.07);color:var(--cy);
  font-family:var(--mono);font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.hb2-sync:hover{background:rgba(var(--cy-rgb),.14)}
.hb2-sync svg{width:15px;height:15px}
.hb2-sync-p{font-size:12px;line-height:1.55;color:var(--text2);margin:0 0 14px}
.hb2-sync-code{font-family:var(--mono);font-size:10.5px;word-break:break-all;min-height:64px}
.hb2-sync-msg{margin-top:14px;padding:11px 13px;border-radius:9px;font-size:12px;line-height:1.55;color:var(--text);
  background:rgba(var(--g-rgb),.08);border:1px solid rgba(var(--g-rgb),.25)}
/* El cierre del mes (HB.cierre): la ventana ancha, su panel corto al pie y el botón de la cabecera */
.hb2-cierre-b{border-color:rgba(var(--p-rgb,176,110,255),.35);color:var(--p);background:rgba(176,110,255,.08)}
.hb2-cierre-mini .hb2-cm-n{display:flex;align-items:baseline;gap:9px;margin:2px 0 6px;flex-wrap:wrap}
.hb2-cierre-mini .hb2-cm-n b{font-family:var(--mono);font-size:24px;line-height:1}
.hb2-cierre-mini .hb2-cm-n i{font-style:normal;font-size:11px;color:var(--text2)}
.hb2-cm-b{margin-top:7px;padding:6px 11px;font-size:11px}
.hb2-ficha-card.hb2-cierre{max-width:1500px}
.hb2-c-lead{font-size:14px;line-height:1.5;color:var(--text2);margin:4px 0 14px}
.hb2-cks{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:12px}
.hb2-ck{padding:11px 14px;display:flex;flex-direction:column;gap:4px;min-width:0}
.hb2-ck b{font-family:var(--mono);font-size:26px;line-height:1.05}
.hb2-ck i{font-style:normal;font-size:11px;color:var(--text2);line-height:1.35}
.hb2-c-cols{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:12px;align-items:start}
.hb2-c-der{display:flex;flex-direction:column;gap:12px;min-width:0}
.hb2-c-dos{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.hb2-c-p{padding:13px 15px;min-width:0}
.hb2-crs{display:flex;flex-direction:column;margin-top:8px}
.hb2-cr{display:grid;grid-template-columns:minmax(0,190px) minmax(60px,1fr) 46px 48px 54px 38px;align-items:center;gap:10px;
  padding:7px 4px;border:0;border-bottom:1px solid rgba(var(--ov),.06);background:none;color:var(--text);cursor:pointer;text-align:left;font:inherit}
.hb2-cr:hover{background:rgba(var(--ov),.04)}
.hb2-cr-n{display:flex;align-items:center;gap:7px;min-width:0;font-size:12.5px;font-weight:600}
.hb2-cr-n span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hb2-cr-bar{height:8px;border-radius:4px;background:rgba(var(--ov),.07);overflow:hidden}
.hb2-cr-bar u{display:block;height:100%;border-radius:4px}
.hb2-cr b{font-family:var(--mono);font-size:13px;text-align:right}
.hb2-cr-c,.hb2-cr-d,.hb2-cr-r{font-family:var(--mono);font-size:11px;color:var(--text2);text-align:right}
.hb2-cons{display:flex;flex-direction:column;gap:9px;margin-top:9px}
.hb2-con{padding:9px 12px;border-left:3px solid var(--w);background:rgba(var(--w-rgb),.06);border-radius:0 8px 8px 0;display:flex;flex-direction:column;gap:3px}
.hb2-con b{font-size:13px;color:var(--text)}
.hb2-con span{font-size:12px;line-height:1.5;color:var(--text2)}
.hb2-con-r{border-left-color:var(--r);background:rgba(var(--r-rgb),.07)}
.hb2-con-g{border-left-color:var(--g);background:rgba(var(--g-rgb),.06)}
.hb2-cmini{display:flex;gap:6px;align-items:stretch;height:118px;margin-top:9px}
.hb2-cm-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0}
.hb2-cm-col span{font-family:var(--mono);font-size:10.5px;font-weight:700}
.hb2-cm-col i{flex:1;width:100%;max-width:30px;display:flex;align-items:flex-end;background:rgba(var(--ov),.04);border-radius:4px}
.hb2-cm-col u{display:block;width:100%;border-radius:4px}
.hb2-cm-col em{font-style:normal;font-family:var(--mono);font-size:9.5px;color:var(--text3);white-space:nowrap}
@media (max-width:1100px){ .hb2-c-cols{grid-template-columns:1fr} }
@media (max-width:640px){
  .hb2-c-dos{grid-template-columns:1fr}
  .hb2-ficha-card.hb2-cierre{padding:20px 15px}
  .hb2-cr{grid-template-columns:minmax(0,1fr) 44px 50px;gap:7px}
  .hb2-cr-bar,.hb2-cr-r,.hb2-cr-c{display:none}
  .hb2-cks{grid-template-columns:1fr 1fr}
  .hb2-ck:last-child:nth-child(odd){grid-column:1/-1}
  .hb2-ck b{font-size:21px}
}
@media (max-width:640px){ .hb2-sync span{display:none} }
`;

  const st = document.createElement('style');
  st.id = 'hb2-css';
  st.textContent = CSS;
  document.head.appendChild(st);
})();
