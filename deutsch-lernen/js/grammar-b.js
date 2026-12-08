/* ============================================================
   Grammatik-Datenbank  ·  Teil 2: B1 – B2
   ============================================================ */

const GRAMMAR_B = [

/* ---------------------------------------------------------------- B1 */
{
  id: 'b1-zeiten',
  level: 'B1',
  title: 'Perfekt, Präteritum oder Plusquamperfekt?',
  deTitle: 'Vergangenheitsformen im Vergleich',
  tagline: 'Wann erzählt man mit welcher Zeit – und wie zeigt man, was zuerst passiert ist?',
  sections: [
    { h: 'Grundregel für den Gebrauch', p: '<b>Perfekt</b> = gesprochene Sprache, Erlebnisse, Dialoge. <b>Präteritum</b> = geschriebene Sprache, Erzählungen, Berichte – und immer bei <i>sein, haben</i> und Modalverben, auch im Gespräch.' },
    { h: 'Plusquamperfekt: die Vorvergangenheit', p: 'Wenn man von zwei vergangenen Handlungen spricht und zeigen will, welche <b>zuerst</b> war, verwendet man das <b>Plusquamperfekt</b>: <code>hatte/war + Partizip II</code>. Typisch mit <i>nachdem</i>: <code><b>Nachdem</b> ich gegessen <b>hatte</b>, ging ich spazieren.</code>' },
    { h: 'Zeitenfolge mit „nachdem“', p: '<b>nachdem</b> + Plusquamperfekt im Nebensatz, danach Perfekt/Präteritum im Hauptsatz. Das ist eine sehr typische Prüfungsstruktur.' },
    { h: 'Futur I', p: '<code>werden + Infinitiv</code> für Zukunft und Prognosen: <i>Ich werde dich morgen anrufen.</i> Im Alltag sagt man aber auch oft einfach Präsens + Zeitangabe: <i>Ich rufe dich morgen an.</i>' }
  ],
  tables: [
    {
      caption: 'Zeitformen im Überblick (gehen)',
      head: ['Zeitform', 'Form', 'Verwendung'],
      rows: [
        ['Perfekt', 'ich <b>bin</b> gegangen', 'Gespräch, Erlebnis'],
        ['Präteritum', 'ich <b>ging</b>', 'Erzählung, Schrift'],
        ['Plusquamperfekt', 'ich <b>war</b> gegangen', 'Vorvergangenheit'],
        ['Futur I', 'ich <b>werde</b> gehen', 'Zukunft, Prognose']
      ]
    },
    {
      caption: 'nachdem-Sätze',
      head: ['Nebensatz (Plusquamperfekt)', 'Hauptsatz (Perfekt/Präteritum)'],
      rows: [
        ['Nachdem er <b>angekommen war</b>,', '<b>rief</b> er sofort seine Frau <b>an</b>.'],
        ['Nachdem wir <b>gegessen hatten</b>,', '<b>sind</b> wir spazieren <b>gegangen</b>.'],
        ['Nachdem sie <b>studiert hatte</b>,', '<b>hat</b> sie eine Stelle <b>gefunden</b>.']
      ]
    }
  ],
  examples: [
    { de: 'Gestern habe ich einen alten Freund getroffen, den ich seit Jahren nicht gesehen hatte.', en: 'Yesterday I met an old friend whom I hadn\'t seen for years.' },
    { de: 'Nachdem wir den Film gesehen hatten, diskutierten wir bis Mitternacht.', en: 'After we had seen the film, we discussed it until midnight.' },
    { de: 'Ich war noch nie in Wien, aber ich möchte unbedingt hin.', en: 'I have never been to Vienna, but I really want to go.' }
  ],
  mistakes: [
    { wrong: 'Nachdem ich <b>gegessen habe</b>, ging ich spazieren.', right: 'Nachdem ich <b>gegessen hatte</b>, ging ich spazieren.', why: 'Nach <i>nachdem</i> muss die <b>Vorvergangenheit</b> stehen.' },
    { wrong: 'Im Gespräch: „Ich <b>ging</b> gestern <b>einkaufen</b>.“', right: 'Im Gespräch: „Ich <b>bin</b> gestern <b>einkaufen gegangen</b>.“', why: 'Im Gespräch ist das Perfekt natürlicher (außer bei sein/haben/Modalverben).' }
  ],
  exercises: [
    { type: 'choice', q: 'Nachdem ich gefrühstückt ___ , ging ich zur Arbeit.', options: ['habe', 'hatte', 'hätte'], answer: 1, why: 'Plusquamperfekt nach <i>nachdem</i>: <b>hatte</b>.' },
    { type: 'choice', q: 'Als ich ankam, ___ das Konzert schon begonnen.', options: ['hat', 'war', 'hatte'], answer: 2, why: 'Vorvergangenheit → <b>hatte</b> begonnen.' },
    { type: 'fill', q: 'Nachdem er die Prüfung ___ (bestehen), feierte er mit Freunden.', answer: ['bestanden hatte', 'hatte bestanden'], why: 'Plusquamperfekt: hatte bestanden.' },
    { type: 'choice', q: 'Im Gespräch ist ___ die häufigste Vergangenheitsform.', options: ['das Präteritum', 'das Perfekt', 'das Plusquamperfekt'], answer: 1, why: 'Gespräch → <b>Perfekt</b>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['gegessen', 'wir', 'nachdem', 'hatten', 'gingen wir los'], answer: ['nachdem wir gegessen hatten gingen wir los'], why: 'Nebensatz + Hauptsatz ohne Konjunktion im Hauptsatz.' },
    { type: 'tf', q: 'Bei „sein“ und „haben“ benutzt man auch im Gespräch meist das Präteritum.', answer: true, why: 'Richtig – <i>Ich war</i> / <i>Ich hatte</i> klingt natürlicher als <i>Ich bin gewesen</i>.' }
  ]
},

{
  id: 'b1-passiv',
  level: 'B1',
  title: 'Passiv',
  deTitle: 'Das Passiv',
  tagline: 'Nicht wer etwas tut, sondern was getan wird – typisch für Nachrichten und Anleitungen.',
  sections: [
    { h: 'Wozu Passiv?', p: 'Im <b>Aktiv</b> steht die handelnde Person im Mittelpunkt: <i>Der Techniker repariert das Auto.</i> Im <b>Passiv</b> steht die Handlung oder das Ergebnis im Mittelpunkt: <i>Das Auto <b>wird</b> repariert.</i> Man benutzt es, wenn die handelnde Person unbekannt, unwichtig oder selbstverständlich ist.' },
    { h: 'Bildung', p: '<b>werden</b> (konjugiert, Position 2) + <b>Partizip II</b> (Satzende). Das Akkusativobjekt des Aktivsatzes wird zum Subjekt. Wer handelt, kann mit <b>von</b> + Dativ genannt werden: <i>Das Auto wird <b>von dem Techniker</b> repariert.</i>' },
    { h: 'Zeitformen', p: 'Präsens: <i>wird repariert</i>. Präteritum: <i>wurde repariert</i>. Perfekt: <i>ist repariert <b>worden</b></i> (nicht „geworden“!). Futur: <i>wird repariert werden</i>. Mit Modalverb: <i>muss repariert werden</i>.' },
    { h: 'Passiv ohne Subjekt', p: 'Wenn es kein Objekt gibt, bildet man das Passiv mit <b>es</b> oder ohne Subjekt: <i>Hier <b>wird</b> viel gearbeitet.</i> / <i>Es wird viel gearbeitet.</i>' }
  ],
  tables: [
    {
      caption: 'Aktiv → Passiv',
      head: ['Aktiv', 'Passiv'],
      rows: [
        ['Der Techniker repariert das Auto.', 'Das Auto <b>wird</b> (von dem Techniker) <b>repariert</b>.'],
        ['Die Firma baute 1990 das Haus.', 'Das Haus <b>wurde</b> 1990 <b>gebaut</b>.'],
        ['Man hat die Straße gesperrt.', 'Die Straße <b>ist</b> gesperrt <b>worden</b>.'],
        ['Wir müssen die Aufgabe erledigen.', 'Die Aufgabe <b>muss</b> erledigt <b>werden</b>.']
      ]
    },
    {
      caption: 'Wichtig: worden ≠ geworden',
      head: ['Form', 'Beispiel'],
      rows: [
        ['Perfekt Passiv: <b>worden</b>', 'Das Haus <b>ist</b> gebaut <b>worden</b>.'],
        ['Perfekt „werden“ (Zustand): <b>geworden</b>', 'Er <b>ist</b> Lehrer <b>geworden</b>.']
      ]
    }
  ],
  examples: [
    { de: 'In Deutschland wird viel Wert auf Pünktlichkeit gelegt.', en: 'In Germany, a lot of importance is placed on punctuality.' },
    { de: 'Das Rathaus wurde im 19. Jahrhundert gebaut.', en: 'The town hall was built in the 19th century.' },
    { de: 'Die Rechnung muss bis Freitag bezahlt werden.', en: 'The invoice must be paid by Friday.' }
  ],
  mistakes: [
    { wrong: 'Das Haus ist gebaut <b>geworden</b>. (Passiv)', right: 'Das Haus ist gebaut <b>worden</b>.', why: 'Im Perfekt Passiv heißt es immer <b>worden</b>.' },
    { wrong: 'Das Auto wird repariert <b>von Techniker</b>.', right: 'Das Auto wird <b>von dem</b> Techniker repariert.', why: '<i>von</i> + <b>Dativ</b>: von dem Techniker.' },
    { wrong: 'Die Aufgabe muss erledigt <b>ist</b>.', right: 'Die Aufgabe muss erledigt <b>werden</b>.', why: 'Mit Modalverb: Infinitiv <b>werden</b> am Ende.' }
  ],
  exercises: [
    { type: 'choice', q: 'Das Formular ___ ausgefüllt. (Präsens)', options: ['wird', 'ist', 'werden'], answer: 0, why: 'Passiv Präsens: <b>wird</b> + Partizip II.' },
    { type: 'fill', q: 'Das Haus ___ 1998 gebaut. (Präteritum Passiv)', answer: ['wurde'], why: 'Präteritum Passiv: <b>wurde</b>.' },
    { type: 'choice', q: 'Die Straße ist gesperrt ___ .', options: ['geworden', 'worden', 'wird'], answer: 1, why: 'Perfekt Passiv: <b>worden</b>.' },
    { type: 'choice', q: 'Aktiv: „Der Lehrer korrigiert die Tests.“ → Passiv:', options: ['Die Tests werden korrigiert.', 'Die Tests sind korrigieren.', 'Der Lehrer wird korrigiert.'], answer: 0, why: 'Objekt wird Subjekt: <b>Die Tests werden korrigiert.</b>' },
    { type: 'order', q: 'Bilde den Passivsatz.', words: ['wird', 'der Brief', 'geschickt', 'morgen'], answer: ['der brief wird morgen geschickt', 'morgen wird der brief geschickt'], why: 'werden an Position 2, Partizip am Ende.' },
    { type: 'tf', q: '„von“ nennt im Passiv die handelnde Person und steht mit Dativ.', answer: true, why: 'Richtig – <i>von dem Techniker</i>.' }
  ]
},

{
  id: 'b1-relativsatz',
  level: 'B1',
  title: 'Relativsätze und Relativpronomen',
  deTitle: 'Relativsätze',
  tagline: 'der Mann, den ich gestern getroffen habe – Relativsätze machen Texte flüssig.',
  sections: [
    { h: 'Wozu?', p: 'Ein <b>Relativsatz</b> beschreibt ein Nomen genauer. Er hängt direkt hinter dem Nomen und wird vom <b>Relativpronomen</b> eingeleitet: <code>Der Film, <b>den</b> ich gestern gesehen habe, war langweilig.</code>' },
    { h: 'Das Pronomen richtet sich nach zwei Dingen', p: '<b>Genus und Numerus</b> kommen vom <b>Bezugswort</b> (dem Nomen vorne). Der <b>Fall</b> kommt von der <b>Funktion im Relativsatz</b>. Das ist der schwierige Teil – aber genau deshalb wird es in Prüfungen getestet.' },
    { h: 'Wortstellung', p: 'Im Relativsatz steht das konjugierte Verb <b>am Ende</b>. Das Relativpronomen steht direkt am Relativsatz-Anfang: <code>Das ist die Frau, <b>der</b> ich helfen möchte.</code>' },
    { h: 'was und wo', p: 'Nach <b>alles, nichts, etwas</b> und nach substantivierten Superlativen steht <b>was</b>: <i>Das ist alles, <b>was</b> ich weiß.</i> Für Ortangaben kann man <b>wo</b> benutzen: <i>Die Stadt, <b>wo</b> ich geboren bin.</i>' }
  ],
  tables: [
    {
      caption: 'Relativpronomen – alle Fälle',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['Nominativ', 'der', 'die', 'das', 'die'],
        ['Akkusativ', '<b>den</b>', 'die', 'das', 'die'],
        ['Dativ', '<b>dem</b>', '<b>der</b>', '<b>dem</b>', '<b>denen</b>'],
        ['Genitiv', 'dessen', 'deren', 'dessen', 'deren']
      ]
    },
    {
      caption: 'So bestimmt man den Fall',
      head: ['Satz', 'Analyse'],
      rows: [
        ['Der Mann, <b>der</b> dort steht, ist mein Onkel.', 'Subjekt im Relativsatz → Nominativ'],
        ['Der Mann, <b>den</b> ich kenne, ist mein Onkel.', 'Objekt von <i>kennen</i> → Akkusativ'],
        ['Der Mann, <b>dem</b> ich helfe, ist mein Onkel.', '<i>helfen</i> + Dativ → Dativ'],
        ['Die Frau, <b>der</b> das Buch gehört, ist meine Tante.', 'feminin + Dativ → <b>der</b>']
      ]
    }
  ],
  examples: [
    { de: 'Das ist der Kollege, mit dem ich das Projekt gemacht habe.', en: 'This is the colleague with whom I did the project.' },
    { de: 'Kennst du den Film, über den alle reden?', en: 'Do you know the film everyone is talking about?' },
    { de: 'Die Wohnung, in der wir wohnen, ist sehr alt.', en: 'The flat we live in is very old.' }
  ],
  mistakes: [
    { wrong: 'Der Mann, <b>der</b> ich gestern gesehen habe, …', right: 'Der Mann, <b>den</b> ich gestern gesehen habe, …', why: 'Im Relativsatz ist er das Objekt von <i>sehen</i> → Akkusativ <b>den</b>.' },
    { wrong: 'Das Buch, <b>den</b> du liest, …', right: 'Das Buch, <b>das</b> du liest, …', why: 'Genus kommt vom Bezugswort: <i>das</i> Buch.' },
    { wrong: '…, <b>der</b> ich helfe.', right: '…, <b>dem</b> ich helfe.', why: '<i>helfen</i> braucht den Dativ.' }
  ],
  exercises: [
    { type: 'choice', q: 'Das ist der Mann, ___ mir gestern geholfen hat.', options: ['der', 'den', 'dem'], answer: 0, why: 'Subjekt im Relativsatz → Nominativ <b>der</b>.' },
    { type: 'fill', q: 'Der Kollege, ___ ich das Buch gegeben habe, ist krank.', answer: ['dem'], why: '<i>geben</i> + Dativ (Person) → <b>dem</b>.' },
    { type: 'choice', q: 'Die Kinder, ___ wir gespielt haben, sind meine Neffen.', options: ['mit die', 'mit denen', 'mit den'], answer: 1, why: 'Präposition + Dativ Plural → <b>mit denen</b>.' },
    { type: 'choice', q: 'Das ist die Frau, ___ Auto vor der Tür steht.', options: ['deren', 'dessen', 'die'], answer: 0, why: 'Genitiv feminin → <b>deren</b> (Auto).' },
    { type: 'order', q: 'Bilde den Relativsatz.', words: ['Der Mann', 'den', 'ich', 'gestern', 'gesehen habe'], answer: ['der mann den ich gestern gesehen habe'], why: 'Achtung: im Relativsatz Akkusativ <i>den</i>, das konjugierte Verb steht am Ende.' },
    { type: 'tf', q: 'Nach „etwas“, „nichts“ und „alles“ steht das Relativpronomen „was“.', answer: true, why: 'Richtig – <i>Das ist etwas, was mich freut.</i>' }
  ]
},

{
  id: 'b1-konjunktiv2',
  level: 'B1',
  title: 'Konjunktiv II: Höflichkeit und Irrealis',
  deTitle: 'Der Konjunktiv II',
  tagline: 'Wenn ich reich wäre … – für Träume, Höflichkeit und höfliche Bitten.',
  sections: [
    { h: 'Was ist der Konjunktiv II?', p: 'Er beschreibt <b>Nicht-Wirkliches</b>: Wünsche, Träume, irreale Bedingungen und höfliche Bitten. <code>Wenn ich Zeit <b>hätte</b>, würde ich mehr lesen.</code> – ich habe keine Zeit, also ist es irreal.' },
    { h: 'Bildung: würde + Infinitiv', p: 'Für die meisten Verben benutzt man die Ersatzform <b>würde + Infinitiv</b>: <i>ich würde gehen, du würdest gehen …</i> Das ist im Alltag völlig normal.' },
    { h: 'Wichtige eigene Formen', p: 'Diese Verben benutzt man <b>nicht</b> mit <i>würde</i>, weil ihre eigenen Konjunktivformen sehr geläufig sind: <b>sein → wäre</b>, <b>haben → hätte</b>, <b>können → könnte</b>, <b>müssen → müsste</b>, <b>dürfen → dürfte</b>, <b>wissen → wüsste</b>, <b>geben → gäbe</b>, <b>gehen → ginge</b>, <b>kommen → käme</b>.' },
    { h: 'Höfliche Bitten', p: 'Der Konjunktiv II macht Sätze höflich: <i>Könnten Sie mir bitte helfen?</i> statt <i>Können Sie mir helfen?</i> Auch <i>Ich hätte gern …</i> und <i>Ich würde gern …</i> gehören dazu.' }
  ],
  tables: [
    {
      caption: 'Die wichtigsten Formen',
      head: ['Infinitiv', 'Konjunktiv II', 'Beispiel'],
      rows: [
        ['sein', '<b>wäre</b>', 'Ich wäre gern im Urlaub.'],
        ['haben', '<b>hätte</b>', 'Ich hätte gern einen Kaffee.'],
        ['können', '<b>könnte</b>', 'Könntest du mir helfen?'],
        ['müssen', '<b>müsste</b>', 'Du müsstest mehr schlafen.'],
        ['dürfen', '<b>dürfte</b>', 'Hier dürfte man nicht rauchen.'],
        ['wissen', '<b>wüsste</b>', 'Ich wüsste gern mehr.'],
        ['geben', '<b>gäbe</b>', 'Wenn es nur mehr Zeit gäbe!'],
        ['werden', '<b>würde</b>', 'Ich würde gern mitkommen.']
      ]
    },
    {
      caption: 'Irreale Bedingungssätze',
      head: ['Typ', 'Beispiel'],
      rows: [
        ['Gegenwart (irreal)', '<b>Wenn</b> ich Zeit <b>hätte</b>, <b>würde</b> ich mitkommen.'],
        ['Vergangenheit (irreal)', '<b>Wenn</b> ich Zeit <b>gehabt hätte</b>, <b>wäre</b> ich mitgekommen.'],
        ['ohne wenn', '<b>Hätte</b> ich Zeit, <b>würde</b> ich mitkommen.']
      ]
    }
  ],
  examples: [
    { de: 'Wenn ich reich wäre, würde ich um die Welt reisen.', en: 'If I were rich, I would travel around the world.' },
    { de: 'Könnten Sie das bitte wiederholen?', en: 'Could you please repeat that?' },
    { de: 'An deiner Stelle würde ich mit dem Chef sprechen.', en: 'In your place, I would talk to the boss.' }
  ],
  mistakes: [
    { wrong: 'Wenn ich Zeit <b>habe</b>, <b>würde</b> ich kommen.', right: 'Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen.', why: 'Irrealis: beide Teile im Konjunktiv II.' },
    { wrong: 'Ich <b>würde sein</b> gern Lehrer.', right: 'Ich <b>wäre</b> gern Lehrer.', why: 'Bei <i>sein</i> benutzt man die eigene Form <b>wäre</b>, nicht <i>würde sein</i>.' },
    { wrong: 'Ich <b>würde haben</b> gern ein Bier.', right: 'Ich <b>hätte</b> gern ein Bier.', why: 'Bei <i>haben</i>: <b>hätte</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Wenn ich du ___ , würde ich das Angebot annehmen.', options: ['wäre', 'war', 'bin'], answer: 0, why: 'Konjunktiv II von <i>sein</i>: <b>wäre</b>.' },
    { type: 'fill', q: 'Ich ___ (haben) gern ein Glas Wasser, bitte.', answer: ['hätte'], why: 'Höfliche Bitte: <b>hätte</b>.' },
    { type: 'choice', q: 'An deiner Stelle ___ ich mit dem Chef sprechen.', options: ['werde', 'würde', 'wurde'], answer: 1, why: 'Konjunktiv II → <b>würde</b>.' },
    { type: 'choice', q: '___ Sie mir bitte helfen? (höflich)', options: ['Können', 'Könnten', 'Konnten'], answer: 1, why: 'Höflich mit <b>Könnten</b>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['würde', 'ich', 'mehr Sport', 'machen', 'wenn ich Zeit hätte'], answer: ['ich würde mehr sport machen wenn ich zeit hätte', 'wenn ich zeit hätte würde ich mehr sport machen'], why: 'Irrealer Bedingungssatz.' },
    { type: 'tf', q: 'Für „sein“ sagt man im Konjunktiv II auch häufig „würde sein“.', answer: false, why: 'Falsch – <i>wäre</i> ist die übliche Form, <i>würde sein</i> klingt falsch.' }
  ]
},

{
  id: 'b1-adjektivdeklination',
  level: 'B1',
  title: 'Adjektivdeklination',
  deTitle: 'Deklination der Adjektive',
  tagline: 'ein neues Auto, der neue Job, mit großem Erfolg – drei Muster, ein System.',
  sections: [
    { h: 'Das Problem', p: 'Ein Adjektiv vor einem Nomen bekommt eine <b>Endung</b>. Welche Endung, hängt von drei Dingen ab: <b>Artikel</b> (der / ein / ohne), <b>Fall</b> (Nominativ, Akkusativ, Dativ, Genitiv) und <b>Genus/Numerus</b>. Es klingt nach viel – aber es gibt nur drei Muster.' },
    { h: 'Muster 1: nach „der/die/das“ (schwach)', p: 'Weil der Artikel schon den Fall zeigt, ist die Adjektivendung fast immer <b>-e</b> oder <b>-en</b>. Nur fünf Formen haben <b>-e</b>: Nom. Sg. alle drei Geschlechter + Akk. Sg. fem./neutr.' },
    { h: 'Muster 2: nach „ein/kein/mein“ (gemischt)', p: 'Hier fehlt manchmal die Information, deshalb springt das Adjektiv ein und übernimmt die Endung des bestimmten Artikels: <i>ein neu<b>er</b> Job</i> (der Job), <i>ein neu<b>es</b> Auto</i> (das Auto).' },
    { h: 'Muster 3: ohne Artikel (stark)', p: 'Ohne Artikel trägt das Adjektiv die volle Information: <i>neuh<b>e</b> Ideen</i>, <i>mit gut<b>em</b> Wein</i>, <i>trotz schlecht<b>en</b> Wetters</i>.' }
  ],
  tables: [
    {
      caption: 'Schwach (nach der/die/das)',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['Nominativ', 'der neu<b>e</b>', 'die neu<b>e</b>', 'das neu<b>e</b>', 'die neu<b>en</b>'],
        ['Akkusativ', 'den neu<b>en</b>', 'die neu<b>e</b>', 'das neu<b>e</b>', 'die neu<b>en</b>'],
        ['Dativ', 'dem neu<b>en</b>', 'der neu<b>en</b>', 'dem neu<b>en</b>', 'den neu<b>en</b>']
      ]
    },
    {
      caption: 'Gemischt (nach ein/kein/mein)',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['Nominativ', 'ein neu<b>er</b>', 'eine neu<b>e</b>', 'ein neu<b>es</b>', 'keine neu<b>en</b>'],
        ['Akkusativ', 'einen neu<b>en</b>', 'eine neu<b>e</b>', 'ein neu<b>es</b>', 'keine neu<b>en</b>'],
        ['Dativ', 'einem neu<b>en</b>', 'einer neu<b>en</b>', 'einem neu<b>en</b>', 'keinen neu<b>en</b>']
      ]
    },
    {
      caption: 'Stark (ohne Artikel)',
      head: ['', 'maskulin', 'feminin', 'neutrum', 'Plural'],
      rows: [
        ['Nominativ', 'neu<b>er</b> Wein', 'neu<b>e</b> Milch', 'neu<b>es</b> Brot', 'neu<b>e</b> Ideen'],
        ['Akkusativ', 'neu<b>en</b> Wein', 'neu<b>e</b> Milch', 'neu<b>es</b> Brot', 'neu<b>e</b> Ideen'],
        ['Dativ', 'mit neu<b>em</b> Wein', 'mit neu<b>er</b> Milch', 'mit neu<b>em</b> Brot', 'mit neu<b>en</b> Ideen']
      ]
    }
  ],
  examples: [
    { de: 'Ich habe einen neuen Job und eine schöne Wohnung gefunden.', en: 'I found a new job and a nice flat.' },
    { de: 'Mit seinem alten Fahrrad fährt er jeden Tag zur Arbeit.', en: 'He rides his old bike to work every day.' },
    { de: 'Trotz schlechten Wetters waren alle Teilnehmer da.', en: 'Despite the bad weather, all participants were there.' }
  ],
  mistakes: [
    { wrong: 'ein <b>neue</b> Job', right: 'ein <b>neuer</b> Job', why: 'maskulin Nominativ nach <i>ein</i> → <b>-er</b>.' },
    { wrong: 'mit <b>dem neuen</b> Auto → mit <b>dem neue</b> Auto', right: 'mit <b>dem neuen</b> Auto', why: 'Dativ nach Artikel → immer <b>-en</b>.' },
    { wrong: 'Ich trinke gern <b>kalten</b> Bier. (waren: kaltes)', right: 'Ich trinke gern <b>kaltes</b> Bier.', why: 'Neutrum Akkusativ nach <i>ein</i>-Muster → <b>-es</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich habe ein ___ Handy gekauft.', options: ['neue', 'neues', 'neuen'], answer: 1, why: 'das Handy, Akkusativ neutrum nach <i>ein</i> → <b>-es</b>.' },
    { type: 'choice', q: 'Der ___ Mann wartet draußen.', options: ['jung', 'junge', 'jungen'], answer: 1, why: 'Nach <i>der</i> im Nominativ → <b>-e</b>.' },
    { type: 'fill', q: 'Wir wohnen in einer ___ Wohnung. (schön)', answer: ['schönen'], why: 'Dativ feminin nach <i>einer</i> → <b>-en</b>.' },
    { type: 'choice', q: 'Er trinkt gern ___ Tee. (heiß, ohne Artikel)', options: ['heiß', 'heißer', 'heißen'], answer: 1, why: 'Ohne Artikel im Akkusativ maskulin → <b>-er</b>.' },
    { type: 'fill', q: 'Trotz ___ Wetters gingen wir spazieren. (schlecht)', answer: ['schlechten'], why: 'Genitiv/ohne Artikel nach Artikelwort: <b>-en</b>. (trotz schlechten Wetters)' },
    { type: 'choice', q: 'Sie hat ___ Job. (kein, maskulin Akk.)', options: ['kein', 'keinen', 'keine'], answer: 1, why: 'Akkusativ maskulin → <b>keinen</b>; mit Adjektiv: keinen neuen Job.' }
  ]
},

