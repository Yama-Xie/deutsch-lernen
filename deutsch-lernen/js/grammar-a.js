/* ============================================================
   Grammatik-Datenbank  ·  Teil 1: A1 – A2
   { id, level, title, deTitle, tagline, sections[], tables[], examples[], mistakes[], exercises[] }
   Übungstypen: choice (Multiple Choice) | fill (Lücke) | order (Satzbau) | tf (richtig/falsch)
   ============================================================ */

const GRAMMAR_A = [

/* ---------------------------------------------------------------- A1 */
{
  id: 'a1-verben-praesens',
  level: 'A1',
  title: 'Präsens: regelmäßige Verben',
  deTitle: 'Das Präsens – regelmäßige Verben',
  tagline: 'Wie man im Deutschen über das Jetzt und über Gewohnheiten spricht.',
  sections: [
    { h: 'Wozu braucht man es?', p: 'Mit dem <b>Präsens</b> drückt man aus, was gerade passiert, was regelmäßig passiert und was allgemein gilt. Es ist die häufigste Zeitform im Deutschen – und die einfachste, weil man sie nur an der Endung erkennt.' },
    { h: 'Die Regel', p: 'Man nimmt den <b>Verbstamm</b> (den Teil vor <code>-en</code>) und hängt eine Endung an. Bei <code>lernen</code> ist der Stamm <code>lern-</code>, bei <code>wohnen</code> ist er <code>wohn-</code>. Diese Endungen sind bei fast allen Verben gleich.' },
    { h: 'Wichtig für du und er/sie/es', p: 'Bei <i>du</i> endet das Verb auf <b>-st</b>, bei <i>er/sie/es</i> auf <b>-t</b>. Das ist der häufigste Fehlerpunkt: <i>du lernst</i>, aber <i>er lernt</i>.' }
  ],
  tables: [
    {
      caption: 'lernen – Präsens',
      head: ['Person', 'Endung', 'Form', 'Beispiel'],
      rows: [
        ['ich', '-e', '<b>lerne</b>', 'Ich lerne Deutsch.'],
        ['du', '-st', '<b>lernst</b>', 'Du lernst viel.'],
        ['er / sie / es', '-t', '<b>lernt</b>', 'Sie lernt schnell.'],
        ['wir', '-en', '<b>lernen</b>', 'Wir lernen zusammen.'],
        ['ihr', '-t', '<b>lernt</b>', 'Ihr lernt jeden Tag.'],
        ['sie / Sie', '-en', '<b>lernen</b>', 'Sie lernen in Berlin.']
      ]
    },
    {
      caption: 'Stamm auf -t / -d: ein -e wird eingeschoben',
      head: ['Person', 'arbeiten', 'finden', 'reden'],
      rows: [
        ['ich', 'arbeite', 'finde', 'rede'],
        ['du', 'arbeit<b>e</b>st', 'find<b>e</b>st', 'red<b>e</b>st'],
        ['er/sie/es', 'arbeit<b>e</b>t', 'find<b>e</b>t', 'red<b>e</b>t'],
        ['ihr', 'arbeit<b>e</b>t', 'find<b>e</b>t', 'red<b>e</b>t']
      ]
    }
  ],
  examples: [
    { de: 'Ich wohne in Hamburg und arbeite bei einer Werbeagentur.', en: 'I live in Hamburg and work at an advertising agency.' },
    { de: 'Wann fängt der Kurs an? – Er fängt um neun Uhr an.', en: 'When does the course start? – It starts at nine.' },
    { de: 'Meine Schwester kocht besser als ich.', en: 'My sister cooks better than I do.' }
  ],
  mistakes: [
    { wrong: 'Ich lerne Deutsch und mein Bruder <b>lerne</b> auch.', right: 'Mein Bruder <b>lernt</b> auch Deutsch.', why: 'Bei er/sie/es steht immer <b>-t</b>, nie <b>-e</b>.' },
    { wrong: 'Du <b>arbeitst</b> zu viel.', right: 'Du <b>arbeitest</b> zu viel.', why: 'Bei Stamm auf -t oder -d kommt ein <b>-e-</b> vor die Endung.' }
  ],
  exercises: [
    { type: 'choice', q: 'Meine Eltern ___ in München.', options: ['wohnt', 'wohnen', 'wohne'], answer: 1, why: '<i>Eltern</i> ist Plural → Endung <b>-en</b>.' },
    { type: 'fill', q: 'Du ___ (heißen) Thomas, oder?', answer: ['heißt'], why: 'Bei <i>heißen</i> fällt das <b>s</b> der Endung weg, weil der Stamm schon auf <b>-ß</b> endet: du heiß<b>t</b>.' },
    { type: 'choice', q: 'Wo ___ ihr am Wochenende?', options: ['arbeitet', 'arbeitest', 'arbeiten'], answer: 0, why: '<i>ihr</i> bekommt immer <b>-t</b>; bei Stamm auf -t zusätzlich ein -e-: arbeit<b>et</b>.' },
    { type: 'fill', q: 'Er ___ (finden) den Schlüssel nicht.', answer: ['findet'], why: 'Stamm <i>find-</i> endet auf -d → <b>-et</b>.' },
    { type: 'order', q: 'Bilde einen Satz.', words: ['mein Bruder', 'in Wien', 'wohnt', 'seit drei Jahren'], answer: ['mein bruder wohnt seit drei jahren in wien', 'seit drei jahren wohnt mein bruder in wien'], why: 'Verb an Position 2: <i>Mein Bruder wohnt …</i> oder mit Zeitangabe vorne: <i>Seit drei Jahren wohnt …</i>' },
    { type: 'tf', q: '„Ihr lernt Deutsch.“ ist grammatisch korrekt.', answer: true, why: 'Richtig – <i>ihr</i> + <b>-t</b> ist die 2. Person Plural.' }
  ]
},

{
  id: 'a1-sein-haben',
  level: 'A1',
  title: 'sein und haben',
  deTitle: 'Die Verben sein und haben',
  tagline: 'Die zwei wichtigsten Verben der deutschen Sprache – unregelmäßig, aber unverzichtbar.',
  sections: [
    { h: 'Warum sind sie so wichtig?', p: '<b>sein</b> (to be) und <b>haben</b> (to have) sind die häufigsten Verben im Deutschen. Man braucht sie für Identität, Zustand, Alter, Beruf und Herkunft – und später als Hilfsverben für die Vergangenheit. Beide sind unregelmäßig, deshalb muss man sie auswendig lernen.' },
    { h: 'Der Unterschied', p: '<b>sein</b> beschreibt, <i>was</i> oder <i>wie</i> etwas ist. <b>haben</b> beschreibt, was jemand <i>besitzt</i> oder bei sich hat. Typisch für <b>sein</b>: Beruf, Nationalität, Alter, Eigenschaft, Ort.' }
  ],
  tables: [
    {
      caption: 'sein – Präsens',
      head: ['Person', 'Form', 'Beispiel'],
      rows: [
        ['ich', '<b>bin</b>', 'Ich bin Lehrerin.'],
        ['du', '<b>bist</b>', 'Du bist müde.'],
        ['er/sie/es', '<b>ist</b>', 'Er ist 32 Jahre alt.'],
        ['wir', '<b>sind</b>', 'Wir sind aus Spanien.'],
        ['ihr', '<b>seid</b>', 'Ihr seid spät dran.'],
        ['sie/Sie', '<b>sind</b>', 'Sie sind zu Hause.']
      ]
    },
    {
      caption: 'haben – Präsens',
      head: ['Person', 'Form', 'Beispiel'],
      rows: [
        ['ich', '<b>habe</b>', 'Ich habe einen Hund.'],
        ['du', '<b>hast</b>', 'Du hast Recht.'],
        ['er/sie/es', '<b>hat</b>', 'Sie hat Hunger.'],
        ['wir', '<b>haben</b>', 'Wir haben Zeit.'],
        ['ihr', '<b>habt</b>', 'Ihr habt Glück.'],
        ['sie/Sie', '<b>haben</b>', 'Sie haben Fragen.']
      ]
    }
  ],
  examples: [
    { de: 'Ich bin 27 Jahre alt und habe zwei Geschwister.', en: 'I am 27 years old and have two siblings.' },
    { de: 'Sind Sie Frau Weber? – Ja, das bin ich.', en: 'Are you Ms Weber? – Yes, that\'s me.' },
    { de: 'Wir haben heute keine Zeit, wir sind sehr beschäftigt.', en: 'We have no time today, we are very busy.' }
  ],
  mistakes: [
    { wrong: 'Ich <b>habe</b> 25 Jahre alt.', right: 'Ich <b>bin</b> 25 Jahre alt.', why: 'Das Alter wird im Deutschen mit <b>sein</b> ausgedrückt, nicht mit <i>haben</i>.' },
    { wrong: 'Ich <b>bin</b> Hunger.', right: 'Ich <b>habe</b> Hunger.', why: '<i>Hunger / Durst / Angst / Zeit</i> stehen mit <b>haben</b>.' },
    { wrong: 'Ihr <b>sind</b> zu spät.', right: 'Ihr <b>seid</b> zu spät.', why: '<i>ihr</i> → <b>seid</b>. Das ist die einzige Form mit <b>-d</b>.' }
  ],
  exercises: [
    { type: 'choice', q: '___ du aus Österreich?', options: ['Bist', 'Hast', 'Bin'], answer: 0, why: 'Herkunft → <b>sein</b>. du → bist.' },
    { type: 'fill', q: 'Wir ___ (haben) heute keine Zeit.', answer: ['haben'], why: 'wir haben – regelmäßige Form.' },
    { type: 'choice', q: 'Mein Bruder ___ 19 Jahre alt.', options: ['hat', 'ist', 'sind'], answer: 1, why: 'Alter → <b>sein</b>: er ist 19.' },
    { type: 'fill', q: 'Ich ___ (sein) Studentin.', answer: ['bin'], why: 'ich bin – unregelmäßig, ohne Endung -e.' },
    { type: 'choice', q: 'Woher ___ ihr?', options: ['kommt', 'kommst', 'kommen'], answer: 0, why: 'ihr kommt – Endung -t.' },
    { type: 'tf', q: '„Ich habe Hunger“ und „Ich bin hungrig“ bedeuten dasselbe.', answer: true, why: 'Beides ist korrekt und bedeutet dasselbe, aber <i>Hunger haben</i> ist viel häufiger.' }
  ]
},

{
  id: 'a1-artikel-nominativ',
  level: 'A1',
  title: 'Artikel im Nominativ: der, die, das',
  deTitle: 'Bestimmte Artikel im Nominativ',
  tagline: 'Jedes deutsche Nomen hat ein Geschlecht – und der Artikel verrät es.',
  sections: [
    { h: 'Das Grundprinzip', p: 'Deutsche Nomen haben drei Geschlechter: <b>maskulin</b> (der), <b>feminin</b> (die) und <b>neutrum</b> (das). Im Plural ist der Artikel immer <b>die</b> – für alle drei Geschlechter gleich.' },
    { h: 'Gibt es eine Regel?', p: 'Nur teilweise. Einige Endungen verraten das Geschlecht zuverlässig. Aber bei vielen Wörtern muss man das Geschlecht mit dem Wort zusammen lernen. Deshalb immer <i>die Lampe</i> lernen, nicht nur <i>Lampe</i>.' }
  ],
  tables: [
    {
      caption: 'Die wichtigsten Endungsregeln',
      head: ['Geschlecht', 'Endungen', 'Beispiele'],
      rows: [
        ['<b>die</b> (fem.)', '-ung, -heit, -keit, -schaft, -ion, -tät, -ei', 'die Zeit<b>ung</b>, die Frei<b>heit</b>, die Möglich<b>keit</b>, die Universi<b>tät</b>'],
        ['<b>der</b> (mask.)', '-er, -ling, -or, -ismus; Tage, Monate, Wetter', 'der Lehr<b>er</b>, der Montag, der Frühling, der Motor'],
        ['<b>das</b> (neut.)', '-chen, -lein, -ment, -um; Infinitive als Nomen', 'das Mäd<b>chen</b>, das Instru<b>ment</b>, das Schwimmen'],
        ['<b>die</b> (Plural)', 'alle Nomen im Plural', 'die Zeitungen, die Lehrer, die Mädchen']
      ]
    },
    {
      caption: 'Bestimmter und unbestimmter Artikel',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['bestimmt', 'der Mann', 'die Frau', 'das Kind', 'die Leute'],
        ['unbestimmt', 'ein Mann', 'eine Frau', 'ein Kind', '– Leute']
      ]
    }
  ],
  examples: [
    { de: 'Der Zug fährt um acht. Die Fahrkarte kostet zwölf Euro.', en: 'The train leaves at eight. The ticket costs twelve euros.' },
    { de: 'Das Wetter ist heute schön, aber die Straßen sind noch nass.', en: 'The weather is nice today, but the streets are still wet.' },
    { de: 'Ich brauche eine neue Brille und ein neues Handy.', en: 'I need new glasses and a new phone.' }
  ],
  mistakes: [
    { wrong: '<b>Das</b> Wohnung ist groß.', right: '<b>Die</b> Wohnung ist groß.', why: 'Wörter auf <b>-ung</b> sind immer feminin.' },
    { wrong: '<b>Der</b> Mädchen ist nett.', right: '<b>Das</b> Mädchen ist nett.', why: 'Wörter auf <b>-chen</b> sind immer neutrum – auch bei weiblicher Bedeutung.' },
    { wrong: 'Ich habe <b>ein</b> Schwester.', right: 'Ich habe <b>eine</b> Schwester.', why: '<i>Schwester</i> ist feminin → <b>eine</b>.' }
  ],
  exercises: [
    { type: 'choice', q: '___ Wohnung ist sehr klein.', options: ['Der', 'Die', 'Das'], answer: 1, why: '-ung → feminin → <b>die</b>.' },
    { type: 'choice', q: '___ Mädchen spielt im Garten.', options: ['Der', 'Die', 'Das'], answer: 2, why: '-chen → neutrum → <b>das</b>.' },
    { type: 'fill', q: 'Ich möchte ___ (ein + Kaffee), bitte.', answer: ['einen', 'einen kaffee'], why: '<i>Kaffee</i> ist maskulin und hier Akkusativ (Objekt von <i>möchten</i>) → <b>einen</b>.' },
    { type: 'choice', q: '___ Lehrerin heißt Frau Berger.', options: ['Der', 'Die', 'Das'], answer: 1, why: '-in zeigt weibliche Person → feminin.' },
    { type: 'choice', q: '___ Frühling ist meine Lieblingsjahreszeit.', options: ['Der', 'Die', 'Das'], answer: 0, why: 'Jahreszeiten sind maskulin: der Frühling, der Sommer, der Herbst, der Winter.' },
    { type: 'tf', q: 'Im Plural ist der bestimmte Artikel immer „die“.', answer: true, why: 'Richtig – <i>die Männer, die Frauen, die Kinder</i>.' }
  ]
},

