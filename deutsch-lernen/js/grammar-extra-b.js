/* Zusatzübungen – Teil 3 (B1) und Teil 4 (B2) */

const GRAMMAR_EXTRA_B1 = [
  {
    topic: 'b1-zeiten',
    ex: [
      { type: 'choice', q: 'Als ich ankam, ___ er schon gegessen.', options: ['hat', 'hatte', 'war'], answer: 1, why: 'Plusquamperfekt für die Vorvergangenheit: <b>hatte</b> … gegessen.' },
      { type: 'fill', q: 'Nachdem sie ___ (studieren), begann sie zu arbeiten.', answer: ['studiert hatte'], why: 'Nach <i>nachdem</i> steht das Plusquamperfekt: studiert hatte.' },
      { type: 'tf', q: 'In gesprochener Sprache verwendet man häufiger das Perfekt als das Präteritum.', answer: true, why: 'Richtig – außer bei <i>sein, haben</i> und Modalverben.' },
      { type: 'choice', q: 'Ich ___ das Buch gestern in zwei Stunden.', options: ['las', 'habe gelesen', 'hatte gelesen'], answer: 0, why: 'Für eine abgeschlossene Handlung in der Vergangenheit mit Zeitdauer steht oft das Präteritum.' },
      { type: 'fill', q: 'Bevor er kam, ___ wir schon ___ (aufräumen).', answer: ['hatten aufgeräumt'], why: 'Vorzeitigkeit → Plusquamperfekt: hatten aufgeräumt.' },
      { type: 'order', q: 'Bilde einen Satz im Plusquamperfekt.', words: ['Sie', 'hatte', 'den Brief', 'schon', 'geschrieben'], answer: ['sie hatte den brief schon geschrieben'], why: 'Hilfsverb <i>hatte</i> Position 2, Partizip am Ende.' }
    ]
  },
  {
    topic: 'b1-passiv',
    ex: [
      { type: 'choice', q: 'Das Haus ___ 1990 gebaut.', options: ['wurde', 'wurden', 'ward'], answer: 0, why: 'Passiv Präteritum, Singular: <b>wurde</b> gebaut.' },
      { type: 'fill', q: 'Der Brief ___ (werden) morgen geschickt.', answer: ['wird'], why: 'Passiv Präsens, 3. Person Singular: <b>wird</b> geschickt.' },
      { type: 'tf', q: 'Im Passiv steht das Partizip II am Satzende.', answer: true, why: 'Richtig – <i>wird … geschickt</i>.' },
      { type: 'choice', q: 'Hier ___ nicht geraucht.', options: ['wird', 'werden', 'ist'], answer: 0, why: 'Subjektloses Passiv steht im Singular: <b>wird</b> nicht geraucht.' },
      { type: 'fill', q: 'Das Problem ___ (werden) bereits gelöst.', answer: ['wurde'], why: 'Abgeschlossene Handlung in der Vergangenheit → <b>wurde</b> gelöst.' },
      { type: 'order', q: 'Bilde einen Passivsatz.', words: ['Die Ergebnisse', 'werden', 'morgen', 'veröffentlicht'], answer: ['die ergebnisse werden morgen veröffentlicht'], why: 'Passiv Präsens: <i>werden</i> + Partizip II am Ende.' }
    ]
  },
  {
    topic: 'b1-relativsatz',
    ex: [
      { type: 'choice', q: 'Die Frau, ___ ich gestern getroffen habe, ist meine Chefin.', options: ['die', 'der', 'den'], answer: 0, why: 'Bezugswort feminin, Akkusativ → <b>die</b>.' },
      { type: 'fill', q: 'Das ist der Kollege, ___ (der) mir geholfen hat.', answer: ['der'], why: 'Maskulin, Subjekt im Relativsatz → <b>der</b>.' },
      { type: 'tf', q: 'Im Relativsatz steht das konjugierte Verb am Ende.', answer: true, why: 'Richtig – Relativsätze sind Nebensätze.' },
      { type: 'choice', q: 'Das Buch, ___ ich lese, ist spannend.', options: ['das', 'dem', 'den'], answer: 0, why: 'Neutrum, Akkusativ → <b>das</b>.' },
      { type: 'fill', q: 'Der Ort, ___ (wo) wir uns kennengelernt haben, liegt am See.', answer: ['wo'], why: 'Für Orte kann <i>wo</i> statt <i>in dem</i> stehen.' },
      { type: 'order', q: 'Bilde einen Relativsatz.', words: ['Das ist der Mann,', 'der', 'neben mir', 'wohnt'], answer: ['das ist der mann, der neben mir wohnt'], why: 'Relativpronomen vorn, Verb am Ende.' }
    ]
  },
  {
    topic: 'b1-konjunktiv2',
    ex: [
      { type: 'choice', q: 'Wenn ich Zeit ___, würde ich mitkommen.', options: ['hätte', 'habe', 'hatte'], answer: 0, why: 'Irrealer Wunsch → Konjunktiv II: <b>hätte</b>.' },
      { type: 'fill', q: 'Ich ___ (werden) gern nach Island fliegen.', answer: ['würde'], why: 'Ersatzform mit <b>würde</b> für die meisten Verben.' },
      { type: 'tf', q: '„Könnten Sie mir helfen?“ ist eine höfliche Bitte.', answer: true, why: 'Richtig – Konjunktiv II dient der Höflichkeit.' },
      { type: 'choice', q: '___ du mir bitte das Salz geben?', options: ['Würdest', 'Wirst', 'Würde'], answer: 0, why: 'Bei <i>du</i>: <b>würdest</b>.' },
      { type: 'fill', q: 'An deiner Stelle ___ (gehen) ich zum Arzt.', answer: ['würde'], why: 'Ratschlag mit irrealem Bezug → <b>würde</b> gehen.' },
      { type: 'order', q: 'Bilde einen höflichen Satz.', words: ['Ich', 'hätte', 'eine', 'Frage'], answer: ['ich hätte eine frage'], why: '<i>Ich hätte eine Frage</i> ist eine höfliche Einleitung mit Konjunktiv II.' }
    ]
  },
  {
    topic: 'b1-adjektivdeklination',
    ex: [
      { type: 'choice', q: 'Ich habe ein ___ Auto.', options: ['neues', 'neue', 'neuen'], answer: 0, why: 'Neutrum mit <i>ein</i> im Akkusativ → <b>-es</b>: ein neues Auto.' },
      { type: 'fill', q: 'Der ___ (alt) Mann sitzt auf der Bank.', answer: ['alte'], why: 'Maskulin Nominativ mit bestimmtem Artikel → <b>-e</b>.' },
      { type: 'tf', q: 'Nach „mit“ steht die Adjektivendung immer auf „-em“ oder „-er“.', answer: false, why: 'Falsch – im Dativ ist es <b>-en</b>: mit dem alten Auto, mit der alten Frau.' },
      { type: 'choice', q: 'Wir suchen eine ___ Wohnung.', options: ['günstige', 'günstigen', 'günstiger'], answer: 0, why: 'Feminin Akkusativ nach <i>eine</i> → <b>-e</b>' },
      { type: 'fill', q: 'Ich trinke gern ___ (kalt) Milch.', answer: ['kalte'], why: 'Feminin Akkusativ ohne Artikel → Endung <b>-e</b>' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Er', 'trägt', 'einen', 'schwarzen', 'Mantel'], answer: ['er trägt einen schwarzen mantel'], why: 'Maskulin Akkusativ nach <i>einen</i> → <b>-en</b>' }
    ]
  }
];

const GRAMMAR_EXTRA_B2 = [
  {
    topic: 'b2-konnektoren',
    ex: [
      { type: 'choice', q: 'Es regnete, ___ gingen wir spazieren.', options: ['trotzdem', 'deshalb', 'deswegen'], answer: 0, why: 'Gegensatz → <b>trotzdem</b>.' },
      { type: 'fill', q: '___ (obwohl) es regnete, gingen wir spazieren.', answer: ['obwohl'], why: '<i>obwohl</i> leitet einen konzessiven Nebensatz ein.' },
      { type: 'tf', q: 'Nach „deshalb“ folgt das Verb direkt.', answer: true, why: 'Richtig – <i>deshalb</i> ist ein Adverb, das Verb bleibt an Position 2.' },
      { type: 'choice', q: 'Er kam zu spät, ___ er den Bus verpasst hatte.', options: ['weil', 'obwohl', 'trotzdem'], answer: 0, why: 'Grund → <b>weil</b> + Verb am Ende.' },
      { type: 'fill', q: 'Sie lernt viel, ___ (damit) sie die Prüfung besteht.', answer: ['damit'], why: '<i>damit</i> drückt ein Ziel aus.' },
      { type: 'order', q: 'Bilde einen Satz mit „jedoch“.', words: ['Das Wetter', 'war', 'schlecht,', 'jedoch', 'blieben wir'], answer: ['das wetter war schlecht, jedoch blieben wir'], why: '<i>jedoch</i> als Adverb steht auf Position 1 im zweiten Hauptsatz.' }
    ]
  },
  {
    topic: 'b2-nominalisierung',
    ex: [
      { type: 'choice', q: 'Die ___ des Antrags dauert drei Wochen.', options: ['Bearbeitung', 'Bearbeiten', 'Bearbeitet'], answer: 0, why: 'Verb → Nomen auf <b>-ung</b>: die Bearbeitung.' },
      { type: 'fill', q: 'Nach ___ (prüfen) der Daten wurde der Bericht erstellt.', answer: ['Prüfung'], why: 'Nominalstil: nach <b>Prüfung</b> der Daten.' },
      { type: 'tf', q: 'Nominalstil macht Texte kürzer und oft schwerer lesbar.', answer: true, why: 'Richtig – Verdichtung erhöht die Informationsdichte, senkt aber die Lesbarkeit.' },
      { type: 'choice', q: '___ der Kosten ist noch nicht geklärt.', options: ['Die Finanzierung', 'Das Finanzieren', 'Der Finanzier'], answer: 0, why: 'Übliches Nomen: <b>die Finanzierung</b>.' },
      { type: 'fill', q: 'Die ___ (ankommen) des Zuges wurde angekündigt.', answer: ['Ankunft'], why: '<i>ankommen</i> → <b>Ankunft</b> (ohne Suffix, aber nominalisiert).' },
      { type: 'order', q: 'Bilde einen Satz im Nominalstil.', words: ['Die', 'Verbesserung', 'der', 'Bedingungen', 'ist nötig'], answer: ['die verbesserung der bedingungen ist nötig'], why: 'Nomen + Genitivattribut statt Nebensatz.' }
    ]
  },
  {
    topic: 'b2-konjunktiv1',
    ex: [
      { type: 'choice', q: 'Er sagte, er ___ keine Zeit.', options: ['habe', 'hat', 'hätte'], answer: 0, why: 'Indirekte Rede mit Konjunktiv I: er <b>habe</b>.' },
      { type: 'fill', q: 'Sie erklärte, sie ___ (sein) krank.', answer: ['sei'], why: 'Konjunktiv I von <i>sein</i>: <b>sei</b>.' },
      { type: 'tf', q: 'Der Konjunktiv I wird vor allem in der indirekten Rede verwendet.', answer: true, why: 'Richtig – typisch für Nachrichten und Berichte.' },
      { type: 'choice', q: 'Laut Bericht ___ die Zahl der Besucher gestiegen.', options: ['sei', 'ist', 'wäre'], answer: 0, why: 'Wiedergabe einer fremden Aussage → <b>sei</b>.' },
      { type: 'fill', q: 'Der Minister betonte, die Reform ___ (kommen) zu spät.', answer: ['komme'], why: 'Konjunktiv I: er <b>komme</b>.' },
      { type: 'order', q: 'Bilde einen Satz in indirekter Rede.', words: ['Er', 'sagte,', 'er', 'werde', 'morgen kommen'], answer: ['er sagte, er werde morgen kommen'], why: 'Konjunktiv I von <i>werden</i> für Zukunft: <b>werde</b>.' }
    ]
  },
  {
    topic: 'b2-partizipial',
    ex: [
      { type: 'choice', q: 'Die ___ Kollegen diskutierten weiter.', options: ['ankommenden', 'ankommende', 'ankommend'], answer: 0, why: 'Partizip I als Adjektiv mit Endung im Nominativ Plural: <b>-en</b>' },
      { type: 'fill', q: 'Das ___ (reparieren) Fahrrad steht im Hof.', answer: ['reparierte'], why: 'Partizip II als Adjektiv: das <b>reparierte</b> Fahrrad.' },
      { type: 'tf', q: 'Partizipialkonstruktionen sind typisch für den schriftlichen Stil.', answer: true, why: 'Richtig – sie verdichten Nebensätze zu Attributen.' },
      { type: 'choice', q: 'Ein ___ Problem löste die Krise aus.', options: ['unerwartet aufgetretenes', 'unerwartet aufgetreten', 'unerwartete aufgetreten'], answer: 0, why: 'Partizip II + Endung nach <i>ein</i>: <b>-es</b>' },
      { type: 'fill', q: 'Die ___ (steigen) Preise ärgern die Kunden.', answer: ['steigenden'], why: 'Partizip I mit Endung: die <b>steigenden</b> Preise.' },
      { type: 'order', q: 'Bilde einen Satz mit Partizipialattribut.', words: ['Der', 'gut', 'vorbereitete', 'Vortrag', 'beeindruckte alle'], answer: ['der gut vorbereitete vortrag beeindruckte alle'], why: 'Partizip II + Adjektivendung attributiv vor dem Nomen.' }
    ]
  },
  {
    topic: 'b2-konstruktionen-mit-es',
    ex: [
      { type: 'choice', q: '___ handelt sich um ein Missverständnis.', options: ['Es', 'Das', 'Er'], answer: 0, why: 'Feste Wendung: <b>Es</b> handelt sich um …' },
      { type: 'fill', q: '___ geht darum, eine Lösung zu finden.', answer: ['es'], why: '<i>es geht um</i> = es dreht sich um.' },
      { type: 'tf', q: 'In „Es wird viel gearbeitet.“ ist „es“ ein Platzhalter ohne echte Bedeutung.', answer: true, why: 'Richtig – das ist ein subjektloses Passiv mit Platzhalter-<i>es</i>.' },
      { type: 'choice', q: 'Er ___ großen Wert auf Pünktlichkeit.', options: ['legt', 'macht', 'gibt'], answer: 0, why: 'Funktionsverbgefüge: <b>Wert legen auf</b>.' },
      { type: 'fill', q: 'Wir müssen eine Entscheidung ___ (treffen).', answer: ['treffen'], why: 'Feste Kollokation: eine Entscheidung <b>treffen</b>.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Es', 'ist', 'mir', 'wichtig,', 'dass du kommst'], answer: ['es ist mir wichtig, dass du kommst'], why: '<i>es</i> als Platzhalter für den folgenden Nebensatz.' }
    ]
  },
  {
    topic: 'b2-konjunktiv2-vergangenheit',
    ex: [
      { type: 'choice', q: 'Wenn ich das gewusst ___, wäre ich gekommen.', options: ['hätte', 'würde', 'hätte gehabt'], answer: 0, why: 'Irrealer Vergleich der Vergangenheit: <b>hätte</b> gewusst.' },
      { type: 'fill', q: 'Ich ___ (sein) gern mitgekommen.', answer: ['wäre'], why: 'Konjunktiv II Vergangenheit mit <i>sein</i>: <b>wäre</b> mitgekommen.' },
      { type: 'tf', q: '„Wenn ich reicher wäre, würde ich ein Haus kaufen.“ beschreibt die Gegenwart.', answer: true, why: 'Richtig – <i>wäre / würde</i> + Infinitiv beschreibt einen irrealen Gegenwartsbezug.' },
      { type: 'choice', q: 'Fast ___ ich den Zug verpasst.', options: ['hätte', 'würde', 'habe'], answer: 0, why: '<i>Fast hätte ich …</i> als Beinahe-Ereignis.' },
      { type: 'fill', q: 'Sie ___ (fahren) lieber nach Italien gefahren.', answer: ['wäre'], why: 'Bewegungsverb → <b>wäre</b> gefahren.' },
      { type: 'order', q: 'Bilde einen irrealen Satz.', words: ['Ich', 'hätte', 'das', 'anders', 'gemacht'], answer: ['ich hätte das anders gemacht'], why: 'Konjunktiv II der Vergangenheit: hätte + Partizip II.' }
    ]
  },
  {
    topic: 'b2-passiv-ersatz',
    ex: [
      { type: 'choice', q: 'Das Problem lässt ___ schnell lösen.', options: ['sich', 'es', 'ihn'], answer: 0, why: '<i>sich lassen</i> + Infinitiv steht für „kann gelöst werden“.' },
      { type: 'fill', q: 'Das Buch ist gut ___ (lesen).', answer: ['zu lesen'], why: '<i>sein + zu + Infinitiv</i> = Passiversatz: ist zu lesen.' },
      { type: 'tf', q: '„Der Text lässt sich leicht verstehen.“ bedeutet „Der Text kann leicht verstanden werden.“', answer: true, why: 'Richtig – <i>sich lassen</i> ist ein Passiversatz.' },
      { type: 'choice', q: 'Diese Aufgabe ist leicht ___ lösen.', options: ['zu', 'zum', 'um'], answer: 0, why: '<i>sein + zu</i> + Infinitiv.' },
      { type: 'fill', q: 'Hier ___ (lassen) es sich gut arbeiten.', answer: ['lässt'], why: '<i>es lässt sich gut arbeiten</i> – Passiversatz mit <b>lässt</b>.' },
      { type: 'order', q: 'Bilde einen Passiversatz.', words: ['Die', 'Frage', 'ist', 'noch', 'zu klären'], answer: ['die frage ist noch zu klären'], why: '<i>ist zu klären</i> = muss geklärt werden.' }
    ]
  },
  {
    topic: 'b2-adverbien-partikeln',
    ex: [
      { type: 'choice', q: 'Komm ___ her, ich zeige dir etwas!', options: ['mal', 'ja', 'eben'], answer: 0, why: '<i>mal</i> macht die Aufforderung lockerer.' },
      { type: 'fill', q: 'Das ist ___ (doch) klar, oder?', answer: ['doch'], why: '<i>doch</i> drückt hier Bestätigung aus.' },
      { type: 'tf', q: 'Modalpartikeln verändern die Bedeutung eines Satzes stark.', answer: false, why: 'Falsch – sie verändern den <b>Ton</b>, nicht den propositionalen Inhalt.' },
      { type: 'choice', q: 'Du bist ___ schon wieder zu spät.', options: ['ja', 'mal', 'halt'], answer: 0, why: '<i>ja</i> unterstreicht hier den bekannten Sachverhalt.' },
      { type: 'fill', q: 'Das kann ___ (eben) passieren.', answer: ['eben'], why: '<i>eben</i> drückt Resignation/Akzeptanz aus.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Das', 'ist', 'halt', 'so'], answer: ['das ist halt so'], why: '<i>halt</i> im Mittelfeld, oft in süddeutscher Umgangssprache.' }
    ]
  },
  {
    topic: 'b2-temporale-konnektoren',
    ex: [
      { type: 'choice', q: '___ ich klein war, wohnten wir am Meer.', options: ['Als', 'Wenn', 'Wann'], answer: 0, why: '<i>als</i> für ein einmaliges Ereignis in der Vergangenheit.' },
      { type: 'fill', q: '___ (während) ich koche, deckt er den Tisch.', answer: ['Während'], why: '<i>während</i> für gleichzeitige Handlungen.' },
      { type: 'tf', q: '„Wenn“ steht für wiederholte Ereignisse, „als“ für ein einmaliges.', answer: true, why: 'Richtig – <i>jedes Mal, wenn</i> vs. <i>damals, als</i>.' },
      { type: 'choice', q: '___ ich fertig bin, rufe ich dich an.', options: ['Sobald', 'Solange', 'Seitdem'], answer: 0, why: '<i>sobald</i> = unmittelbar nachdem.' },
      { type: 'fill', q: '___ (seit) er in Berlin lebt, fährt er Fahrrad.', answer: ['Seit'], why: '<i>seit</i> + Dativ für einen Zeitraum ab einem Punkt.' },
      { type: 'order', q: 'Bilde einen temporalen Nebensatz.', words: ['Bevor', 'du', 'gehst,', 'sag', 'mir Bescheid'], answer: ['bevor du gehst, sag mir bescheid'], why: 'Nebensatz mit Verb am Ende, danach der Hauptsatz.' }
    ]
  },
  {
    topic: 'b2-verben-praepositionen',
    ex: [
      { type: 'choice', q: 'Ich warte ___ den Bus.', options: ['auf', 'für', 'an'], answer: 0, why: '<i>warten auf</i> + Akkusativ.' },
      { type: 'fill', q: 'Sie freut sich ___ (über) das Geschenk.', answer: ['über'], why: '<i>sich freuen über</i> + Akkusativ bei einem Ereignis.' },
      { type: 'tf', q: 'Nach „sich interessieren“ folgt „für“ + Akkusativ.', answer: true, why: 'Richtig – <i>sich interessieren für etwas</i>.' },
      { type: 'choice', q: 'Er denkt oft ___ seine Kindheit.', options: ['an', 'über', 'von'], answer: 0, why: '<i>denken an</i> + Akkusativ.' },
      { type: 'fill', q: 'Wir müssen ___ (mit) dem Regen rechnen.', answer: ['mit'], why: '<i>rechnen mit</i> + Dativ.' },
      { type: 'order', q: 'Bilde einen Satz.', words: ['Ich', 'zweifle', 'an', 'seiner', 'Aussage'], answer: ['ich zweifle an seiner aussage'], why: '<i>zweifeln an</i> + Dativ.' }
    ]
  }
];