/* ---------------------------------------------------------------- B2 */
{
  id: 'b2-konnektoren',
  level: 'B2',
  title: 'Konnektoren: jedoch, obwohl, deshalb',
  deTitle: 'Konnektoren und ihre Wortstellung',
  tagline: 'Der Schlüssel zu B2-Texten: nicht nur verbinden, sondern logisch steuern.',
  sections: [
    { h: 'Drei Gruppen, drei Satzstellungen', p: 'Entscheidend ist, welche grammatische Rolle der Konnektor hat. <b>Nebensatz-Konnektoren</b> (weil, obwohl, während, bevor, sodass, indem) → Verb am Ende. <b>Adverbien</b> (deshalb, trotzdem, dennoch, daher, folglich, außerdem, jedoch) → Verb an Position 2, direkt nach dem Adverb. <b>Position 0</b> (denn, aber, doch, sondern, und, oder) → keine Auswirkung auf die Wortstellung.' },
    { h: 'Der B2-Trick: umformulieren', p: 'In der Prüfung (Schreiben!) ist es stark, denselben Gedanken mit unterschiedlicher Struktur auszudrücken. <i>Weil es regnete, blieben wir zu Hause.</i> = <i>Wegen des Regens blieben wir zu Hause.</i> = <i>Es regnete, deshalb blieben wir zu Hause.</i>' },
    { h: 'Bedeutungsfeinheiten', p: '<b>obwohl</b> (Gegensatz, Erwartung erfüllt sich nicht) vs. <b>trotzdem</b> (Konsequenz entgegen dem Gegensatz). <b>deshalb</b> (Ursache → Folge) vs. <b>weil</b> (Folge ← Ursache). <b>indem</b> = durch welche Methode. <b>sodass</b> = Konsequenz.' }
  ],
  tables: [
    {
      caption: 'Konnektoren nach Satzstellung',
      head: ['Nebensatz (Verb Ende)', 'Adverb (Verb Position 2)', 'Position 0 (unverändert)'],
      rows: [
        ['weil, da', 'deshalb, daher, deswegen', 'denn'],
        ['obwohl', 'trotzdem, dennoch', 'aber, doch'],
        ['während', 'gleichzeitig, dabei', 'und, oder, sondern'],
        ['sodass', 'folglich, also, damit', '–'],
        ['indem', 'dadurch', '–']
      ]
    },
    {
      caption: 'Umformulierung üben',
      head: ['Nebensatz', 'Adverb-Version'],
      rows: [
        ['Weil es regnet, bleiben wir zu Hause.', 'Es regnet, <b>deshalb</b> bleiben wir zu Hause.'],
        ['Obwohl er müde war, arbeitete er weiter.', 'Er war müde, <b>trotzdem</b> arbeitete er weiter.'],
        ['Da ich keine Zeit hatte, kam ich nicht.', 'Ich hatte keine Zeit, <b>daher</b> kam ich nicht.']
      ]
    }
  ],
  examples: [
    { de: 'Das Hotel war teuer, trotzdem war es ausgebucht.', en: 'The hotel was expensive; nevertheless it was fully booked.' },
    { de: 'Obwohl sie erst seit einem Jahr Deutsch lernt, spricht sie schon sehr gut.', en: 'Although she has only been learning German for a year, she speaks very well already.' },
    { de: 'Man lernt eine Sprache, indem man sie täglich benutzt.', en: 'You learn a language by using it daily.' }
  ],
  mistakes: [
    { wrong: 'Er war krank, <b>trotzdem er</b> kam.', right: 'Er war krank, <b>trotzdem kam er</b>.', why: '<i>trotzdem</i> ist ein Adverb → Verb an Position 2, danach das Subjekt.' },
    { wrong: '<b>Deshalb weil</b> ich müde war, ging ich ins Bett.', right: '<b>Weil</b> ich müde war, ging ich ins Bett.', why: '<i>deshalb</i> und <i>weil</i> zusammen gibt es nicht – entweder eins von beiden.' },
    { wrong: 'Obwohl es regnete, <b>wir blieben</b> zu Hause.', right: 'Obwohl es regnete, <b>blieben wir</b> zu Hause.', why: 'Der Nebensatz zählt als Position 1 → Verb folgt direkt.' }
  ],
  exercises: [
    { type: 'choice', q: 'Es war sehr spät, ___ bin ich noch nach Hause gelaufen.', options: ['trotzdem', 'obwohl', 'weil'], answer: 0, why: 'Verb nach dem Konnektor → Adverb <b>trotzdem</b>.' },
    { type: 'choice', q: '___ ich wenig Zeit hatte, habe ich den Text gelesen.', options: ['Trotzdem', 'Obwohl', 'Deshalb'], answer: 1, why: 'Verb am Ende → Nebensatz-Konnektor <b>obwohl</b>.' },
    { type: 'fill', q: 'Er hat den Zug verpasst, ___ (deshalb) kam er zu spät.', answer: ['deshalb'], why: 'Ursache → Folge, Adverb an Position 1.' },
    { type: 'choice', q: 'Man lernt Deutsch, ___ man jeden Tag übt.', options: ['indem', 'damit', 'sodass'], answer: 0, why: 'Methode → <b>indem</b>. (<i>damit</i> + Modalverb = Absicht)' },
    { type: 'order', q: 'Bilde den Satz.', words: ['müde', 'er', 'war', 'trotzdem', 'arbeitete er weiter'], answer: ['er war müde trotzdem arbeitete er weiter'], why: 'Adverb an Position 1 des zweiten Satzes, Verb an Position 2.' },
    { type: 'tf', q: 'Nach „denn“ bleibt die normale Wortstellung im Hauptsatz erhalten.', answer: true, why: 'Richtig – <i>denn</i> steht auf Position 0.' }
  ]
},

