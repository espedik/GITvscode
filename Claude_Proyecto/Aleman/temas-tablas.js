/* ══ temas-tablas.js — la tabla de consulta de cada tema a fondo, para tenerla siempre a la vista ══

   Adán, 26-nov-2026: "lo quiero de mejor formato en forma de tabla, así como lo hiciste en el subtab de casos". En la
   ventana «Alemán de hoy» del Dashboard, cada tema (Preposiciones, Verbos, Adjetivos, La frase, Preguntas, Género y plural, Pronombres, Números y hora, Palabras pequeñas) lleva a su izquierda su
   tabla —lo que se consulta mientras se practica—, igual que Casos lleva la de los casos. El Dashboard la pinta con
   `alemanTemaTablaHtml()`; las páginas de los temas traen todo esto desarrollado, con ejemplos y práctica.

   ALEMAN_TABLAS[clave] = { titulo, bloques: [
     { h, tabla: { cab: [], filas: [[]], de: [columnas en alemán], colores: [color por columna], filaColor: [color por fila] } }
     { h, lista: ['texto'] }  ·  { h, p: 'texto' }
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
        ['warten auf', 'A', 'auf den Bus'], ['denken an', 'A', 'an meine Familie'], ['sich freuen auf', 'A', 'auf den Urlaub (viene)'],
        ['sich freuen über', 'A', 'über das Geschenk (ya está)'], ['sich interessieren für', 'A', 'für Autos'], ['sprechen über', 'A', 'über das Projekt'],
        ['sprechen mit', 'D', 'mit dem Chef'], ['Angst haben vor', 'D', 'vor der Prüfung'], ['fragen nach', 'D', 'nach dem Weg'],
        ['teilnehmen an', 'D', 'an dem Kurs'], ['abhängen von', 'D', 'vom Wetter'], ['sich kümmern um', 'A', 'um die Kinder']] } },
      { h: 'Trucos', lista: [
        'Akkusativ: **DOGFUB** — durch, ohne, gegen, für, um, bis.',
        '**nach** solo sin artículo: [nach Mexiko], pero [in die Schweiz].',
        '**seit** va con presente: [Ich wohne seit 2020 hier.]',
        'Preguntar: cosas **wo(r)-** + preposición ([Worauf wartest du?]); personas, preposición + wen/wem ([Auf wen?]).'] }
    ] },

    verbos: { titulo: 'La tabla de los verbos', bloques: [
      { h: 'El presente', tabla: { cab: ['', 'machen', 'sein', 'haben', 'werden'], de: [1, 2, 3, 4], filas: [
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
        ['sein', 'er war', 'er ist gewesen'], ['haben', 'er hatte', 'er hat gehabt'], ['werden', 'er wurde', 'er ist geworden'], ['gehen', 'er ging', 'er ist gegangen'],
        ['kommen', 'er kam', 'er ist gekommen'], ['fahren', 'er fuhr', 'er ist gefahren'], ['bleiben', 'er blieb', 'er ist geblieben'], ['sehen', 'er sah', 'er hat gesehen'],
        ['geben', 'er gab', 'er hat gegeben'], ['nehmen', 'er nahm', 'er hat genommen'], ['sprechen', 'er sprach', 'er hat gesprochen'], ['finden', 'er fand', 'er hat gefunden'],
        ['schreiben', 'er schrieb', 'er hat geschrieben'], ['wissen', 'er wusste', 'er hat gewusst'], ['denken', 'er dachte', 'er hat gedacht'], ['bringen', 'er brachte', 'er hat gebracht']] } },
      { h: 'Konjunktiv II', tabla: { cab: ['', 'sein', 'haben', 'können', 'werden'], de: [1, 2, 3, 4], filas: [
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
        ['schnell', 'schneller', 'am schnellsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['teuer', 'teurer', 'am teuersten'],
        ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['gern', 'lieber', 'am liebsten'], ['hoch', 'höher', 'am höchsten']] } },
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
    preguntas: { titulo: 'La tabla de las preguntas', bloques: [
      { h: 'Dónde va el verbo', tabla: { cab: ['Tipo', 'Posición 1', 'Verbo', 'Al final'], de: [1, 2, 3], colores: ['', '', '#CC0000', '#CC0000'], filas: [
        ['sí o no', '—', 'Hast', 'du heute Zeit?'], ['con W-', 'Wann', 'hast', 'du heute Zeit?'], ['indirecta', 'Weißt du, wann', '—', 'du heute Zeit hast?'], ['confirmar', 'Du', 'hast', 'heute Zeit, oder?']] } },
      { h: 'Quién: wer cambia con el caso', tabla: { cab: ['Caso', 'Forma', 'Ejemplo'], de: [1, 2], filas: [
        ['Nominativ', 'wer', 'Wer kommt mit?'], ['Akkusativ', 'wen', 'Wen besuchst du?'], ['Dativ', 'wem', 'Wem gehört das?'], ['Genitiv', 'wessen', 'Wessen Tasche ist das?']] } },
      { h: 'Las palabras interrogativas', tabla: { cab: ['Palabra', 'Qué pregunta'], de: [0], filas: [
        ['was · welcher · was für ein', 'qué · cuál · qué tipo de'], ['wo · wohin · woher', 'dónde · adónde · de dónde'],
        ['wann · um wie viel Uhr', 'cuándo · a qué hora'], ['seit wann · bis wann · ab wann', 'desde · hasta · a partir de cuándo'],
        ['wie lange · wie oft', 'cuánto tiempo · cada cuánto'], ['wie · wie viel · wie viele', 'cómo · cuánto · cuántos'],
        ['wie hoch · wie alt · wie weit', 'de cuánto · qué edad · qué tan lejos'], ['warum · wozu', 'por qué (weil) · para qué (um … zu)']] } },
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
    ] }
  };
})(typeof window !== 'undefined' ? window : globalThis);