{
  id: 'a1-akkusativ',
  level: 'A1',
  title: 'Der Akkusativ: wen oder was?',
  deTitle: 'Der Akkusativ – das direkte Objekt',
  tagline: 'Nur das Maskulinum ändert sich – aber genau da passieren die meisten Fehler.',
  sections: [
    { h: 'Wann Akkusativ?', p: 'Der Akkusativ ist der Fall des <b>direkten Objekts</b>. Man fragt: <i>Wen?</i> oder <i>Was?</i> Das Verb bestimmt, ob ein Akkusativ nötig ist: <code>Ich kaufe <u>einen Apfel</u>.</code> – Wen kaufe ich? Den Apfel.' },
    { h: 'Die gute Nachricht', p: 'Nur <b>maskulin</b> verändert sich: <code>der → den</code> und <code>ein → einen</code>. Feminin, neutrum und Plural bleiben im Nominativ und Akkusativ <i>identisch</i>.' },
    { h: 'Welche Verben?', p: 'Sehr viele: <i>haben, kaufen, brauchen, sehen, essen, trinken, lesen, schreiben, besuchen, fragen, lieben, mögen, suchen, finden</i>. Diese Verben stehen fast immer mit Akkusativ.' }
  ],
  tables: [
    {
      caption: 'Artikel im Nominativ und Akkusativ',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['bestimmt', 'der → <b>den</b>', 'die → die', 'das → das', 'die → die'],
        ['unbestimmt', 'ein → <b>einen</b>', 'eine → eine', 'ein → ein', '– → –'],
        ['negativ', 'kein → <b>keinen</b>', 'keine → keine', 'kein → kein', 'keine → keine'],
        ['Possessiv (ich)', 'mein → <b>meinen</b>', 'meine → meine', 'mein → mein', 'meine → meine']
      ]
    },
    {
      caption: 'Personalpronomen',
      head: ['', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie'],
      rows: [
        ['Nominativ', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie'],
        ['Akkusativ', '<b>mich</b>', '<b>dich</b>', '<b>ihn</b>', 'sie', 'es', '<b>uns</b>', '<b>euch</b>', 'sie']
      ]
    }
  ],
  examples: [
    { de: 'Ich suche einen neuen Job.', en: 'I\'m looking for a new job.' },
    { de: 'Kennst du den Mann da vorne? – Ja, ich kenne ihn.', en: 'Do you know the man up front? – Yes, I know him.' },
    { de: 'Wir haben keine Zeit, aber wir haben viele Ideen.', en: 'We have no time, but we have many ideas.' }
  ],
  mistakes: [
    { wrong: 'Ich kaufe <b>ein</b> Apfel.', right: 'Ich kaufe <b>einen</b> Apfel.', why: '<i>Apfel</i> ist maskulin und direktes Objekt → <b>einen</b>.' },
    { wrong: 'Ich sehe <b>der</b> Bus.', right: 'Ich sehe <b>den</b> Bus.', why: 'Nach <i>sehen</i> steht der Akkusativ: <b>den</b> Bus.' },
    { wrong: 'Das Geschenk ist für <b>ich</b>.', right: 'Das Geschenk ist für <b>mich</b>.', why: '<i>für</i> ist eine Akkusativ-Präposition.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich trinke ___ Tee.', options: ['ein', 'einen', 'einem'], answer: 1, why: 'maskulin + Akkusativ → <b>einen</b>.' },
    { type: 'choice', q: 'Wir besuchen ___ Museum.', options: ['der', 'den', 'das'], answer: 2, why: 'Neutrum ändert sich nicht: <b>das</b> Museum.' },
    { type: 'fill', q: 'Kennst du ___ (der) neuen Lehrer?', answer: ['den'], why: 'Akkusativ maskulin → <b>den</b>.' },
    { type: 'choice', q: 'Ich habe ___ Zeit.', options: ['kein', 'keine', 'keinen'], answer: 1, why: '<i>Zeit</i> ist feminin → <b>keine</b>.' },
    { type: 'choice', q: 'Rufst du ___ heute Abend an?', options: ['ich', 'mich', 'mir'], answer: 1, why: '<i>anrufen</i> + Akkusativ: <b>mich</b>.' },
    { type: 'fill', q: 'Ich brauche ___ (mein) Koffer.', answer: ['meinen'], why: 'Possessiv maskulin Akkusativ → <b>meinen</b>.' }
  ]
},

{
  id: 'a1-satzstellung',
  level: 'A1',
  title: 'Satzstellung: Verb an Position 2',
  deTitle: 'Die Satzstellung im Hauptsatz',
  tagline: 'Das Verb steht immer an zweiter Stelle – das ist die eiserne Regel des Deutschen.',
  sections: [
    { h: 'Die Grundregel', p: 'Im deutschen Hauptsatz steht das <b>konjugierte Verb immer an Position 2</b>. Wenn ein anderer Satzteil nach vorne rückt, bleibt das Verb trotzdem an zweiter Stelle – das Subjekt wandert dann hinter das Verb.' },
    { h: 'Drei Baupläne', p: '<b>Aussagesatz:</b> Position 1 (Subjekt oder etwas anderes) + <b>Verb</b> + Rest.<br><b>W-Frage:</b> W-Wort + <b>Verb</b> + Subjekt + Rest.<br><b>Ja/Nein-Frage:</b> <b>Verb</b> an Position 1 + Subjekt + Rest.' },
    { h: 'Das Verbklammer-Prinzip', p: 'Bei trennbaren Verben und bei Modalverben bildet sich eine <b>Satzklammer</b>: <code>Ich <u>stehe</u> um sieben <u>auf</u>.</code> / <code>Ich <u>muss</u> heute früh <u>aufstehen</u>.</code> Der zweite Teil steht am Satzende.' }
  ],
  tables: [
    {
      caption: 'Satzbaupläne',
      head: ['Typ', 'Position 1', 'Position 2 (Verb)', 'Position 3 +'],
      rows: [
        ['Aussage', 'Ich', '<b>fahre</b>', 'morgen nach Köln.'],
        ['Aussage (Umstellung)', 'Morgen', '<b>fahre</b>', 'ich nach Köln.'],
        ['W-Frage', 'Wohin', '<b>fährst</b>', 'du morgen?'],
        ['Ja/Nein-Frage', '–', '<b>Fährst</b>', 'du morgen nach Köln?']
      ]
    },
    {
      caption: 'Trennbare Verben',
      head: ['Verb', 'Satz', 'Bedeutung'],
      rows: [
        ['aufstehen', 'Ich stehe um sieben <b>auf</b>.', 'get up'],
        ['einkaufen', 'Wir kaufen samstags <b>ein</b>.', 'go shopping'],
        ['anrufen', 'Er ruft dich später <b>an</b>.', 'call (up)'],
        ['fernsehen', 'Abends sehe ich <b>fern</b>.', 'watch TV']
      ]
    }
  ],
  examples: [
    { de: 'Am Montag fängt der Kurs um neun Uhr an.', en: 'On Monday the course starts at nine.' },
    { de: 'Heute muss ich leider länger arbeiten.', en: 'Unfortunately I have to work longer today.' },
    { de: 'Wann stehst du normalerweise auf?', en: 'When do you usually get up?' }
  ],
  mistakes: [
    { wrong: '<b>Morgen ich fahre</b> nach Berlin.', right: '<b>Morgen fahre ich</b> nach Berlin.', why: 'Wenn <i>Morgen</i> auf Position 1 steht, muss das Verb auf Position 2 folgen – das Subjekt kommt danach.' },
    { wrong: 'Ich <b>aufstehe</b> um sieben.', right: 'Ich <b>stehe</b> um sieben <b>auf</b>.', why: 'Trennbare Vorsilbe geht ans Satzende.' },
    { wrong: 'Kannst du mir helfen <b>bitte</b>?', right: 'Kannst du mir <b>bitte</b> helfen?', why: 'Der Infinitiv am Ende bleibt am Ende – Adverbien stehen davor.' }
  ],
  exercises: [
    { type: 'order', q: 'Ordne die Wörter.', words: ['heute', 'ich', 'zur Arbeit', 'fahre', 'mit dem Fahrrad'], answer: ['heute fahre ich mit dem fahrrad zur arbeit', 'ich fahre heute mit dem fahrrad zur arbeit'], why: 'Verb an Position 2 – <i>Heute fahre ich …</i> oder <i>Ich fahre heute …</i>' },
    { type: 'choice', q: 'Am Wochenende ___ wir oft ins Kino.', options: ['gehen', 'wir gehen', 'geht'], answer: 0, why: 'Position 1 = <i>Am Wochenende</i>, Position 2 = Verb <b>gehen</b>, dann <i>wir</i>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['an', 'rufe', 'dich', 'ich', 'später'], answer: ['ich rufe dich später an', 'später rufe ich dich an'], why: 'Trennbar: <i>rufe … an</i>. Die Vorsilbe schließt den Satz ab.' },
    { type: 'choice', q: '___ du heute Zeit?', options: ['Hast', 'Du hast', 'Habst'], answer: 0, why: 'Ja/Nein-Frage: Verb an Position 1.' },
    { type: 'tf', q: 'Im Aussagesatz kann das Subjekt auch an Position 3 stehen.', answer: true, why: 'Richtig – z. B. <i>Morgen fahre <b>ich</b> …</i> (Position 3), weil das Verb Position 2 besetzt.' },
    { type: 'fill', q: 'Ich ___ um sechs Uhr ___ . (aufstehen)', answer: ['stehe auf', 'stehe ... auf'], why: '<i>Ich stehe um sechs Uhr auf.</i> – trennbares Verb.' }
  ]
},

{
  id: 'a1-modalverben',
  level: 'A1',
  title: 'Modalverben: können, müssen, dürfen',
  deTitle: 'Die Modalverben',
  tagline: 'Fähigkeit, Notwendigkeit, Erlaubnis – und der Infinitiv wandert ans Satzende.',
  sections: [
    { h: 'Was machen Modalverben?', p: 'Modalverben verändern die <i>Haltung</i> des Sprechers zum Vollverb: Kann ich etwas? Muss ich etwas? Darf ich etwas? Das Vollverb steht dann im <b>Infinitiv am Satzende</b>.' },
    { h: 'Achtung: ich und er/sie/es sind gleich!', p: 'Bei Modalverben haben die 1. und die 3. Person Singular <b>keine Endung</b>: <code>ich kann</code>, <code>er kann</code>. Das ist der wichtigste Unterschied zu normalen Verben (ich lerne / er lernt).' },
    { h: 'Bedeutungen', p: '<b>können</b> = Fähigkeit, Möglichkeit. <b>müssen</b> = Notwendigkeit, Pflicht. <b>dürfen</b> = Erlaubnis. <b>wollen</b> = starker Wille. <b>sollen</b> = Auftrag von anderen. <b>mögen / möchten</b> = Vorliebe, höflicher Wunsch.' }
  ],
  tables: [
    {
      caption: 'Konjugation der Modalverben',
      head: ['Person', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'],
      rows: [
        ['ich', '<b>kann</b>', '<b>muss</b>', '<b>darf</b>', '<b>will</b>', '<b>soll</b>', '<b>mag</b>'],
        ['du', 'kannst', 'musst', 'darfst', 'willst', 'sollst', 'magst'],
        ['er/sie/es', '<b>kann</b>', '<b>muss</b>', '<b>darf</b>', '<b>will</b>', '<b>soll</b>', '<b>mag</b>'],
        ['wir', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen'],
        ['ihr', 'könnt', 'müsst', 'dürft', 'wollt', 'sollt', 'mögt'],
        ['sie/Sie', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen']
      ]
    },
    {
      caption: 'möchten – der höfliche Wunsch',
      head: ['Person', 'Form', 'Beispiel'],
      rows: [
        ['ich', '<b>möchte</b>', 'Ich möchte einen Kaffee, bitte.'],
        ['du', 'möchtest', 'Möchtest du mitkommen?'],
        ['er/sie/es', 'möchte', 'Er möchte schlafen.'],
        ['wir / sie / Sie', 'möchten', 'Wir möchten zahlen.']
      ]
    }
  ],
  examples: [
    { de: 'Ich kann heute nicht kommen, ich muss arbeiten.', en: 'I can\'t come today, I have to work.' },
    { de: 'Darf ich hier rauchen? – Nein, das dürfen Sie nicht.', en: 'May I smoke here? – No, you may not.' },
    { de: 'Wir möchten bitte die Rechnung.', en: 'We would like the bill, please.' }
  ],
  mistakes: [
    { wrong: 'Ich kann gut <b>schwimmen kann</b>.', right: 'Ich kann gut <b>schwimmen</b>.', why: 'Das Vollverb steht nur <i>einmal</i> und im Infinitiv am Ende.' },
    { wrong: 'Er <b>kannt</b> sehr gut Deutsch.', right: 'Er <b>kann</b> sehr gut Deutsch.', why: 'Modalverben bekommen bei er/sie/es <b>keine Endung</b>.' },
    { wrong: 'Ich muss nach Hause <b>gehe</b>.', right: 'Ich muss nach Hause <b>gehen</b>.', why: 'Nach dem Modalverb steht der <b>Infinitiv</b>.' }
  ],
  exercises: [
    { type: 'choice', q: '___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Könnt'], answer: 0, why: 'du kannst – <b>-st</b> ist hier vorhanden.' },
    { type: 'fill', q: 'Ich ___ (müssen) heute länger arbeiten.', answer: ['muss'], why: 'ich muss – ohne Endung.' },
    { type: 'choice', q: 'Hier ___ man nicht parken.', options: ['darf', 'darfst', 'dürfen'], answer: 0, why: '<i>man</i> = 3. Person Singular → darf.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['heute Abend', 'kann', 'ich', 'nicht', 'kommen'], answer: ['ich kann heute abend nicht kommen', 'heute abend kann ich nicht kommen'], why: 'Modalverb Position 2, Infinitiv am Ende.' },
    { type: 'choice', q: 'Wir ___ gern ein Glas Wein. (höflich)', options: ['wollen', 'möchten', 'müssen'], answer: 1, why: '<b>möchten</b> ist die höfliche Form von <i>wollen</i>.' },
    { type: 'tf', q: '„Er muss nicht kommen“ bedeutet: Er ist nicht verpflichtet zu kommen.', answer: true, why: 'Richtig. <i>nicht müssen</i> = keine Pflicht. Nicht zu verwechseln mit <i>nicht dürfen</i> = Verbot.' }
  ]
},

{
  id: 'a1-trennbare-verben',
  level: 'A1',
  title: 'Trennbare und untrennbare Verben',
  deTitle: 'Trennbare Verben',
  tagline: 'anrufen, aufstehen, einkaufen – die Vorsilbe reist ans Satzende.',
  sections: [
    { h: 'Das Prinzip', p: 'Viele deutsche Verben haben eine <b>Vorsilbe</b> (Präfix). Ist die Vorsilbe <b>betont</b>, wird sie im Hauptsatz abgetrennt und ans Satzende gestellt: <code>auf|stehen → Ich stehe um 7 Uhr <b>auf</b>.</code>' },
    { h: 'Trennbar oder nicht?', p: '<b>Trennbar</b> sind fast immer: <i>an-, auf-, aus-, bei-, ein-, fern-, mit-, nach-, vor-, weg-, zu-, zurück-, zusammen-</i>. <b>Untrennbar</b> sind: <i>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</i> – bei diesen bleibt das Verb zusammen.' },
    { h: 'Im Nebensatz', p: 'Im Nebensatz wird <b>nicht</b> getrennt – das ganze Verb steht am Ende: <code>Ich weiß, dass er um 7 Uhr <b>aufsteht</b>.</code>' }
  ],
  tables: [
    {
      caption: 'Häufige trennbare Verben',
      head: ['Infinitiv', 'Bedeutung', 'Satz'],
      rows: [
        ['aufstehen', 'get up', 'Ich stehe früh <b>auf</b>.'],
        ['anrufen', 'call', 'Sie ruft dich später <b>an</b>.'],
        ['einkaufen', 'shop', 'Wir kaufen im Supermarkt <b>ein</b>.'],
        ['mitkommen', 'come along', 'Kommst du <b>mit</b>?'],
        ['aufmachen / zumachen', 'open / close', 'Mach bitte das Fenster <b>zu</b>.'],
        ['fernsehen', 'watch TV', 'Er sieht abends <b>fern</b>.'],
        ['zurückkommen', 'come back', 'Ich komme um acht <b>zurück</b>.']
      ]
    },
    {
      caption: 'Untrennbare Verben (bleiben zusammen)',
      head: ['Infinitiv', 'Bedeutung', 'Satz'],
      rows: [
        ['verstehen', 'understand', 'Ich <b>verstehe</b> das nicht.'],
        ['bezahlen', 'pay', 'Wir <b>bezahlen</b> mit Karte.'],
        ['erklären', 'explain', 'Er <b>erklärt</b> die Regel.'],
        ['besuchen', 'visit', 'Sie <b>besucht</b> ihre Oma.']
      ]
    }
  ],
  examples: [
    { de: 'Ich stehe jeden Tag um halb sieben auf und mache dann Frühstück.', en: 'I get up at half past six every day and then make breakfast.' },
    { de: 'Ruf mich bitte an, wenn du angekommen bist.', en: 'Please call me when you have arrived.' },
    { de: 'Ich glaube, dass sie heute nicht mehr zurückkommt.', en: 'I think that she won\'t come back today.' }
  ],
  mistakes: [
    { wrong: 'Ich <b>aufstehe</b> um sieben.', right: 'Ich <b>stehe</b> um sieben <b>auf</b>.', why: 'Im Hauptsatz wird die Vorsilbe abgetrennt.' },
    { wrong: 'Ich <b>verstehe nicht das</b>.', right: 'Ich <b>verstehe das nicht</b>.', why: '<i>verstehen</i> ist untrennbar – <i>nicht</i> steht am Satzende.' },
    { wrong: 'Ich weiß, dass er früh <b>steht auf</b>.', right: 'Ich weiß, dass er früh <b>aufsteht</b>.', why: 'Im Nebensatz bleibt das Verb zusammen.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ dich um acht ___ .', options: ['rufe … an', 'anrufe … –', 'rufe … auf'], answer: 0, why: '<i>anrufen</i> → <b>rufe … an</b>.' },
    { type: 'fill', q: 'Wann ___ du morgens ___? (aufstehen)', answer: ['stehst auf', 'stehst ... auf'], why: 'du stehst … auf.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['das Fenster', 'mach', 'bitte', 'zu'], answer: ['mach bitte das fenster zu', 'bitte mach das fenster zu'], why: 'Imperativ + trennbare Vorsilbe am Ende.' },
    { type: 'choice', q: 'Welches Verb ist untrennbar?', options: ['einkaufen', 'verstehen', 'mitkommen'], answer: 1, why: 'Präfix <b>ver-</b> ist immer untrennbar.' },
    { type: 'fill', q: 'Ich ___ (einkaufen) samstags im Supermarkt.', answer: ['kaufe ein', 'kaufe ... ein'], why: '<i>einkaufen</i> → <b>kaufe … ein</b>.' },
    { type: 'tf', q: 'Im Nebensatz steht das trennbare Verb zusammen am Ende.', answer: true, why: 'Richtig – <i>…, weil er früh aufsteht.</i>' }
  ]
},

{
  id: 'a1-negation',
  level: 'A1',
  title: 'Negation: nicht und kein',
  deTitle: 'Verneinung mit nicht und kein',
  tagline: 'Wann „nicht“, wann „kein“ – und wo im Satz steht die Verneinung?',
  sections: [
    { h: 'Die Grundunterscheidung', p: '<b>kein</b> verneint ein <i>Nomen mit unbestimmtem Artikel</i> oder <i>ohne Artikel</i>: <code>Ich habe ein Auto → Ich habe <b>kein</b> Auto.</code> <b>nicht</b> verneint alles andere: Verben, Adjektive, Adverbien – und Nomen mit <i>bestimmtem</i> Artikel.' },
    { h: 'Die Position von „nicht“', p: '<b>nicht</b> steht möglichst am Satzende – aber <i>vor</i> dem zweiten Verbteil und <i>vor</i> Infinitiven und Adjektiven. Kurz: <b>so weit hinten wie möglich, so weit vorne wie nötig</b>.' },
    { h: 'kein wird dekliniert', p: '<b>kein</b> verhält sich wie <b>ein</b>: <code>kein / keine / kein / keine</code> – im Akkusativ maskulin <code>keinen</code>.' }
  ],
  tables: [
    {
      caption: 'kein – Deklination',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['Nominativ', 'kein', 'keine', 'kein', 'keine'],
        ['Akkusativ', '<b>keinen</b>', 'keine', 'kein', 'keine']
      ]
    },
    {
      caption: 'Position von „nicht“',
      head: ['Satztyp', 'Beispiel'],
      rows: [
        ['einfacher Satz', 'Ich verstehe das <b>nicht</b>.'],
        ['mit Modalverb', 'Ich kann heute <b>nicht</b> kommen.'],
        ['mit trennbarem Verb', 'Er ruft mich <b>nicht</b> an.'],
        ['mit Adjektiv', 'Das Essen ist <b>nicht</b> teuer.'],
        ['Nomen mit bestimmtem Artikel', 'Ich kenne <b>den</b> Mann <b>nicht</b>.']
      ]
    }
  ],
  examples: [
    { de: 'Ich habe keine Geschwister, aber ich habe einen Hund.', en: 'I have no siblings, but I have a dog.' },
    { de: 'Das ist nicht mein Schlüssel.', en: 'That\'s not my key.' },
    { de: 'Wir können heute leider nicht kommen.', en: 'Unfortunately we can\'t come today.' }
  ],
  mistakes: [
    { wrong: 'Ich habe <b>nicht</b> Auto.', right: 'Ich habe <b>kein</b> Auto.', why: 'Nomen ohne Artikel → <b>kein</b>.' },
    { wrong: 'Ich habe kein <b>Zeit</b>.', right: 'Ich habe kein<b>e</b> Zeit.', why: '<i>Zeit</i> ist feminin → <b>keine</b>.' },
    { wrong: 'Ich kann <b>nicht kommen heute</b>.', right: 'Ich kann heute <b>nicht</b> kommen.', why: '<i>nicht</i> steht vor dem Infinitiv am Satzende.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe ___ Bruder.', options: ['nicht', 'keinen', 'kein'], answer: 1, why: 'maskulin + Akkusativ → <b>keinen</b>.' },
    { type: 'choice', q: 'Das Wetter ist ___ schön heute.', options: ['kein', 'nicht', 'keine'], answer: 1, why: 'Adjektiv → <b>nicht</b>.' },
    { type: 'fill', q: 'Wir haben ___ (kein) Milch mehr.', answer: ['keine'], why: '<i>Milch</i> ist feminin → keine.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['heute', 'ich', 'nicht', 'arbeiten', 'kann'], answer: ['ich kann heute nicht arbeiten', 'heute kann ich nicht arbeiten'], why: 'nicht vor dem Infinitiv.' },
    { type: 'choice', q: 'Ich kenne den Mann ___.', options: ['kein', 'nicht', 'keinen'], answer: 1, why: 'Bestimmter Artikel → <b>nicht</b>.' },
    { type: 'tf', q: '„nicht“ kann auch ein Nomen mit „ein“ verneinen.', answer: false, why: 'Falsch – dafür nimmt man <b>kein</b>: <i>ein Auto → kein Auto</i>.' }
  ]
},

/* ---------------------------------------------------------------- A2 */
{
  id: 'a2-perfekt',
  level: 'A2',
  title: 'Perfekt: die gesprochene Vergangenheit',
  deTitle: 'Das Perfekt',
  tagline: 'haben oder sein + Partizip II – so erzählt man auf Deutsch, was gestern passiert ist.',
  sections: [
    { h: 'Wozu?', p: 'Das <b>Perfekt</b> ist die wichtigste Vergangenheitsform in der gesprochenen Sprache. Man benutzt es für abgeschlossene Handlungen, die man erzählt oder berichtet: <i>Ich habe gestern einen Film gesehen.</i>' },
    { h: 'Der Bauplan', p: 'Hilfsverb <b>haben</b> oder <b>sein</b> (Position 2, konjugiert) + <b>Partizip II</b> (Satzende). Das Partizip II bildet man so: <code>ge- + Stamm + -t</code> bei regelmäßigen Verben (<i>gemacht</i>), <code>ge- + Stamm + -en</code> bei unregelmäßigen (<i>gesehen</i>).' },
    { h: 'haben oder sein?', p: '<b>sein</b> steht bei: (1) Verben der <b>Bewegung von A nach B</b> (<i>gehen, fahren, fliegen, kommen</i>) und (2) Verben der <b>Zustandsänderung</b> (<i>aufwachen, einschlafen, sterben, wachsen</i>) – plus <i>sein, bleiben, passieren</i>. Alle anderen nehmen <b>haben</b>.' }
  ],
  tables: [
    {
      caption: 'Partizip II bilden',
      head: ['Verbtyp', 'Regel', 'Beispiel'],
      rows: [
        ['regelmäßig', 'ge- + Stamm + -t', 'machen → <b>gemacht</b>, lernen → <b>gelernt</b>'],
        ['unregelmäßig', 'ge- + Stamm + -en', 'sehen → <b>gesehen</b>, essen → <b>gegessen</b>'],
        ['mit be-/ver-', 'kein ge-', 'besuchen → <b>besucht</b>, verstehen → <b>verstanden</b>'],
        ['trennbar', 'Vorsilbe + ge- + Stamm', 'anrufen → <b>angerufen</b>, einkaufen → <b>eingekauft</b>'],
        ['auf -ieren', 'kein ge-', 'studieren → <b>studiert</b>, telefonieren → <b>telefoniert</b>']
      ]
    },
    {
      caption: 'haben oder sein?',
      head: ['mit <b>haben</b>', 'mit <b>sein</b>'],
      rows: [
        ['die meisten Verben (transitiv)', 'Bewegung A → B: gehen, fahren, fliegen'],
        ['Verben mit Akkusativobjekt', 'Zustandsänderung: aufwachen, einschlafen'],
        ['Modalverben (im Perfekt selten)', 'sein, bleiben, passieren, werden'],
        ['meiste reflexive Verben', 'kommen, ankommen, losgehen']
      ]
    }
  ],
  examples: [
    { de: 'Ich habe gestern bis Mitternacht gearbeitet.', en: 'I worked until midnight yesterday.' },
    { de: 'Wir sind letztes Jahr nach Italien gefahren.', en: 'We went to Italy last year.' },
    { de: 'Hast du schon gefrühstückt? – Ja, ich habe um sieben gefrühstückt.', en: 'Have you had breakfast yet? – Yes, I had breakfast at seven.' }
  ],
  mistakes: [
    { wrong: 'Ich <b>habe</b> nach Berlin <b>gefahren</b>.', right: 'Ich <b>bin</b> nach Berlin <b>gefahren</b>.', why: '<i>fahren</i> ist Bewegung von A nach B → <b>sein</b>.' },
    { wrong: 'Ich habe das Buch <b>gelesen gehabt</b>.', right: 'Ich habe das Buch <b>gelesen</b>.', why: 'Nur ein Hilfsverb + Partizip II. (Das Plusquamperfekt ist <i>ich hatte gelesen</i>.)' },
    { wrong: 'Ich habe <b>telefongiert</b>.', right: 'Ich habe <b>telefoniert</b>.', why: 'Verben auf <b>-ieren</b> bilden das Partizip <b>ohne ge-</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich ___ gestern im Kino einen Film ___ .', options: ['bin … gesehen', 'habe … gesehen', 'habe … geseht'], answer: 1, why: '<i>sehen</i> ist transitiv → haben + <b>gesehen</b>.' },
    { type: 'choice', q: 'Sie ___ um sechs Uhr ___ . (aufstehen)', options: ['ist … aufgestanden', 'hat … aufgestanden', 'ist … aufstehen'], answer: 0, why: 'Zustandsänderung → sein; trennbar → <b>aufgestanden</b>.' },
    { type: 'fill', q: 'Wir ___ gestern Pizza ___ . (essen)', answer: ['haben gegessen'], why: 'haben + <b>gegessen</b>.' },
    { type: 'choice', q: 'Er ___ drei Jahre in Wien ___ . (studieren)', options: ['hat … gestudiert', 'hat … studiert', 'ist … studiert'], answer: 1, why: '-ieren → kein ge-: <b>studiert</b>.' },
    { type: 'order', q: 'Bilde den Satz im Perfekt.', words: ['gestern', 'ich', 'meine Eltern', 'habe', 'besucht'], answer: ['ich habe gestern meine eltern besucht', 'gestern habe ich meine eltern besucht'], why: '<i>besuchen</i> → <b>besucht</b> (kein ge-).' },
    { type: 'tf', q: '„bleiben“ bildet das Perfekt mit „sein“.', answer: true, why: 'Richtig – <i>Ich bin zu Hause geblieben.</i>' }
  ]
},

{
  id: 'a2-dativ',
  level: 'A2',
  title: 'Der Dativ: wem?',
  deTitle: 'Der Dativ – das indirekte Objekt',
  tagline: 'Wem gebe ich was? Der Dativ zeigt, wer etwas bekommt oder betroffen ist.',
  sections: [
    { h: 'Wann Dativ?', p: 'Der Dativ ist der Fall des <b>indirekten Objekts</b>: <i>Wem?</i> Typisch bei Verben wie <i>geben, helfen, danken, gefallen, gehören, sagen, zeigen, schmecken, passen, antworten</i>. Viele dieser Verben nehmen <i>nur</i> Dativ – man nennt sie <b>Dativverben</b>.' },
    { h: 'Die Formen', p: 'Im Dativ werden alle Artikel und Endungen sichtbar: <code>der → dem</code>, <code>die → der</code>, <code>das → dem</code>, <code>die (Pl.) → den + Nomen-<b>n</b></code>. Der Plural bekommt ein zusätzliches <b>-n</b>: <i>die Kinder → den Kindern</i>.' },
    { h: 'Dativ vs. Akkusativ bei zwei Objekten', p: 'Bei Verben wie <i>geben</i> gibt es zwei Objekte: <b>Person = Dativ</b>, <b>Sache = Akkusativ</b>. Reihenfolge: <b>Dativ vor Akkusativ</b> – außer der Akkusativ ist ein Pronomen: <code>Ich gebe <u>dem Kind</u> <u>das Buch</u>.</code> / <code>Ich gebe <u>es</u> <u>dem Kind</u>.</code>' }
  ],
  tables: [
    {
      caption: 'Artikel im Dativ',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['bestimmt', 'der → <b>dem</b>', 'die → <b>der</b>', 'das → <b>dem</b>', 'die → <b>den</b> (+n)'],
        ['unbestimmt', 'ein → <b>einem</b>', 'eine → <b>einer</b>', 'ein → <b>einem</b>', '– → – (+n)'],
        ['negativ', 'kein → <b>keinem</b>', 'keine → <b>keiner</b>', 'kein → <b>keinem</b>', 'keine → <b>keinen</b> (+n)'],
        ['Possessiv (ich)', 'mein → <b>meinem</b>', 'meine → <b>meiner</b>', 'mein → <b>meinem</b>', 'meine → <b>meinen</b>']
      ]
    },
    {
      caption: 'Dativ-Pronomen',
      head: ['', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie'],
      rows: [['Dativ', '<b>mir</b>', '<b>dir</b>', '<b>ihm</b>', '<b>ihr</b>', '<b>ihm</b>', '<b>uns</b>', '<b>euch</b>', '<b>ihnen</b>']]
    },
    {
      caption: 'Verben mit Dativ',
      head: ['Verb', 'Bedeutung', 'Beispiel'],
      rows: [
        ['helfen', 'help', 'Kannst du <b>mir</b> helfen?'],
        ['gefallen', 'please / appeal', 'Das Kleid gefällt <b>mir</b>.'],
        ['gehören', 'belong to', 'Das Handy gehört <b>meinem Bruder</b>.'],
        ['danken', 'thank', 'Ich danke <b>dir</b> sehr.'],
        ['schmecken', 'taste', 'Die Suppe schmeckt <b>den Kindern</b>.'],
        ['passen', 'fit / suit', 'Passt <b>dir</b> der Termin?']
      ]
    }
  ],
  examples: [
    { de: 'Ich schenke meiner Mutter einen Blumenstrauß.', en: 'I\'m giving my mother a bunch of flowers.' },
    { de: 'Das Buch gehört dem Lehrer, nicht den Schülern.', en: 'The book belongs to the teacher, not the students.' },
    { de: 'Kannst du mir bitte das Salz geben?', en: 'Could you please pass me the salt?' }
  ],
  mistakes: [
    { wrong: 'Ich helfe <b>dich</b>.', right: 'Ich helfe <b>dir</b>.', why: '<i>helfen</i> verlangt immer <b>Dativ</b>.' },
    { wrong: 'Ich gebe <b>das Buch dem Kind</b>.', right: 'Ich gebe <b>dem Kind das Buch</b>.', why: 'Dativ steht normalerweise <b>vor</b> Akkusativ.' },
    { wrong: 'mit <b>dem</b> Kinder', right: 'mit <b>den Kindern</b>', why: 'Dativ Plural = <b>den</b> + Nomen-<b>n</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich helfe ___ Schwester.', options: ['die', 'der', 'den'], answer: 1, why: 'Dativ feminin → <b>der</b>.' },
    { type: 'fill', q: 'Das Auto gehört ___ (mein) Vater.', answer: ['meinem'], why: 'Dativ maskulin → meinem.' },
    { type: 'choice', q: 'Gibst du ___ das Geld?', options: ['mich', 'mir', 'ich'], answer: 1, why: 'Dativ-Pronomen: <b>mir</b>.' },
    { type: 'choice', q: 'Die Schuhe passen ___ nicht.', options: ['die Kinder', 'den Kindern', 'der Kinder'], answer: 1, why: 'Dativ Plural: <b>den Kindern</b>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['meinem Bruder', 'ich', 'das Buch', 'gebe'], answer: ['ich gebe meinem bruder das buch'], why: 'Dativ (meinem Bruder) vor Akkusativ (das Buch).' },
    { type: 'tf', q: '„gehören“ und „gefallen“ stehen beide mit Dativ.', answer: true, why: 'Richtig – beides sind Dativverben.' }
  ]
},

{
  id: 'a2-praeteritum',
  level: 'A2',
  title: 'Präteritum: die geschriebene Vergangenheit',
  deTitle: 'Das Präteritum',
  tagline: 'Für Erzählungen, Romane und Berichte – und für sein, haben und die Modalverben auch im Gespräch.',
  sections: [
    { h: 'Wozu das Präteritum, wenn es schon das Perfekt gibt?', p: 'Das <b>Präteritum</b> wird vor allem <b>geschrieben</b>: in Büchern, Zeitungen, Berichten. Im <b>Gespräch</b> benutzt man es nur bei <b>sein</b>, <b>haben</b> und den <b>Modalverben</b> – dort klingt es natürlicher als das Perfekt.' },
    { h: 'Regelmäßig: -te', p: 'Regelmäßige (schwache) Verben: Stamm + <b>-te</b> + Endung. <code>machen → machte, machtest, machte…</code> Bei Stämmen auf -t/-d: <code>arbeitete</code>.' },
    { h: 'Unregelmäßig: ein neuer Stamm', p: 'Starke Verben verändern den Stammvokal und haben eigene Formen: <code>gehen → ging</code>, <code>sehen → sah</code>, <code>kommen → kam</code>. Bei <b>ich</b> und <b>er/sie/es</b> gibt es <b>keine Endung</b>.' }
  ],
  tables: [
    {
      caption: 'Regelmäßig: machen',
      head: ['Person', 'Form', 'Person', 'Form'],
      rows: [
        ['ich', 'mach<b>te</b>', 'wir', 'mach<b>ten</b>'],
        ['du', 'mach<b>test</b>', 'ihr', 'mach<b>tet</b>'],
        ['er/sie/es', 'mach<b>te</b>', 'sie/Sie', 'mach<b>ten</b>']
      ]
    },
    {
      caption: 'Die wichtigsten unregelmäßigen Verben',
      head: ['Infinitiv', 'ich', 'er/sie/es', 'wir'],
      rows: [
        ['sein', '<b>war</b>', '<b>war</b>', 'waren'],
        ['haben', '<b>hatte</b>', '<b>hatte</b>', 'hatten'],
        ['gehen', '<b>ging</b>', '<b>ging</b>', 'gingen'],
        ['kommen', '<b>kam</b>', '<b>kam</b>', 'kamen'],
        ['sehen', '<b>sah</b>', '<b>sah</b>', 'sahen'],
        ['geben', '<b>gab</b>', '<b>gab</b>', 'gaben'],
        ['finden', '<b>fand</b>', '<b>fand</b>', 'fanden'],
        ['können', '<b>konnte</b>', '<b>konnte</b>', 'konnten'],
        ['müssen', '<b>musste</b>', '<b>musste</b>', 'mussten']
      ]
    }
  ],
  examples: [
    { de: 'Als Kind war ich oft bei meiner Großmutter.', en: 'As a child I was often at my grandmother\'s.' },
    { de: 'Er hatte keine Zeit und ging früh nach Hause.', en: 'He had no time and went home early.' },
    { de: 'Wir mussten drei Stunden warten.', en: 'We had to wait three hours.' }
  ],
  mistakes: [
    { wrong: 'Gestern <b>ich ging</b> ins Kino.', right: 'Gestern <b>ging ich</b> ins Kino.', why: 'Auch im Präteritum bleibt das Verb an Position 2.' },
    { wrong: 'Er <b>sehte</b> einen Film.', right: 'Er <b>sah</b> einen Film.', why: '<i>sehen</i> ist unregelmäßig: <b>sah</b>.' },
    { wrong: 'Ich <b>habe</b> damals in Berlin <b>gewohnt</b>, als ich jung war. (in einer Erzählung)', right: 'Ich <b>wohnte</b> damals in Berlin, als ich jung war.', why: 'In schriftlichen Erzählungen wird durchgehend das Präteritum verwendet.' }
  ],
  exercises: [
    { type: 'choice', q: 'Als Kind ___ ich oft im See schwimmen.', options: ['war', 'hatte', 'bin'], answer: 0, why: 'sein im Präteritum: ich <b>war</b>.' },
    { type: 'fill', q: 'Früher ___ (haben) wir einen Hund.', answer: ['hatten'], why: 'wir hatten.' },
    { type: 'choice', q: 'Sie ___ den ganzen Tag zu Hause. (bleiben)', options: ['bleibte', 'blieb', 'bliebte'], answer: 1, why: '<i>bleiben</i> ist unregelmäßig: <b>blieb</b>.' },
    { type: 'fill', q: 'Ich ___ (müssen) gestern lange auf ihn warten.', answer: ['musste'], why: 'ich musste – Modalverben im Präteritum bekommen -te.' },
    { type: 'choice', q: 'Er ___ mir das Geld nicht. (geben)', options: ['gebte', 'gab', 'gebt'], answer: 1, why: '<b>gab</b> – starkes Verb.' },
    { type: 'tf', q: 'Im normalen Gespräch sagt man meist „Ich war“ und nicht „Ich bin gewesen“.', answer: true, why: 'Richtig – bei <i>sein</i> ist das Präteritum im Gespräch die Normalform.' }
  ]
},

{
  id: 'a2-nebensatz',
  level: 'A2',
  title: 'Nebensätze mit weil, dass, wenn',
  deTitle: 'Nebensätze – das Verb ans Ende',
  tagline: 'Die zweite große Satzregel: im Nebensatz rutscht das Verb nach hinten.',
  sections: [
    { h: 'Die Regel', p: 'Ein <b>Nebensatz</b> wird von einer Konjunktion eingeleitet (<i>weil, dass, wenn, obwohl, als, damit, ob</i>…) und das <b>konjugierte Verb steht am Ende</b>. <code>Ich bleibe zu Hause, <u>weil ich krank bin</u>.</code>' },
    { h: 'Hauptsatz + Nebensatz', p: 'Der Nebensatz steht meistens hinter dem Hauptsatz. Steht er <b>vorne</b>, zählt er als <b>eine Position</b> – dann folgt direkt das Verb des Hauptsatzes: <code><u>Weil ich krank bin</u>, <b>bleibe</b> ich zu Hause.</code> Achtung: Komma!' },
    { h: 'weil / dass / wenn', p: '<b>weil</b> = Grund (why?). <b>dass</b> = Inhalt (what?). <b>wenn</b> = Bedingung oder Wiederholung (if / whenever). Für einmalige Vergangenheit nimmt man <b>als</b>.' }
  ],
  tables: [
    {
      caption: 'Wortstellung im Nebensatz',
      head: ['Konjunktion', 'Subjekt', 'Rest', 'Verb (Ende)'],
      rows: [
        ['weil', 'ich', 'heute keine Zeit', '<b>habe</b>'],
        ['dass', 'er', 'morgen', '<b>kommt</b>'],
        ['wenn', 'es', 'morgen regnet', '<b>bleiben</b> wir zu Hause'],
        ['obwohl', 'sie', 'müde', '<b>ist</b>']
      ]
    },
    {
      caption: 'weil vs. denn',
      head: ['', 'Satzstellung', 'Beispiel'],
      rows: [
        ['weil (Nebensatz)', 'Verb am Ende', 'Ich bleibe hier, <b>weil</b> ich müde <b>bin</b>.'],
        ['denn (Hauptsatz)', 'normale Wortstellung', 'Ich bleibe hier, <b>denn</b> ich <b>bin</b> müde.']
      ]
    }
  ],
  examples: [
    { de: 'Ich lerne Deutsch, weil ich in Deutschland studieren möchte.', en: 'I\'m learning German because I want to study in Germany.' },
    { de: 'Wenn du Zeit hast, können wir uns morgen treffen.', en: 'If you have time, we can meet tomorrow.' },
    { de: 'Ich glaube, dass er die Wahrheit sagt.', en: 'I think that he is telling the truth.' }
  ],
  mistakes: [
    { wrong: '…, weil ich <b>bin</b> müde.', right: '…, weil ich müde <b>bin</b>.', why: 'Im Nebensatz steht das Verb am <b>Ende</b>.' },
    { wrong: 'Weil ich krank bin, <b>ich bleibe</b> zu Hause.', right: 'Weil ich krank bin, <b>bleibe ich</b> zu Hause.', why: 'Der Nebensatz zählt als Position 1 → das Verb folgt direkt.' },
    { wrong: '…, denn ich müde <b>bin</b>.', right: '…, denn ich <b>bin</b> müde.', why: '<b>denn</b> ist eine Hauptsatz-Konjunktion – normale Wortstellung!' }
  ],
  exercises: [
    { type: 'order', q: 'Bilde einen Nebensatz.', words: ['weil', 'keine Zeit', 'ich', 'heute', 'habe'], answer: ['weil ich heute keine zeit habe'], why: 'Konjunktion + Subjekt + Rest + Verb am Ende.' },
    { type: 'choice', q: 'Ich komme nicht, ___ ich krank bin.', options: ['weil', 'denn', 'dass'], answer: 0, why: 'Verb am Ende → <b>weil</b>.' },
    { type: 'fill', q: 'Ich weiß, dass er morgen ___ (kommen).', answer: ['kommt'], why: 'Verb am Ende, konjugiert auf <i>er</i>: kommt.' },
    { type: 'choice', q: '___ es morgen regnet, bleiben wir zu Hause.', options: ['Weil', 'Wenn', 'Dass'], answer: 1, why: 'Bedingung → <b>Wenn</b>.' },
    { type: 'choice', q: 'Weil ich müde ___, gehe ich schlafen.', options: ['bin', 'ich bin', 'sein'], answer: 0, why: 'Verb ans Ende: <b>bin</b>.' },
    { type: 'tf', q: 'Nach „denn“ steht das Verb am Satzende.', answer: false, why: 'Falsch – <i>denn</i> leitet einen Hauptsatz ein, das Verb bleibt an Position 2.' }
  ]
},

{
  id: 'a2-komparativ',
  level: 'A2',
  title: 'Komparativ und Superlativ',
  deTitle: 'Steigerung der Adjektive',
  tagline: 'schnell – schneller – am schnellsten. Mit Umlaut und ohne.',
  sections: [
    { h: 'Die drei Stufen', p: '<b>Positiv</b> (schnell) → <b>Komparativ</b> (schneller) → <b>Superlativ</b> (am schnellsten). Der Komparativ bekommt <b>-er</b>, der Superlativ <b>am …-sten</b> (nur prädikativ) oder <b>-ste</b> + Endung (attributiv).' },
    { h: 'Umlaut bei kurzen Adjektiven', p: 'Viele einsilbige Adjektive bekommen im Komparativ und Superlativ einen <b>Umlaut</b>: <i>alt – älter – am ältesten</i>, <i>groß – größer – am größten</i>, <i>jung – jünger</i>, <i>warm – wärmer</i>, <i>stark – stärker</i>.' },
    { h: 'Unregelmäßige Formen', p: 'Diese muss man auswendig lernen: <i>gut – besser – am besten</i>, <i>viel – mehr – am meisten</i>, <i>gern – lieber – am liebsten</i>, <i>hoch – höher – am höchsten</i>, <i>nah – näher – am nächsten</i>.' },
    { h: 'Vergleiche', p: 'Vergleich mit <b>als</b>: <code>Berlin ist größer <b>als</b> Hamburg.</code> Gleichheit mit <b>so … wie</b>: <code>Er ist <b>so</b> groß <b>wie</b> ich.</code> Achtung: Nur <i>als</i>, nie „wie“ beim Komparativ.' }
  ],
  tables: [
    {
      caption: 'Ohne Umlaut',
      head: ['Positiv', 'Komparativ', 'Superlativ'],
      rows: [
        ['schnell', 'schnell<b>er</b>', 'am schnell<b>sten</b>'],
        ['billig', 'billig<b>er</b>', 'am billig<b>sten</b>'],
        ['interessant', 'interessant<b>er</b>', 'am interessant<b>esten</b>'],
        ['müde', 'müd<b>er</b>', 'am müd<b>esten</b>']
      ]
    },
    {
      caption: 'Mit Umlaut',
      head: ['Positiv', 'Komparativ', 'Superlativ'],
      rows: [
        ['alt', '<b>ä</b>lter', 'am <b>ä</b>ltesten'],
        ['groß', 'gr<b>ö</b>ßer', 'am gr<b>ö</b>ßten'],
        ['jung', 'j<b>ü</b>nger', 'am j<b>ü</b>ngsten'],
        ['warm', 'w<b>ä</b>rmer', 'am w<b>ä</b>rmsten'],
        ['kurz', 'k<b>ü</b>rzer', 'am k<b>ü</b>rzesten']
      ]
    },
    {
      caption: 'Unregelmäßig',
      head: ['Positiv', 'Komparativ', 'Superlativ'],
      rows: [
        ['gut', '<b>besser</b>', 'am <b>besten</b>'],
        ['viel', '<b>mehr</b>', 'am <b>meisten</b>'],
        ['gern', '<b>lieber</b>', 'am <b>liebsten</b>'],
        ['hoch', '<b>höher</b>', 'am <b>höchsten</b>'],
        ['nah', '<b>näher</b>', 'am <b>nächsten</b>']
      ]
    }
  ],
  examples: [
    { de: 'Der Zug ist schneller als der Bus.', en: 'The train is faster than the bus.' },
    { de: 'Meine Wohnung ist nicht so groß wie deine.', en: 'My flat is not as big as yours.' },
    { de: 'Im Sommer ist es hier am heißesten.', en: 'In summer it is hottest here.' }
  ],
  mistakes: [
    { wrong: 'Berlin ist größer <b>wie</b> Hamburg.', right: 'Berlin ist größer <b>als</b> Hamburg.', why: 'Beim Komparativ immer <b>als</b>.' },
    { wrong: 'Das ist das <b>mehr</b> interessante Buch.', right: 'Das ist das <b>interessantere</b> Buch.', why: 'Attributiv: Komparativ + Adjektivendung.' },
    { wrong: 'Er läuft <b>schnellerster</b>.', right: 'Er läuft <b>am schnellsten</b>.', why: 'Der Superlativ prädikativ ist <b>am …-sten</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Mein Bruder ist ___ als ich.', options: ['groß', 'größer', 'am größten'], answer: 1, why: 'Vergleich mit <i>als</i> → Komparativ.' },
    { type: 'fill', q: 'Ich trinke ___ (gern) Tee als Kaffee.', answer: ['lieber'], why: 'gern → <b>lieber</b>.' },
    { type: 'choice', q: 'Das ist das ___ Restaurant in der Stadt.', options: ['bessere', 'beste', 'am besten'], answer: 1, why: 'Attributiv nach <i>das</i> → <b>beste</b>.' },
    { type: 'fill', q: 'Der Winter ist hier ___ (kalt) als in Italien.', answer: ['kälter'], why: 'kalt → <b>kälter</b> (mit Umlaut).' },
    { type: 'choice', q: 'Sie ist ___ groß ___ ihre Schwester.', options: ['so … wie', 'so … als', 'mehr … wie'], answer: 0, why: 'Gleichheit: <b>so … wie</b>.' },
    { type: 'tf', q: '„viel“ steigert man zu „vieler – am vielsten“.', answer: false, why: 'Falsch – <i>viel – mehr – am meisten</i>.' }
  ]
},

{
  id: 'a2-praepositionen',
  level: 'A2',
  title: 'Präpositionen: in, auf, an, mit',
  deTitle: 'Lokale und temporale Präpositionen',
  tagline: 'Wo? Wohin? Wann? – und jeder Fall hat seine Präpositionen.',
  sections: [
    { h: 'Wo? (Dativ) und Wohin? (Akkusativ)', p: 'Die <b>Wechselpräpositionen</b> (<i>in, an, auf, über, unter, vor, hinter, neben, zwischen</i>) stehen mit <b>Dativ</b> bei „Wo?“ (Position) und mit <b>Akkusativ</b> bei „Wohin?“ (Bewegung).' },
    { h: 'Immer Dativ', p: '<b>mit, nach, aus, von, bei, seit, zu, gegenüber</b> – diese stehen <b>immer</b> im Dativ. Sie sind der Schlüssel zu sehr vielen Sätzen und müssen automatisch sitzen.' },
    { h: 'Immer Akkusativ', p: '<b>durch, für, gegen, ohne, um, bis, entlang</b> – immer Akkusativ. Für <i>für</i> und <i>ohne</i> braucht man das andauernd.' },
    { h: 'Zeitangaben', p: '<b>am</b> + Tag/Datum (<i>am Montag, am 3. Mai</i>), <b>im</b> + Monat/Jahr/Jahreszeit (<i>im Juli, im Winter</i>), <b>um</b> + Uhrzeit (<i>um 8 Uhr</i>), <b>von … bis</b> für Zeiträume. <i>in der Nacht, am Wochenende, in einer Woche</i>.' }
  ],
  tables: [
    {
      caption: 'Wechselpräpositionen',
      head: ['Wo? = Dativ', 'Wohin? = Akkusativ'],
      rows: [
        ['Ich bin <b>im</b> Kino. (in dem)', 'Ich gehe <b>ins</b> Kino. (in das)'],
        ['Das Buch liegt <b>auf dem</b> Tisch.', 'Ich lege das Buch <b>auf den</b> Tisch.'],
        ['Er wartet <b>an der</b> Haltestelle.', 'Er geht <b>an die</b> Haltestelle.'],
        ['Die Katze schläft <b>unter dem</b> Bett.', 'Die Katze kriecht <b>unter das</b> Bett.']
      ]
    },
    {
      caption: 'Feste Fälle',
      head: ['immer Dativ', 'immer Akkusativ'],
      rows: [
        ['mit, nach, aus, von, bei, seit, zu', 'durch, für, gegen, ohne, um'],
        ['mit <b>dem</b> Bus, nach <b>der</b> Arbeit', 'für <b>den</b> Vater, ohne <b>einen</b> Plan'],
        ['aus <b>der</b> Schweiz, bei <b>den</b> Eltern', 'gegen <b>die</b> Wand, um <b>das</b> Haus']
      ]
    }
  ],
  examples: [
    { de: 'Ich fahre mit dem Fahrrad zur Arbeit und komme um sechs Uhr zurück.', en: 'I ride my bike to work and come back at six.' },
    { de: 'Stell die Flasche bitte auf den Tisch – sie steht noch im Kühlschrank.', en: 'Please put the bottle on the table – it\'s still in the fridge.' },
    { de: 'Seit einem Jahr lerne ich Deutsch, und ich lerne auch am Wochenende.', en: 'I\'ve been learning German for a year, and I also study at the weekend.' }
  ],
  mistakes: [
    { wrong: 'Ich gehe <b>zu</b> Hause.', right: 'Ich gehe <b>nach</b> Hause.', why: '<i>zu Hause</i> = at home (Ort), <i>nach Hause</i> = homewards (Richtung).' },
    { wrong: 'Ich fahre <b>mit der</b> Bus.', right: 'Ich fahre <b>mit dem</b> Bus.', why: '<i>Bus</i> ist maskulin, <i>mit</i> + Dativ → <b>dem</b>.' },
    { wrong: 'Ich warte <b>für</b> den Bus.', right: 'Ich warte <b>auf</b> den Bus.', why: '<i>warten auf</i> + Akkusativ.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich fahre ___ Zug nach München.', options: ['mit der', 'mit dem', 'mit den'], answer: 1, why: 'der Zug, Dativ → <b>mit dem</b>.' },
    { type: 'choice', q: 'Die Katze liegt ___ Sofa.', options: ['auf das', 'auf dem', 'auf den'], answer: 1, why: 'Wo? → Dativ: <b>auf dem</b>.' },
    { type: 'fill', q: 'Ich gehe heute ___ Kino. (in + das)', answer: ['ins'], why: 'Wohin? Akkusativ: in + das = <b>ins</b>.' },
    { type: 'choice', q: 'Wir treffen uns ___ Montag.', options: ['im', 'am', 'um'], answer: 1, why: 'Tag → <b>am</b> Montag.' },
    { type: 'choice', q: 'Das Geschenk ist ___ dich.', options: ['für', 'auf', 'an'], answer: 0, why: '<i>für</i> + Akkusativ.' },
    { type: 'fill', q: 'Ich wohne ___ (seit + ein) Jahr in Berlin.', answer: ['seit einem'], why: 'seit + Dativ, neutrum → einem.' }
  ]
},

{
  id: 'a2-reflexive',
  level: 'A2',
  title: 'Reflexive Verben',
  deTitle: 'Reflexive Verben und Reflexivpronomen',
  tagline: 'sich freuen, sich interessieren, sich treffen – das Verb zeigt auf das Subjekt zurück.',
  sections: [
    { h: 'Das Prinzip', p: 'Ein <b>reflexives Verb</b> bezieht sich auf das Subjekt selbst: die Person, die etwas tut, ist auch die Person, die es betrifft. Das zeigt das <b>Reflexivpronomen</b>: <code>Ich freue <b>mich</b>. Ich wasche <b>mich</b>.</code>' },
    { h: 'Akkusativ oder Dativ?', p: 'Die meisten reflexiven Verben stehen im <b>Akkusativ</b> (<i>mich, dich, sich, uns, euch, sich</i>). Manche brauchen <b>Dativ</b> (<i>mir, dir, sich…</i>), wenn es noch ein Akkusativobjekt gibt: <code>Ich wasche <b>mir</b> die Hände.</code>' },
    { h: 'Wichtige reflexive Verben mit fester Präposition', p: '<i>sich freuen <b>auf/über</b></i>, <i>sich interessieren <b>für</b></i>, <i>sich ärgern <b>über</b></i>, <i>sich erinnern <b>an</b></i>, <i>sich treffen <b>mit</b></i>, <i>sich bewerben <b>um</b></i>, <i>sich kümmern <b>um</b></i>, <i>sich vorbereiten <b>auf</b></i>. Präposition und Fall muss man mitlernen!' }
  ],
  tables: [
    {
      caption: 'Reflexivpronomen',
      head: ['Person', 'Akkusativ', 'Dativ'],
      rows: [
        ['ich', '<b>mich</b>', '<b>mir</b>'],
        ['du', '<b>dich</b>', '<b>dir</b>'],
        ['er/sie/es', '<b>sich</b>', '<b>sich</b>'],
        ['wir', '<b>uns</b>', '<b>uns</b>'],
        ['ihr', '<b>euch</b>', '<b>euch</b>'],
        ['sie/Sie', '<b>sich</b>', '<b>sich</b>']
      ]
    },
    {
      caption: 'Häufige reflexive Verben',
      head: ['Verb', 'Bedeutung', 'Beispiel'],
      rows: [
        ['sich freuen auf + Akk.', 'look forward to', 'Ich freue mich <b>auf</b> den Urlaub.'],
        ['sich interessieren für + Akk.', 'be interested in', 'Er interessiert <b>sich für</b> Musik.'],
        ['sich erinnern an + Akk.', 'remember', 'Ich erinnere <b>mich an</b> dich.'],
        ['sich ärgern über + Akk.', 'be annoyed about', 'Sie ärgert <b>sich über</b> den Lärm.'],
        ['sich beeilen', 'hurry up', 'Beeil <b>dich</b>, der Bus fährt!'],
        ['sich entscheiden', 'decide', 'Ich habe <b>mich</b> entschieden.']
      ]
    }
  ],
  examples: [
    { de: 'Ich freue mich sehr auf das Wochenende.', en: 'I\'m really looking forward to the weekend.' },
    { de: 'Wir treffen uns um sieben vor dem Kino.', en: 'We\'re meeting at seven in front of the cinema.' },
    { de: 'Hast du dich schon für den Kurs angemeldet?', en: 'Have you already registered for the course?' }
  ],
  mistakes: [
    { wrong: 'Ich freue <b>auf</b> das Wochenende.', right: 'Ich freue <b>mich auf</b> das Wochenende.', why: 'Das Reflexivpronomen darf nicht fehlen.' },
    { wrong: 'Ich interessiere <b>mich auf</b> Musik.', right: 'Ich interessiere <b>mich für</b> Musik.', why: 'Feste Präposition: <i>sich interessieren <b>für</b></i>.' },
    { wrong: 'Wir sehen <b>uns</b> um sieben. (im Sinne von „Rendezvous“)', right: 'Wir treffen <b>uns</b> um sieben.', why: '<i>sich treffen</i> = verabreden; <i>sich sehen</i> = einander sehen.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich freue ___ auf den Urlaub.', options: ['mich', 'mir', 'sich'], answer: 0, why: 'Akkusativ-Reflexivpronomen: <b>mich</b>.' },
    { type: 'fill', q: 'Beeil ___ , wir müssen los! (du)', answer: ['dich'], why: 'Imperativ: <b>beeil dich</b>.' },
    { type: 'choice', q: 'Er interessiert sich ___ Sport.', options: ['auf', 'für', 'über'], answer: 1, why: '<i>sich interessieren für</i>.' },
    { type: 'choice', q: 'Ich wasche ___ die Hände.', options: ['mich', 'mir', 'meiner'], answer: 1, why: 'Mit Akkusativobjekt (die Hände) steht das Reflexivpronomen im <b>Dativ</b>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['uns', 'wir', 'heute Abend', 'treffen'], answer: ['wir treffen uns heute abend', 'heute abend treffen wir uns'], why: 'Reflexivpronomen folgt direkt nach dem Verb.' },
    { type: 'tf', q: '„sich erinnern“ steht mit der Präposition „an“ + Akkusativ.', answer: true, why: 'Richtig – <i>Ich erinnere mich an den Sommer.</i>' }
  ]
}

];