{
  id: 'b2-nominalisierung',
  level: 'B2',
  title: 'Nominalstil: von Verben zu Nomen',
  deTitle: 'Nominalisierung und Verbalisierung',
  tagline: 'Behörden, Verträge, Wissenschaft – der B2-Stil mit Nomen statt Verben.',
  sections: [
    { h: 'Was passiert beim Nominalstil?', p: 'Im <b>Verbalstil</b> stehen Verben im Zentrum: <i>Weil die Firma expandiert, braucht sie neue Mitarbeiter.</i> Im <b>Nominalstil</b> werden Handlungen zu Nomen: <i><b>Wegen der Expansion</b> der Firma werden neue Mitarbeiter gebraucht.</i> Das klingt sachlicher, dichter – und ist typisch für formelle deutsche Texte.' },
    { h: 'Verb → Nomen', p: 'Fast jedes Verb hat eine Nomen-Ableitung, meist mit einer festen Endung: <i>beantragen → der Antrag</i>, <i>entscheiden → die Entscheidung</i>, <i>sich bewerben → die Bewerbung</i>, <i>ausbilden → die Ausbildung</i>, <i>einladen → die Einladung</i>.' },
    { h: 'Präpositionen als Verbindungsmittel', p: 'Im Nominalstil muss man die Beziehung mit der richtigen <b>Präposition + Genitiv/Dativ</b> ausdrücken: <i>wegen</i> (kausal), <i>trotz</i> (konzessiv), <i>durch</i> (Mittel), <i>bei</i> (Gleichzeitigkeit), <i>nach</i> (zeitlich danach), <i>aufgrund / infolge</i>.' },
    { h: 'Warum das auf B2 wichtig ist', p: 'In Prüfungen gibt es häufig Aufgaben zum Umformulieren <b>verbal ↔ nominal</b>. Wer die Ableitungen und Präpositionen kennt, gewinnt Sicherheit für Schreiben und Lesen – und kann Nuancen von Behördendeutsch entschlüsseln.' }
  ],
  tables: [
    {
      caption: 'Verb → Nomen',
      head: ['Verb', 'Nomen', 'Endungstyp'],
      rows: [
        ['beantragen', 'der <b>Antrag</b>', 'unregelmäßig'],
        ['entscheiden', 'die <b>Entscheidung</b>', '-ung'],
        ['sich bewerben', 'die <b>Bewerbung</b>', '-ung'],
        ['prüfen', 'die <b>Prüfung</b>', '-ung'],
        ['absagen', 'die <b>Absage</b>', '-e'],
        ['beginnen', 'der <b>Beginn</b>', 'ohne Endung'],
        ['studieren', 'das <b>Studium</b>', '-um'],
        ['verhandeln', 'die <b>Verhandlung</b>', '-ung']
      ]
    },
    {
      caption: 'Verbal → Nominal umformen',
      head: ['Verbalstil', 'Nominalstil'],
      rows: [
        ['Weil das Wetter schlecht war, …', '<b>Wegen des schlechten Wetters</b> …'],
        ['Obwohl er krank war, kam er.', '<b>Trotz seiner Krankheit</b> kam er.'],
        ['Nachdem er die Prüfung bestanden hatte, …', '<b>Nach dem Bestehen der Prüfung</b> …'],
        ['Während man die Maschine reparierte, …', '<b>Während der Reparatur</b> der Maschine …']
      ]
    }
  ],
  examples: [
    { de: 'Aufgrund der schlechten Wetterlage müssen alle Flüge gestrichen werden.', en: 'Due to the bad weather conditions, all flights must be cancelled.' },
    { de: 'Die Bewerbung muss bis zum 30. Juni eingereicht werden.', en: 'The application must be submitted by 30 June.' },
    { de: 'Trotz wiederholter Warnungen wurde die Entscheidung nicht überprüft.', en: 'Despite repeated warnings, the decision was not reviewed.' }
  ],
  mistakes: [
    { wrong: '<b>Wegen dem</b> Wetter', right: '<b>Wegen des</b> Wetters', why: 'Im formellen Standard steht <i>wegen</i> mit <b>Genitiv</b>. (<i>wegen dem</i> ist umgangssprachlich.)' },
    { wrong: 'Nach <b>das Bestehen</b> der Prüfung', right: 'Nach <b>dem Bestehen</b> der Prüfung', why: '<i>nach</i> verlangt den <b>Dativ</b>.' },
    { wrong: 'Die <b>Entscheidung zu</b> dem Projekt', right: 'Die <b>Entscheidung über</b> das Projekt', why: '<i>sich entscheiden für/über</i> – die Nomenverbindung behält die Präposition.' }
  ],
  exercises: [
    { type: 'choice', q: '___ des schlechten Wetters fand das Fest nicht statt.', options: ['Wegen', 'Trotz', 'Durch'], answer: 0, why: 'Kausal und Genitiv → <b>Wegen</b>.' },
    { type: 'fill', q: 'Verb → Nomen: entscheiden → die ___', answer: ['Entscheidung'], why: 'Ableitung auf <b>-ung</b>.' },
    { type: 'choice', q: 'Nominal: „Trotz seiner Krankheit kam er.“ – Verbal:', options: ['Weil er krank war, kam er.', 'Obwohl er krank war, kam er.', 'Wenn er krank wäre, käme er.'], answer: 1, why: '<i>trotz</i> ist konzessiv → <b>obwohl</b>.' },
    { type: 'choice', q: 'Nach ___ der Verhandlungen wurde ein Vertrag unterschrieben.', options: ['das Ende', 'dem Ende', 'der Ende'], answer: 1, why: '<i>nach</i> + Dativ → <b>dem Ende</b>.' },
    { type: 'order', q: 'Ordne den Nominalstil.', words: ['aufgrund', 'der', 'wurde', 'abgesagt', 'die Veranstaltung', 'Krankheit'], answer: ['aufgrund der krankheit wurde die veranstaltung abgesagt'], why: 'aufgrund + Genitiv, dann Verb an Position 2.' },
    { type: 'tf', q: '„wegen“ steht im formellen Standarddeutsch mit Genitiv.', answer: true, why: 'Richtig – <i>wegen des Wetters, wegen der Krise</i>.' }
  ]
},

