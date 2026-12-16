/* ══ temas-tablas.js — lo más importante de cada tema de Lo fundamental ══

   Adán, 3-dic-2026: "de primera instancia muéstrame lo más importante de cada tema". Lo que se sabe de memoria de cada
   tema —Casos, los nueve de temas.js y el examen— abre su primera pestaña como «Lo más importante», en tarjetas con tablas grandes
   (ALEMAN_IMPORTANTE, al pie; lo llaman temas.js y casos.html). Las páginas traen todo esto desarrollado, con ejemplos
   y práctica.

   ALEMAN_TABLAS[clave] = { titulo, bloques: [
     { h, tabla: { cab: [], filas: [[]], de: [columnas en alemán], colores: [color por columna], filaColor: [color por fila] } }
     { h, lista: ['texto'] }  ·  { h, p: 'texto' }
     { h, wfragen: [[grupo, color, [[palabra, qué pregunta, ejemplo, traducción]]]] }   las palabras para preguntar
     `ancho: true` va a todo lo ancho, arriba; `nota` va al pie de la tarjeta.
   ] }
   En los textos, **negrita** y [alemán], que sale en cursiva. Todo alemán revisado. */
(function (raiz) {
  'use strict';
  var GEN = ['', '#3b82f6', '#ec4899', '#10b981', '#f97316'];          // der, die, das, plural: los de la tabla de los casos
  var AKK = '#dc2626', DAT = '#059669', WEC = '#b45309', GENI = '#7c3aed';

  raiz.ALEMAN_TABLAS = {
    prep: { titulo: 'La tabla de las preposiciones', bloques: [
      { h: '¿Qué caso piden?', tabla: { cab: ['Caso', 'Preposiciones'], de: [1], filaColor: [AKK, DAT, WEC, GENI], filas: [
        ['Akkusativ', 'durch, für, gegen, ohne, um, bis, entlang'],
        ['Dativ', 'aus, bei, mit, nach, seit, von, zu, ab, außer, gegenüber'],
        ['Akk o Dat', 'an, auf, hinter, in, neben, über, unter, vor, zwischen'],
        ['Genitiv', 'während, wegen, trotz, statt, innerhalb, außerhalb, laut, dank']] } },
      { h: 'Las de dos casos: ¿wo? o ¿wohin?', lista: [
        '**¿Wo?** dónde está → Dativ: [Das Buch liegt auf dem Tisch.]',
        '**¿Wohin?** adónde va → Akkusativ: [Ich lege das Buch auf den Tisch.]',
        'Poner / estar: **legen**–liegen, **stellen**–stehen, **setzen**–sitzen, **hängen**–hängen.',
        'En el tiempo, siempre Dativ: [am Montag, vor einem Jahr, in zwei Wochen].'] },
      { h: 'El artículo después de la preposición', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Akk.', '**den**', 'die', 'das', 'die'], ['Dat.', '**dem**', '**der**', '**dem**', '**den** +n'], ['Gen.', 'des +s', 'der', 'des +s', 'der']] } },
      { h: 'Dónde · adónde · de dónde', tabla: { cab: ['', '¿wo?', '¿wohin?', '¿woher?'], de: [1, 2, 3], filas: [
        ['Ciudad, país', 'in Berlin', 'nach Berlin', 'aus Berlin'], ['País con artículo', 'in der Schweiz', 'in die Schweiz', 'aus der Schweiz'],
        ['Edificio', 'im Büro', 'ins Büro', 'aus dem Büro'], ['Persona, doctor', 'beim Arzt', 'zum Arzt', 'vom Arzt'],
        ['Casa', 'zu Hause', 'nach Hause', 'von zu Hause'], ['Mar, lago', 'am Meer', 'ans Meer', 'vom Meer'],
        ['Evento', 'auf der Party', 'auf die Party', 'von der Party']] } },
      { h: 'El tiempo', tabla: { cab: ['', 'Ejemplo'], de: [1], filas: [
        ['Hora', 'um 8 Uhr · gegen 8 Uhr'], ['Día, fecha', 'am Montag · am 5. Mai'], ['Mes, estación', 'im Mai · im Winter'],
        ['Año', '2028 · im Jahr 2028'], ['Desde (y sigue)', 'seit einem Jahr'], ['Hace', 'vor zwei Jahren'], ['Dentro de', 'in zwei Wochen'],
        ['A partir de · hasta', 'ab Montag · bis Freitag']] } },
      { h: 'Contracciones', p: '[am · ans · beim · im · ins · vom · zum · zur] — an dem, an das, bei dem, in dem, in das, von dem, zu dem, zu der.' },
      { h: 'Verbos con preposición', tabla: { cab: ['Verbo', '+ caso', 'Ejemplo'], de: [0, 2], filas: [
        ['warten auf|esperar (a)', 'A', 'auf den Bus'], ['denken an|pensar en', 'A', 'an meine Familie'], ['sich freuen auf|tener ganas de (lo que viene)', 'A', 'auf den Urlaub (viene)'],
        ['sich freuen über|alegrarse de (lo que ya está)', 'A', 'über das Geschenk (ya está)'], ['sich interessieren für|interesarse por', 'A', 'für Autos'], ['sprechen über|hablar de', 'A', 'über das Projekt'],
        ['sprechen mit|hablar con', 'D', 'mit dem Chef'], ['Angst haben vor|tener miedo de', 'D', 'vor der Prüfung'], ['fragen nach|preguntar por', 'D', 'nach dem Weg'],
        ['teilnehmen an|participar en', 'D', 'an dem Kurs'], ['abhängen von|depender de', 'D', 'vom Wetter'], ['sich kümmern um|ocuparse de, cuidar', 'A', 'um die Kinder']] } },
      { h: 'Trucos', lista: [
        'Akkusativ: **DOGFUB** — durch, ohne, gegen, für, um, bis.',
        '**nach** solo sin artículo: [nach Mexiko], pero [in die Schweiz].',
        '**seit** va con presente: [Ich wohne seit 2020 hier.]',
        'Preguntar: cosas **wo(r)-** + preposición ([Worauf wartest du?]); personas, preposición + wen/wem ([Auf wen?]).'] }
    ] },

    verbos: { titulo: 'La tabla de los verbos', bloques: [
      { h: 'El presente', tabla: { cab: ['', 'machen|hacer', 'sein|ser, estar', 'haben|tener', 'werden|volverse, llegar a ser'], de: [1, 2, 3, 4], filas: [
        ['ich', 'ich mach**e**', 'ich bin', 'ich habe', 'ich werde'], ['du', 'du mach**st**', 'du bist', 'du hast', 'du wirst'], ['er/sie/es', 'er mach**t**', 'er ist', 'er hat', 'er wird'],
        ['wir', 'wir mach**en**', 'wir sind', 'wir haben', 'wir werden'], ['ihr', 'ihr mach**t**', 'ihr seid', 'ihr habt', 'ihr werdet'], ['sie/Sie', 'sie mach**en**', 'sie sind', 'sie haben', 'sie werden']] } },
      { h: 'Los tiempos', tabla: { cab: ['Tiempo', 'Cómo se forma', 'Ejemplo'], de: [2], filas: [
        ['Presente', 'raíz + -e, -st, -t…', 'ich arbeite'], ['Perfekt', 'haben / sein + participio', 'ich habe gearbeitet'],
        ['Präteritum', 'raíz + -te · otra vocal', 'ich arbeitete · ich ging'], ['Futuro', 'werden + infinitivo', 'ich werde arbeiten'],
        ['Konjunktiv II', 'würde + infinitivo', 'ich würde arbeiten'], ['Pasiva', 'werden + participio', 'es wird gemacht']] } },
      { h: 'El participio (Partizip II)', tabla: { cab: ['Tipo', 'Regla', 'Ejemplo'], de: [2], filas: [
        ['Regular', 'ge- … -t', 'gemacht'], ['Irregular', 'ge- … -en', 'gefahren'], ['Separable', 'prefijo + ge', 'angerufen'],
        ['be-, ver-, er-, ent-…', 'sin ge-', 'besucht, verstanden'], ['-ieren', 'sin ge-', 'studiert']] } },
      { h: '¿haben o sein?', lista: [
        '**sein**: moverse de un sitio a otro ([gehen, fahren, fliegen, kommen]), cambiar de estado ([aufstehen, werden]) y [sein, bleiben, passieren].',
        '**haben**: todos los demás — [Ich habe gearbeitet.] [Ich bin gefahren.]'] },
      { h: 'Los modales', tabla: { cab: ['', 'ich · er', 'du', 'wir · sie', 'Qué es'], de: [0, 1, 2, 3], filas: [
        ['können', 'ich kann', 'du kannst', 'wir können', 'poder, saber'], ['müssen', 'ich muss', 'du musst', 'wir müssen', 'tener que'], ['dürfen', 'ich darf', 'du darfst', 'wir dürfen', 'tener permiso'],
        ['sollen', 'ich soll', 'du sollst', 'wir sollen', 'deber (otro lo dice)'], ['wollen', 'ich will', 'du willst', 'wir wollen', 'querer'], ['möchten', 'ich möchte', 'du möchtest', 'wir möchten', 'quisiera']] } },
      { h: 'Irregulares que más se usan', tabla: { cab: ['Infinitivo', 'Präteritum', 'Perfekt'], de: [0, 1, 2], filas: [
        ['sein|ser, estar', 'er war', 'er ist gewesen'], ['haben|tener', 'er hatte', 'er hat gehabt'], ['werden|volverse, llegar a ser', 'er wurde', 'er ist geworden'], ['gehen|ir (a pie)', 'er ging', 'er ist gegangen'],
        ['kommen|venir', 'er kam', 'er ist gekommen'], ['fahren|ir (en vehículo), manejar', 'er fuhr', 'er ist gefahren'], ['bleiben|quedarse', 'er blieb', 'er ist geblieben'], ['sehen|ver', 'er sah', 'er hat gesehen'],
        ['geben|dar', 'er gab', 'er hat gegeben'], ['nehmen|tomar', 'er nahm', 'er hat genommen'], ['sprechen|hablar', 'er sprach', 'er hat gesprochen'], ['finden|encontrar', 'er fand', 'er hat gefunden'],
        ['schreiben|escribir', 'er schrieb', 'er hat geschrieben'], ['wissen|saber (un dato)', 'er wusste', 'er hat gewusst'], ['denken|pensar', 'er dachte', 'er hat gedacht'], ['bringen|traer', 'er brachte', 'er hat gebracht']] } },
      { h: 'Konjunktiv II', tabla: { cab: ['', 'sein|ser, estar', 'haben|tener', 'können|poder, saber', 'werden|volverse, llegar a ser'], de: [1, 2, 3, 4], filas: [
        ['ich / er', 'ich wäre', 'ich hätte', 'ich könnte', 'ich würde'], ['du', 'du wärst', 'du hättest', 'du könntest', 'du würdest'], ['wir / sie', 'wir wären', 'wir hätten', 'wir könnten', 'wir würden']] } },
      { h: 'Imperativo', tabla: { cab: ['', 'du', 'ihr', 'Sie'], de: [1, 2, 3], filas: [
        ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'], ['fahren', 'Fahr!', 'Fahrt!', 'Fahren Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!']] } },
      { h: 'Separables y reflexivos', lista: [
        'El prefijo, al final: [Ich rufe dich an.] · [Ich habe dich angerufen.] · [Ich muss dich anrufen.] · […, dass ich dich anrufe.]',
        'sich: **mich / mir**, **dich / dir**, sich, uns, euch, sich. Dativ si hay otro objeto: [Ich wasche mir die Hände.]'] }
    ] },

    adj: { titulo: 'La tabla de los adjetivos', bloques: [
      { h: 'Con der, die, das', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'neu**e**', 'neu**e**', 'neu**e**', 'neu**en**'], ['Akk.', 'neu**en**', 'neu**e**', 'neu**e**', 'neu**en**'],
        ['Dat.', 'neu**en**', 'neu**en**', 'neu**en**', 'neu**en**'], ['Gen.', 'neu**en**', 'neu**en**', 'neu**en**', 'neu**en**']] } },
      { h: 'Con ein, kein, mein', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'neu**er**', 'neu**e**', 'neu**es**', 'neu**en**'], ['Akk.', 'neu**en**', 'neu**e**', 'neu**es**', 'neu**en**'],
        ['Dat.', 'neu**en**', 'neu**en**', 'neu**en**', 'neu**en**'], ['Gen.', 'neu**en**', 'neu**en**', 'neu**en**', 'neu**en**']] } },
      { h: 'Sin artículo', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'neu**er**', 'neu**e**', 'neu**es**', 'neu**e**'], ['Akk.', 'neu**en**', 'neu**e**', 'neu**es**', 'neu**e**'],
        ['Dat.', 'neu**em**', 'neu**er**', 'neu**em**', 'neu**en**'], ['Gen.', 'neu**en**', 'neu**er**', 'neu**en**', 'neu**er**']] } },
      { h: 'El truco', lista: [
        'Detrás de **sein**, sin terminación: [Das Auto ist neu.]',
        'Dativ, Genitiv y plural con artículo: siempre **-en**.',
        'Si **ein** no lleva terminación, la pone el adjetivo: [ein neuer Chef, ein neues Auto].',
        'Sin artículo, la del artículo: der → **-er**, das → **-es**, dem → **-em**.'] },
      { h: 'Comparar', tabla: { cab: ['', 'más', 'el más'], de: [0, 1, 2], filas: [
        ['schnell|rápido', 'schneller', 'am schnellsten'], ['alt|viejo, mayor', 'älter', 'am ältesten'], ['groß|grande, alto', 'größer', 'am größten'], ['teuer|caro', 'teurer', 'am teuersten'],
        ['gut|bueno, bien', 'besser', 'am besten'], ['viel|mucho', 'mehr', 'am meisten'], ['gern|con gusto', 'lieber', 'am liebsten'], ['hoch|alto', 'höher', 'am höchsten']] } },
      { h: 'Más … que, igual de … que', lista: ['Más que: **-er + als** — [Er ist älter als ich.]', 'Igual de: **so … wie** — [Er ist so alt wie ich.]',
        'Cuanto más, más: [je mehr, desto besser].'] },
      { h: 'Usos especiales', lista: [
        '[etwas Neues, nichts Besonderes]; pero [alles Gute].',
        'Como sustantivo, se declina igual: [der Deutsche, ein Deutscher].',
        '[hoch → ein hoher Berg]; [teuer → ein teures Auto]; [lila, rosa] no cambian.'] }
    ] },

    frase: { titulo: 'La tabla de la frase', bloques: [
      { h: 'El lugar del verbo', tabla: { cab: ['Posición 1', 'Verbo', 'En medio', 'Al final'], de: [0, 1, 2, 3], colores: ['', '#CC0000', '', '#CC0000'], filas: [
        ['Ich', 'habe', 'heute Deutsch', 'gelernt.'], ['Heute', 'habe', 'ich Deutsch', 'gelernt.'], ['Wann', 'hast', 'du Deutsch', 'gelernt?'],
        ['—', 'Hast', 'du Deutsch', 'gelernt?'], ['…, weil', '—', 'ich Deutsch', 'gelernt habe.']] } },
      { h: 'Los conectores', tabla: { cab: ['El verbo', 'Conectores'], de: [1], filas: [
        ['Igual (posición 0)', 'und, aber, oder, denn, sondern'], ['Justo después', 'deshalb, trotzdem, dann, außerdem, also, sonst'],
        ['Al final', 'weil, dass, wenn, als, ob, obwohl, damit, bevor, nachdem, während, bis, sobald']] } },
      { h: '«cuando» y «si»', lista: [
        '**als**: una vez en el pasado — [Als ich 18 war, …]',
        '**wenn**: presente, futuro o cada vez — [Wenn ich nach Hause komme, …]; también «si» de condición.',
        '**ob**: «si» de pregunta indirecta — [Ich weiß nicht, ob er kommt.]',
        '**wann**: la pregunta «¿cuándo?» — [Wann kommst du?]'] },
      { h: 'Los relativos', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'der', 'die', 'das', 'die'], ['Akk.', '**den**', 'die', 'das', 'die'], ['Dat.', '**dem**', '**der**', '**dem**', '**denen**'], ['Gen.', '**dessen**', '**deren**', '**dessen**', '**deren**']] } },
      { h: 'El orden en medio', lista: [
        '**TeKaMoLo**: cuándo, por qué, cómo, dónde — [Ich fahre morgen wegen des Staus mit dem Bus zur Arbeit.]',
        'Dos sustantivos: Dativ y luego Akkusativ — [Ich gebe dem Kollegen den Bericht.] Dos pronombres: al revés — [Ich gebe ihn ihm.]'] },
      { h: 'nicht o kein', lista: [
        '**kein**: sustantivo sin artículo o con ein — [Ich habe kein Auto.]',
        '**nicht**: lo demás, detrás del verbo y antes de lo que niega — [Ich komme heute nicht.]',
        '¿Una pregunta negativa? «Sí» es **doch** — [Hast du keine Zeit? — Doch!]'] },
      { h: 'zu + infinitivo', lista: [
        'Al final y con coma: [Ich versuche, jeden Tag zu lernen.] Separables: [anzurufen].',
        '**um … zu** (para), **ohne … zu** (sin), **statt … zu** (en lugar de).',
        'Con modales, sin zu: [Ich kann schwimmen.]'] },
      { h: 'Preguntar', tabla: { cab: ['Palabra', 'Qué'], de: [0], filas: [
        ['wer · wen · wem · wessen', 'quién · a quién (Akk · Dat) · de quién'], ['wo · wohin · woher', 'dónde · adónde · de dónde'],
        ['wann · warum · wie', 'cuándo · por qué · cómo'], ['wie viel · wie viele · wie lange', 'cuánto · cuántos · cuánto tiempo'],
        ['worauf, woran, worüber…', 'por cosas, con verbos de preposición']] } }
    ] },
    casos: { titulo: 'La tabla de los casos', bloques: [
      { h: '¿Qué caso es?', ancho: true, tabla: { cab: ['Caso', 'Pregunta', 'Qué es', 'Ejemplo'], de: [3], filaColor: ['#2563eb', AKK, DAT, GENI], filas: [
        ['Nominativ', 'wer? · was?', 'el sujeto, el que hace', 'Der Mann arbeitet.'], ['Akkusativ', 'wen? · was?', 'lo que recibe la acción directo', 'Ich sehe den Mann.'],
        ['Dativ', 'wem?', 'a quién le llega', 'Ich helfe dem Mann.'], ['Genitiv', 'wessen?', 'de quién es', 'das Auto des Mannes']] } },
      { h: 'Artículo definido', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'der', 'die', 'das', 'die'], ['Akk.', '**den**', 'die', 'das', 'die'], ['Dat.', '**dem**', '**der**', '**dem**', '**den** +n'], ['Gen.', 'des +s', 'der', 'des +s', 'der']] } },
      { h: 'Artículo indefinido y kein', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'ein', 'eine', 'ein', 'keine'], ['Akk.', '**einen**', 'eine', 'ein', 'keine'], ['Dat.', '**einem**', '**einer**', '**einem**', '**keinen** +n'], ['Gen.', 'eines +s', 'einer', 'eines +s', 'keiner']] } },
      { h: 'Pronombres', ancho: true, tabla: { cab: ['', 'ich|yo', 'du|tú', 'er|él', 'sie|ella', 'es|ello', 'wir|nosotros', 'ihr|ustedes', 'sie · Sie|ellos · usted'], de: [1, 2, 3, 4, 5, 6, 7, 8], filaColor: [AKK, DAT], filas: [
        ['Akk.', 'mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie · Sie'], ['Dat.', 'mir', 'dir', 'ihm', 'ihr', 'ihm', 'uns', 'euch', 'ihnen · Ihnen']] } },
      { h: 'Preposiciones', ancho: true, tabla: { cab: ['Caso', 'Preposiciones', 'Ejemplo'], de: [1, 2], filaColor: [AKK, DAT, WEC, GENI], filas: [
        ['Akkusativ', 'durch, für, gegen, ohne, um, bis', 'für meinen Bruder'], ['Dativ', 'aus, bei, mit, nach, seit, von, zu, gegenüber', 'mit dem Auto'],
        ['¿wo? Dat · ¿wohin? Akk', 'an, auf, hinter, in, neben, über, unter, vor, zwischen', 'auf dem Tisch · auf den Tisch'], ['Genitiv', 'wegen, trotz, während, statt', 'wegen des Wetters']] } },
      { h: 'Verbos que piden Dativ', lista: ['[helfen, danken, gefallen, gehören, antworten, gratulieren, schmecken, passen, fehlen, folgen, vertrauen, zuhören, wehtun]',
        '[Das Essen schmeckt mir.] [Die Jacke gefällt mir.]'] },
      { h: 'Dos objetos', lista: ['Con geben, schenken, zeigen, schicken, erklären, bringen: **la persona en Dativ** y **la cosa en Akkusativ** — [Ich schenke meiner Mutter einen Schal.]'] },
      { h: 'Trucos', lista: ['En Akkusativ **solo cambia el masculino**: der → den, ein → einen.', 'El Dativ plural lleva **-n** también en el sustantivo: [mit den Kindern].',
        'Algunos masculinos toman **-n** fuera del Nominativ: [der Kollege → den / dem Kollegen].', 'Después de **sein** va Nominativ: [Er ist ein guter Ingenieur.]'] }
    ] },
    preguntas: { titulo: 'La tabla de las preguntas', bloques: [
      { h: 'Las palabras para preguntar', ancho: true, wfragen: [
        ['Personas', '#2563eb', [['wer', 'quién (el que hace)', 'Wer ist dein Chef?', '¿Quién es tu jefe?'], ['wen', 'a quién (Akkusativ)', 'Wen rufst du an?', '¿A quién llamas?'],
          ['wem', 'a quién (Dativ)', 'Wem gehört das Handy?', '¿De quién es el celular?'], ['wessen', 'de quién', 'Wessen Jacke ist das?', '¿De quién es la chamarra?']]],
        ['Cosas', '#7c3aed', [['was', 'qué', 'Was machst du beruflich?', '¿A qué te dedicas?'], ['welcher · welche · welches', 'cuál (se declina como der)', 'Welcher Bus fährt zur Uni?', '¿Qué camión va a la uni?'],
          ['was für ein', 'qué tipo de', 'Was für eine Wohnung suchst du?', '¿Qué tipo de depa buscas?']]],
        ['Lugar', '#059669', [['wo', 'dónde (estar)', 'Wo wohnst du?', '¿Dónde vives?'], ['wohin', 'adónde (ir)', 'Wohin fährst du im Urlaub?', '¿A dónde vas de vacaciones?'],
          ['woher', 'de dónde (venir)', 'Woher kommst du?', '¿De dónde eres?']]],
        ['Tiempo', '#d97706', [['wann', 'cuándo', 'Wann beginnt der Kurs?', '¿Cuándo empieza el curso?'], ['um wie viel Uhr', 'a qué hora', 'Um wie viel Uhr fährt der Zug?', '¿A qué hora sale el tren?'],
          ['seit wann', 'desde cuándo', 'Seit wann lernst du Deutsch?', '¿Desde cuándo estudias alemán?'], ['bis wann', 'hasta cuándo', 'Bis wann musst du arbeiten?', '¿Hasta qué hora trabajas?'],
          ['wie lange', 'cuánto tiempo', 'Wie lange dauert die Fahrt?', '¿Cuánto dura el viaje?'], ['wie oft', 'cada cuánto', 'Wie oft fährt der Bus?', '¿Cada cuánto pasa el camión?']]],
        ['Modo y cantidad', '#db2777', [['wie', 'cómo', 'Wie heißen Sie?', '¿Cómo se llama?'], ['wie viel', 'cuánto (no se cuenta)', 'Wie viel kostet das?', '¿Cuánto cuesta?'],
          ['wie viele', 'cuántos (se cuentan)', 'Wie viele Zimmer hat die Wohnung?', '¿Cuántos cuartos tiene el depa?'], ['wie hoch', 'de cuánto (renta, depósito)', 'Wie hoch ist die Kaution?', '¿De cuánto es el depósito?'],
          ['wie alt', 'qué edad', 'Wie alt bist du?', '¿Cuántos años tienes?']]],
        ['Por qué y para qué', '#dc2626', [['warum', 'por qué → se contesta con weil', 'Warum lernst du Deutsch?', '¿Por qué estudias alemán?'],
          ['wozu', 'para qué → se contesta con um … zu', 'Wozu brauchen Sie das Formular?', '¿Para qué necesita el formulario?']]]
      ], nota: 'La palabra para preguntar va **primero** y el verbo **segundo**: Wo **wohnst** du? — nunca *Wo du wohnst?*' },
      { h: 'Dónde va el verbo', tabla: { cab: ['Tipo', 'Posición 1', 'Verbo', 'Al final'], de: [1, 2, 3], colores: ['', '', '#CC0000', '#CC0000'], filas: [
        ['sí o no', '—', 'Hast', 'du heute Zeit?'], ['con W-', 'Wann', 'hast', 'du heute Zeit?'], ['indirecta', 'Weißt du, wann', '—', 'du heute Zeit hast?'], ['confirmar', 'Du', 'hast', 'heute Zeit, oder?']] } },
      { h: 'Quién: wer cambia con el caso', tabla: { cab: ['Caso', 'Forma', 'Ejemplo'], de: [1, 2], filas: [
        ['Nominativ', 'wer', 'Wer kommt mit?'], ['Akkusativ', 'wen', 'Wen besuchst du?'], ['Dativ', 'wem', 'Wem gehört das?'], ['Genitiv', 'wessen', 'Wessen Tasche ist das?']] } },
      { h: 'welch- se declina como der', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom.', 'welcher', 'welche', 'welches', 'welche'], ['Akk.', '**welchen**', 'welche', 'welches', 'welche'], ['Dat.', '**welchem**', '**welcher**', '**welchem**', '**welchen**']] } },
      { h: 'Con preposición', lista: [
        '**Persona**: preposición + wen o wem — [Auf wen wartest du?] [Mit wem sprichst du?]',
        '**Cosa**: wo(r)- + preposición — [Worauf wartest du?] [Womit fährst du?]',
        'Con vocal, una **r**: [worauf, woran, worüber, worum].',
        'Se contesta con **da(r)-**: [Ich denke daran.] Persona: [Ich denke an sie.]'] },
      { h: 'Indirectas y amables', lista: [
        'Verbo **al final**: [Können Sie mir sagen, wo der Bahnhof ist?]',
        'Sin palabra W-, **ob**: [Wissen Sie, ob der Zug Verspätung hat?]',
        'Más cortés con Konjunktiv II: [Könnten Sie …? Würden Sie …? Wäre es möglich, …?]'] },
      { h: 'Responder', lista: [
        '**ja** · **nein** · **doch** contra una pregunta negativa: [Hast du keine Zeit? — Doch!]',
        'El dato en su caso: [Wem gehört das? — Dem Chef.]',
        'Si no entiendes: [Wie bitte? Können Sie das bitte wiederholen?]'] }
    ] },
    genero: { titulo: 'La tabla del género y el plural', bloques: [
      { h: 'El género por la terminación', tabla: { cab: ['Género', 'Terminaciones'], de: [1], filaColor: [GEN[1], GEN[2], GEN[3]], filas: [
        ['der', '-er (persona, aparato), -ling, -ismus, -or, -ig; días, meses, estaciones'],
        ['die', '-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ie, -ei, -ur, -in; casi todas en -e'],
        ['das', '-chen, -lein, -ment, -um, -o; infinitivos (das Essen); Ge- (das Gemüse)']] } },
      { h: 'Lo compuesto', lista: ['Manda **la última** palabra: [das Haus + die Tür = die Haustür].'] },
      { h: 'Los plurales', tabla: { cab: ['Patrón', 'Ejemplo'], de: [1], filas: [
        ['-e (¨-e)', 'der Tag → Tage · der Zug → Züge'], ['-er (¨-er)', 'das Kind → Kinder · das Haus → Häuser'], ['-(e)n', 'die Frau → Frauen · die Lampe → Lampen'],
        ['-nen', 'die Lehrerin → Lehrerinnen'], ['-s', 'das Auto → Autos'], ['igual / ¨', 'der Lehrer → Lehrer · der Vater → Väter']] } },
      { h: 'Para no fallar', lista: ['El plural siempre es **die**; en Dativ, el sustantivo suma **-n**: [mit den Kindern].',
        '**n-Deklination**: [der Kollege → den / dem Kollegen], [der Student → den Studenten], [der Herr → den Herrn].',
        'Profesión con sein, **sin artículo**: [Ich bin Ingenieur.] Mujer: **-in**, a veces con Umlaut: [die Ärztin].'] }
    ] },
    pronombres: { titulo: 'La tabla de los pronombres', bloques: [
      { h: 'Personales', tabla: { cab: ['Nom', 'Akk', 'Dat'], de: [0, 1, 2], filas: [
        ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', '**ihn**', '**ihm**'], ['sie', 'sie', '**ihr**'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen']] } },
      { h: 'Posesivos (terminación de ein)', tabla: { cab: ['', 'masc.', 'fem.', 'neutro', 'plural'], de: [1, 2, 3, 4], colores: GEN, filas: [
        ['Nom', 'mein', 'meine', 'mein', 'meine'], ['Akk', '**meinen**', 'meine', 'mein', 'meine'], ['Dat', '**meinem**', '**meiner**', '**meinem**', '**meinen**']] } },
      { h: 'De quién', lista: ['mein · dein · **sein** (de él) · **ihr** (de ella, de ellos) · unser · euer · **Ihr** (de usted)'] },
      { h: 'Reflexivos', lista: ['Como los personales, pero **sich** para er, sie, es, sie y Sie: [Er meldet sich an.]', 'Con otro objeto, Dativ: [Ich wasche mir die Hände.]'] },
      { h: 'es, man y el orden', lista: ['**es**: el clima, la hora, es gibt — [Es regnet. Es gibt ein Problem.]', '**man** = se, uno (verbo como er) — [Hier darf man nicht parken.]', 'Dos pronombres: **Akk antes que Dat** — [Ich gebe es dir.]'] }
    ] },
    numeros: { titulo: 'La tabla de números, hora y fechas', bloques: [
      { h: 'Los números', lista: ['13–19: número + zehn — [dreizehn, sechzehn, siebzehn].', 'Decenas en -zig, y **dreißig**: [zwanzig, dreißig, vierzig…].',
        '21–99: **la unidad primero**, con und — [einundzwanzig, siebenunddreißig].', 'Miles con **punto**, decimales con **coma**: [1.500 € · 2,5 kg].'] },
      { h: 'Ordinales y fechas', tabla: { cab: ['', 'qué día', 'cuándo'], de: [1, 2], filas: [['1.', 'der erste', 'am ersten'], ['3.', 'der dritte', 'am dritten'], ['7.', 'der siebte', 'am siebten'], ['20.', 'der zwanzigste', 'am zwanzigsten']] } },
      { h: 'La hora', tabla: { cab: ['', 'de la calle'], de: [1], filas: [['8:15', 'Viertel nach acht'], ['8:30', '**halb neun**'], ['8:45', 'Viertel vor neun'], ['8:50', 'zehn vor neun']] } },
      { h: 'um · am · im', lista: ['**um** la hora — [um acht Uhr]', '**am** días, fechas — [am Montag, am 3. Mai]', '**im** meses, estaciones — [im Mai, im Sommer]', 'Años sin preposición — [2028]'] },
      { h: 'Desde, hace, dentro de', lista: ['**seit** (y sigue) — [seit zwei Jahren]', '**vor** (hace) — [vor einem Monat]', '**in** (dentro de) — [in drei Wochen]', '**ab** (a partir de) · **bis** (hasta)'] }
    ] },
    particulas: { titulo: 'La tabla de las palabras pequeñas', bloques: [
      { h: 'Ya y todavía', tabla: { cab: ['', 'sí', 'no'], de: [1, 2], filas: [['ya', 'schon', 'nicht mehr'], ['todavía', 'noch', 'noch nicht'], ['alguna vez', 'schon einmal', 'noch nie']] } },
      { h: 'erst o nur', lista: ['**erst**: apenas, no antes, y va a cambiar — [erst um neun]', '**nur**: solo, y nada más — [nur fünf Euro]'] },
      { h: 'Gustar', lista: ['Hacer algo: verbo + **gern** — [Ich koche gern.]', 'Preferir: **lieber … als** · lo que más: **am liebsten**', 'Una cosa en general: **mögen** — [Ich mag Kaffee.]'] },
      { h: 'Pero, sino, sí', lista: ['**aber**: pero · **sondern**: sino, tras nicht/kein · **doch**: sí, contra una negación', '**auch**: también · **auch nicht**: tampoco · **sogar**: incluso'] },
      { h: 'El tono', lista: ['**mal**: petición amable — [Kannst du mal kommen?]', '**denn**: pregunta con interés — [Was ist denn los?]', '**doch**: anima — [Komm doch mit!]', '**ja**: obvio o sorpresa — [Das ist ja super!]'] },
      { h: 'Cuánto', lista: ['ein bisschen · ziemlich · sehr · so · **zu** (demasiado: no sirve)'] }
    ] },
    examen: { titulo: 'Lo que tienes que saber para el examen', bloques: [
      { h: 'Comparar en tres escalones', ancho: true, tabla: { cab: ['', 'Positiv', 'Komparativ + als', 'Superlativ'], de: [1, 2, 3], filas: [
        ['regular', 'schnell|rápido', 'schneller', 'am schnellsten · der schnellste'], ['con Umlaut', 'alt · groß · jung|viejo · grande · joven', 'älter · größer · jünger', 'am ältesten · am größten · am jüngsten'],
        ['-el, -er', 'dunkel · teuer|oscuro · caro', 'dunkler · teurer', 'am dunkelsten · am teuersten'], ['irregular', 'gut|bueno', 'besser', 'am besten · der beste'],
        ['irregular', 'viel|mucho', 'mehr', 'am meisten · die meisten'], ['irregular', 'gern|con gusto', 'lieber', 'am liebsten'],
        ['irregular', 'hoch|alto', 'höher', 'am höchsten · der höchste'], ['irregular', 'nah|cerca', 'näher', 'am nächsten · der nächste']] },
        nota: 'Tras **-t, -d, -s, -ß, -z**: **-esten** (am ältesten, am kürzesten). **groß → am größten** es la excepción. Delante del sustantivo, con su terminación: [eine größere Wohnung, der beste Döner].' },
      { h: 'als o wie', lista: ['**Diferente** → comparativo + **als**: [größer als du]', '**Igual** → **so … wie**: [so groß wie du]', '**No tanto** → **nicht so … wie**: [nicht so groß wie du]',
        'Detrás, el mismo caso: [als ich], no [als mich]', '**als** también es «como» (función) y «cuando» (una vez, en el pasado): [als Ingenieur] · [Als ich ankam, …]'] },
      { h: 'dass', lista: ['**Coma** antes de dass', 'El verbo conjugado **al final**: […, dass er heute kommt.]', 'Con modal: [dass ich arbeiten muss] · Perfekt: [dass ich gearbeitet habe]',
        'Si va primero, verbo-coma-verbo: [Dass du da bist, freut mich.]', '**dass** une frases; **das** es artículo o relativo; **ob** es «si»'] },
      { h: 'Los modales en presente', tabla: { cab: ['', 'können|poder, saber', 'müssen|tener que', 'dürfen|tener permiso', 'wollen|querer'], de: [1, 2, 3, 4], filas: [
        ['ich', 'ich kann', 'ich muss', 'ich darf', 'ich will'], ['du', 'du kannst', 'du musst', 'du darfst', 'du willst'], ['er/sie/es', 'er kann', 'er muss', 'er darf', 'er will'],
        ['wir', 'wir können', 'wir müssen', 'wir dürfen', 'wir wollen'], ['ihr', 'ihr könnt', 'ihr müsst', 'ihr dürft', 'ihr wollt'], ['sie/Sie', 'sie können', 'sie müssen', 'sie dürfen', 'sie wollen']] },
        nota: '**sollen**: ich soll, du sollst, er soll · **möchten**: ich möchte, du möchtest, er möchte · **mögen**: ich mag, du magst, er mag.' },
      { h: 'Qué dice cada modal', lista: ['**können**: poder, saber · **dürfen**: tener permiso', '**müssen**: tener que · **sollen**: deber (lo dice otro)', '**wollen**: querer · **möchten**: quisiera · **mögen**: gustar',
        '**muss nicht** = no hace falta · **darf nicht** = prohibido', 'El modal en la posición 2 y el infinitivo **al final**, sin zu: [Ich muss heute arbeiten.]'] },
      { h: 'Los modales en pasado y en Konjunktiv II', tabla: { cab: ['', 'Präteritum', 'Konjunktiv II'], de: [1, 2], filas: [
        ['können|poder, saber', 'ich konnte', 'ich könnte'], ['müssen|tener que', 'ich musste', 'ich müsste'], ['dürfen|tener permiso', 'ich durfte', 'ich dürfte'], ['sollen|deber', 'ich sollte', 'ich sollte'],
        ['wollen|querer', 'ich wollte', 'ich wollte'], ['mögen · möchten|gustar · quisiera', 'ich mochte · ich wollte', 'ich möchte']] },
        nota: 'Pasado **sin** Umlaut; Konjunktiv II **con** Umlaut. [Könnten Sie …?] para pedir; [Du solltest …] para aconsejar.' }
    ] }
  };

  /* «Lo más importante» (Adán, 3-dic-2026: "esa pestaña que está contraída no me gustó, quítalas de lo demás de lo
     fundamental, intégralo en los subtemas y de primera instancia muéstrame lo más importante de cada tema"): lo que antes
     iba en la franja plegable de la ventana del Dashboard ahora abre la primera pestaña de cada tema, en tarjetas con
     tablas grandes. Lo pintan temas.js y casos.html. Las palabras para preguntar (`wfragen`) van en su tabla propia: una
     por renglón, agrupadas y en su color, con su ejemplo y su traducción. */
  function esc(x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function neg(x) { return esc(x).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function txt(x) { return neg(x).replace(/\[([^\]]+)\]/g, '<i lang="de">$1</i>'); }
  // «alemán|español» en una casilla o un encabezado: la palabra y, debajo, su significado (como en temas.js).
  function conEs(x, pinta) { var s = String(x == null ? '' : x), i = s.indexOf('|'); return i < 0 ? pinta(x) : pinta(s.slice(0, i).trim()) + '<small class="tm-es" lang="es">' + esc(s.slice(i + 1).trim()) + '</small>'; }
  function tabla(t) {
    return '<div class="mi-wrap"><table class="mi-t">' + (t.cab ? '<thead><tr>' + t.cab.map(function (c, j) { return '<th' + (t.colores && t.colores[j] ? ' style="color:' + t.colores[j] + '"' : '') + '>' + conEs(c, esc) + '</th>'; }).join('') + '</tr></thead>' : '') +
      '<tbody>' + t.filas.map(function (f, i) {
        return '<tr' + (t.filaColor && t.filaColor[i] ? ' style="--f:' + t.filaColor[i] + '"' : '') + '>' + f.map(function (x, j) {
          var c = t.colores && t.colores[j];
          return (j ? '<td' : '<th scope="row"') + ((t.de || []).indexOf(j) >= 0 ? ' lang="de" class="de"' : '') + (c ? ' style="color:' + c + '"' : '') + '>' + conEs(x, neg) + (j ? '</td>' : '</th>');
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }
  function wfragen(G) {
    return '<div class="mi-wrap"><table class="mi-w"><thead><tr><th>Para preguntar</th><th>Qué pregunta</th><th>Ejemplo</th></tr></thead>' + G.map(function (g) {
      return '<tbody style="--f:' + g[1] + '"><tr class="mi-w-g"><td colspan="3"><span>' + esc(g[0]) + '</span></td></tr>' + g[2].map(function (r) {
        return '<tr><th scope="row" lang="de">' + esc(r[0]) + '</th><td>' + neg(r[1]) + '</td><td><b lang="de">' + esc(r[2]) + '</b><small>' + esc(r[3]) + '</small></td></tr>';
      }).join('') + '</tbody>';
    }).join('') + '</table></div>';
  }
  raiz.ALEMAN_IMPORTANTE = function (k) {
    var T = raiz.ALEMAN_TABLAS[k]; if (!T) return '';
    var B = T.bloques.slice().sort(function (a, b) { return (b.ancho ? 1 : 0) - (a.ancho ? 1 : 0); });
    var ancho = B.filter(function (b) { return b.ancho; }), resto = B.filter(function (b) { return !b.ancho; });
    var card = function (b) {
      return '<article class="mi-c' + (b.ancho ? ' ancho' : '') + '"><h3>' + esc(b.h) + '</h3>' + (b.wfragen ? wfragen(b.wfragen) : '') + (b.tabla ? tabla(b.tabla) : '') +
        (b.lista ? '<ul>' + b.lista.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join('') + '</ul>' : '') + (b.p ? '<p>' + txt(b.p) + '</p>' : '') +
        (b.nota ? '<p class="mi-n">' + txt(b.nota) + '</p>' : '') + '</article>';
    };
    return '<section class="mi"><h2 class="mi-tit">Lo más importante <small>lo que tienes que saber de memoria</small></h2>' +
      ancho.map(card).join('') + '<div class="mi-cols">' + resto.map(card).join('') + '</div></section>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
