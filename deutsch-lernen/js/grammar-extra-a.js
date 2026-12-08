/* Zusatzübungen – Teil 1 (A1) und Teil 2 (A2)
   Wird in js/app.js an die bestehenden Themen angehängt. */

const GRAMMAR_EXTRA_A1 = [
  {
    topic: 'a1-verben-praesens',
    ex: [
      { type: 'tf', q: '„Ich arbeitest in Berlin.“ ist korrekt.', answer: false, why: 'Bei <i>ich</i> fällt die Endung weg: ich arbeit<b>e</b>. <i>arbeitest</i> gehört zu <i>du</i>.' },
      { type: 'choice', q: 'Anna und Tom ___ jeden Morgen um sechs auf.', options: ['steht', 'stehen', 'stehe'], answer: 1, why: 'Zwei Personen = 3. Person Plural → <b>-en</b>.' },
      { type: 'fill', q: 'Wir ___ (wohnen) seit drei Jahren in Hamburg.', answer: ['wohnen'], why: 'Bei <i>wir</i> steht immer die Endung <b>-en</b>, der Stamm bleibt gleich.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Der Lehrer', 'erklärt', 'die Grammatik', 'sehr geduldig'], answer: ['der lehrer erklärt die grammatik sehr geduldig'], why: 'Das konjugierte Verb steht im Aussagesatz an Position 2.' },
      { type: 'fill', q: '___ (reisen) du gern?', answer: ['reist'], why: 'Stamm <i>reis-</i> endet auf <b>-s</b> → bei <i>du</i> nur <b>-t</b>: du reis<b>t</b>.' },
      { type: 'tf', q: '„Ihr tanzt gut.“ ist grammatisch korrekt.', answer: true, why: 'Richtig – <i>ihr</i> bekommt die Endung <b>-t</b>.' }
    ]
  },
  {
    topic: 'a1-sein-haben',
    ex: [
      { type: 'fill', q: 'Ich ___ (sein) heute sehr müde.', answer: ['bin'], why: '<i>sein</i> ist unregelmäßig: ich <b>bin</b>, du bist, er ist.' },
      { type: 'choice', q: '___ ihr Hunger?', options: ['Habt', 'Haben', 'Hast'], answer: 0, why: 'Bei <i>ihr</i> heißt es <b>habt</b>.' },
      { type: 'tf', q: '„Wir sind Studenten.“ ist korrekt.', answer: true, why: 'Richtig – bei <i>wir</i> steht die Form <b>sind</b>.' },
      { type: 'fill', q: 'Er ___ (haben) einen Bruder und eine Schwester.', answer: ['hat'], why: '3. Person Singular von <i>haben</i> ist <b>hat</b> (b wird zu t).' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Meine Schwester', 'ist', 'Lehrerin', 'in Köln'], answer: ['meine schwester ist lehrerin in köln'], why: '<i>sein</i> verbindet Subjekt und Berufsbezeichnung – ohne Artikel: <i>ist Lehrerin</i>.' },
      { type: 'choice', q: 'Wo ___ du gewesen?', options: ['bist', 'warst', 'hast'], answer: 1, why: 'Vergangenheit von <i>sein</i>: ich war, du <b>warst</b>.' }
    ]
  },
  {
    topic: 'a1-artikel-nominativ',
    ex: [
      { type: 'choice', q: '___ Brot schmeckt frisch.', options: ['Der', 'Die', 'Das'], answer: 2, why: '<i>Brot</i> ist neutrum: <b>das</b> Brot.' },
      { type: 'choice', q: '___ Universität liegt im Zentrum.', options: ['Der', 'Die', 'Das'], answer: 1, why: 'Wörter auf <b>-tät</b> sind fast immer feminin: <b>die</b> Universität.' },
      { type: 'fill', q: '___ (der/die/das) Museum ist heute geschlossen.', answer: ['das'], why: '<i>Museum</i> endet auf <b>-um</b> → neutrum: <b>das</b> Museum.' },
      { type: 'tf', q: 'Alle Nomen mit der Endung „-ung“ sind feminin.', answer: true, why: 'Richtig – <i>die Wohnung, die Zeitung, die Rechnung</i>.' },
      { type: 'choice', q: '___ Apfel ist rot.', options: ['Der', 'Die', 'Das'], answer: 0, why: '<i>Apfel</i> ist maskulin: <b>der</b> Apfel.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Das Kind', 'spielt', 'im Garten'], answer: ['das kind spielt im garten'], why: '<i>Kind</i> ist neutrum → <b>das</b> Kind.' }
    ]
  },
  {
    topic: 'a1-akkusativ',
    ex: [
      { type: 'choice', q: 'Ich brauche ___ Kugelschreiber.', options: ['ein', 'einen', 'einem'], answer: 1, why: 'Maskulin im Akkusativ: <b>einen</b> Kugelschreiber.' },
      { type: 'fill', q: 'Wir besuchen ___ (die) Großmutter.', answer: ['die'], why: 'Feminin bleibt im Akkusativ unverändert: <b>die</b> Großmutter.' },
      { type: 'tf', q: 'Nach „für“ steht der Akkusativ.', answer: true, why: 'Richtig – <i>für, ohne, gegen, durch, um</i> verlangen den Akkusativ.' },
      { type: 'choice', q: 'Er kauft ___ Buch.', options: ['ein', 'einen', 'eines'], answer: 0, why: 'Neutrum im Akkusativ: <b>ein</b> Buch – Neutrum ändert sich nicht.' },
      { type: 'fill', q: 'Ich sehe ___ (der) Mann dort.', answer: ['den'], why: 'Maskulin im Akkusativ: <b>den</b> Mann.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Sie', 'trinkt', 'einen', 'Kaffee'], answer: ['sie trinkt einen kaffee'], why: '<i>Kaffee</i> ist maskulin, hier Objekt → Akkusativ <b>einen</b>.' }
    ]
  },
  {
    topic: 'a1-satzstellung',
    ex: [
      { type: 'choice', q: '___ , fahre ich mit dem Rad.', options: ['Morgen', 'Ich morgen', 'Morgen ich'], answer: 0, why: 'Steht eine Zeitangabe vorn, bleibt das Verb an Position 2, das Subjekt rückt nach.' },
      { type: 'order', q: 'Bilde einen Satz mit „heute“.', words: ['Heute', 'geht', 'er', 'früh', 'ins Bett'], answer: ['heute geht er früh ins bett'], why: 'Verb an Position 2 (<i>geht</i>), Subjekt folgt direkt danach.' },
      { type: 'fill', q: 'Am Wochenende ___ (gehen) wir oft wandern.', answer: ['gehen'], why: 'Verb bleibt an Position 2 – nur das Subjekt wechselt die Stelle.' },
      { type: 'tf', q: 'Im Hauptsatz steht das konjugierte Verb immer an Position 2.', answer: true, why: 'Richtig – das ist die Grundregel des deutschen Aussagesatzes.' },
      { type: 'choice', q: 'Welcher Satz ist richtig?', options: ['Ich kann heute nicht kommen.', 'Ich heute kann nicht kommen.', 'Heute ich kann nicht kommen.'], answer: 0, why: 'Verb an Position 2 – <i>kann</i> steht direkt nach dem Subjekt.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Wahrscheinlich', 'kommt', 'der Zug', 'zu spät'], answer: ['wahrscheinlich kommt der zug zu spät'], why: 'Auch ein Adverb am Satzanfang zählt als Position 1 – Verb bleibt Position 2.' }
    ]
  },
  {
    topic: 'a1-modalverben',
    ex: [
      { type: 'choice', q: 'Ich ___ heute länger arbeiten.', options: ['muss', 'müsse', 'musst'], answer: 0, why: 'Bei <i>ich</i> haben Modalverben keine Endung: ich <b>muss</b>.' },
      { type: 'fill', q: 'Du ___ (dürfen) hier nicht rauchen.', answer: ['darfst'], why: 'Bei <i>du</i> ändert sich der Stammvokal: du <b>darfst</b>.' },
      { type: 'tf', q: '„Ich will schlafen gehen.“ ist korrekt – das Infinitiv steht am Satzende.', answer: true, why: 'Richtig – das Modalverb steht auf Position 2, der Infinitiv am Ende.' },
      { type: 'choice', q: '___ ich das Fenster öffnen?', options: ['Darf', 'Dürfe', 'Darfst'], answer: 0, why: 'Bei <i>ich</i>: <b>darf</b>, ohne Endung.' },
      { type: 'fill', q: 'Wir ___ (können) dir leider nicht helfen.', answer: ['können'], why: 'Bei <i>wir</i> bleiben Modalverben regelmäßig: wir <b>können</b>.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Sie', 'muss', 'heute', 'früher', 'nach Hause gehen'], answer: ['sie muss heute früher nach hause gehen'], why: 'Modalverb Position 2, der Infinitiv <i>gehen</i> steht ganz am Ende.' }
    ]
  },
  {
    topic: 'a1-trennbare-verben',
    ex: [
      { type: 'choice', q: 'Ich ___ heute um sieben ___.', options: ['stehe … auf', 'aufstehe … —', 'stehe auf … —'], answer: 0, why: '<i>aufstehen</i> ist trennbar: <i>stehe</i> auf Position 2, <i>auf</i> am Ende.' },
      { type: 'fill', q: 'Er ___ (anrufen) seine Mutter jeden Abend an.', answer: ['ruft'], why: 'Der trennbare Teil steht schon am Satzende – auf Position 2 bleibt <b>ruft</b>.' },
      { type: 'tf', q: 'Die Vorsilbe „be-“ ist immer trennbar.', answer: false, why: 'Falsch – <i>be-, er-, ver-, ent-, ge-</i> sind <b>untrennbar</b>: ich besuche, ich verstehe.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Wir', 'fangen', 'jetzt', 'mit der Übung', 'an'], answer: ['wir fangen jetzt mit der übung an'], why: '<i>anfangen</i> wird getrennt: <i>fangen</i> … <i>an</i>.' },
      { type: 'choice', q: '___ du mich morgen ___?', options: ['Rufst … an', 'Anrufst … —', 'Rufst an … —'], answer: 0, why: 'Im Fragesatz steht das konjugierte Verb vorn: <b>Rufst</b> du mich morgen <b>an</b>?' },
      { type: 'fill', q: 'Sie ___ (einkaufen) samstags im Supermarkt ein.', answer: ['kauft'], why: '<i>einkaufen</i> trennt sich: <b>kauft</b> … <b>ein</b>.' }
    ]
  },
  {
    topic: 'a1-negation',
    ex: [
      { type: 'choice', q: 'Ich habe ___ Zeit.', options: ['nicht', 'kein', 'keine'], answer: 2, why: '<i>Zeit</i> ist feminin → <b>keine</b>.' },
      { type: 'fill', q: 'Das ist ___ (nein) mein Buch.', answer: ['nicht'], why: 'Hier wird kein Nomen mit Artikel verneint, sondern die Aussage → <b>nicht</b>.' },
      { type: 'tf', q: 'Nomen ohne Artikel werden mit „nicht“ verneint.', answer: false, why: 'Falsch – Nomen ohne Artikel verneint man mit <b>kein-</b>: <i>Ich habe kein Geld.</i>' },
      { type: 'choice', q: 'Ich verstehe das ___.', options: ['kein', 'nicht', 'keine'], answer: 1, why: 'Verben und Adjektive werden mit <b>nicht</b> verneint.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Er', 'hat', 'mir', 'nichts', 'gesagt'], answer: ['er hat mir nichts gesagt'], why: '<i>nichts</i> verneint ein unbestimmtes Objekt vollständig.' },
      { type: 'fill', q: 'Wir haben ___ (kein) Auto.', answer: ['kein'], why: '<i>Auto</i> ist neutrum → <b>kein</b> Auto.' }
    ]
  }
];