{
  id: 'b2-konjunktiv1',
  level: 'B2',
  title: 'Konjunktiv I: indirekte Rede',
  deTitle: 'Der Konjunktiv I – indirekte Rede',
  tagline: '„Er sagte, er sei krank.“ – Was andere sagen, ohne es zu behaupten.',
  sections: [
    { h: 'Wozu Konjunktiv I?', p: 'Mit dem <b>Konjunktiv I</b> gibt man <b>indirekt</b> wieder, was jemand gesagt hat. Das ist typisch für Nachrichten, Berichte und Protokolle. Man drückt dadurch <b>Distanz</b> aus: Man behauptet nicht selbst, man zitiert.' },
    { h: 'Bildung', p: 'Stamm + <b>-e</b>-Endungen: <i>habe, habest, habe, haben, habet, haben</i>. Der Stamm bleibt <b>unverändert</b> – kein Umlaut wie im Konjunktiv II. <i>sein</i> ist unregelmäßig: <i>sei, seist, sei, seien, seiet, seien</i>.' },
    { h: 'Die Ersatzregel', p: 'Wenn die Konjunktiv-I-Form <b>identisch mit dem Indikativ</b> ist (z. B. <i>wir haben</i>, <i>sie haben</i>), nimmt man den <b>Konjunktiv II</b>: <i>Sie sagten, sie <b>hätten</b> keine Zeit.</i> Nur so bleibt die indirekte Rede eindeutig.' },
    { h: 'Pronomen anpassen', p: 'Bei der Umwandlung ändern sich die Pronomen: <i>„Ich bin krank.“ → Er sagte, <b>er</b> sei krank.</i> Auch Orts- und Zeitangaben können sich verschieben („hier“ → „dort“, „heute“ → „an diesem Tag“).' }
  ],
  tables: [
    {
      caption: 'Konjunktiv I von haben, sein, gehen',
      head: ['Person', 'haben', 'sein', 'gehen'],
      rows: [
        ['ich', '<b>habe</b>', '<b>sei</b>', 'gehe'],
        ['du', '<b>habest</b>', '<b>seist</b>', 'gehest'],
        ['er/sie/es', '<b>habe</b>', '<b>sei</b>', 'gehe'],
        ['wir', '<b>haben</b>', '<b>seien</b>', 'gehen'],
        ['ihr', '<b>habet</b>', '<b>seiet</b>', 'gehet'],
        ['sie/Sie', '<b>haben</b>', '<b>seien</b>', 'gehen']
      ]
    },
    {
      caption: 'Konjunktiv I oder II?',
      head: ['Direkte Rede', 'Indirekte Rede', 'Warum?'],
      rows: [
        ['„Ich bin krank.“', 'Er sagt, er <b>sei</b> krank.', 'Konj. I von sein ist unterscheidbar'],
        ['„Ich habe keine Zeit.“', 'Er sagt, er <b>habe</b> keine Zeit.', 'habe (Konj. I) ≠ hat (Indik.)'],
        ['„Wir haben keine Zeit.“', 'Sie sagen, sie <b>hätten</b> keine Zeit.', 'haben = Indikativ → Konj. II nötig'],
        ['„Ich war dort.“', 'Er sagt, er <b>sei</b> dort <b>gewesen</b>.', 'Konj. I Vergangenheit']
      ]
    }
  ],
  examples: [
    { de: 'Der Minister betonte, die Reform sei notwendig und müsse schnell umgesetzt werden.', en: 'The minister stressed that the reform was necessary and had to be implemented quickly.' },
    { de: 'Laut Polizei hätte der Fahrer zu schnell gefahren.', en: 'According to the police, the driver had been driving too fast.' },
    { de: 'Sie sagte, sie komme morgen später.', en: 'She said she would come later tomorrow.' }
  ],
  mistakes: [
    { wrong: 'Er sagt, er <b>ist</b> krank.', right: 'Er sagt, er <b>sei</b> krank.', why: 'Indirekte Rede braucht Konjunktiv I.' },
    { wrong: 'Sie sagten, sie <b>haben</b> keine Zeit.', right: 'Sie sagten, sie <b>hätten</b> keine Zeit.', why: '<i>haben</i> wäre im Konjunktiv I identisch mit dem Indikativ → Ersatzform Konjunktiv II.' },
    { wrong: 'Er sagte, <b>ich</b> sei krank.', right: 'Er sagte, <b>er</b> sei krank.', why: 'Pronomen müssen angepasst werden.' }
  ],
  exercises: [
    { type: 'choice', q: 'Er sagt, er ___ morgen nach Berlin fahren.', options: ['wird', 'werde', 'würde'], answer: 1, why: 'Konjunktiv I: <b>werde</b>.' },
    { type: 'choice', q: 'Sie sagten, sie ___ keine Zeit.', options: ['haben', 'hätten', 'habe'], answer: 1, why: '<i>haben</i> = zu unklar → Konjunktiv II <b>hätten</b>.' },
    { type: 'fill', q: 'Die Polizei meldet, der Mann ___ (sein) verletzt.', answer: ['sei'], why: 'Konjunktiv I von <i>sein</i>: <b>sei</b>.' },
    { type: 'choice', q: 'Direkt: „Ich komme später.“ → Indirekt: Er sagt, er ___ später.', options: ['kommt', 'komme', 'käme'], answer: 1, why: 'komme unterscheidet sich von <i>kommt</i> → Konjunktiv I genügt.' },
    { type: 'order', q: 'Bilde die indirekte Rede.', words: ['er', 'sagte', 'keine Zeit', 'er', 'habe'], answer: ['er sagte er habe keine zeit'], why: 'Hauptsatz + indirekte Rede mit Konjunktiv I.' },
    { type: 'tf', q: 'Der Konjunktiv I wird vor allem in Nachrichten und Berichten verwendet.', answer: true, why: 'Richtig – er zeigt Distanz zum Gesagten.' }
  ]
},

{
  id: 'b2-partizipial',
  level: 'B2',
  title: 'Partizipialkonstruktionen',
  deTitle: 'Partizipien als Adjektive',
  tagline: 'Die „brennende Frage“ und „der seit Jahren geplante Umbau“ – kompakt und schriftsprachlich.',
  sections: [
    { h: 'Was ist das?', p: 'Partizipien können wie <b>Adjektive</b> vor einem Nomen stehen und ganze Relativsätze ersetzen. Das macht Sätze dichter und ist typisch für Presse- und Wissenschaftssprache. <code>Die Frage, die brennt → <b>die brennende Frage</b></code>' },
    { h: 'Partizip I (gleichzeitig, aktiv)', p: 'Infinitiv + <b>-d</b> + Adjektivendung. Es beschreibt eine <b>gleichzeitige, aktive</b> Handlung: <i>das <b>weinende</b> Kind</i> (das Kind weint gerade), <i>die <b>steigenden</b> Preise</i> (Preise, die steigen).' },
    { h: 'Partizip II (vorzeitig, passiv)', p: 'Partizip II + Adjektivendung. Es beschreibt ein <b>Ergebnis</b> oder eine <b>vorher abgeschlossene, passive</b> Handlung: <i>das <b>geöffnete</b> Fenster</i> (es wurde geöffnet), <i>die <b>geplanten</b> Maßnahmen</i> (sie wurden geplant).' },
    { h: 'Erweiterte Partizipialattribute', p: 'Vor dem Partizip können ganze Ergänzungen stehen – das ist der „Schachtelsatz“: <i>der <b>seit Jahren von der Stadt geplante</b> Umbau</i> = <i>der Umbau, der seit Jahren von der Stadt geplant wird</i>. Man liest sie am besten von hinten nach vorne auf.' }
  ],
  tables: [
    {
      caption: 'Partizip I vs. Partizip II',
      head: ['Form', 'Bedeutung', 'Beispiel'],
      rows: [
        ['Partizip I', 'gleichzeitig, aktiv', 'die <b>steigenden</b> Preise – die Preise steigen'],
        ['Partizip II', 'vorzeitig, passiv (Ergebnis)', 'die <b>gestiegenen</b> Preise – die Preise sind gestiegen'],
        ['Partizip I', 'gleichzeitig, aktiv', 'das <b>lachende</b> Kind – das Kind lacht'],
        ['Partizip II', 'vorzeitig, passiv', 'das <b>reparierte</b> Auto – das Auto wurde repariert']
      ]
    },
    {
      caption: 'Relativsatz → Partizipialattribut',
      head: ['Relativsatz', 'Partizipialattribut'],
      rows: [
        ['Die Politikerin, die lächelt, …', 'die <b>lächelnde</b> Politikerin'],
        ['Die Maßnahmen, die geplant werden, …', 'die <b>geplanten</b> Maßnahmen'],
        ['Der Bericht, der gestern veröffentlicht wurde, …', 'der gestern <b>veröffentlichte</b> Bericht'],
        ['Das Problem, das oft diskutiert wird, …', 'das oft <b>diskutierte</b> Problem']
      ]
    }
  ],
  examples: [
    { de: 'Die steigenden Mieten sind ein Problem für viele Familien.', en: 'Rising rents are a problem for many families.' },
    { de: 'Der gestern veröffentlichte Bericht kritisiert die Regierung scharf.', en: 'The report published yesterday sharply criticises the government.' },
    { de: 'Ein lachendes Kind steht vor der Tür.', en: 'A laughing child is standing at the door.' }
  ],
  mistakes: [
    { wrong: 'die <b>steigende</b> Preise (als: die Preise, die gestiegen sind)', right: 'die <b>gestiegenen</b> Preise', why: 'Preise, die schon gestiegen sind → Partizip II (<i>gestiegen</i>) + Endung.' },
    { wrong: 'Der Bericht <b>veröffentlichende</b> gestern', right: 'Der <b>gestern veröffentlichte</b> Bericht', why: 'Der Bericht wird veröffentlicht → passiv → Partizip II.' },
    { wrong: 'Partizip ohne Endung: das <b>geplant</b> Maßnahme', right: 'die <b>geplanten</b> Maßnahmen', why: 'Partizip als Adjektiv braucht die <b>Adjektivendung</b>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Die ___ Mieten sind ein Problem für Familien.', options: ['steigende', 'gestiegene', 'steigend'], answer: 0, why: 'Mieten, die gerade steigen → Partizip I → <b>steigende</b>.' },
    { type: 'choice', q: 'Der ___ Bericht kritisiert die Regierung. (gestern veröffentlicht)', options: ['veröffentlichende', 'veröffentlichte', 'veröffentlichen'], answer: 1, why: 'Passiv/Ergebnis → Partizip II + Endung.' },
    { type: 'fill', q: 'Das ___ Kind spielt im Garten. (lachen)', answer: ['lachende'], why: 'Partizip I: lachend + <b>-e</b>.' },
    { type: 'choice', q: 'Relativsatz → Partizip: „Die Maßnahmen, die geplant werden“ → ', options: ['die planenden Maßnahmen', 'die geplanten Maßnahmen', 'die geplanenden Maßnahmen'], answer: 1, why: 'Sie werden geplant → Partizip II.' },
    { type: 'order', q: 'Bilde ein Partizipialattribut.', words: ['der', 'seit Jahren', 'Umbau', 'geplante'], answer: ['der seit jahren geplante umbau'], why: 'Erweiterung vor dem Partizip: der seit Jahren geplante Umbau.' },
    { type: 'tf', q: 'Partizip I steht typisch für gleichzeitige, aktive Handlungen.', answer: true, why: 'Richtig – z. B. <i>das singende Kind</i>.' }
  ]
},