const GRAMMAR_EXTRA_A2 = [
  {
    topic: 'a2-perfekt',
    ex: [
      { type: 'choice', q: 'Ich ___ gestern einen Film ___.', options: ['habe … gesehen', 'bin … gesehen', 'habe … geseht'], answer: 0, why: '<i>sehen</i> bildet das Perfekt mit <b>haben</b>: habe gesehen.' },
      { type: 'fill', q: 'Wir ___ (fahren) nach Berlin gefahren.', answer: ['sind'], why: 'Bewegungsverben wie <i>fahren</i> bilden das Perfekt mit <b>sein</b>.' },
      { type: 'tf', q: 'Das Partizip II von „arbeiten“ heißt „gearbeitet“.', answer: true, why: 'Richtig – Stämme auf <b>-t</b> bekommen <b>-et</b>: gearbeit<b>et</b>.' },
      { type: 'choice', q: 'Sie ___ ihm gestern ___.', options: ['hat … geholfen', 'ist … geholfen', 'hat … geholft'], answer: 0, why: '<i>helfen</i> ist kein Bewegungsverb und braucht das Partizip <b>geholfen</b>.' },
      { type: 'fill', q: 'Er hat das Fenster ___ (öffnen).', answer: ['geöffnet'], why: 'Verben auf <b>-nen/-den</b> bekommen <b>-et</b>: geöffn<b>et</b>.' },
      { type: 'order', q: 'Bilde einen Satz im Perfekt.', words: ['Sie', 'hat', 'die Hausaufgaben', 'gemacht'], answer: ['sie hat die hausaufgaben gemacht'], why: 'Hilfsverb Position 2, Partizip II am Satzende.' }
    ]
  },
  {
    topic: 'a2-dativ',
    ex: [
      { type: 'choice', q: 'Ich helfe ___ Frau.', options: ['die', 'der', 'den'], answer: 1, why: '<i>helfen</i> verlangt den Dativ: <b>der</b> Frau.' },
      { type: 'fill', q: 'Das Buch gehört ___ (ich).', answer: ['mir'], why: '<i>gehören</i> + Dativ: <b>mir</b>.' },
      { type: 'tf', q: 'Nach „mit“ steht der Dativ.', answer: true, why: 'Richtig – <i>mit, nach, bei, von, zu, aus, seit</i> verlangen den Dativ.' },
      { type: 'choice', q: 'Ich gebe ___ Kind einen Apfel.', options: ['das', 'dem', 'den'], answer: 1, why: 'Neutrum im Dativ: <b>dem</b> Kind.' },
      { type: 'fill', q: 'Kannst du ___ (wir) bitte helfen?', answer: ['uns'], why: 'Dativ von <i>wir</i> ist <b>uns</b>.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Der Vater', 'schenkt', 'dem Sohn', 'ein Fahrrad'], answer: ['der vater schenkt dem sohn ein fahrrad'], why: 'Dativ (Person) vor Akkusativ (Sache): <b>dem Sohn</b> ein Fahrrad.' }
    ]
  },
  {
    topic: 'a2-praeteritum',
    ex: [
      { type: 'choice', q: 'Früher ___ ich in einem kleinen Dorf.', options: ['wohne', 'wohnte', 'gewohnt'], answer: 1, why: 'Präteritum von <i>wohnen</i>: wohn<b>te</b>' },
      { type: 'fill', q: 'Er ___ (gehen) gestern zu Fuß zur Arbeit.', answer: ['ging'], why: '<i>gehen</i> ist unregelmäßig: ging.' },
      { type: 'tf', q: '„Wollen“ hat im Präteritum die Form „wollte“.', answer: true, why: 'Richtig – Modalverben bilden das Präteritum ohne Umlaut: wollte, konnte, musste.' },
      { type: 'choice', q: 'Wir ___ keine Zeit mehr.', options: ['hatten', 'hatten gehabt', 'habten'], answer: 0, why: 'Präteritum von <i>haben</i>: ich hatte, wir <b>hatten</b>.' },
      { type: 'fill', q: 'Sie ___ (sein) sehr müde nach der Reise.', answer: ['war'], why: 'Präteritum von <i>sein</i>: ich war, sie war.' },
      { type: 'order', q: 'Bilde einen Satz im Präteritum.', words: ['Ich', 'las', 'gestern', 'einen langen Roman'], answer: ['ich las gestern einen langen roman'], why: '<i>lesen</i> → Präteritum <b>las</b>, ganz ohne Endung.' }
    ]
  },
  {
    topic: 'a2-nebensatz',
    ex: [
      { type: 'choice', q: 'Ich bleibe zu Hause, ___ ich krank bin.', options: ['weil', 'denn', 'deshalb'], answer: 0, why: '<i>weil</i> leitet einen Nebensatz ein – das Verb steht am Ende: <b>bin</b>.' },
      { type: 'fill', q: 'Ich weiß, dass er in Wien ___ (wohnen).', answer: ['wohnt'], why: 'Im Nebensatz steht das Verb in Endstellung: … <b>wohnt</b>.' },
      { type: 'tf', q: 'Nach „dass“ steht das Verb an zweiter Stelle.', answer: false, why: 'Falsch – nach <i>dass</i> steht das konjugierte Verb am <b>Ende</b>.' },
      { type: 'choice', q: 'Welcher Satz ist richtig?', options: ['Wenn es regnet, bleibe ich zu Hause.', 'Wenn es regnet, ich bleibe zu Hause.', 'Wenn es regnet, bleibe zu Hause ich.'], answer: 0, why: 'Der Nebensatz zählt als Position 1, danach folgt das Verb des Hauptsatzes.' },
      { type: 'fill', q: 'Sie fragt, ob wir morgen Zeit ___ (haben).', answer: ['haben'], why: 'Auch nach <i>ob</i> steht das Verb am Ende.' },
      { type: 'order', q: 'Bilde einen Nebensatz.', words: ['Ich', 'glaube', 'dass', 'du', 'recht hast'], answer: ['ich glaube dass du recht hast'], why: 'Verb des Hauptsatzes Position 2, im Nebensatz <i>hast</i> am Ende.' }
    ]
  },
  {
    topic: 'a2-komparativ',
    ex: [
      { type: 'choice', q: 'Mein Bruder ist ___ als ich.', options: ['größer', 'großer', 'am größten'], answer: 0, why: 'Komparativ mit Umlaut und <b>-er</b>: <b>größer</b> als …' },
      { type: 'fill', q: 'Das ist der ___ (gut) Film des Jahres.', answer: ['beste'], why: 'Superlativ von <i>gut</i> ist unregelmäßig: gut – besser – am <b>besten</b>.' },
      { type: 'tf', q: '„gern – lieber – am liebsten“ ist korrekt.', answer: true, why: 'Richtig – <i>gern</i> wird unregelmäßig gesteigert.' },
      { type: 'choice', q: 'Im Sommer ist es hier ___ als im Winter.', options: ['wärmer', 'warm', 'am wärmsten'], answer: 0, why: 'Vergleich mit <i>als</i> → Komparativ <b>wärmer</b>.' },
      { type: 'fill', q: 'Sie läuft ___ (schnell) als ihre Schwester.', answer: ['schneller'], why: 'Einsilbige Adjektive bilden den Komparativ mit <b>-er</b>.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Der Zug', 'ist', 'bequemer', 'als der Bus'], answer: ['der zug ist bequemer als der bus'], why: 'Komparativ + <i>als</i> für den Vergleich.' }
    ]
  },
  {
    topic: 'a2-praepositionen',
    ex: [
      { type: 'choice', q: 'Ich fahre ___ dem Bus zur Arbeit.', options: ['mit', 'in', 'auf'], answer: 0, why: 'Verkehrsmittel mit <b>mit</b> + Dativ: mit dem Bus.' },
      { type: 'fill', q: 'Das Buch liegt ___ (auf) dem Tisch.', answer: ['auf'], why: '<i>auf</i> + Dativ bei einer Lage (Wo?).' },
      { type: 'tf', q: '„in“ kann sowohl Dativ als auch Akkusativ verlangen.', answer: true, why: 'Richtig – <i>Wo?</i> → Dativ, <i>Wohin?</i> → Akkusativ.' },
      { type: 'choice', q: 'Wir gehen ___ Kino.', options: ['ins', 'im', 'in der'], answer: 0, why: 'Richtung (Wohin?) → Akkusativ: <b>ins</b> Kino.' },
      { type: 'fill', q: 'Sie wohnt ___ (in) der Schweiz.', answer: ['in'], why: 'Lage (Wo?) → <b>in</b> + Dativ: in der Schweiz.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Die Katze', 'sitzt', 'auf dem Sofa'], answer: ['die katze sitzt auf dem sofa'], why: '<i>auf</i> + Dativ bei einer Position.' }
    ]
  },
  {
    topic: 'a2-reflexive',
    ex: [
      { type: 'choice', q: 'Ich freue ___ auf den Urlaub.', options: ['mich', 'mir', 'sich'], answer: 0, why: '<i>sich freuen</i> ist reflexiv mit Akkusativ: ich freue <b>mich</b>.' },
      { type: 'fill', q: 'Er interessiert ___ für Musik.', answer: ['sich'], why: '3. Person: er interessiert <b>sich</b>.' },
      { type: 'tf', q: '„Ich wasche mir die Hände.“ ist korrekt.', answer: true, why: 'Richtig – Körperteil im Akkusativ, Person im Dativ: <b>mir</b> die Hände.' },
      { type: 'choice', q: 'Wir treffen ___ um acht.', options: ['uns', 'sich', 'mich'], answer: 0, why: 'Reflexivpronomen zu <i>wir</i> ist <b>uns</b>.' },
      { type: 'fill', q: 'Beeil ___ bitte, der Bus kommt!', answer: ['dich'], why: 'Imperativ zu <i>du</i>: Beeil <b>dich</b>!' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Sie', 'erinnert', 'sich', 'an ihren ersten Tag'], answer: ['sie erinnert sich an ihren ersten tag'], why: '<i>sich erinnern an</i> + Akkusativ.' }
    ]
  }
];