{
  id: 'b2-konstruktionen-mit-es',
  level: 'B2',
  title: 'Konstruktionen mit „es“ und Funktionsverbgefüge',
  deTitle: '„es“-Konstruktionen und Funktionsverbgefüge',
  tagline: 'es handelt sich um, es geht um, in Frage kommen – typisches B2-Deutsch.',
  sections: [
    { h: 'Welche „es“ gibt es?', p: 'Das <b>Platzhalter-es</b> steht an Position 1 und wird später durch einen Nebensatz oder Infinitiv eingelöst: <i><b>Es</b> ist wichtig, dass du kommst.</i> Das <b>Wetter-es</b> (es regnet, es gibt) hat keine Bedeutung. Das <b>Referenz-es</b> in festen Wendungen muss man als Block lernen: <i>es gibt, es handelt sich um, es geht um</i>.' },
    { h: 'Unpersönliches Passiv', p: '<i>Es wird viel gearbeitet. / Hier wird viel gearbeitet.</i> Im Nebensatz fällt das <i>es</i> weg: <i>Ich glaube, dass <b>hier</b> viel gearbeitet wird.</i>' },
    { h: 'Funktionsverbgefüge (FVG)', p: 'Ein <b>Nomen</b> + ein <b>Verb</b> bilden zusammen eine Bedeutung – das klingt formeller als ein einfaches Verb: <i>eine Entscheidung <b>treffen</b></i> (= entscheiden), <i>in Frage <b>kommen</b></i> (= möglich sein), <i>zur Verfügung <b>stellen</b></i> (= geben), <i>Kritik <b>üben</b></i> (= kritisieren), <i>einen Antrag <b>stellen</b></i> (= beantragen).' },
    { h: 'Warum lernen?', p: 'Funktionsverbgefüge sind in B2-Prüfungen und in formellen Texten extrem häufig. Wer sie erkennt, versteht Behördentexte schneller – und wer sie benutzt, schreibt angemessener in Prüfungsaufsätzen.' }
  ],
  tables: [
    {
      caption: 'Typische „es“-Wendungen',
      head: ['Wendung', 'Bedeutung', 'Beispiel'],
      rows: [
        ['es gibt + Akk.', 'there is / are', '<b>Es gibt</b> viele Möglichkeiten.'],
        ['es handelt sich um + Akk.', 'to be about', '<b>Es handelt sich um</b> ein Missverständnis.'],
        ['es geht um + Akk.', 'to be about / at stake', '<b>Es geht um</b> unsere Zukunft.'],
        ['es kommt auf + Akk. an', 'to depend on', '<b>Es kommt</b> auf die Details <b>an</b>.'],
        ['es lohnt sich', 'it is worth it', '<b>Es lohnt sich</b>, früh zu buchen.'],
        ['es fällt mir schwer', 'I find it difficult', '<b>Es fällt mir schwer</b>, das zu glauben.']
      ]
    },
    {
      caption: 'Funktionsverbgefüge',
      head: ['Funktionsverbgefüge', 'einfaches Verb', 'Bedeutung'],
      rows: [
        ['eine Entscheidung treffen', 'entscheiden', 'make a decision'],
        ['Kritik üben an + Dat.', 'kritisieren', 'criticise'],
        ['in Frage kommen', 'möglich sein', 'be an option'],
        ['zur Verfügung stellen', 'geben', 'make available'],
        ['einen Antrag stellen', 'beantragen', 'apply / submit'],
        ['Bezug nehmen auf + Akk.', 'sich beziehen auf', 'refer to']
      ]
    }
  ],
  examples: [
    { de: 'Es handelt sich um ein sehr sensibles Thema.', en: 'This is a very sensitive topic.' },
    { de: 'Die Firma stellte uns alle nötigen Daten zur Verfügung.', en: 'The company made all necessary data available to us.' },
    { de: 'Es kommt darauf an, wie viel Zeit wir haben.', en: 'It depends on how much time we have.' }
  ],
  mistakes: [
    { wrong: 'Es <b>geht um</b> ein Problem. → im Nebensatz: dass es geht um ein Problem', right: '…, dass <b>es sich um</b> ein Problem <b>handelt</b>.', why: '<i>es handelt sich um</i> – Reflexivpronomen und <i>um</i> gehören fest dazu.' },
    { wrong: 'Ich <b>treffe eine Entscheidung machen</b>.', right: 'Ich <b>treffe eine Entscheidung</b>.', why: 'Im FVG steht ein festes Nomen-Verb-Paar: Entscheidung <b>treffen</b>.' },
    { wrong: 'Das <b>kommt in Frage nicht</b>.', right: 'Das <b>kommt nicht in Frage</b>.', why: '<i>nicht</i> steht vor der festen Präpositionalgruppe.' }
  ],
  exercises: [
    { type: 'choice', q: '___ handelt sich um ein Missverständnis.', options: ['Es', 'Das', 'Er'], answer: 0, why: 'Feste Wendung: <b>Es</b> handelt sich um.' },
    { type: 'fill', q: 'Wir müssen eine Entscheidung ___ .', answer: ['treffen'], why: 'FVG: Entscheidung <b>treffen</b>.' },
    { type: 'choice', q: 'Das kommt nicht in Frage. – Bedeutung:', options: ['Das ist sicher.', 'Das ist keine Option.', 'Das ist wichtig.'], answer: 1, why: '<i>nicht in Frage kommen</i> = nicht möglich sein.' },
    { type: 'choice', q: 'Die Firma stellt uns die Daten zur ___ .', options: ['Verfügung', 'Verfügen', 'verfügt'], answer: 0, why: '<i>zur Verfügung stellen</i>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['es', 'um', 'geht', 'die Kosten', 'hier'], answer: ['hier geht es um die kosten', 'es geht hier um die kosten'], why: 'FVG: es geht um + Akkusativ.' },
    { type: 'tf', q: 'Funktionsverbgefüge klingen formeller als das einfache Verb.', answer: true, why: 'Richtig – deshalb stehen sie in Berichten und Behördentexten.' }
  ]
},

{
  id: 'b2-konjunktiv2-vergangenheit',
  level: 'B2',
  title: 'Irrealer Vergleich und Konjunktiv II der Vergangenheit',
  deTitle: 'Irreale Vergleichssätze und Vergangenheit',
  tagline: '„Als ob es gestern gewesen wäre“ – Bedauern und hypothetische Vergangenheit.',
  sections: [
    { h: 'Konjunktiv II der Vergangenheit', p: 'Um über Nicht-Wirkliches in der <b>Vergangenheit</b> zu sprechen (Bedauern, verpasste Chancen), bildet man: <code>hätte/wäre + Partizip II</code>. <i>Wenn ich früher angefangen <b>hätte</b>, <b>wäre</b> ich jetzt fertig.</i>' },
    { h: 'als ob / als wenn', p: 'Für einen Vergleich mit der Wirklichkeit benutzt man <b>als ob</b> oder <b>als wenn</b> + Konjunktiv II: <i>Er tut so, <b>als ob</b> er alles <b>wüsste</b>.</i> Ohne <i>ob</i> steht das Verb direkt nach <i>als</i>: <i>Er tut so, <b>als</b> <b>wüsste</b> er alles.</i>' },
    { h: 'Wünsche mit „wenn nur“ / „ich hätte“', p: 'Bedauern drückt man so aus: <i><b>Wenn</b> ich das nur früher <b>gewusst hätte</b>!</i> / <i><b>Hätte</b> ich das nur früher gewusst!</i> Sehr typisch in der gesprochenen Sprache.' },
    { h: 'sonst / ansonsten / andernfalls', p: 'Diese Wörter leiten eine hypothetische Folge ein, häufig mit Konjunktiv II: <i>Beeil dich, <b>sonst</b> <b>verpassen</b> wir den Zug.</i> (Indikativ) oder formeller: <i>…, <b>andernfalls</b> <b>würden</b> wir den Zug verpassen.</i>' }
  ],
  tables: [
    {
      caption: 'Konjunktiv II Vergangenheit',
      head: ['Situation', 'Form', 'Beispiel'],
      rows: [
        ['Bedauern', 'hätte + P II', '<b>Hätte</b> ich das nur <b>gewusst</b>!'],
        ['Bewegung/Zustand', 'wäre + P II', '<b>Wäre</b> ich nur <b>geblieben</b>!'],
        ['Bedingung Vgh.', 'wenn … hätte/wäre + P II', '<b>Wenn</b> du <b>gekommen wärst</b>, <b>hätten</b> wir gefeiert.'],
        ['Modalverb', 'hätte + Inf. + Modalverb', 'Das <b>hätte</b> ich <b>machen können</b>.']
      ]
    },
    {
      caption: 'als ob / als',
      head: ['mit „ob“', 'ohne „ob“'],
      rows: [
        ['Er tut so, als ob er alles <b>wüsste</b>.', 'Er tut so, als <b>wüsste</b> er alles.'],
        ['Sie sieht aus, als ob sie <b>krank wäre</b>.', 'Sie sieht aus, als <b>wäre</b> sie krank.'],
        ['Es klingt, als ob es <b>gestern gewesen wäre</b>.', 'Es klingt, als <b>wäre</b> es gestern <b>gewesen</b>.']
      ]
    }
  ],
  examples: [
    { de: 'Wenn ich damals anders entschieden hätte, wäre ich heute vielleicht glücklicher.', en: 'If I had decided differently back then, I might be happier today.' },
    { de: 'Du hättest mich anrufen können – ich hätte dir geholfen.', en: 'You could have called me – I would have helped you.' },
    { de: 'Er benimmt sich, als ob er der Chef wäre.', en: 'He behaves as if he were the boss.' }
  ],
  mistakes: [
    { wrong: 'Wenn ich das <b>wusste</b> hätte, …', right: 'Wenn ich das <b>gewusst hätte</b>, …', why: 'Konjunktiv II Vergangenheit: <b>hätte + Partizip II</b>, nicht Präteritum.' },
    { wrong: 'Er tut so, als ob er alles <b>weiß</b>.', right: 'Er tut so, als ob er alles <b>wüsste</b>.', why: 'Nach <i>als ob</i> steht <b>Konjunktiv II</b>.' },
    { wrong: 'Ich <b>würde</b> das <b>machen können</b>. (Vergangenheit)', right: 'Ich <b>hätte</b> das <b>machen können</b>.', why: 'Vergangenheit: <i>hätte</b> + Infinitiv + Modalverb.' }
  ],
  exercises: [
    { type: 'choice', q: 'Wenn ich früher losgefahren ___, wäre ich nicht zu spät gekommen.', options: ['wäre', 'hätte', 'bin'], answer: 0, why: '<i>losfahren</i> → Bewegung → <b>wäre</b> losgefahren.' },
    { type: 'fill', q: 'Ich ___ (haben) dir geholfen, wenn du gefragt hättest.', answer: ['hätte'], why: 'Konjunktiv II Vgh.: hätte geholfen.' },
    { type: 'choice', q: 'Er tut so, als ob er müde ___ .', options: ['ist', 'wäre', 'war'], answer: 1, why: 'als ob + Konjunktiv II → <b>wäre</b>.' },
    { type: 'choice', q: 'Das ___ ich nicht gewusst.', options: ['habe', 'hätte', 'hatte'], answer: 1, why: 'Irrealis Vergangenheit: <b>hätte</b> gewusst.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['hätte', 'ich', 'das', 'wissen', 'sollen'], answer: ['das hätte ich wissen sollen', 'ich hätte das wissen sollen'], why: 'Modalverb im Konjunktiv II: hätte … wissen sollen.' },
    { type: 'tf', q: 'Nach „als“ (ohne „ob“) steht das Verb direkt nach „als“.', answer: true, why: 'Richtig – <i>…, als wäre er krank.</i>' }
  ]
},

{
  id: 'b2-passiv-ersatz',
  level: 'B2',
  title: 'Passiv-Alternativen und „lassen“',
  deTitle: 'Passiv-Ersatzformen',
  tagline: 'sich lassen, sein + Adjektiv, bekommen-Passiv – eleganter formulieren.',
  sections: [
    { h: 'Warum Alternativen?', p: 'Zu viele <i>werden</i>-Passive machen einen Text schwer. B2-Niveau heißt: Alternativen kennen und bewusst einsetzen. Nicht jede Handlung braucht ein <i>werden</i>.' },
    { h: 'sich lassen + Infinitiv', p: 'Drückt eine <b>Möglichkeit</b> aus, oft mit „man kann“ gleichzusetzen: <i>Das <b>lässt sich</b> leicht erklären.</i> = <i>Das kann man leicht erklären.</i> / <i>Das Problem <b>lässt sich lösen</b>.</i>' },
    { h: 'sein + Adjektiv auf -bar / -lich', p: 'Beschreibt einen <b>Zustand</b> oder eine <b>Möglichkeit</b>: <i>Das ist <b>machbar</b>.</i> = <i>Das kann gemacht werden.</i> / <i>Das ist <b>verständlich</b>.</i> Sehr häufig: <i>-bar</i> (machbar, lösbar, sichtbar), <i>-lich</i> (verständlich, essbar).' },
    { h: 'bekommen-Passiv', p: 'Im Deutschen gibt es ein Passiv mit <b>bekommen</b>: Der Empfänger wird zum Subjekt. <i>Ich <b>bekomme</b> das Buch <b>geschenkt</b>.</i> = <i>Mir wird das Buch geschenkt.</i> Typisch mit <i>schenken, geben, schicken, erklären, empfehlen</i>.' },
    { h: 'lassen + Infinitiv', p: '<b>lassen</b> + Infinitiv bedeutet „veranlassen“: <i>Ich <b>lasse</b> mein Auto <b>reparieren</b>.</i> (= jemand anderes repariert es). Auch <i>Ich <b>lasse</b> mir die Haare <b>schneiden</b>.</i>' }
  ],
  tables: [
    {
      caption: 'Passiv und seine Alternativen',
      head: ['werden-Passiv', 'Alternative', 'Nuance'],
      rows: [
        ['Das kann man leicht machen.', 'Das <b>lässt sich</b> leicht <b>machen</b>.', 'Möglichkeit'],
        ['Die Aufgabe kann gelöst werden.', 'Die Aufgabe ist <b>lösbar</b>.', 'Zustand/Eigenschaft'],
        ['Mir wird das Fahrrad geschenkt.', 'Ich <b>bekomme</b> das Fahrrad <b>geschenkt</b>.', 'Empfänger im Fokus'],
        ['Mein Auto wird repariert.', 'Ich <b>lasse</b> mein Auto <b>reparieren</b>.', 'Veranlassung']
      ]
    },
    {
      caption: 'Häufige -bar / -lich Adjektive',
      head: ['Verb', 'Adjektiv', 'Bedeutung'],
      rows: [
        ['machen', '<b>machbar</b>', 'feasible'],
        ['lösen', '<b>lösbar</b>', 'solvable'],
        ['sehen', '<b>sichtbar</b>', 'visible'],
        ['verstehen', '<b>verständlich</b>', 'understandable'],
        ['essen', '<b>essbar</b>', 'edible'],
        ['vergleichen', '<b>vergleichbar</b>', 'comparable']
      ]
    }
  ],
  examples: [
    { de: 'Dieses Problem lässt sich mit etwas Geduld lösen.', en: 'This problem can be solved with a little patience.' },
    { de: 'Ich lasse mir morgen die Haare schneiden.', en: 'I\'m getting my hair cut tomorrow.' },
    { de: 'Die Ergebnisse sind leider nicht vergleichbar.', en: 'Unfortunately the results are not comparable.' }
  ],
  mistakes: [
    { wrong: 'Das <b>lässt sich</b> zu erklären.', right: 'Das <b>lässt sich</b> leicht <b>erklären</b>.', why: '<i>sich lassen</i> braucht einen <b>Infinitiv</b> ohne <i>zu</i>.' },
    { wrong: 'Ich <b>bekomme</b> das Buch <b>geschenken</b>.', right: 'Ich <b>bekomme</b> das Buch <b>geschenkt</b>.', why: 'Nach <i>bekommen</i> steht das <b>Partizip II</b>.' },
    { wrong: 'Ich lasse <b>mein Auto reparieren zu</b>.', right: 'Ich lasse <b>mein Auto reparieren</b>.', why: 'Weiteres Verb im Infinitiv ohne <i>zu</i> nach <i>lassen</i>.' }
  ],
  exercises: [
    { type: 'choice', q: 'Das Problem ___ sich leicht lösen.', options: ['lässt', 'lässt zu', 'wird'], answer: 0, why: '<i>sich lassen</i> + Infinitiv.' },
    { type: 'fill', q: 'Das ist mach___ . (machbar)', answer: ['bar'], why: 'Adjektiv auf <b>-bar</b>.' },
    { type: 'choice', q: 'Ich ___ mir die Haare schneiden.', options: ['lasse', 'lass', 'lässt'], answer: 0, why: 'ich lasse – 1. Person.' },
    { type: 'choice', q: 'Aktiv: „Man schenkt mir ein Buch.“ → bekommen-Passiv:', options: ['Ich bekomme ein Buch geschenkt.', 'Ein Buch wird mir schenken.', 'Ich werde ein Buch schenken.'], answer: 0, why: 'Empfänger wird Subjekt: <b>Ich bekomme … geschenkt.</b>' },
    { type: 'order', q: 'Bilde den Satz.', words: ['sich', 'das', 'erklären', 'lässt', 'einfach'], answer: ['das lässt sich einfach erklären'], why: 'sich lassen an Position 2, Infinitiv am Ende.' },
    { type: 'tf', q: '„Das ist machbar“ bedeutet ungefähr dasselbe wie „Das kann gemacht werden“.', answer: true, why: 'Richtig – die -bar-Form ersetzt das Passiv mit Zustandsbedeutung.' }
  ]
},

{
  id: 'b2-adverbien-partikeln',
  level: 'B2',
  title: 'Modalpartikeln: doch, ja, mal, eben',
  deTitle: 'Modalpartikeln und Satzadverbien',
  tagline: 'Kleine Wörter, große Wirkung – der Unterschied zwischen korrekt und natürlich.',
  sections: [
    { h: 'Was sind Modalpartikeln?', p: 'Kleine, unbetonte Wörter mitten im Satz, die <b>keine eigene Bedeutung</b> haben, aber die <b>Haltung</b> des Sprechers ausdrücken. Sie sind der schnellste Weg, natürlich zu klingen – und der häufigste Grund, warum Lernende „wie ein Buch“ klingen.' },
    { h: 'Die wichtigsten', p: '<b>doch</b> = Widerspruch, Ermutigung, Ungeduld. <b>ja</b> = Bekanntes, Überraschung. <b>mal</b> = verkleinert, macht locker. <b>eben/halt</b> = Resignation, „so ist es“. <b>denn</b> = Interesse in Fragen. <b>eigentlich</b> = leiser Zweifel, „übrigens“. <b>wohl</b> = Vermutung.' },
    { h: 'Position', p: 'Modalpartikeln stehen im <b>Mittelfeld</b>, meist nach dem Verb und den Pronomen, vor den Angaben. Sie können nicht am Satzanfang stehen (außer <i>ja</i> und <i>doch</i> in Ausrufen).' },
    { h: 'Satzadverbien nicht verwechseln', p: 'Manche Wörter haben zwei Funktionen. <i>Ja</i> als Antwort = yes, <i>ja</i> als Partikel = „bekanntlich“. <i>Doch</i> als Antwort = Widerspruch („Doch!“), <i>doch</i> als Partikel = sanfte Ermutigung. <i>denn</i> als Konjunktion = weil, <i>denn</i> als Partikel = Interesse.' }
  ],
  tables: [
    {
      caption: 'Modalpartikeln und ihre Wirkung',
      head: ['Partikel', 'Wirkung', 'Beispiel'],
      rows: [
        ['doch', 'Widerspruch / Ermutigung', 'Komm <b>doch</b> mit! / Das weißt du <b>doch</b>.'],
        ['ja', 'bekannt / überrascht', 'Du bist <b>ja</b> schon fertig!'],
        ['mal', 'locker, verkleinernd', 'Schau <b>mal</b> hier. / Komm <b>mal</b> her.'],
        ['eben / halt', 'Resignation', 'Das ist <b>eben</b> so.'],
        ['denn', 'Interesse in Fragen', 'Was machst du <b>denn</b>?'],
        ['eigentlich', 'Zweifel / übrigens', 'Wolltest du <b>eigentlich</b> mitkommen?'],
        ['wohl', 'Vermutung', 'Er ist <b>wohl</b> krank.']
      ]
    },
    {
      caption: 'Mit und ohne Partikel',
      head: ['neutral', 'mit Partikel', 'Wirkung'],
      rows: [
        ['Komm mit.', 'Komm <b>doch</b> mit!', 'freundliche Ermutigung'],
        ['Das ist so.', 'Das ist <b>eben</b> so.', 'resigniert'],
        ['Wie heißt du?', 'Wie heißt du <b>denn</b>?', 'echtes Interesse'],
        ['Ich habe keine Zeit.', 'Ich habe <b>leider</b> keine Zeit.', 'Bedauern']
      ]
    }
  ],
  examples: [
    { de: 'Komm doch mit – es wird bestimmt lustig!', en: 'Do come along – it\'ll be fun for sure!' },
    { de: 'Das ist halt so, da kann man nichts machen.', en: 'That\'s just how it is, nothing you can do.' },
    { de: 'Was hast du denn gestern gemacht?', en: 'So what did you do yesterday, then?' }
  ],
  mistakes: [
    { wrong: '<b>Doch</b> ich komme mit.', right: 'Ich komme <b>doch</b> mit.', why: 'Modalpartikeln stehen im <b>Mittelfeld</b>, nicht am Satzanfang.' },
    { wrong: 'Das ist <b>ja</b> so. (Resignation gemeint)', right: 'Das ist <b>eben</b> so.', why: '<i>eben/halt</i> drückt Resignation aus, <i>ja</i> drückt Bekanntheit aus.' },
    { wrong: 'Ich mag <b>doch</b> Kaffee. (Bedeutung: ich mag Kaffee)', right: 'Ich mag <b>eben</b> Kaffee. / Ich mag Kaffee.', why: '<i>doch</i> setzt einen Widerspruch voraus, nicht eine Vorliebe.' }
  ],
  exercises: [
    { type: 'choice', q: 'Komm ___ mit, es wird schön!', options: ['doch', 'denn', 'wohl'], answer: 0, why: 'Ermutigung → <b>doch</b>.' },
    { type: 'choice', q: 'Was machst du ___ am Wochenende? (Interesse)', options: ['doch', 'denn', 'eben'], answer: 1, why: 'In Fragen drückt <b>denn</b> Interesse aus.' },
    { type: 'fill', q: 'Das ist ___ so – da kann man nichts machen. (Resignation)', answer: ['eben', 'halt'], why: 'Resignation: <b>eben</b> oder <b>halt</b>.' },
    { type: 'choice', q: 'Du bist ___ schon fertig! (Überraschung)', options: ['ja', 'doch', 'mal'], answer: 0, why: 'Überraschung über Bekanntes → <b>ja</b>.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['doch', 'du', 'hast', 'Zeit', 'heute'], answer: ['du hast doch heute zeit', 'du hast doch heute zeit'], why: 'Partikel im Mittelfeld: du hast <b>doch</b> heute Zeit.' },
    { type: 'tf', q: 'Modalpartikeln tragen keine eigene lexikalische Bedeutung, sondern drücken Haltung aus.', answer: true, why: 'Richtig – sie verändern den Ton, nicht den Inhalt.' }
  ]
},

{
  id: 'b2-temporale-konnektoren',
  level: 'B2',
  title: 'temporale Nebensätze: als, wenn, während, bevor',
  deTitle: 'Temporale Nebensätze',
  tagline: 'als oder wenn? bevor, nachdem, während, bis – Zeitverhältnisse präzise ausdrücken.',
  sections: [
    { h: 'als oder wenn?', p: 'Das ist die klassische B2-Frage. <b>als</b> = <b>einmalige</b> Handlung in der Vergangenheit (<i><b>Als</b> ich Kind war, …</i>). <b>wenn</b> = <b>wiederholte</b> Handlungen (<i><b>Immer wenn</b> es regnete, …</i>) und alles in Gegenwart/Zukunft (<i><b>Wenn</b> ich Zeit habe, …</i>).' },
    { h: 'Gleichzeitigkeit: während / solange', p: '<b>während</b> = gleichzeitig, oft mit Gegensatz (<i>Während ich koche, liest er.</i>). <b>solange</b> = gleichzeitig, mit Bedingung/Dauer (<i>Solange du hier bist, bin ich ruhig.</i>).' },
    { h: 'Vorzeitigkeit: bevor / nachdem', p: '<b>bevor</b> + Präsens/Perfekt (Hauptsatz vorher): <i><b>Bevor</b> ich gehe, rufe ich an.</i> <b>nachdem</b> + Plusquamperfekt: <i><b>Nachdem</b> ich gegessen hatte, ging ich.</i>' },
    { h: 'Grenze: bis', p: '<b>bis</b> = bis zu einem Zeitpunkt: <i>Warte, <b>bis</b> ich komme.</i> Auch mit <i>bis</i> steht das Verb am Ende, weil es ein Nebensatz ist.' }
  ],
  tables: [
    {
      caption: 'als vs. wenn',
      head: ['Situation', 'Konjunktion', 'Beispiel'],
      rows: [
        ['einmalig, Vergangenheit', '<b>als</b>', '<b>Als</b> ich 18 wurde, zog ich aus.'],
        ['wiederholt, Vergangenheit', '<b>wenn</b>', '<b>Immer wenn</b> er kam, freuten wir uns.'],
        ['Gegenwart / Zukunft', '<b>wenn</b>', '<b>Wenn</b> du ankommst, ruf mich an.'],
        ['jedes Mal (Gegenwart)', '<b>wenn</b>', '<b>Wenn</b> ich müde bin, trinke ich Tee.']
      ]
    },
    {
      caption: 'Zeitverhältnisse',
      head: ['Verhältnis', 'Konjunktion', 'Zeitform'],
      rows: [
        ['vorher', '<b>bevor</b>', 'Hauptsatz: Präsens/Perfekt'],
        ['nachher', '<b>nachdem</b>', 'Nebensatz: Plusquamperfekt'],
        ['gleichzeitig', '<b>während / solange</b>', 'gleiche Zeitform'],
        ['bis zu einem Punkt', '<b>bis</b>', 'Präsens / Perfekt'],
        ['sobald (Punkt)', '<b>sobald</b>', 'Präsens / Perfekt']
      ]
    }
  ],
  examples: [
    { de: 'Als ich zum ersten Mal nach Berlin kam, war ich völlig überwältigt.', en: 'When I first came to Berlin, I was completely overwhelmed.' },
    { de: 'Immer wenn sie Kaffee trinkt, denkt sie an ihre Großmutter.', en: 'Whenever she drinks coffee, she thinks of her grandmother.' },
    { de: 'Bevor du gehst, räum bitte die Küche auf.', en: 'Before you leave, please tidy up the kitchen.' }
  ],
  mistakes: [
    { wrong: '<b>Wenn</b> ich ein Kind war, wohnten wir auf dem Land.', right: '<b>Als</b> ich ein Kind war, wohnten wir auf dem Land.', why: 'Einmaliger Zeitraum in der Vergangenheit → <b>als</b>.' },
    { wrong: 'Nachdem ich <b>gegessen habe</b>, ging ich schlafen.', right: 'Nachdem ich <b>gegessen hatte</b>, ging ich schlafen.', why: '<i>nachdem</i> + <b>Plusquamperfekt</b>.' },
    { wrong: 'Bevor ich <b>gehe</b>, ich <b>rufe</b> an.', right: 'Bevor ich <b>gehe</b>, <b>rufe ich</b> an.', why: 'Nebensatz vorne = Position 1 → Verb direkt danach.' }
  ],
  exercises: [
    { type: 'choice', q: '___ ich Kind war, spielte ich jeden Tag draußen.', options: ['Wenn', 'Als', 'Während'], answer: 1, why: 'Einmalige Vergangenheit → <b>Als</b>.' },
    { type: 'choice', q: '___ er mich anrief, freute ich mich jedes Mal.', options: ['Als', 'Immer wenn', 'Bevor'], answer: 1, why: 'Wiederholung → <b>immer wenn</b>.' },
    { type: 'fill', q: '___ ich ankomme, rufe ich dich an. (Zukunft)', answer: ['Wenn', 'Sobald'], why: 'Gegenwart/Zukunft → <b>wenn</b> (oder sobald).' },
    { type: 'choice', q: 'Nachdem sie die Prüfung ___ , feierte sie.', options: ['besteht', 'bestanden hatte', 'bestehen wird'], answer: 1, why: '<i>nachdem</i> + Plusquamperfekt.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['während', 'ich', 'kochte', 'er', 'las'], answer: ['während ich kochte las er', 'er las während ich kochte'], why: 'Gleichzeitigkeit mit <i>während</i>.' },
    { type: 'tf', q: 'Für einmalige Ereignisse in der Vergangenheit benutzt man „als“, nicht „wenn“.', answer: true, why: 'Richtig – das ist der Kern der als/wenn-Unterscheidung.' }
  ]
},

{
  id: 'b2-verben-praepositionen',
  level: 'B2',
  title: 'Verben mit Präpositionen und Präpositionalobjekt',
  deTitle: 'Verben mit festen Präpositionen',
  tagline: 'warten auf, sich freuen über, sich interessieren für – Fall und Präposition zusammen lernen.',
  sections: [
    { h: 'Das Problem', p: 'Viele deutsche Verben haben eine <b>feste Präposition</b> mit festem <b>Fall</b>: <i>warten <b>auf</b> + Akk.</i>, <i>helfen <b>bei</b> + Dat.</i>, <i>sich beschäftigen <b>mit</b> + Dat.</i>, <i>abhängen <b>von</b> + Dat.</i>. Die Präposition ist nicht frei wählbar und ändert die Bedeutung.' },
    { h: 'Bedeutungsunterschiede', p: '<i>sich freuen <b>auf</b></i> = sich auf die Zukunft freuen. <i>sich freuen <b>über</b></i> = sich über etwas Gegenwärtiges/Vergangenes freuen. <i>bestehen <b>aus</b></i> = die Teile. <i>bestehen <b>auf</b></i> = mit Nachdruck verlangen. <i>halten <b>von</b></i> = eine Meinung haben über.' },
    { h: 'Danach fragen: wo(r)- und da(r)-', p: 'Bei Sachen fragt man <b>wo(r)- + Präposition</b>: <i><b>Worauf</b> wartest du?</i> – <i><b>Auf</b> den Zug.</i> Bei Personen fragt man <b>Präposition + wen/wem</b>: <i><b>Auf wen</b> wartest du?</i> – <i><b>Auf</b> meine Schwester.</i>' },
    { h: 'Verbinden: da(r)-', p: '<i>Ich freue mich <b>darauf</b>. / Ich freue mich <b>darüber</b>. / Ich interessiere mich <b>dafür</b>.</i> Endet die Präposition mit Vokal, kommt <b>r</b> dazwischen: da<b>r</b>auf, da<b>r</b>über, da<b>r</b>in.' }
  ],
  tables: [
    {
      caption: 'Häufige Verb-Präposition-Kombinationen',
      head: ['Verb + Präposition', 'Fall', 'Beispiel'],
      rows: [
        ['warten auf', 'Akk.', 'Ich warte <b>auf</b> den Bus.'],
        ['sich freuen auf', 'Akk.', 'Ich freue mich <b>auf</b> den Urlaub.'],
        ['sich freuen über', 'Akk.', 'Ich freue mich <b>über</b> das Geschenk.'],
        ['sich interessieren für', 'Akk.', 'Er interessiert sich <b>für</b> Technik.'],
        ['sich beschäftigen mit', 'Dat.', 'Sie beschäftigt sich <b>mit</b> KI.'],
        ['abhängen von', 'Dat.', 'Das hängt <b>vom</b> Wetter <b>ab</b>.'],
        ['bestehen aus', 'Dat.', 'Der Kurs besteht <b>aus</b> 12 Lektionen.'],
        ['halten von', 'Dat.', 'Was hältst du <b>davon</b>?']
      ]
    },
    {
      caption: 'wo(r)- / da(r)-',
      head: ['Sache', 'Person'],
      rows: [
        ['<b>Worauf</b> wartest du? – Auf den Zug.', '<b>Auf wen</b> wartest du? – Auf Maria.'],
        ['<b>Woran</b> denkst du? – An den Urlaub.', '<b>An wen</b> denkst du? – An dich.'],
        ['<b>Womit</b> fährst du? – Mit dem Rad.', '<b>Mit wem</b> fährst du? – Mit Tom.']
      ]
    }
  ],
  examples: [
    { de: 'Ich freue mich schon sehr auf das Konzert.', en: 'I\'m already really looking forward to the concert.' },
    { de: 'Ob wir kommen, hängt vom Wetter ab.', en: 'Whether we come depends on the weather.' },
    { de: 'Woran denkst du gerade? – Ich denke an morgen.', en: 'What are you thinking about? – I\'m thinking about tomorrow.' }
  ],
  mistakes: [
    { wrong: 'Ich warte <b>für</b> den Bus.', right: 'Ich warte <b>auf</b> den Bus.', why: '<i>warten auf</i> + Akkusativ.' },
    { wrong: 'Ich freue mich <b>auf</b> das Geschenk. (Geschenk liegt schon hier)', right: 'Ich freue mich <b>über</b> das Geschenk.', why: 'Vergangenheit/Gegenwart → <i>über</i>; Zukunft → <i>auf</i>.' },
    { wrong: '<b>Wo</b> wartest du <b>auf</b>?', right: '<b>Worauf</b> wartest du?', why: 'Frage nach einer Sache: <b>wo(r)-</b> + Präposition.' }
  ],
  exercises: [
    { type: 'choice', q: 'Ich freue mich ___ den Sommer.', options: ['auf', 'über', 'für'], answer: 0, why: 'Zukunft → <b>auf</b> + Akkusativ.' },
    { type: 'choice', q: 'Das hängt ___ Wetter ab.', options: ['von dem', 'vom', 'aus dem'], answer: 1, why: '<i>abhängen von</i> + Dativ: von + dem = <b>vom</b>.' },
    { type: 'fill', q: '___ wartest du? – Auf den Zug.', answer: ['Worauf'], why: 'Frage nach einer Sache: <b>Worauf</b> (wo + r + auf).' },
    { type: 'choice', q: 'Er beschäftigt sich ___ Musik.', options: ['mit', 'mit der', 'für'], answer: 0, why: '<i>sich beschäftigen mit</i> + Dativ.' },
    { type: 'order', q: 'Bilde den Satz.', words: ['mich', 'ich', 'darauf', 'freue'], answer: ['ich freue mich darauf'], why: '<i>darauf</i> für eine Sache (auf + das).' },
    { type: 'tf', q: '„Worüber freust du dich?“ fragt nach einer Sache.', answer: true, why: 'Richtig – bei Personen: <i>Über wen freust du dich?</i>' }
  ]
}

];
