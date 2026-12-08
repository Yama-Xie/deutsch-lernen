/* ============================================================
   Wortschatz – Wortbeziehungen
   Drei Bereiche:
     SYN       – Synonyme (gleiche Bedeutung, anderer Klang)
     ANT       – Antonyme (Gegenteil)
     FAM       – Wortfamilie: gleicher Wortstamm, anderes Präfix
   Jeder Eintrag:
     id, level (A1|A2|B1|B2), words[...], core, gloss (DE-Erklärung),
     contrast (der feine Unterschied), examples[{de,en}]
   Präfixe werden im Feld `split` als [Präfix, Stamm] markiert,
   damit die Oberfläche sie farbig trennen kann.
   ============================================================ */

const SYNONYMS = [
/* ---------------------------- A1 ---------------------------- */
{
  id: 'sy-hallo',
  level: 'A1',
  title: 'hallo · guten Tag · hi',
  core: 'Begrüßung',
  words: [
    { de: 'Hallo', note: 'neutral, fast immer passend', level: 'A1' },
    { de: 'Guten Tag', note: 'etwas formeller, vor allem tagsüber und im Beruf', level: 'A1' },
    { de: 'Hi', note: 'sehr locker, unter Freunden', level: 'A2' }
  ],
  gloss: 'Alle drei Wörter begrüßen jemanden. Sie unterscheiden sich nicht in der Bedeutung, sondern nur im Ton: <b>Hallo</b> passt fast überall, <b>Guten Tag</b> klingt höflicher und ist im Geschäft die sichere Wahl, <b>Hi</b> ist nur unter Freunden üblich.',
  contrast: 'Bei Vorgesetzten oder fremden Personen im Büro lieber „Guten Tag“ statt „Hi“.',
  examples: [
    { de: 'Hallo Frau Weber, wie geht es Ihnen?', en: 'Hello Ms Weber, how are you?' },
    { de: 'Guten Tag, ich habe einen Termin um zehn Uhr.', en: 'Good day, I have an appointment at ten.' },
    { de: 'Hi Ben, lange nicht gesehen!', en: 'Hi Ben, long time no see!' }
  ]
},
{
  id: 'sy-gross',
  level: 'A1',
  title: 'groß · riesig · gewaltig',
  core: 'Ausdehnung nach oben oder Größe allgemein',
  words: [
    { de: 'groß', note: 'neutral, das Standardwort', level: 'A1' },
    { de: 'riesig', note: 'sehr groß, umgangssprachlich', level: 'A2' },
    { de: 'gewaltig', note: 'mächtig groß, oft mit Respekt oder Druck', level: 'B2' }
  ],
  gloss: 'Alle drei beschreiben etwas, das viel Raum einnimmt. <b>groß</b> ist die neutrale Grundform. <b>riesig</b> übertreibt ein wenig und wird viel im Alltag benutzt. <b>gewaltig</b> ist Schriftsprache und beschreibt etwas, das auch Eindruck macht oder Druck ausübt.',
  contrast: '„Ein riesiges Problem“ sagt man im Gespräch, „ein gewaltiges Problem“ klingt nach Zeitungsartikel.',
  examples: [
    { de: 'Das Zimmer ist groß, aber sehr hell.', en: 'The room is big but very bright.' },
    { de: 'Der Stau war riesig – zwei Stunden!', en: 'The traffic jam was huge – two hours!' },
    { de: 'Der Sturm richtete gewaltige Schäden an.', en: 'The storm caused enormous damage.' }
  ]
},
{
  id: 'sy-schoen',
  level: 'A1',
  title: 'schön · hübsch · wunderschön',
  core: 'positives Aussehen',
  words: [
    { de: 'schön', note: 'neutral und sehr breit verwendbar', level: 'A1' },
    { de: 'hübsch', note: 'vor allem für Menschen und kleine Dinge', level: 'A1' },
    { de: 'wunderschön', note: 'starke Steigerung, fast schon schwärmend', level: 'A2' }
  ],
  gloss: 'Alle drei loben das Aussehen. <b>schön</b> funktioniert für alles: eine Stadt, ein Tag, ein Kleid. <b>hübsch</b> sagt man vor allem zu Menschen und zu kleinen Dingen, ein hübsches Gesicht, ein hübsches Café. <b>wunderschön</b> ist die stärkste Form.',
  contrast: 'Ein „hübsches Haus“ ist klein und nett, ein „schönes Haus“ kann auch groß und beeindruckend sein.',
  examples: [
    { de: 'Was für ein schöner Tag!', en: 'What a beautiful day!' },
    { de: 'Sie hat ein hübsches Lächeln.', en: 'She has a pretty smile.' },
    { de: 'Der See am Abend ist wunderschön.', en: 'The lake in the evening is wonderfully beautiful.' }
  ]
},
{
  id: 'sy-reden-sprechen',
  level: 'A1',
  title: 'sprechen · reden · sich unterhalten',
  core: 'mündliche Kommunikation',
  words: [
    { de: 'sprechen', note: 'neutral, auch für Sprachen und Vorträge', level: 'A1' },
    { de: 'reden', note: 'lockerer, betont das Gespräch zwischen Menschen', level: 'A1' },
    { de: 'sich unterhalten', note: 'betont das gemeinsame Gespräch, gehobener', level: 'A2' }
  ],
  gloss: 'Alle drei meinen, dass Menschen mit Worten kommunizieren. <b>sprechen</b> ist das neutralste Wort und heißt auch „eine Sprache beherrschen“. <b>reden</b> klingt alltäglicher und bedeutet meist ein Gespräch miteinander. <b>sich unterhalten</b> betont, dass beide Seiten beteiligt sind.',
  contrast: '„Ich spreche Deutsch“ – aber nicht „Ich rede Deutsch“. Für Sprachen nur <b>sprechen</b>.',
  examples: [
    { de: 'Sprechen Sie Englisch?', en: 'Do you speak English?' },
    { de: 'Wir müssen über den Plan reden.', en: 'We have to talk about the plan.' },
    { de: 'Wir haben uns lange unterhalten.', en: 'We talked for a long time.' }
  ]
},
{
  id: 'sy-anfangen',
  level: 'A1',
  title: 'anfangen · beginnen · starten',
  core: 'den ersten Schritt machen',
  words: [
    { de: 'anfangen', note: 'umgangssprachlich, sehr häufig', level: 'A1' },
    { de: 'beginnen', note: 'gehobener, oft schriftlich', level: 'A2' },
    { de: 'starten', note: 'betont den konkreten Start, auch bei Projekten', level: 'A2' }
  ],
  gloss: 'Alle drei bedeuten, dass etwas seinen Anfang nimmt. <b>anfangen</b> ist das Wort des Alltags. <b>beginnen</b> ist die feinere, schriftliche Variante. <b>starten</b> stammt aus dem Englischen und passt gut zu Projekten, Kursen und Fahrzeugen.',
  contrast: 'Der Film „beginnt“ um acht, das Meeting „startet“ um acht – beides richtig, aber unterschiedlicher Klang.',
  examples: [
    { de: 'Wann fangen wir an?', en: 'When do we start?' },
    { de: 'Der Kurs beginnt am Montag.', en: 'The course begins on Monday.' },
    { de: 'Das Projekt startet im Januar.', en: 'The project starts in January.' }
  ]
},
{
  id: 'sy-sofort',
  level: 'A2',
  title: 'sofort · gleich · im Moment',
  core: 'sehr bald, ohne Wartezeit',
  words: [
    { de: 'sofort', note: 'ohne jede Verzögerung', level: 'A2' },
    { de: 'gleich', note: 'in wenigen Minuten, etwas weicher', level: 'A1' },
    { de: 'im Moment', note: 'jetzt gerade, nicht später', level: 'A2' }
  ],
  gloss: 'Alle drei drücken Nähe in der Zeit aus. <b>sofort</b> ist am strengsten: keine Sekunde warten. <b>gleich</b> lässt ein paar Minuten Spielraum und klingt freundlicher. <b>im Moment</b> meint den jetzigen Zeitpunkt, nicht die Zukunft.',
  contrast: '„Ich komme sofort“ ist ein Versprechen, „ich komme gleich“ ist eine realistischere Zusage.',
  examples: [
    { de: 'Ruf bitte sofort den Arzt!', en: 'Call the doctor immediately!' },
    { de: 'Ich komme gleich, ich ziehe mich nur um.', en: 'I’ll be right there, I’m just changing.' },
    { de: 'Im Moment kann ich nicht sprechen.', en: 'I can’t talk at the moment.' }
  ]
},
{
  id: 'sy-wichtig',
  level: 'A2',
  title: 'wichtig · bedeutend · wesentlich',
  core: 'von großer Bedeutung',
  words: [
    { de: 'wichtig', note: 'Alltagswort, für alles verwendbar', level: 'A1' },
    { de: 'bedeutend', note: 'betont den Rang, oft für Personen und Werke', level: 'B1' },
    { de: 'wesentlich', note: 'betont das Entscheidende an einer Sache', level: 'B2' }
  ],
  gloss: 'Alle drei sagen, dass etwas Gewicht hat. <b>wichtig</b> ist universell und wird am häufigsten gebraucht. <b>bedeutend</b> beschreibt meist Personen, Werke oder Ereignisse von Rang. <b>wesentlich</b> zielt auf den Kern einer Sache, auf das, was wirklich zählt.',
  contrast: '„Ein wichtiger Termin“ ist ein Termin, der nicht ausfallen darf. „Ein wesentlicher Punkt“ ist der Punkt, ohne den die Sache nicht funktioniert.',
  examples: [
    { de: 'Das ist ein wichtiger Termin für mich.', en: 'That is an important appointment for me.' },
    { de: 'Sie ist eine bedeutende Wissenschaftlerin.', en: 'She is a significant scientist.' },
    { de: 'Der wesentliche Unterschied liegt im Preis.', en: 'The essential difference lies in the price.' }
  ]
},

/* ---------------------------- B1 ---------------------------- */
{
  id: 'sy-anschauen',
  level: 'A2',
  title: 'anschauen · ansehen · betrachten',
  core: 'bewusst hinschauen',
  words: [
    { de: 'anschauen', note: 'umgangssprachlich, sehr häufig', level: 'A2' },
    { de: 'ansehen', note: 'neutral, oft für Filme und Ausstellungen', level: 'A2' },
    { de: 'betrachten', note: 'ruhig und genau, gehoben', level: 'B1' }
  ],
  gloss: 'Alle drei bedeuten, dass man den Blick bewusst auf etwas richtet. <b>anschauen</b> und <b>ansehen</b> sind fast gleich, <b>anschauen</b> ist gesprochener. <b>betrachten</b> heißt, dass man länger und aufmerksam hinsieht, oft mit Interesse.',
  contrast: 'Ein Bild „anschauen“ dauert Sekunden, ein Bild „betrachten“ heißt, man bleibt davor stehen.',
  examples: [
    { de: 'Schau mal, was ich gefunden habe!', en: 'Look what I found!' },
    { de: 'Wir sehen uns heute Abend einen Film an.', en: 'We’re watching a film tonight.' },
    { de: 'Sie betrachtete das Foto lange.', en: 'She looked at the photo for a long time.' }
  ]
},
{
  id: 'sy-bescheid',
  level: 'B1',
  title: 'mitteilen · informieren · Bescheid geben',
  core: 'Informationen weitergeben',
  words: [
    { de: 'mitteilen', note: 'formell, oft schriftlich', level: 'B1' },
    { de: 'informieren', note: 'neutral, sachlich', level: 'B1' },
    { de: 'Bescheid geben', note: 'umgangssprachlich, kurze Rückmeldung', level: 'B1' }
  ],
  gloss: 'Alle drei bedeuten, dass jemand eine Information erhält. <b>mitteilen</b> ist die förmlichste Form und steht oft in Briefen und E-Mails. <b>informieren</b> ist sachlich und neutral. <b>Bescheid geben</b> ist typisch gesprochen und meint eine kurze Rückmeldung, keine lange Erklärung.',
  contrast: 'Im Bewerbungsschreiben „teile ich Ihnen mit“, im Chat „ich gebe dir Bescheid“.',
  examples: [
    { de: 'Wir teilen Ihnen das Ergebnis schriftlich mit.', en: 'We will inform you of the result in writing.' },
    { de: 'Bitte informieren Sie die Kollegen.', en: 'Please inform the colleagues.' },
    { de: 'Ich gebe dir morgen Bescheid.', en: 'I’ll let you know tomorrow.' }
  ]
},
{
  id: 'sy-problem',
  level: 'B1',
  title: 'Problem · Schwierigkeit · Hindernis',
  core: 'etwas, das im Weg steht',
  words: [
    { de: 'Problem', note: 'neutral und universell', level: 'A2' },
    { de: 'Schwierigkeit', note: 'betont den Aufwand, meist überwindbar', level: 'B1' },
    { de: 'Hindernis', note: 'betont das Blockierende, räumlich oder bildlich', level: 'B1' }
  ],
  gloss: 'Alle drei bezeichnen etwas, das den Fortgang stört. <b>Problem</b> ist der Oberbegriff. <b>Schwierigkeit</b> klingt milder und meint meist etwas, das man mit Mühe lösen kann. <b>Hindernis</b> stellt sich in den Weg und muss erst beseitigt werden.',
  contrast: 'In Bewerbungen lieber „Herausforderung“ oder „Schwierigkeit“ schreiben als „Problem“.',
  examples: [
    { de: 'Wir haben ein Problem mit dem Server.', en: 'We have a problem with the server.' },
    { de: 'Es gibt noch technische Schwierigkeiten.', en: 'There are still technical difficulties.' },
    { de: 'Die Sprache war das größte Hindernis.', en: 'The language was the biggest obstacle.' }
  ]
},
{
  id: 'sy-meinen',
  level: 'B1',
  title: 'meinen · denken · der Meinung sein',
  core: 'eine eigene Ansicht haben',
  words: [
    { de: 'meinen', note: 'kurz und direkt, oft im Gespräch', level: 'A2' },
    { de: 'denken', note: 'betont den inneren Vorgang', level: 'A1' },
    { de: 'der Meinung sein', note: 'formell, mit klarer Position', level: 'B1' }
  ],
  gloss: '<b>meinen</b> sagt man, wenn man seine Ansicht äußert, oft mit „Ich meine, dass …“. <b>denken</b> beschreibt eher, was im Kopf vorgeht, und kann auch „vermuten“ heißen. <b>der Meinung sein</b> ist die gehobene, bestimmte Form und passt in Diskussionen.',
  contrast: '„Ich denke, er kommt“ = Vermutung. „Ich meine, er sollte kommen“ = Forderung.',
  examples: [
    { de: 'Ich meine, wir sollten noch warten.', en: 'I think we should wait a bit longer.' },
    { de: 'Ich denke, das ist eine gute Idee.', en: 'I think that’s a good idea.' },
    { de: 'Ich bin der Meinung, dass wir mehr Zeit brauchen.', en: 'I am of the opinion that we need more time.' }
  ]
},
{
  id: 'sy-bekommen',
  level: 'A2',
  title: 'bekommen · erhalten · kriegen',
  core: 'etwas in den Besitz übertragen bekommen',
  words: [
    { de: 'bekommen', note: 'neutral, das Standardwort', level: 'A1' },
    { de: 'erhalten', note: 'formell, oft für Briefe und Preise', level: 'B1' },
    { de: 'kriegen', note: 'umgangssprachlich, nur gesprochen', level: 'A2' }
  ],
  gloss: 'Alle drei bedeuten, dass jemand etwas empfängt. <b>bekommen</b> ist neutral und passt immer. <b>erhalten</b> ist die Schriftform und steht in Briefen, Urkunden und Nachrichten. <b>kriegen</b> ist gesprochen und locker, im Geschäftsbrief nie.',
  contrast: '„Ich habe Ihr Schreiben erhalten“ (formell) – „Ich hab deine Mail gekriegt“ (privat).',
  examples: [
    { de: 'Ich habe deine Nachricht bekommen.', en: 'I got your message.' },
    { de: 'Sie erhalten eine Bestätigung per E-Mail.', en: 'You will receive a confirmation by email.' },
    { de: 'Wo hast du das Buch her? – Hab ich geschenkt gekriegt.', en: 'Where did you get the book? – I got it as a gift.' }
  ]
},
{
  id: 'sy-erreichen',
  level: 'B1',
  title: 'erreichen · schaffen · verwirklichen',
  core: 'ein Ziel umsetzen',
  words: [
    { de: 'erreichen', note: 'neutral, für Ziele und Personen', level: 'B1' },
    { de: 'schaffen', note: 'betont die Anstrengung, umgangssprachlich', level: 'B1' },
    { de: 'verwirklichen', note: 'betont den Plan, der Realität wird', level: 'B2' }
  ],
  gloss: 'Alle drei bedeuten, dass aus einem Ziel Wirklichkeit wird. <b>erreichen</b> ist neutral und auch für Kontakte üblich, „jemanden telefonisch erreichen“. <b>schaffen</b> betont, dass es Mühe gekostet hat. <b>verwirklichen</b> meint meist einen Plan oder Traum, der Gestalt annimmt.',
  contrast: '„Ich habe ihn nicht erreicht“ heißt: er war nicht am Telefon. Nicht: ich habe das Ziel verfehlt.',
  examples: [
    { de: 'Wir haben unser Ziel erreicht.', en: 'We reached our goal.' },
    { de: 'Das schaffe ich nicht bis morgen.', en: 'I won’t manage that by tomorrow.' },
    { de: 'Er hat seinen Traum verwirklicht.', en: 'He realised his dream.' }
  ]
},
{
  id: 'sy-verstehen',
  level: 'A2',
  title: 'verstehen · begreifen · nachvollziehen',
  core: 'Sinn erfassen',
  words: [
    { de: 'verstehen', note: 'neutral, für Sprache und Inhalt', level: 'A1' },
    { de: 'begreifen', note: 'betont das plötzliche Klarwerden', level: 'B1' },
    { de: 'nachvollziehen', note: 'betont das Mitdenken, oft bei Entscheidungen', level: 'B2' }
  ],
  gloss: 'Alle drei beschreiben, dass jemand den Sinn erfasst. <b>verstehen</b> ist der Oberbegriff und gilt auch für Sprache. <b>begreifen</b> betont den Moment, in dem etwas klar wird, und hat etwas Körperliches. <b>nachvollziehen</b> heißt, dass man die Gründe eines anderen gedanklich mitgeht.',
  contrast: '„Ich verstehe die Entscheidung nicht, aber ich kann sie nachvollziehen“ – Verständnis ohne Zustimmung.',
  examples: [
    { de: 'Ich verstehe die Frage nicht.', en: 'I don’t understand the question.' },
    { de: 'Jetzt habe ich es begriffen!', en: 'Now I’ve got it!' },
    { de: 'Ich kann deine Reaktion nachvollziehen.', en: 'I can understand your reaction.' }
  ]
},
{
  id: 'sy-teuer',
  level: 'A2',
  title: 'teuer · kostspielig · preisintensiv',
  core: 'viel Geld verlangend',
  words: [
    { de: 'teuer', note: 'neutral und universell', level: 'A1' },
    { de: 'kostspielig', note: 'gehoben, oft für Projekte und Verfahren', level: 'B2' },
    { de: 'hochpreisig', note: 'sachlich, betont das Marktsegment', level: 'B2' }
  ],
  gloss: 'Alle drei sagen, dass etwas viel kostet. <b>teuer</b> ist das Alltagswort. <b>kostspielig</b> steht in Berichten und meint meist einen Vorgang, nicht einen Gegenstand. <b>hochpreisig</b> ist betont sachlich und beschreibt Waren, die im oberen Preissegment liegen.',
  contrast: 'Ein Auto kann teuer sein; ein Verfahren ist kostspielig; ein Produkt ist hochpreisig.',
  examples: [
    { de: 'Das Restaurant ist mir zu teuer.', en: 'The restaurant is too expensive for me.' },
    { de: 'Die Sanierung war sehr kostspielig.', en: 'The renovation was very costly.' },
    { de: 'Die Marke positioniert sich hochpreisig.', en: 'The brand is positioned in the high-price segment.' }
  ]
},

/* ---------------------------- B2 ---------------------------- */
{
  id: 'sy-zweifel',
  level: 'B1',
  title: 'bezweifeln · bezweifeln · in Frage stellen',
  core: 'Unsicherheit über die Richtigkeit ausdrücken',
  words: [
    { de: 'bezweifeln', note: 'sachlich, oft mit „dass“-Satz', level: 'B1' },
    { de: 'anzweifeln', note: 'betont den Zweifel an einer Autorität oder Tatsache', level: 'B2' },
    { de: 'in Frage stellen', note: 'stärker, oft öffentlich und grundsätzlich', level: 'B2' }
  ],
  gloss: '<b>bezweifeln</b> heißt, dass man eine Aussage für nicht sicher hält, ohne sie direkt anzugreifen. <b>anzweifeln</b> richtet sich oft gegen eine Person oder Kompetenz. <b>in Frage stellen</b> ist am stärksten und kann bedeuten, dass die ganze Grundlage infrage steht.',
  contrast: '„Ich bezweifle, dass es klappt“ = höflicher Zweifel. „Ich stelle das Vorgehen in Frage“ = grundsätzliche Kritik.',
  examples: [
    { de: 'Ich bezweifle, dass wir das schaffen.', en: 'I doubt that we’ll manage.' },
    { de: 'Seine Kompetenz wurde öffentlich angezweifelt.', en: 'His competence was publicly questioned.' },
    { de: 'Die Studie stellt die bisherige Annahme in Frage.', en: 'The study challenges the previous assumption.' }
  ]
},
{
  id: 'sy-nachdenken',
  level: 'B1',
  title: 'nachdenken · überlegen · reflektieren',
  core: 'im Kopf abwägen',
  words: [
    { de: 'nachdenken', note: 'mit „über“, tiefere Überlegung', level: 'A2' },
    { de: 'überlegen', note: 'mit Akkusativ, eher praktische Entscheidung', level: 'A2' },
    { de: 'reflektieren', note: 'gehoben, betont das kritische Zurückschauen', level: 'B2' }
  ],
  gloss: 'Alle drei meinen geistige Arbeit. <b>nachdenken</b> braucht „über“ und meint oft ein längeres inneres Suchen. <b>überlegen</b> steht direkt mit einem Objekt oder Satz und deutet auf eine Entscheidung hin. <b>reflektieren</b> ist bildungssprachlich und meint kritisches Bewusstmachen.',
  contrast: '„Ich überlege, ob ich komme“ = Entscheidung. „Ich denke über die Frage nach“ = Verständnisarbeit.',
  examples: [
    { de: 'Ich habe lange über deinen Vorschlag nachgedacht.', en: 'I thought about your suggestion for a long time.' },
    { de: 'Wir überlegen, ob wir umziehen.', en: 'We’re considering whether to move.' },
    { de: 'Er reflektiert offen seine eigenen Fehler.', en: 'He openly reflects on his own mistakes.' }
  ]
},
{
  id: 'sy-ansicht',
  level: 'B2',
  title: 'Ansicht · Auffassung · Standpunkt',
  core: 'die eigene Position zu einer Frage',
  words: [
    { de: 'Ansicht', note: 'neutral, oft „meiner Ansicht nach“', level: 'B1' },
    { de: 'Auffassung', note: 'betont das Überzeugtsein, gehoben', level: 'B2' },
    { de: 'Standpunkt', note: 'betont die Perspektive im Streitgespräch', level: 'B2' }
  ],
  gloss: 'Alle drei bezeichnen, was jemand für richtig hält. <b>Ansicht</b> ist am neutralsten und häufig in Floskeln. <b>Auffassung</b> klingt fester, fast wie eine Überzeugung. <b>Standpunkt</b> betont die Stelle, von der aus jemand argumentiert, besonders in der Diskussion.',
  contrast: '„Meiner Auffassung nach“ wirkt schriftlich und bestimmt; „meinem Standpunkt nach“ gibt es nicht.',
  examples: [
    { de: 'Meiner Ansicht nach ist die Regel sinnvoll.', en: 'In my view the rule makes sense.' },
    { de: 'Ich teile Ihre Auffassung nicht.', en: 'I do not share your understanding of this.' },
    { de: 'Wir müssen die Standpunkte beider Seiten hören.', en: 'We must hear the positions of both sides.' }
  ]
},
{
  id: 'sy-beeinflussen',
  level: 'B2',
  title: 'beeinflussen · bestimmen · prägen',
  core: 'auf etwas einwirken',
  words: [
    { de: 'beeinflussen', note: 'neutral, jede Art von Einwirkung', level: 'B1' },
    { de: 'bestimmen', note: 'stärker, oft für Entscheidungen und Regeln', level: 'B2' },
    { de: 'prägen', note: 'betont die dauerhafte Spur', level: 'B2' }
  ],
  gloss: 'Alle drei beschreiben, dass etwas auf etwas anderes einwirkt. <b>beeinflussen</b> ist der allgemeinste Begriff. <b>bestimmen</b> heißt, dass jemand oder etwas die Richtung festlegt. <b>prägen</b> betont, dass eine bleibende Spur entsteht, wie bei einem Stempel.',
  contrast: 'Das Wetter „beeinflusst“ die Stimmung, ein Vater „prägt“ sein Kind, der Vorstand „bestimmt“ die Strategie.',
  examples: [
    { de: 'Werbung beeinflusst unsere Entscheidungen.', en: 'Advertising influences our decisions.' },
    { de: 'Der Preis bestimmt, was wir kaufen können.', en: 'The price determines what we can buy.' },
    { de: 'Diese Jahre haben ihn stark geprägt.', en: 'Those years shaped him deeply.' }
  ]
},
{
  id: 'sy-wahrnehmen',
  level: 'B1',
  title: 'wahrnehmen · bemerken · erkennen',
  core: 'etwas mit den Sinnen oder dem Verstand erfassen',
  words: [
    { de: 'wahrnehmen', note: 'gehoben, betont die sinnliche Aufnahme', level: 'B1' },
    { de: 'bemerken', note: 'betont die plötzliche Aufmerksamkeit', level: 'A2' },
    { de: 'erkennen', note: 'betont das Verstehen beim Sehen oder Hören', level: 'B1' }
  ],
  gloss: '<b>wahrnehmen</b> ist bewusst und ruhig, man nimmt etwas mit den Sinnen auf. <b>bemerken</b> ist oft kurz und unerwartet, etwas fällt auf. <b>erkennen</b> fügt das Verstehen hinzu, man identifiziert oder durchschaut etwas.',
  contrast: 'Man „bemerkt“ ein Geräusch, „erkennt“ eine Melodie und „nimmt“ die Stimmung im Raum „wahr“.',
  examples: [
    { de: 'Ich habe die Veränderung sofort wahrgenommen.', en: 'I perceived the change immediately.' },
    { de: 'Hast du den Fehler bemerkt?', en: 'Did you notice the mistake?' },
    { de: 'Ich habe ihn auf dem Foto sofort erkannt.', en: 'I recognised him in the photo immediately.' }
  ]
},
{
  id: 'sy-gewinnen',
  level: 'B1',
  title: 'gewinnen · erlangen · dazugewinnen',
  core: 'etwas Positives hinzubekommen',
  words: [
    { de: 'gewinnen', note: 'für Spiele, Preise und Vertrauen', level: 'A2' },
    { de: 'erlangen', note: 'gehoben, für Rechte, Sicherheit, Wissen', level: 'B2' },
    { de: 'dazugewinnen', note: 'betont den Zuwachs zu Bestehendem', level: 'B1' }
  ],
  gloss: '<b>gewinnen</b> ist das Alltagswort für Wettbewerb und Zugewinn. <b>erlangen</b> ist Schriftsprache und meist mit abstrakten Dingen verbunden: Gültigkeit, Klarheit, Anerkennung. <b>dazugewinnen</b> betont, dass etwas zu dem hinzukommt, was schon da ist.',
  contrast: 'Man „gewinnt“ ein Spiel, „erlangt“ Gültigkeit und „gewinnt“ im Büro „dazu“ an Erfahrung.',
  examples: [
    { de: 'Wir haben das Spiel gewonnen.', en: 'We won the game.' },
    { de: 'Der Vertrag erlangt erst morgen Gültigkeit.', en: 'The contract only becomes valid tomorrow.' },
    { de: 'Sie hat an Sicherheit dazugewonnen.', en: 'She has gained in confidence.' }
  ]
},
{
  id: 'sy-ploetzlich',
  level: 'B1',
  title: 'plötzlich · allmählich · unerwartet',
  core: 'Zeitverlauf von Veränderungen',
  words: [
    { de: 'plötzlich', note: 'in einem Moment, ohne Vorwarnung', level: 'A2' },
    { de: 'allmählich', note: 'in kleinen Schritten über die Zeit', level: 'B1' },
    { de: 'unerwartet', note: 'betont, dass niemand damit gerechnet hat', level: 'B1' }
  ],
  gloss: 'Die drei Wörter beschreiben, wie schnell etwas geschieht. <b>plötzlich</b> ist der Gegensatz zu <b>allmählich</b>: einmal sofort, einmal in kleinen Schritten. <b>unerwartet</b> sagt nichts über das Tempo, sondern über die Überraschung.',
  contrast: 'Ein <b>plötzlicher</b> Regen fällt in einer Minute. Ein <b>unerwarteter</b> Besuch steht auch dann vor der Tür, wenn er langsam die Treppe heraufkommt.',
  examples: [
    { de: 'Plötzlich ging das Licht aus.', en: 'Suddenly the light went out.' },
    { de: 'Es wird allmählich wärmer.', en: 'It’s gradually getting warmer.' },
    { de: 'Der Besuch kam völlig unerwartet.', en: 'The visit came completely unexpectedly.' }
  ]
},
{
  id: 'sy-beispielsweise',
  level: 'B1',
  title: 'zum Beispiel · etwa · wie',
  core: 'eine Auswahl nennen',
  words: [
    { de: 'zum Beispiel', note: 'offen, kann am Satzanfang stehen', level: 'A1' },
    { de: 'etwa', note: 'kompakt, steht mitten im Satz', level: 'A2' },
    { de: 'wie', note: 'oft für konkrete Beispiele nach einem Komma', level: 'A2' }
  ],
  gloss: 'Alle drei leiten ein Beispiel ein. <b>zum Beispiel</b> (auch „z. B.“) ist am flexibelsten. <b>etwa</b> ist kurz und schriftlich beliebt. <b>wie</b> verbindet das Beispiel eng mit dem Begriff danach: „Obst wie Äpfel und Birnen“.',
  contrast: 'Nach „etwa“ folgt kein Komma; „zum Beispiel“ darf einen Satz beginnen.',
  examples: [
    { de: 'Ich mag Südfrüchte, zum Beispiel Mangos.', en: 'I like tropical fruit, for example mangoes.' },
    { de: 'Sagen Sie drei Farben, etwa Rot, Blau, Grün.', en: 'Say three colours, such as red, blue, green.' },
    { de: 'Ich trinke gern Kräutertees wie Pfefferminze.', en: 'I like herbal teas like peppermint.' }
  ]
},
{
  id: 'sy-offen',
  level: 'B1',
  title: 'offen · ehrlich · aufrichtig',
  core: 'ohne Verstellung sprechen',
  words: [
    { de: 'offen', note: 'betont das freie Mitteilen ohne Geheimnis', level: 'B1' },
    { de: 'ehrlich', note: 'betont die Wahrheit, oft mit „gegenüber“', level: 'A2' },
    { de: 'aufrichtig', note: 'gehoben, betont die Innenseite', level: 'B2' }
  ],
  gloss: 'Alle drei beschreiben Menschen, die nichts verbergen. <b>offen</b> betont, dass jemand etwas mitteilt und nicht zurückhält. <b>ehrlich</b> betont, dass jemand die Wahrheit sagt. <b>aufrichtig</b> ist die wärmste Form und meint eine echte innere Haltung.',
  contrast: 'Ein „ehrlicher Fehler“ ist kein Verbrechen; ein „aufrichtiges Gespräch“ ist tief; ein „offenes Wort“ ist direkt.',
  examples: [
    { de: 'Sei bitte offen, wenn du etwas ändern willst.', en: 'Please be open if you want to change something.' },
    { de: 'Danke für die ehrliche Antwort.', en: 'Thank you for the honest answer.' },
    { de: 'Er hat sich aufrichtig entschuldigt.', en: 'He apologised sincerely.' }
  ]
},
{
  id: 'sy-gelingen',
  level: 'B2',
  title: 'gelingen · klappen · schaffen',
  core: 'erfolgreich zustande bringen',
  words: [
    { de: 'gelingen', note: 'mit Dativ, betont das glückliche Ergebnis', level: 'B2' },
    { de: 'klappen', note: 'umgangssprachlich, betont das Funktionieren', level: 'A2' },
    { de: 'schaffen', note: 'betont die Anstrengung', level: 'B1' }
  ],
  gloss: 'Alle drei bedeuten Erfolg. <b>gelingen</b> verlangt den Dativ, „es gelingt mir“, und betont, dass das Ergebnis gut geworden ist. <b>klappen</b> ist locker und meint, dass etwas reibungslos funktioniert. <b>schaffen</b> betont, dass man ein Hindernis überwindet.',
  contrast: '„Der Kuchen ist mir gelungen“ lobt das Ergebnis. „Der Termin hat geklappt“ lobt die Abwicklung.',
  examples: [
    { de: 'Der Kuchen ist ihr wunderbar gelungen.', en: 'The cake turned out wonderfully for her.' },
    { de: 'Hat es mit den Tickets geklappt?', en: 'Did it work out with the tickets?' },
    { de: 'Wir haben es gerade noch geschafft.', en: 'We managed it just in time.' }
  ]
},
{
  id: 'sy-waehrend',
  level: 'B2',
  title: 'während · solange · bis',
  core: 'zeitliche Dauer und Grenze',
  words: [
    { de: 'während', note: 'gleichzeitig, direkt einschränkend', level: 'B1' },
    { de: 'solange', note: 'Bedingung, die andauert', level: 'B1' },
    { de: 'bis', note: 'Endpunkt, nicht Dauer der Gleichzeitigkeit', level: 'A1' }
  ],
  gloss: '<b>während</b> verbindet zwei Dinge, die gleichzeitig passieren. <b>solange</b> verbindet zusätzlich eine Bedingung: der erste Teil gilt nur, wenn der zweite andauert. <b>bis</b> nennt nur den Endpunkt und sagt nichts über die Zeit davor.',
  contrast: '„Während ich koche, hörst du Musik.“ „Solange ich koche, räumst du danach auf.“',
  examples: [
    { de: 'Während sie kochte, hörte er Musik.', en: 'While she was cooking, he listened to music.' },
    { de: 'Solange es regnet, bleiben wir drinnen.', en: 'As long as it rains, we’ll stay inside.' },
    { de: 'Warte, bis ich zurückkomme.', en: 'Wait until I come back.' }
  ]
},
{
  id: 'sy-verursachen',
  level: 'B2',
  title: 'verursachen · auslösen · hervorrufen',
  core: 'Ursache eines Geschehens sein',
  words: [
    { de: 'verursachen', note: 'betont die Ursache und die Kosten', level: 'B2' },
    { de: 'auslösen', note: 'betont den ersten Impuls, oft plötzlich', level: 'B2' },
    { de: 'hervorrufen', note: 'betont die Wirkung bei Menschen', level: 'B2' }
  ],
  gloss: '<b>verursachen</b> sagt, wer oder was der Grund für etwas ist, oft mit Blick auf Schäden und Kosten. <b>auslösen</b> betont den Moment des Starts, etwa bei Reaktionen, Alarmen oder Diskussionen. <b>hervorrufen</b> zielt auf die Wirkung, besonders bei Reaktionen von Menschen.',
  contrast: 'Ein Fehler „verursacht“ Kosten, ein Zwischenfall „löst“ einen Alarm „aus“, eine Nachricht „ruft“ Freude „hervor“.',
  examples: [
    { de: 'Der Unfall verursachte einen Schaden von 10.000 Euro.', en: 'The accident caused damage of 10,000 euros.' },
    { de: 'Die Nachricht löste heftige Diskussionen aus.', en: 'The news triggered heated discussions.' },
    { de: 'Sein Auftritt rief Begeisterung hervor.', en: 'His performance sparked enthusiasm.' }
  ]
},
/* ---------------------------- nachgetragen A1/A2/B2 ---------------------------- */
{
  id: 'sy-gucken-sehen',
  level: 'A1',
  title: 'gucken · schauen · sehen',
  core: 'wahrnehmen mit den Augen',
  words: [
    { de: 'sehen', note: 'neutral, ohne Absicht', level: 'A1' },
    { de: 'schauen', note: 'gezielt hinsehen, süddeutsch sehr üblich', level: 'A1' },
    { de: 'gucken', note: 'umgangssprachlich, Norddeutschland', level: 'A1' }
  ],
  gloss: '<b>sehen</b> ist der neutrale Fall: etwas gerät ins Auge, ob man will oder nicht. <b>schauen</b> und <b>gucken</b> bedeuten beide „bewusst hinsehen“ – <b>schauen</b> ist im Süden Standard, <b>gucken</b> im Norden. Im Alltag sind sie austauschbar.',
  contrast: 'In der Schriftsprache schreibt man eher <b>sehen</b> oder <b>schauen</b>; <b>gucken</b> bleibt mündlich.',
  examples: [
    { de: 'Siehst du das Schild dort?', en: 'Do you see the sign over there?' },
    { de: 'Schau mal, wer da kommt!', en: 'Look, who is coming!' },
    { de: 'Guck mal in den Briefkasten.', en: 'Have a look in the mailbox.' }
  ]
},
{
  id: 'sy-es-gibt',
  level: 'A1',
  title: 'es gibt · vorhanden sein · existieren',
  core: 'Vorhandensein ausdrücken',
  words: [
    { de: 'es gibt', note: 'die normale Wendung im Alltag', level: 'A1' },
    { de: 'vorhanden sein', note: 'formell, vor allem schriftlich', level: 'B1' },
    { de: 'existieren', note: 'betont das bloße Dasein', level: 'B1' }
  ],
  gloss: 'Alle drei sagen, dass etwas da ist. <b>es gibt</b> ist die Wendung, die man wirklich braucht: „Es gibt hier keinen Bäcker.“ <b>vorhanden sein</b> klingt nach Formular und Bericht, <b>existieren</b> nach Wissenschaft oder Philosophie.',
  contrast: '„Es gibt“ steht immer im Singular, auch bei vielen Dingen: „Es gibt viele Gründe.“',
  examples: [
    { de: 'In der Straße gibt es ein kleines Café.', en: 'There is a small café on the street.' },
    { de: 'Alle nötigen Unterlagen sind vorhanden.', en: 'All necessary documents are available.' },
    { de: 'Diese Regel existiert seit 1990 nicht mehr.', en: 'This rule has not existed since 1990.' }
  ]
},
{
  id: 'sy-moechte-will',
  level: 'A1',
  title: 'möchte · will · hätte gern',
  core: 'Wunsch ausdrücken',
  words: [
    { de: 'möchte', note: 'höflich, im Laden und im Büro die sichere Wahl', level: 'A1' },
    { de: 'will', note: 'direkt, kann unhöflich wirken', level: 'A1' },
    { de: 'hätte gern', note: 'sehr höflich, typisch beim Bestellen', level: 'A2' }
  ],
  gloss: '<b>möchte</b> ist die höfliche Form von <b>wollen</b> und im Alltag fast immer richtig. <b>will</b> sagt man unter Freunden oder wenn man deutlich sein muss. <b>hätte gern</b> ist die klassische Bestellformel im Restaurant.',
  contrast: 'Zu Fremden oder Chefs nie „Ich will einen Kaffee“, sondern „Ich möchte“ oder „Ich hätte gern“.',
  examples: [
    { de: 'Ich möchte bitte die Rechnung.', en: 'I would like the bill, please.' },
    { de: 'Ich will nach Hause, ich bin müde.', en: 'I want to go home, I am tired.' },
    { de: 'Ich hätte gern ein Wasser.', en: 'I would like a water.' }
  ]
},
{
  id: 'sy-bald',
  level: 'A2',
  title: 'bald · gleich · demnächst',
  core: 'nahe Zukunft',
  words: [
    { de: 'bald', note: 'in kurzer Zeit, aber nicht sofort', level: 'A1' },
    { de: 'gleich', note: 'in wenigen Minuten', level: 'A2' },
    { de: 'demnächst', note: 'in den nächsten Tagen oder Wochen, formeller', level: 'B1' }
  ],
  gloss: 'Alle drei zeigen in die Zukunft, nur mit anderem Abstand. <b>gleich</b> ist am nächsten, oft nur Minuten. <b>bald</b> ist offener, Stunden bis Wochen. <b>demnächst</b> klingt nach Ankündigung und Plan.',
  contrast: '„Gleich“ heißt nie „sofort“. Wer sofort kommt, sagt „sofort“ oder „jetzt“.',
  examples: [
    { de: 'Ich komme gleich, ich ziehe nur die Schuhe an.', en: 'I am coming right away, I am just putting on my shoes.' },
    { de: 'Wir sehen uns bald wieder.', en: 'We will see each other again soon.' },
    { de: 'Demnächst eröffnet hier ein neues Geschäft.', en: 'A new shop will open here soon.' }
  ]
},
{
  id: 'sy-trotzdem',
  level: 'B1',
  title: 'trotzdem · dennoch · allerdings',
  core: 'Gegensatz einräumen',
  words: [
    { de: 'trotzdem', note: 'Folge trotz Hindernis, sehr häufig', level: 'B1' },
    { de: 'dennoch', note: 'gleiche Bedeutung, schriftsprachlich', level: 'B2' },
    { de: 'allerdings', note: 'räumt einen Einwand ein, nicht ganz gleich', level: 'B2' }
  ],
  gloss: '<b>trotzdem</b> und <b>dennoch</b> sind bedeutungsgleich: etwas geschieht, obwohl ein Grund dagegen sprach. <b>dennoch</b> gehört in den geschriebenen Text. <b>allerdings</b> ist kein voller Ersatz: es schiebt eine Einschränkung nach, meist im zweiten Satz.',
  contrast: 'Position im Satz: „trotzdem“ steht oft auf Position eins, dann folgt das Verb – „Trotzdem komme ich.“',
  examples: [
    { de: 'Es regnete stark, trotzdem gingen wir spazieren.', en: 'It was raining hard, nevertheless we went for a walk.' },
    { de: 'Die Kosten sind hoch, dennoch lohnt sich das Projekt.', en: 'The costs are high, nonetheless the project is worthwhile.' },
    { de: 'Der Plan ist gut. Allerdings fehlt das Geld.', en: 'The plan is good. However, the money is missing.' }
  ]
},
{
  id: 'sy-zunehmen',
  level: 'B2',
  title: 'zunehmen · steigen · wachsen · ansteigen',
  core: 'größer werden',
  words: [
    { de: 'zunehmen', note: 'allgemein, auch bei Mengen und Gefühlen', level: 'B1' },
    { de: 'steigen', note: 'Zahlen, Preise, Werte', level: 'A2' },
    { de: 'wachsen', note: 'organisch, langsam, auch bei Wirtschaft', level: 'B1' },
    { de: 'ansteigen', note: 'fachlich, oft in Statistiken', level: 'B2' }
  ],
  gloss: 'Der gemeinsame Kern ist „mehr werden“. <b>steigen</b> ist das Standardwort für Preise und Zahlen. <b>zunehmen</b> gilt auch für Gewicht, Lärm oder Interesse. <b>wachsen</b> betont langsames, organisches Zunehmen. <b>ansteigen</b> steht vor allem in Berichten und Studien.',
  contrast: 'Bei Menschen sagt man nicht „mein Gewicht steigt“ in der Umgangssprache, sondern „ich nehme zu“.',
  examples: [
    { de: 'Die Mieten sind im letzten Jahr stark gestiegen.', en: 'Rents rose sharply last year.' },
    { de: 'Das Interesse an der Stelle nimmt zu.', en: 'Interest in the position is increasing.' },
    { de: 'Die Zahl der Anmeldungen stieg um zwölf Prozent an.', en: 'The number of registrations increased by twelve percent.' }
  ]
}
];

const ANTONYMS = [
/* ---------------------------- A1 ---------------------------- */
{
  id: 'an-gross-klein',
  level: 'A1',
  title: 'groß ⇄ klein',
  core: 'Ausdehnung',
  words: [
    { de: 'groß', note: 'viel Raum einnehmend', level: 'A1' },
    { de: 'klein', note: 'wenig Raum einnehmend', level: 'A1' }
  ],
  gloss: 'Der klarste Gegensatz bei Größe. <b>groß</b> und <b>klein</b> gelten für Gegenstände, Personen und auch für abstrakte Mengen, etwa eine große Chance und ein kleines Risiko.',
  contrast: 'Bei Menschen bedeutet „groß“ auch „erwachsen“, bei Kindern sagt man eher „schon groß“.',
  examples: [
    { de: 'Das Haus ist groß, die Wohnung ist klein.', en: 'The house is big, the flat is small.' },
    { de: 'Er ist größer als ich.', en: 'He is taller than me.' }
  ]
},
{
  id: 'an-gut-schlecht',
  level: 'A1',
  title: 'gut ⇄ schlecht',
  core: 'Bewertung',
  words: [
    { de: 'gut', note: 'positive Bewertung', level: 'A1' },
    { de: 'schlecht', note: 'negative Bewertung', level: 'A1' }
  ],
  gloss: 'Der allgemeinste Bewertungsgegensatz. Beide Wörter sind steigerbar: gut, besser, am besten und schlecht, schlechter, am schlechtesten.',
  contrast: '„Nicht gut“ ist nicht automatisch „schlecht“ – es kann auch nur „mittelmäßig“ heißen.',
  examples: [
    { de: 'Das Essen war gut, der Service schlecht.', en: 'The food was good, the service bad.' },
    { de: 'Heute schlafe ich schlecht.', en: 'I’m sleeping badly today.' }
  ]
},
{
  id: 'an-heiss-kalt',
  level: 'A1',
  title: 'heiß ⇄ kalt',
  core: 'Temperatur',
  words: [
    { de: 'heiß', note: 'hohe Temperatur', level: 'A1' },
    { de: 'kalt', note: 'niedrige Temperatur', level: 'A1' }
  ],
  gloss: 'Der Gegensatz bei Temperatur. Dazwischen liegen <b>warm</b> und <b>kühl</b>. Bei Wetter sagt man oft „es ist heiß“ und „es ist kalt“, ohne Subjekt „das“ zu brauchen.',
  contrast: '„Warm“ ist angenehm, „heiß“ ist meist zu viel. „Kühl“ ist mild, „kalt“ ist unangenehm.',
  examples: [
    { de: 'Der Tee ist noch heiß, das Wasser ist kalt.', en: 'The tea is still hot, the water is cold.' },
    { de: 'Im Sommer ist es hier sehr heiß.', en: 'In summer it’s very hot here.' }
  ]
},
{
  id: 'an-schnell-langsam',
  level: 'A1',
  title: 'schnell ⇄ langsam',
  core: 'Tempo',
  words: [
    { de: 'schnell', note: 'hohes Tempo', level: 'A1' },
    { de: 'langsam', note: 'niedriges Tempo', level: 'A1' }
  ],
  gloss: 'Der Gegensatz beim Tempo. Beide Wörter beschreiben Bewegungen, Prozesse und auch Menschen, die viel oder wenig in kurzer Zeit tun.',
  contrast: '„Schnell“ kann auch „kurz“ bedeuten: „auf die schnelle“ = ohne Vorbereitung.',
  examples: [
    { de: 'Der Zug ist schnell, der Bus ist langsam.', en: 'The train is fast, the bus is slow.' },
    { de: 'Sprich bitte etwas langsamer.', en: 'Please speak a little more slowly.' }
  ]
},
{
  id: 'an-tag-nacht',
  level: 'A1',
  title: 'Tag ⇄ Nacht',
  core: 'Tageszeit',
  words: [
    { de: 'Tag', note: 'heller Teil des Tages', level: 'A1' },
    { de: 'Nacht', note: 'dunkler Teil des Tages', level: 'A1' }
  ],
  gloss: 'Der Gegensatz bei der Tageszeit. <b>Tag</b> meint die helle Zeit, <b>Nacht</b> die dunkle. Achtung: „Tag“ wird auch als Gruß verwendet, „Guten Tag“.',
  contrast: 'Zwischen Tag und Nacht liegen <b>Morgen</b>, <b>Mittag</b> und <b>Abend</b>.',
  examples: [
    { de: 'Am Tag ist es warm, in der Nacht kalt.', en: 'It’s warm during the day and cold at night.' },
    { de: 'Ich habe die ganze Nacht gearbeitet.', en: 'I worked all night.' }
  ]
},
{
  id: 'an-geben-nehmen',
  level: 'A2',
  title: 'geben ⇄ nehmen',
  core: 'Richtung des Besitzes',
  words: [
    { de: 'geben', note: 'von sich weg', level: 'A1' },
    { de: 'nehmen', note: 'zu sich hin', level: 'A1' }
  ],
  gloss: 'Der Grundgegensatz bei Besitzübertragung. Beide Wörter sind unregelmäßig: gibt – gab – hat gegeben; nimmt – nahm – hat genommen. Sie bilden viele trennbare Verben, etwa <b>aufgeben</b> und <b>aufnehmen</b>.',
  contrast: 'Man kann „jemandem etwas geben“ und „sich etwas nehmen“ – beides braucht ein Objekt im Akkusativ.',
  examples: [
    { de: 'Gib mir bitte den Stift. – Nimm ihn doch selbst.', en: 'Give me the pen. – Then take it yourself.' },
    { de: 'Ich nehme den Zug um acht.', en: 'I’m taking the eight o’clock train.' }
  ]
},
{
  id: 'an-vorher-nachher',
  level: 'A2',
  title: 'vorher ⇄ nachher',
  core: 'zeitliche Reihenfolge',
  words: [
    { de: 'vorher', note: 'vor dem genannten Zeitpunkt', level: 'A2' },
    { de: 'nachher', note: 'nach dem genannten Zeitpunkt', level: 'A2' }
  ],
  gloss: 'Beiden Wörtern liegt ein Zeitpunkt zugrunde. <b>vorher</b> liegt davor, <b>nachher</b> danach. Die Langformen heißen <b>vorher</b> und <b>nachher</b>, die schriftlichen Varianten <b>zuvor</b> und <b>danach</b>.',
  contrast: '<b>davor</b> und <b>danach</b> können sich auch auf einen Ort oder eine Reihenfolge beziehen; <b>vorher</b> und <b>nachher</b> nur auf Zeit.',
  examples: [
    { de: 'Ich rufe vorher noch beim Arzt an.', en: 'I’ll call the doctor’s office beforehand.' },
    { de: 'Nachher gehen wir noch spazieren.', en: 'Afterwards we’ll go for a walk.' }
  ]
},

/* ---------------------------- B1 ---------------------------- */
{
  id: 'an-gewinnen-verlieren',
  level: 'A2',
  title: 'gewinnen ⇄ verlieren',
  core: 'Wettbewerb',
  words: [
    { de: 'gewinnen', note: 'im Wettkampf vorne liegen', level: 'A2' },
    { de: 'verlieren', note: 'im Wettkampf zurückbleiben', level: 'A2' }
  ],
  gloss: 'Der Gegensatz im Wettbewerb. Beide Verben sind unregelmäßig: gewinnt – gewann – hat gewonnen; verliert – verlor – hat verloren. <b>verlieren</b> funktioniert auch für Gegenstände: den Schlüssel verlieren.',
  contrast: 'Man „gewinnt“ ein Spiel, einen Preis oder Vertrauen. Man „verliert“ ein Spiel, Zeit oder den Faden.',
  examples: [
    { de: 'Sie hat den Pokal gewonnen.', en: 'She won the trophy.' },
    { de: 'Ich habe meine Schlüssel verloren.', en: 'I’ve lost my keys.' }
  ]
},
{
  id: 'an-zunehmen-abnehmen',
  level: 'B1',
  title: 'zunehmen ⇄ abnehmen',
  core: 'Gewicht und Menge',
  words: [
    { de: 'zunehmen', note: 'mehr werden, schwerer werden', level: 'A2' },
    { de: 'abnehmen', note: 'weniger werden, leichter werden', level: 'A2' }
  ],
  gloss: 'Ein flexibler Gegensatz: <b>zunehmen</b> und <b>abnehmen</b> gelten für Gewicht, aber auch für Menge, Interesse und sogar für den Mond. Beide sind trennbar: nimmt zu – hat zugenommen.',
  contrast: 'Im Deutschen sagt man „ich habe zugenommen“, nicht „ich wurde dicker“ – das wäre unhöflich.',
  examples: [
    { de: 'Er hat im Winter zwei Kilo zugenommen.', en: 'He gained two kilos in winter.' },
    { de: 'Sie will etwas abnehmen.', en: 'She wants to lose some weight.' }
  ]
},
{
  id: 'an-einfach-schwierig',
  level: 'B1',
  title: 'einfach ⇄ schwierig',
  core: 'Anforderungsniveau',
  words: [
    { de: 'einfach', note: 'wenig Aufwand', level: 'A1' },
    { de: 'schwierig', note: 'viel Aufwand', level: 'B1' }
  ],
  gloss: 'Der Gegensatz beim Aufwand. Häufige Partner zu <b>einfach</b> sind <b>leicht</b> und <b>simpel</b>, zu <b>schwierig</b> sind <b>schwer</b>, <b>kompliziert</b> und <b>anspruchsvoll</b>.',
  contrast: '„Schwierig“ bezieht sich auf die Aufgabe, „schwer“ kann auch auf Gewicht und Gefühle zielen.',
  examples: [
    { de: 'Die Aufgabe war einfacher als erwartet.', en: 'The task was easier than expected.' },
    { de: 'Deutsch ist manchmal schwierig, aber logisch.', en: 'German is sometimes difficult, but logical.' }
  ]
},
{
  id: 'an-zustimmen-widersprechen',
  level: 'B1',
  title: 'zustimmen ⇄ widersprechen',
  core: 'Haltung in der Diskussion',
  words: [
    { de: 'zustimmen', note: 'mit Dativ, gleiche Meinung', level: 'B1' },
    { de: 'widersprechen', note: 'mit Dativ, gegenteilige Meinung', level: 'B1' }
  ],
  gloss: 'Beide Verben regieren den Dativ: „Du Stimmst mir zu“, „Ich muss dir widersprechen“. Sie sind unregelmäßig: stimmt zu – hat zugestimmt; widerspricht – hat widersprochen.',
  contrast: 'Höfliche Form: „Da bin ich anderer Meinung“ statt „Das ist falsch“.',
  examples: [
    { de: 'Ich stimme deinem Vorschlag zu.', en: 'I agree with your proposal.' },
    { de: 'Da muss ich dir leider widersprechen.', en: 'Unfortunately I have to disagree with you there.' }
  ]
},
{
  id: 'an-anfangen-aufhoeren',
  level: 'A2',
  title: 'anfangen ⇄ aufhören',
  core: 'Beginn und Ende einer Tätigkeit',
  words: [
    { de: 'anfangen', note: 'Beginn', level: 'A1' },
    { de: 'aufhören', note: 'Ende, auch „mit etwas aufhören“', level: 'A2' }
  ],
  gloss: 'Der Gegensatz bei Tätigkeiten. <b>anfangen</b> markiert den Start, <b>aufhören</b> den Schluss. <b>aufhören</b> funktioniert auch mit „mit“: „mit dem Rauchen aufhören“.',
  contrast: '„Beenden“ braucht ein Objekt: einen Kurs beenden. „Aufhören“ steht auch allein: „Hör auf!“',
  examples: [
    { de: 'Wir fangen um neun an und hören um zwölf auf.', en: 'We start at nine and stop at twelve.' },
    { de: 'Er hat mit dem Rauchen aufgehört.', en: 'He stopped smoking.' }
  ]
},
{
  id: 'an-sicher-unsicher',
  level: 'B1',
  title: 'sicher ⇄ unsicher',
  core: 'Gewissheit',
  words: [
    { de: 'sicher', note: 'gewiss, geschützt', level: 'A2' },
    { de: 'unsicher', note: 'ungeklärt, schwankend', level: 'B1' }
  ],
  gloss: '<b>sicher</b> bedeutet zweierlei: gewiss in der Einschätzung und geschützt in der Lage. <b>unsicher</b> ist der Gegensatz in beiden Richtungen. Das Präfix <b>un-</b> ist hier die Negierung.',
  contrast: '„Ich bin sicher“ meint Überzeugung. „Es ist sicher“ meint Risikofreiheit.',
  examples: [
    { de: 'Ich bin sicher, dass er kommt.', en: 'I’m sure that he’s coming.' },
    { de: 'Sie wirkt in Vorträgen noch etwas unsicher.', en: 'She still seems a little unsure in presentations.' }
  ]
},
{
  id: 'an-oeffentlich-privat',
  level: 'B1',
  title: 'öffentlich ⇄ privat',
  core: 'Zugang und Sichtbarkeit',
  words: [
    { de: 'öffentlich', note: 'für alle zugänglich', level: 'B1' },
    { de: 'privat', note: 'nur für bestimmte Personen', level: 'A2' }
  ],
  gloss: '<b>öffentlich</b> meint, dass jeder Zugang hat oder zusehen kann. <b>privat</b> meint, dass es einer Person gehört oder nicht für alle bestimmt ist. Beide gelten für Räume, Veranstaltungen und Informationen.',
  contrast: 'Der Gegensatz von „öffentlich“ ist auch <b>geheim</b>, wenn es um Zugang zu Informationen geht.',
  examples: [
    { de: 'Die Sitzung war öffentlich.', en: 'The session was public.' },
    { de: 'Über so etwas rede ich nur privat.', en: 'I only talk about things like that in private.' }
  ]
},
{
  id: 'an-vermehren-verringern',
  level: 'B2',
  title: 'erhöhen ⇄ senken',
  core: 'Werte und Größen',
  words: [
    { de: 'erhöhen', note: 'nach oben setzen', level: 'B1' },
    { de: 'senken', note: 'nach unten setzen', level: 'B2' }
  ],
  gloss: 'Zwei Verben aus der Sachsprache. <b>erhöhen</b> erhöht Preise, Zahlen, Risiken. <b>senken</b> senkt dieselben Größen. Beide sind schriftlich üblich, besonders in Berichten und Nachrichten.',
  contrast: '„Steigern“ meint zusätzlich eine Verbesserung, „erhöhen“ ist neutral und rein quantitativ.',
  examples: [
    { de: 'Die Regierung will die Mehrwertsteuer nicht erhöhen.', en: 'The government does not want to raise VAT.' },
    { de: 'Die Kosten konnten um 20 Prozent gesenkt werden.', en: 'The costs could be reduced by 20 percent.' }
  ]
},

/* ---------------------------- B2 ---------------------------- */
{
  id: 'an-optimistisch-pessimistisch',
  level: 'B1',
  title: 'optimistisch ⇄ pessimistisch',
  core: 'Erwartungshaltung',
  words: [
    { de: 'optimistisch', note: 'erwartet das Gute', level: 'B1' },
    { de: 'pessimistisch', note: 'erwartet das Schlechte', level: 'B1' }
  ],
  gloss: 'Beide Wörter stammen aus dem Lateinischen und beschreiben eine Grundhaltung gegenüber der Zukunft. Weniger extrem und im Alltag häufiger sind <b>zuversichtlich</b> und <b>skeptisch</b>.',
  contrast: '„Zuversichtlich“ ist emotional wärmer als „optimistisch“, „skeptisch“ ist sachlicher als „pessimistisch“.',
  examples: [
    { de: 'Für das nächste Jahr bin ich optimistisch.', en: 'I’m optimistic about next year.' },
    { de: 'Er sieht die Entwicklung sehr pessimistisch.', en: 'He views the development very pessimistically.' }
  ]
},
{
  id: 'an-theoretisch-praktisch',
  level: 'B1',
  title: 'theoretisch ⇄ praktisch',
  core: 'Denken und Tun',
  words: [
    { de: 'theoretisch', note: 'im Modell, in der Idee', level: 'B1' },
    { de: 'praktisch', note: 'in der Anwendung, im Alltag', level: 'A2' }
  ],
  gloss: '<b>theoretisch</b> beschreibt, was im Denken oder in der Planung gilt. <b>praktisch</b> beschreibt, was tatsächlich funktioniert. Achtung: <b>praktisch</b> bedeutet umgangssprachlich auch „so gut wie“: „praktisch fertig“.',
  contrast: '„Theoretisch möglich“ heißt: die Bedingungen stimmen, aber es ist nicht erprobt.',
  examples: [
    { de: 'Theoretisch ist der Plan machbar.', en: 'In theory the plan is feasible.' },
    { de: 'Praktisch hat es aber nicht funktioniert.', en: 'In practice, however, it didn’t work.' }
  ]
},
{
  id: 'an-verbieten-erlauben',
  level: 'B1',
  title: 'verbieten ⇄ erlauben',
  core: 'Regeln und Grenzen',
  words: [
    { de: 'verbieten', note: 'untersagen', level: 'B1' },
    { de: 'erlauben', note: 'gestatten', level: 'B1' }
  ],
  gloss: 'Beide Verben stehen mit Dativ und Akkusativ: „Sie verbietet ihm das Rauchen.“ „Sie erlaubt ihm das Rauchen.“ Neutrale Alternative: <b>nicht gestatten</b> und <b>gestatten</b>.',
  contrast: '„Verboten“ ist stärker als „nicht erlaubt“, weil es eine ausdrückliche Regel meint.',
  examples: [
    { de: 'Rauchen ist im Gebäude verboten.', en: 'Smoking is forbidden in the building.' },
    { de: 'Die Chefin erlaubt uns, früher zu gehen.', en: 'The boss allows us to leave earlier.' }
  ]
},
{
  id: 'an-annehmen-ablehnen',
  level: 'B2',
  title: 'annehmen ⇄ ablehnen',
  core: 'Entscheidung über ein Angebot',
  words: [
    { de: 'annehmen', note: 'zustimmen, entgegennehmen', level: 'B1' },
    { de: 'ablehnen', note: 'verweigern, nicht annehmen', level: 'B1' }
  ],
  gloss: '<b>annehmen</b> heißt zustimmen oder ein Geschenk entgegennehmen. <b>ablehnen</b> ist die Verweigerung. Beide sind trennbar: nimmt an – hat angenommen; lehnt ab – hat abgelehnt.',
  contrast: 'Man „nimmt“ ein Angebot „an“, aber man „nimmt“ eine Kritik nicht „ab“ – dafür sagt man „akzeptieren“.',
  examples: [
    { de: 'Ich habe das Angebot angenommen.', en: 'I accepted the offer.' },
    { de: 'Er hat die Stelle abgelehnt.', en: 'He turned down the job.' }
  ]
},
{
  id: 'an-verstaerken-abschwaechten',
  level: 'B2',
  title: 'verstärken ⇄ abschwächen',
  core: 'Intensität verändern',
  words: [
    { de: 'verstärken', note: 'stärker machen', level: 'B2' },
    { de: 'abschwächen', note: 'schwächer machen', level: 'B2' }
  ],
  gloss: 'Beide Verben kennen das Gegensatzpaar auf der Ebene der Intensität. <b>verstärken</b> betrifft Signale, Wirkungen und Eindrücke. <b>abschwächen</b> nimmt Intensität zurück, auch bei Aussagen und Kritik.',
  contrast: '„Abmildern“ betrifft Kritik und Folgen; „abschwächen“ betrifft jede Intensität, auch physikalisch.',
  examples: [
    { de: 'Die Maßnahmen sollen den Effekt verstärken.', en: 'The measures are meant to reinforce the effect.' },
    { de: 'Der Kritiker hat seine Aussage später abgeschwächt.', en: 'The critic later softened his statement.' }
  ]
},
{
  id: 'an-vermeiden-bevorzugen',
  level: 'B2',
  title: 'meiden ⇄ suchen',
  core: 'Annäherung und Abwendung',
  words: [
    { de: 'meiden', note: 'bewusst fernhalten', level: 'B2' },
    { de: 'suchen', note: 'bewusst aufsuchen', level: 'A2' }
  ],
  gloss: '<b>meiden</b> heißt, einer Sache bewusst aus dem Weg zu gehen. <b>suchen</b> ist die Gegenbewegung: aktiv auf etwas zugehen. Beide stehen mit Akkusativ, <b>meiden</b> oft für Orte, Personen und Themen.',
  contrast: 'Das Gegensatzpaar zu „meiden“ ist oft auch „aufsuchen“, wenn es um Orte geht.',
  examples: [
    { de: 'Er meidet große Menschenmengen.', en: 'He avoids large crowds.' },
    { de: 'Sie sucht den Kontakt zu Kollegen.', en: 'She seeks contact with colleagues.' }
  ]
},
{
  id: 'an-konkret-abstrakt',
  level: 'B2',
  title: 'konkret ⇄ abstrakt',
  core: 'Art des Denkens',
  words: [
    { de: 'konkret', note: 'greifbar, anwendbar', level: 'B1' },
    { de: 'abstrakt', note: 'begrifflich, ohne Anschauung', level: 'B2' }
  ],
  gloss: '<b>konkret</b> heißt, dass man etwas greifen, zeigen oder tun kann. <b>abstrakt</b> heißt, dass etwas nur als Begriff existiert. In Beratungsgesprächen ist <b>konkret</b> ein Lob, weil es anwendbar bedeutet.',
  contrast: 'Eine „konkrete Zahl“ ist ein echtes Ergebnis; ein „abstraktes Prinzip“ gilt nur im Modell.',
  examples: [
    { de: 'Habt ihr konkrete Beispiele?', en: 'Do you have concrete examples?' },
    { de: 'Die Theorie bleibt sehr abstrakt.', en: 'The theory remains very abstract.' }
  ]
},
{
  id: 'an-lob-kritik',
  level: 'B2',
  title: 'loben ⇄ kritisieren',
  core: 'Bewertung nach außen',
  words: [
    { de: 'loben', note: 'positiv bewerten', level: 'A2' },
    { de: 'kritisieren', note: 'negativ bewerten', level: 'B1' }
  ],
  gloss: 'Beide Verben bringen eine Bewertung in die Öffentlichkeit. <b>loben</b> verstärkt, <b>kritisieren</b> beanstandet. Wird Kritik sachlich vorgebracht, nennt man sie <b>konstruktiv</b>.',
  contrast: '„Kritik üben“ ist schriftlich, „kritisieren“ neutral, „beklagen“ meint einen Mangel ohne Angriff.',
  examples: [
    { de: 'Der Lehrer hat ihn für seine Arbeit gelobt.', en: 'The teacher praised him for his work.' },
    { de: 'Die Presse kritisierte die Entscheidung scharf.', en: 'The press sharply criticised the decision.' }
  ]
},
{
  id: 'an-vorlaeufig-endgueltig',
  level: 'B2',
  title: 'vorläufig ⇄ endgültig',
  core: 'Gültigkeit eines Zustands',
  words: [
    { de: 'vorläufig', note: 'bis auf Weiteres, nicht fest', level: 'B2' },
    { de: 'endgültig', note: 'fest und nicht mehr änderbar', level: 'B2' }
  ],
  gloss: '<b>vorläufig</b> kennzeichnet einen Zustand, der als Zwischenlösung gilt und später verändert werden kann. <b>endgültig</b> markiert den Schlusspunkt. Beide Wörter sind in der Bürokratie sehr häufig.',
  contrast: '„Vorläufig“ heißt nicht „fast fertig“, sondern „gültig bis auf Weiteres“.',
  examples: [
    { de: 'Das Ergebnis ist noch vorläufig.', en: 'The result is still provisional.' },
    { de: 'Die Entscheidung ist jetzt endgültig.', en: 'The decision is now final.' }
  ]
},
{
  id: 'an-deutlich-vage',
  level: 'B2',
  title: 'deutlich ⇄ vage',
  core: 'Klarheit einer Aussage',
  words: [
    { de: 'deutlich', note: 'klar erkennbar, unmissverständlich', level: 'B1' },
    { de: 'vage', note: 'unklar, unbestimmt', level: 'B2' }
  ],
  gloss: '<b>deutlich</b> meint, dass etwas klar erkennbar oder klar gesagt ist. <b>vage</b> meint, dass nur eine ungefähre Vorstellung vermittelt wird. In Verhandlungen kann <b>vage</b> gewollt sein, um Spielraum zu lassen.',
  contrast: '„Vage“ ist nicht automatisch schlecht, „unklar“ wirkt dagegen schnell wie ein Vorwurf.',
  examples: [
    { de: 'Sie hat deutlich gemacht, dass sie nicht einverstanden ist.', en: 'She made it clear that she disagrees.' },
    { de: 'Die Antwort blieb vage.', en: 'The answer remained vague.' }
  ]
},
/* ---------------------------- nachgetragen A2/B1 ---------------------------- */
{
  id: 'an-frueh-spaet',
  level: 'A1',
  title: 'früh ⇄ spät',
  core: 'Zeitpunkt',
  words: [
    { de: 'früh', note: 'am Anfang eines Zeitraums', level: 'A1' },
    { de: 'spät', note: 'am Ende eines Zeitraums', level: 'A1' }
  ],
  gloss: 'Der einfachste Zeitgegensatz. <b>früh</b> ist nah am Anfang, <b>spät</b> nah am Ende – von Tag, Jahr oder Termin. Beide können auch als Adverb stehen: „Ich stehe früh auf“, „Er kommt spät.“',
  contrast: 'Bei Uhrzeiten ist „früh“ relativ: „um sieben Uhr früh“ heißt am Morgen, nicht zu einem frühen Zeitpunkt.',
  examples: [
    { de: 'Ich stehe jeden Tag früh auf.', en: 'I get up early every day.' },
    { de: 'Es ist schon spät, ich muss gehen.', en: 'It is already late, I have to go.' },
    { de: 'Im Frühjahr wird es früh hell.', en: 'In spring it gets light early.' }
  ]
},
{
  id: 'an-rein-raus',
  level: 'A1',
  title: 'rein ⇄ raus',
  core: 'Richtung',
  words: [
    { de: 'rein', note: 'nach innen, umgangssprachlich', level: 'A1' },
    { de: 'raus', note: 'nach außen, umgangssprachlich', level: 'A1' }
  ],
  gloss: 'Kurzformen von <b>herein</b> und <b>heraus</b>: <b>rein</b> geht nach innen, <b>raus</b> nach außen. In der gesprochenen Sprache sehr häufig, im geschriebenen Deutsch nimmt man <b>hinein</b> und <b>hinaus</b>.',
  contrast: '„Rein“ und „raus“ sind mündlich. In einem Brief schreibt man „herein“ oder „hinaus“.',
  examples: [
    { de: 'Komm rein, die Tür ist offen.', en: 'Come in, the door is open.' },
    { de: 'Geh bitte raus, ich muss telefonieren.', en: 'Please go out, I have to make a call.' },
    { de: 'Bitte treten Sie herein.', en: 'Please come in.' }
  ]
},
{
  id: 'an-finden-suchen',
  level: 'A2',
  title: 'finden ⇄ suchen',
  core: 'Ergebnis gegen Prozess',
  words: [
    { de: 'suchen', note: 'der Weg zum Ergebnis', level: 'A1' },
    { de: 'finden', note: 'das Ergebnis, das da ist', level: 'A1' }
  ],
  gloss: 'Ein echter Gegensatz im Ablauf, nicht im Inhalt: <b>suchen</b> beschreibt die Tätigkeit, <b>finden</b> den Erfolg am Ende. Wer lange sucht, findet vielleicht nichts.',
  contrast: '„Ich suche meinen Schlüssel“ heißt: er ist weg. „Ich finde meinen Schlüssel“ heißt: er ist da – oder ich halte ihn für gut.',
  examples: [
    { de: 'Ich suche seit einer Stunde meinen Schlüssel.', en: 'I have been looking for my key for an hour.' },
    { de: 'Endlich habe ich den Schlüssel gefunden!', en: 'Finally I found the key!' },
    { de: 'Ich finde diesen Film langweilig.', en: 'I find this film boring.' }
  ]
},
{
  id: 'an-fest-locker',
  level: 'A2',
  title: 'fest ⇄ locker',
  core: 'Halt und Grad der Befestigung',
  words: [
    { de: 'fest', note: 'stark befestigt, nicht beweglich', level: 'A2' },
    { de: 'locker', note: 'leicht zu bewegen, nicht straff', level: 'A2' }
  ],
  gloss: 'Beide Wörter gelten für alles, was man anziehen, anbringen oder halten kann: eine Schraube, ein Seil, ein Verschluss. <b>fest</b> ist stark angezogen, <b>locker</b> hat Spiel.',
  contrast: 'Bei Regeln und Menschen bedeutet „locker“ auch entspannt: „eine lockere Atmosphäre“.',
  examples: [
    { de: 'Zieh die Schraube bitte fester an.', en: 'Please tighten the screw.' },
    { de: 'Der Zahn ist locker geworden.', en: 'The tooth has become loose.' },
    { de: 'Die Stimmung war sehr locker.', en: 'The atmosphere was very relaxed.' }
  ]
},
{
  id: 'an-leise-laut',
  level: 'A2',
  title: 'leise ⇄ laut',
  core: 'Lautstärke',
  words: [
    { de: 'leise', note: 'schwach hörbar', level: 'A1' },
    { de: 'laut', note: 'stark hörbar, auch: nach Vorschrift', level: 'A1' }
  ],
  gloss: 'Der Gegensatz bei Lautstärke. <b>leise</b> ist kaum hörbar oder absichtlich zurückgenommen, <b>laut</b> deutlich zu hören. Bei „laut“ gibt es eine zweite Bedeutung: „laut Vertrag“ heißt „gemäß dem Vertrag“.',
  contrast: 'Achtung: „laut“ vor einer Quelle bedeutet nicht „loud“, sondern „according to“ – „laut Zeitung“.',
  examples: [
    { de: 'Sprich bitte etwas leiser, das Baby schläft.', en: 'Please speak a bit more quietly, the baby is sleeping.' },
    { de: 'Die Musik ist zu laut.', en: 'The music is too loud.' },
    { de: 'Laut Wetterbericht kommt morgen Schnee.', en: 'According to the weather report, snow is coming tomorrow.' }
  ]
},
{
  id: 'an-fleissig-faul',
  level: 'A2',
  title: 'fleißig ⇄ faul',
  core: 'Arbeitshaltung',
  words: [
    { de: 'fleißig', note: 'arbeitet viel, mit Lob', level: 'A1' },
    { de: 'faul', note: 'arbeitet ungern, klar negativ', level: 'A2' }
  ],
  gloss: 'Ein klassischer Gegensatz mit moralischem Ton: <b>fleißig</b> lobt jemanden, <b>faul</b> tadelt ihn. Beide beschreiben eine Eigenschaft von Personen und gelten im Deutschen oft als starkes Urteil.',
  contrast: '„Faul“ gilt nur für Personen. Eine schwierige Aufgabe ist nicht „faul“, sondern „mühsam“ oder „anstrengend“.',
  examples: [
    { de: 'Sie ist eine fleißige Studentin.', en: 'She is a diligent student.' },
    { de: 'Er ist zu faul, um den Müll rauszubringen.', en: 'He is too lazy to take out the rubbish.' },
    { de: 'Sonntags bin ich gern faul.', en: 'On Sundays I like being lazy.' }
  ]
},
{
  id: 'an-erfolg-misserfolg',
  level: 'B1',
  title: 'Erfolg ⇄ Misserfolg',
  core: 'Ergebnis einer Bemühung',
  words: [
    { de: 'der Erfolg', note: 'das gewünschte Ergebnis', level: 'A2' },
    { de: 'der Misserfolg', note: 'das ausgebliebene Ergebnis', level: 'B1' }
  ],
  gloss: 'Der Gegenbegriff zum Erfolg ist wörtlich <b>Misserfolg</b>, mit „miss-“ als Vorsilbe für das Falsche und Fehlgeschlagene. Dieselbe Vorsilbe findest du in <b>missverstehen</b>, <b>missbrauchen</b> und <b>misslingen</b>.',
  contrast: 'Umgangssprachlich sagt man oft „Flop“ oder „Reinfall“; „Misserfolg“ ist der neutrale, schriftliche Ausdruck.',
  examples: [
    { de: 'Das Projekt war ein großer Erfolg.', en: 'The project was a great success.' },
    { de: 'Aus Misserfolgen lernt man manchmal mehr.', en: 'You sometimes learn more from failures.' },
    { de: 'Der Verkauf war ein Misserfolg.', en: 'The sale was a failure.' }
  ]
},
{
  id: 'an-verbrauchen-sparen',
  level: 'B1',
  title: 'verbrauchen ⇄ sparen',
  core: 'Umgang mit Ressourcen',
  words: [
    { de: 'verbrauchen', note: 'aufbrauchen, bis es weg ist', level: 'B1' },
    { de: 'sparen', note: 'nicht verbrauchen, zurücklegen', level: 'A2' }
  ],
  gloss: 'Beide Wörter gehören zum Thema Ressourcen. <b>verbrauchen</b> heißt, dass ein Vorrat weniger wird; <b>sparen</b> heißt, dass man absichtlich weniger nimmt oder Geld zurücklegt. Der Gegensatz ist also nicht nur logisch, sondern auch eine Frage des Wollens.',
  contrast: '„Sparen“ braucht kein Objekt: „Wir müssen sparen.“ „Verbrauchen“ fast immer: „Wir verbrauchen zu viel Strom.“',
  examples: [
    { de: 'Dieses Gerät verbraucht sehr viel Strom.', en: 'This device uses a lot of electricity.' },
    { de: 'Wir wollen in diesem Jahr Energie sparen.', en: 'We want to save energy this year.' },
    { de: 'Sie spart für ein neues Auto.', en: 'She is saving for a new car.' }
  ]
}
];

const WORDFAMILIES = [
/* ------------------- bewegen / sich bewegen ------------------- */
{
  id: 'wf-stehen',
  level: 'A2',
  title: 'stehen',
  core: 'sein / bleiben an einem Ort',
  split: ['', 'stehen'],
  words: [
    { de: 'bestehen', split: ['be', 'stehen'], gloss: 'existieren; ein Examen bestehen', level: 'B1', example: 'Der Vertrag besteht seit 2020.' },
    { de: 'entstehen', split: ['ent', 'stehen'], gloss: 'neu gebildet oder geschaffen werden', level: 'B1', example: 'Dabei entstehen hohe Kosten.' },
    { de: 'verstehen', split: ['ver', 'stehen'], gloss: 'Sinn erfassen', level: 'A1', example: 'Ich verstehe die Frage nicht.' },
    { de: 'aufstehen', split: ['auf', 'stehen'], gloss: 'aus dem Bett oder vom Stuhl kommen', level: 'A1', example: 'Ich stehe um sechs Uhr auf.' },
    { de: 'ausstehen', split: ['aus', 'stehen'], gloss: 'etwas ertragen; noch fehlen', level: 'B2', example: 'Ich kann ihn nicht ausstehen.' },
    { de: 'bevorstehen', split: ['bevor', 'stehen'], gloss: 'in der Zukunft geschehen', level: 'B2', example: 'Uns stehen schwere Wochen bevor.' },
    { de: 'gegenüberstehen', split: ['gegenüber', 'stehen'], gloss: 'auf der anderen Seite stehen', level: 'B2', example: 'Dem Plan stehen Bedenken gegenüber.' }
  ],
  gloss: 'Der Stamm <b>stehen</b> tragen alle Verben dieser Familie. Jedes Präfix verschiebt die Bedeutung: <b>be-</b> macht aus „stehen“ ein Bestehen, <b>ent-</b> ein Entstehen, <b>ver-</b> ein Begreifen, <b>auf-</b> ein Aufrichten. Solche Familien sind der schnellste Weg, neue Wörter zu verstehen, ohne sie auswendig zu lernen.',
  contrast: 'Wenn du schon „stehen“ kennst, erinnert dich der Stamm in <b>bestehen</b>, <b>entstehen</b> und <b>verstehen</b> an das Grundbild: etwas steht, es hält, es wird, es „steht auf“ im Kopf.',
  examples: [
    { de: 'Hier entsteht ein neues Wohngebiet.', en: 'A new residential area is being built here.' },
    { de: 'Ich verstehe dich sehr gut.', en: 'I understand you very well.' },
    { de: 'Der Termin besteht weiterhin.', en: 'The appointment still stands.' }
  ]
},
{
  id: 'wf-fahren',
  level: 'A2',
  title: 'fahren',
  core: 'sich mit einem Fahrzeug fortbewegen',
  split: ['', 'fahren'],
  words: [
    { de: 'abfahren', split: ['ab', 'fahren'], gloss: 'losfahren, einen Ort verlassen', level: 'A2', example: 'Der Zug fährt um acht ab.' },
    { de: 'anfahren', split: ['an', 'fahren'], gloss: 'losfahren; jemanden anfahren', level: 'B1', example: 'Er hat den Wagen angefahren.' },
    { de: 'erfahren', split: ['er', 'fahren'], gloss: 'von etwas hören, etwas mitbekommen', level: 'B1', example: 'Ich habe erst gestern davon erfahren.' },
    { de: 'verfahren', split: ['ver', 'fahren'], gloss: 'sich falsch verhalten; umgehen mit etwas', level: 'B2', example: 'Wir müssen anders verfahren.' },
    { de: 'mitfahren', split: ['mit', 'fahren'], gloss: 'mit jemandem zusammen fahren', level: 'A2', example: 'Darf ich mitfahren?' },
    { de: 'weiterfahren', split: ['weiter', 'fahren'], gloss: 'nicht anhalten, weiterfahren', level: 'A2', example: 'Bitte weiterfahren!' },
    { de: 'zurückfahren', split: ['zurück', 'fahren'], gloss: 'zurück an den Ausgangsort', level: 'A2', example: 'Wir fahren am Sonntag zurück.' },
    { de: 'Fahrgast', split: ['fahr', 'gast'], gloss: 'Person im öffentlichen Verkehr', level: 'B1', example: 'Die Fahrgäste wurden informiert.' },
    { de: 'die Erfahrung', split: ['Er', 'fahrung'], gloss: 'angewandtes Wissen', level: 'A2', example: 'Sie hat viel Erfahrung in dem Bereich.' }
  ],
  gloss: 'Die Familie um <b>fahren</b> zeigt, wie aus einem Wort für Bewegung viele abstrakte Wörter entstehen. Die Präfixe <b>ab-</b>, <b>an-</b>, <b>mit-</b>, <b>weiter-</b>, <b>zurück-</b> zeigen eine Richtung; <b>er-</b> und <b>ver-</b> machen die Bewegung bildlich: <b>erfahren</b> heißt „im Gehen etwas mitbekommen“, also etwas lernen.',
  contrast: '„Erfahren“ (Verb) heißt von etwas hören, „die Erfahrung“ (Nomen) heißt das gesammelte Wissen. Beide gehören zum Stamm <b>fahr</b>.',
  examples: [
    { de: 'Wann fährt der Bus ab?', en: 'When does the bus leave?' },
    { de: 'Davon habe ich noch nichts erfahren.', en: 'I haven’t heard about that yet.' },
    { de: 'Sie hat zehn Jahre Erfahrung im Marketing.', en: 'She has ten years of experience in marketing.' }
  ]
},
{
  id: 'wf-nehmen',
  level: 'A2',
  title: 'nehmen',
  core: 'zu sich hin bewegen',
  split: ['', 'nehmen'],
  words: [
    { de: 'abnehmen', split: ['ab', 'nehmen'], gloss: 'weniger werden; wegnehmen', level: 'A2', example: 'Nimm mir bitte das ab.' },
    { de: 'annehmen', split: ['an', 'nehmen'], gloss: 'zustimmen, entgegennehmen', level: 'B1', example: 'Ich nehme das Angebot an.' },
    { de: 'aufnehmen', split: ['auf', 'nehmen'], gloss: 'einladen; aufnehmen, aufzeichnen', level: 'B1', example: 'Wir können das Gespräch aufnehmen.' },
    { de: 'teilnehmen', split: ['teil', 'nehmen'], gloss: 'an etwas dabei sein', level: 'A2', example: 'Nehmen Sie an dem Kurs teil?' },
    { de: 'wahrnehmen', split: ['wahr', 'nehmen'], gloss: 'bewusst merken', level: 'B1', example: 'Ich habe das Signal nicht wahrgenommen.' },
    { de: 'zunehmen', split: ['zu', 'nehmen'], gloss: 'mehr werden', level: 'A2', example: 'Die Zahl der Anfragen nimmt zu.' },
    { de: 'übernehmen', split: ['über', 'nehmen'], gloss: 'eine Aufgabe oder Firma übernehmen', level: 'B1', example: 'Sie übernimmt die Leitung.' },
    { de: 'einnehmen', split: ['ein', 'nehmen'], gloss: 'zu sich nehmen; einen Platz einnehmen', level: 'B2', example: 'Bitte die Tabletten vor dem Essen einnehmen.' },
    { de: 'Anteilnahme', split: ['Anteil', 'nahme'], gloss: 'Empfinden und Ausdruck von Betroffenheit', level: 'B2', example: 'Vielen Dank für Ihre Anteilnahme.' }
  ],
  gloss: 'Auch <b>nehmen</b> bildet eine große Familie. Präfixe geben die Richtung an: <b>ab-</b> weg, <b>an-</b> heran, <b>zu-</b> hinzu, <b>über-</b> auf den eigenen Bereich, <b>teil-</b> als Beteiligung. <b>wahrnehmen</b> und <b>Anteilnahme</b> sind abstrakter und gehören zum bildlichen Kern: etwas zu sich nehmen im Kopf.',
  contrast: 'Achtung bei trennbaren Verben: „Ich nehme teil“ – „ich habe teilgenommen“. Das Präfix wandert im Nebensatz nach hinten: „…, weil ich teilnehme“.',
  examples: [
    { de: 'Ich nehme an der Konferenz teil.', en: 'I’m taking part in the conference.' },
    { de: 'Sie hat die Aufgabe übernommen.', en: 'She took over the task.' },
    { de: 'Er kann die Kritik nicht wahrnehmen.', en: 'He can’t perceive the criticism.' }
  ]
},
{
  id: 'wf-halten',
  level: 'B1',
  title: 'halten',
  core: 'festhalten, bleiben lassen',
  split: ['', 'halten'],
  words: [
    { de: 'behalten', split: ['be', 'halten'], gloss: 'nicht zurückgeben, im Besitz behalten', level: 'A2', example: 'Du kannst das Buch behalten.' },
    { de: 'enthalten', split: ['ent', 'halten'], gloss: 'in sich haben', level: 'B1', example: 'Die Flasche enthält ein Liter Wasser.' },
    { de: 'erhalten', split: ['er', 'halten'], gloss: 'bekommen; instand halten', level: 'B1', example: 'Sie erhalten eine Bestätigung.' },
    { de: 'unterhalten', split: ['unter', 'halten'], gloss: 'ein Gespräch führen; amüsieren', level: 'A2', example: 'Wir haben uns gut unterhalten.' },
    { de: 'verhalten', split: ['ver', 'halten'], gloss: 'sich benehmen; das Benehmen', level: 'B1', example: 'Er hat sich korrekt verhalten.' },
    { de: 'zurückhalten', split: ['zurück', 'halten'], gloss: 'nicht loslassen; sich zurücknehmen', level: 'B2', example: 'Die Behörden halten Informationen zurück.' },
    { de: 'aufhalten', split: ['auf', 'halten'], gloss: 'dort bleiben; jemanden bremsen', level: 'B2', example: 'Ich habe mich zu lange dort aufgehalten.' },
    { de: 'standhalten', split: ['Stand', 'halten'], gloss: 'dem Druck widerstehen', level: 'B2', example: 'Die Brücke hielt dem Hochwasser stand.' }
  ],
  gloss: 'Der Stamm <b>halten</b> trägt das Bild von der Hand, die etwas festhält. Daraus werden sehr unterschiedliche Wörter: <b>behalten</b> (nicht hergeben), <b>enthalten</b> (in sich halten), <b>erhalten</b> (bekommen), <b>unterhalten</b> (ein Gespräch halten), <b>verhalten</b> (sich halten an eine Regel).',
  contrast: '„Verhalten“ als Verb heißt „sich benehmen“, als Nomen „das Benehmen“ – beide sind nicht dasselbe Wort im Satz, sondern zwei Formen aus demselben Stamm.',
  examples: [
    { de: 'Das Angebot enthält alles, was du brauchst.', en: 'The offer contains everything you need.' },
    { de: 'Er hat sich sehr höflich verhalten.', en: 'He behaved very politely.' },
    { de: 'Wir konnten das Gespräch nicht länger aufhalten.', en: 'We couldn’t delay the conversation any longer.' }
  ]
},
{
  id: 'wf-schreiben',
  level: 'A2',
  title: 'schreiben',
  core: 'Zeichen niederschreiben',
  split: ['', 'schreiben'],
  words: [
    { de: 'beschreiben', split: ['be', 'schreiben'], gloss: 'in Worten darstellen', level: 'B1', example: 'Beschreibe bitte den Weg.' },
    { de: 'vorschreiben', split: ['vor', 'schreiben'], gloss: 'verbindlich festlegen', level: 'B2', example: 'Das Gesetz schreibt das vor.' },
    { de: 'unterschreiben', split: ['unter', 'schreiben'], gloss: 'mit Namen bestätigen', level: 'A2', example: 'Bitte hier unterschreiben.' },
    { de: 'überschreiben', split: ['über', 'schreiben'], gloss: 'betiteln; finanziell zuordnen', level: 'B2', example: 'Wie wollen wir das Kapitel überschreiben?' },
    { de: 'anschreiben', split: ['an', 'schreiben'], gloss: 'jemanden schriftlich kontaktieren', level: 'B1', example: 'Ich werde ihn direkt anschreiben.' },
    { de: 'die Unterschrift', split: ['Unter', 'schrift'], gloss: 'die eigenhändig geschriebene Namensbestätigung', level: 'A2', example: 'Hier fehlt Ihre Unterschrift.' },
    { de: 'die Vorschrift', split: ['Vor', 'schrift'], gloss: 'verbindliche Regel', level: 'B1', example: 'Das widerspricht den Vorschriften.' },
    { de: 'die Beschreibung', split: ['Be', 'schreibung'], gloss: 'Darstellung in Worten', level: 'B1', example: 'Die Beschreibung ist sehr genau.' }
  ],
  gloss: 'Beim Stamm <b>schreib</b> siehst du besonders schön, wie Präfixe mit Nomen zusammenarbeiten. Aus <b>unterschreiben</b> wird <b>die Unterschrift</b>, aus <b>vorschreiben</b> wird <b>die Vorschrift</b>. Wenn du das Verb kennst, kennst du oft auch das Nomen.',
  contrast: 'Präfixe mit <b>be-</b>, <b>vor-</b>, <b>unt-</b> ändern weniger die Richtung als den Charakter: <b>be-</b> macht die Handlung vollständig, <b>vor-</b> macht sie verbindlich, <b>unter-</b> macht sie rechtsgültig.',
  examples: [
    { de: 'Bitte beschreiben Sie das Problem.', en: 'Please describe the problem.' },
    { de: 'Die Hausordnung schreibt Ruhe ab 22 Uhr vor.', en: 'The house rules require quiet from 10 p.m.' },
    { de: 'Wo muss ich unterschreiben?', en: 'Where do I have to sign?' }
  ]
},
{
  id: 'wf-sprechen',
  level: 'A2',
  title: 'sprechen',
  core: 'mit Worten äußern',
  split: ['', 'sprechen'],
  words: [
    { de: 'besprechen', split: ['be', 'sprechen'], gloss: 'gemeinsam durchgehen', level: 'B1', example: 'Wir besprechen das im Team.' },
    { de: 'entsprechen', split: ['ent', 'sprechen'], gloss: 'passen, erfüllen', level: 'B1', example: 'Das entspricht nicht unseren Erwartungen.' },
    { de: 'versprechen', split: ['ver', 'sprechen'], gloss: 'fest zusichern; sich verreden', level: 'A2', example: 'Ich verspreche es dir.' },
    { de: 'ansprechen', split: ['an', 'sprechen'], gloss: 'jemanden anreden; ein Thema zur Sprache bringen', level: 'B1', example: 'Wir müssen das Problem ansprechen.' },
    { de: 'aussprechen', split: ['aus', 'sprechen'], gloss: 'in Lauten formen', level: 'A2', example: 'Wie spricht man das aus?' },
    { de: 'nachsprechen', split: ['nach', 'sprechen'], gloss: 'wiederholen, was jemand sagt', level: 'A2', example: 'Bitte nachsprechen!' },
    { de: 'widersprechen', split: ['wider', 'sprechen'], gloss: 'eine andere Meinung äußern', level: 'B1', example: 'Da möchte ich widersprechen.' },
    { de: 'die Aussprache', split: ['Aus', 'sprache'], gloss: 'die Art, wie Wörter klingen', level: 'A2', example: 'Die Aussprache ist schwierig.' },
    { de: 'die Besprechung', split: ['Be', 'sprechung'], gloss: 'eine Arbeitsrunde', level: 'B1', example: 'Die Besprechung dauert eine Stunde.' }
  ],
  gloss: 'Die Familie um <b>sprechen</b> zeigt, wie ein Wort für das laute Reden auf immer abstraktere Bereiche ausgedehnt wird: <b>besprechen</b> ist gemeinsam reden, <b>entsprechen</b> ist passen (also „widersprechen“ als Gegensatz), <b>versprechen</b> ist mit Worten binden.',
  contrast: '„Entsprechen“ und „widersprechen“ wirken gegensätzlich, haben aber verschiedene Partner: „etwas entspricht etwas“ (Dativ), „jemandem widersprechen“ (Dativ).',
  examples: [
    { de: 'Wir müssen das noch einmal besprechen.', en: 'We need to discuss that again.' },
    { de: 'Das entspricht genau unseren Vorstellungen.', en: 'That matches our ideas exactly.' },
    { de: 'Die Aussprache wird leicht anders.', en: 'The pronunciation is slightly different.' }
  ]
},
{
  id: 'wf-fuehren',
  level: 'B1',
  title: 'führen',
  core: 'jemanden oder etwas bewegen, leiten',
  split: ['', 'führen'],
  words: [
    { de: 'einführen', split: ['ein', 'führen'], gloss: 'bekannt machen, neu beginnen lassen', level: 'B1', example: 'Wir führen ein neues System ein.' },
    { de: 'ausführen', split: ['aus', 'führen'], gloss: 'erledigen; hinausgehen', level: 'B1', example: 'Der Befehl wurde ausgeführt.' },
    { de: 'durchführen', split: ['durch', 'führen'], gloss: 'vollständig umsetzen', level: 'B1', example: 'Wir führen die Prüfung durch.' },
    { de: 'verführen', split: ['ver', 'führen'], gloss: 'zu etwas verleiten', level: 'B2', example: 'Lass dich nicht dazu verführen.' },
    { de: 'vorführen', split: ['vor', 'führen'], gloss: 'zeigen, demonstrieren', level: 'B1', example: 'Er hat das Modell vorgeführt.' },
    { de: 'zurückführen', split: ['zurück', 'führen'], gloss: 'auf eine Ursache beziehen', level: 'B2', example: 'Das ist auf mangelnde Planung zurückzuführen.' },
    { de: 'überführen', split: ['über', 'führen'], gloss: 'die Schuld nachweisen; hinüberbringen', level: 'B2', example: 'Der Täter wurde überführt.' },
    { de: 'die Führung', split: ['', 'Führung'], gloss: 'Leitung einer Gruppe oder Tour', level: 'B1', example: 'Sie übernimmt die Führung des Projekts.' }
  ],
  gloss: 'Die Familie um <b>führen</b> beschreibt Bewegung und Leitung. Präfixe zeigen die Richtung: <b>ein-</b> hinein, <b>aus-</b> hinaus, <b>durch-</b> hindurch, <b>zurück-</b> zurück. <b>zurückführen auf</b> bedeutet „abzuleiten von“ und gehört zum gehobenen Stil.',
  contrast: '„Einführen“ steht mit Akkusativ (ein System einführen) oder mit „in + Akkusativ“ (in den Markt einführen).',
  examples: [
    { de: 'Das Unternehmen führt eine neue Software ein.', en: 'The company is introducing new software.' },
    { de: 'Die Prüfung wird morgen durchgeführt.', en: 'The exam will be carried out tomorrow.' },
    { de: 'Der Fehler ist auf ein Update zurückzuführen.', en: 'The error can be traced back to an update.' }
  ]
},
{
  id: 'wf-kommen',
  level: 'B1',
  title: 'kommen',
  core: 'sich auf einen Ort zubewegen',
  split: ['', 'kommen'],
  words: [
    { de: 'ankommen', split: ['an', 'kommen'], gloss: 'an einem Ziel eintreffen', level: 'A2', example: 'Der Zug kommt um zehn an.' },
    { de: 'auskommen', split: ['aus', 'kommen'], gloss: 'mit etwas genügen', level: 'B1', example: 'Wir kommen mit dem Geld aus.' },
    { de: 'bekommen', split: ['be', 'kommen'], gloss: 'erhalten', level: 'A1', example: 'Ich bekomme eine Antwort.' },
    { de: 'entkommen', split: ['ent', 'kommen'], gloss: 'sich befreien', level: 'B2', example: 'Der Täter konnte entkommen.' },
    { de: 'überkommen', split: ['über', 'kommen'], gloss: 'plötzlich ergreifen (Gefühl)', level: 'B2', example: 'Ein Gefühl der Ruhe überkam ihn.' },
    { de: 'vorkommen', split: ['vor', 'kommen'], gloss: 'geschehen; erscheinen', level: 'B1', example: 'So etwas kommt oft vor.' },
    { de: 'umkommen', split: ['um', 'kommen'], gloss: 'sterben (technisch)', level: 'B2', example: 'Bei dem Unfall kam niemand um.' },
    { de: 'mitkommen', split: ['mit', 'kommen'], gloss: 'mitgehen; verstehen und folgen', level: 'A2', example: 'Kommst du mit?' },
    { de: 'dazukommen', split: ['dazu', 'kommen'], gloss: 'zusätzlich hinzukommen', level: 'B2', example: 'Dann kommen noch die Gebühren dazu.' }
  ],
  gloss: '<b>kommen</b> ist eines der produktivsten Verben. Die Familie zeigt, dass die Präfixe nicht nur eine räumliche Richtung angeben, sondern auch eine Haltung: <b>auskommen</b> heißt genügen, <b>mitkommen</b> verstehen, <b>zuvorkommen</b> schneller sein.',
  contrast: '„Vorkommen“ ist ein beliebtes Wort für Regelmäßigkeiten: „Das kommt häufig vor“ = das passiert häufig.',
  examples: [
    { de: 'Wann kommt der Bus an?', en: 'When does the bus arrive?' },
    { de: 'Ich kann dir nicht ganz mitkommen.', en: 'I can’t quite follow you.' },
    { de: 'Solche Fehler kommen häufig vor.', en: 'Such mistakes happen frequently.' }
  ]
},
{
  id: 'wf-tragen',
  level: 'B1',
  title: 'tragen',
  core: 'ein Gewicht halten und bewegen',
  split: ['', 'tragen'],
  words: [
    { de: 'vertragen', split: ['ver', 'tragen'], gloss: 'aushalten, gut aufnehmen', level: 'B1', example: 'Ich vertrage keine Milch.' },
    { de: 'übertragen', split: ['über', 'tragen'], gloss: 'weitergeben, übertragen', level: 'B1', example: 'Bitte die Daten übertragen.' },
    { de: 'antragen', split: ['an', 'tragen'], gloss: 'jemandem etwas anbieten', level: 'B2', example: 'Er hat mir die Stelle angetragen.' },
    { de: 'beitragen', split: ['bei', 'tragen'], gloss: 'zu etwas beitragen', level: 'B1', example: 'Alle können zum Erfolg beitragen.' },
    { de: 'austragen', split: ['aus', 'tragen'], gloss: 'ausliefern; beenden', level: 'B2', example: 'Die Zeitungen werden früh ausgetragen.' },
    { de: 'ertragen', split: ['er', 'tragen'], gloss: 'aushalten, ohne zusammenzubrechen', level: 'B2', example: 'Ich kann die Hitze kaum ertragen.' },
    { de: 'die Übertragung', split: ['Über', 'tragung'], gloss: 'Weitergabe oder Sendung', level: 'B2', example: 'Die Übertragung beginnt um acht Uhr.' },
    { de: 'der Beitrag', split: ['Bei', 'trag'], gloss: 'Anteil an einer Leistung; Rundfunkgebühr', level: 'A2', example: 'Jeder Beitrag zum Projekt ist wertvoll.' }
  ],
  gloss: 'Beim Stamm <b>tragen</b> wird die Metapher besonders sichtbar: etwas trägt einen Anteil, man trägt Kritik, eine Sendung wird übertragen. Das Präfix zeigt, wo das Gewicht hin geht: <b>über</b> hinüber, <b>aus</b> hinaus, <b>bei</b> dazu.',
  contrast: '„Vertragen“ meint körperliche oder seelische Vereinbarkeit; „ertragen“ meint dumpfes Aushalten. „Ich vertrage den Lärm nicht“ ist gesundheitlich, „ich ertrage den Lärm nicht“ ist emotional.',
  examples: [
    { de: 'Er trägt die Verantwortung für das Team.', en: 'He bears the responsibility for the team.' },
    { de: 'Das trägt zum Verständnis bei.', en: 'That contributes to understanding.' },
    { de: 'Der Vertrag wird auf die neue Firma übertragen.', en: 'The contract is being transferred to the new company.' }
  ]
},
{
  id: 'wf-schliessen',
  level: 'B1',
  title: 'schließen',
  core: 'zumachen, beenden',
  split: ['', 'schließen'],
  words: [
    { de: 'anschließen', split: ['an', 'schließen'], gloss: 'verbinden; sich jemandem anschließen', level: 'B1', example: 'Bitte das Kabel anschließen.' },
    { de: 'ausschließen', split: ['aus', 'schließen'], gloss: 'nicht zulassen; aussperren', level: 'B1', example: 'Ein Fehler ist nicht auszuschließen.' },
    { de: 'einschließen', split: ['ein', 'schließen'], gloss: 'einsperren; mit enthalten', level: 'B1', example: 'Die Reise schließt Frühstück ein.' },
    { de: 'beschließen', split: ['be', 'schließen'], gloss: 'offiziell entscheiden', level: 'B2', example: 'Der Rat hat den Antrag beschlossen.' },
    { de: 'entschließen', split: ['ent', 'schließen'], gloss: 'sich zu etwas entscheiden', level: 'B2', example: 'Sie hat sich zum Umzug entschlossen.' },
    { de: 'erschließen', split: ['er', 'schließen'], gloss: 'erschließen, zugänglich machen', level: 'B2', example: 'Das Gebiet wird neu erschlossen.' },
    { de: 'zusammenschließen', split: ['zusammen', 'schließen'], gloss: 'sich vereinigen', level: 'B2', example: 'Die Firmen schlossen sich zusammen.' },
    { de: 'der Abschluss', split: ['Ab', 'schluss'], gloss: 'Ende, Ergebnis, Studienabschluss', level: 'A2', example: 'Sie hat einen Abschluss in Physik.' }
  ],
  gloss: 'Aus <b>schließen</b> (zumachen) entstehen Wörter, die mit Grenzen und Entscheidungen zu tun haben: <b>ausschließen</b> zieht eine Grenze, <b>einschließen</b> öffnet sie inklusiv, <b>beschließen</b> entscheidet, <b>erschließen</b> macht etwas zugänglich.',
  contrast: '„Beschließen“ braucht eine Institution als Handelnden (Parlament, Vorstand), „entschließen“ braucht einen Menschen mit sich. „Ich habe beschlossen“ und „ich habe mich entschlossen“ sind beide korrekt.',
  examples: [
    { de: 'Der Preis ist im Angebot eingeschlossen.', en: 'The price is included in the offer.' },
    { de: 'Wir haben beschlossen, den Termin zu verschieben.', en: 'We have decided to postpone the appointment.' },
    { de: 'Sie hat sich für den Beruf entschlossen.', en: 'She decided on the profession.' }
  ]
},
{
  id: 'wf-lassen',
  level: 'B2',
  title: 'lassen',
  core: 'nicht selbst tun, geschehen lassen',
  split: ['', 'lassen'],
  words: [
    { de: 'verlassen', split: ['ver', 'lassen'], gloss: 'sich auf jemanden verlassen; einen Ort verlassen', level: 'B1', example: 'Verlass dich auf mich.' },
    { de: 'anlassen', split: ['an', 'lassen'], gloss: 'in Betrieb lassen; Kleidung anbehalten', level: 'B1', example: 'Lass die Jacke an.' },
    { de: 'auslassen', split: ['aus', 'lassen'], gloss: 'weglassen; wütend reagieren', level: 'B2', example: 'Lass den Punkt nicht aus.' },
    { de: 'zulassen', split: ['zu', 'lassen'], gloss: 'erlauben; zulassen (Prüfung)', level: 'B1', example: 'Das Gesetz lässt das zu.' },
    { de: 'erlassen', split: ['er', 'lassen'], gloss: 'amtsseitig erlassen, befreien', level: 'B2', example: 'Die Regierung erließ neue Regeln.' },
    { de: 'nachlassen', split: ['nach', 'lassen'], gloss: 'schwächer werden', level: 'B2', example: 'Der Regen lässt nach.' },
    { de: 'unterlassen', split: ['unter', 'lassen'], gloss: 'nicht tun, obwohl man sollte', level: 'B2', example: 'Das hat er bewusst unterlassen.' },
    { de: 'die Verlassenschaft', split: ['Ver', 'lassenschaft'], gloss: 'Nachlass, Erbe (österr.)', level: 'B2', example: 'Die Verlassenschaft wurde geteilt.' }
  ],
  gloss: '<b>lassen</b> bildet eine vielfältige Familie. Präfixe verändern die Grundbedeutung „nicht selbst handeln“: <b>zulassen</b> heißt erlauben, <b>unterlassen</b> heißt absichtlich nichts tun, <b>nachlassen</b> heißt schwächer werden.',
  contrast: '„Sich auf jemanden verlassen“ ist ein fester Ausdruck. „Verlassen“ als Adjektiv heißt „einsam“ – also auch hier derselbe Stamm, aber andere Bedeutung.',
  examples: [
    { de: 'Der Regen ließ am Abend nach.', en: 'The rain let up in the evening.' },
    { de: 'Die Nachbarschaft ließ die Musik zu.', en: 'The neighbourhood allowed the music.' }
  ]
},
{
  id: 'wf-treten',
  level: 'B2',
  title: 'treten',
  core: 'mit dem Fuß bewegen; einen Schritt machen',
  split: ['', 'treten'],
  words: [
    { de: 'betreten', split: ['be', 'treten'], gloss: 'hineingehen', level: 'B1', example: 'Bitte den Raum leise betreten.' },
    { de: 'eintreten', split: ['ein', 'treten'], gloss: 'hineingehen; geschehen (Fall)', level: 'B1', example: 'Bitte treten Sie ein.' },
    { de: 'austreten', split: ['aus', 'treten'], gloss: 'weggehen; austreten (Verein)', level: 'B2', example: 'Er ist aus dem Verein ausgetreten.' },
    { de: 'vertreten', split: ['ver', 'treten'], gloss: 'stellvertretend vertreten', level: 'B1', example: 'Wer vertritt sie bei der Sitzung?' },
    { de: 'antreten', split: ['an', 'treten'], gloss: 'eine Stelle oder Reise beginnen', level: 'B2', example: 'Er tritt die Stelle am Montag an.' },
    { de: 'übertreten', split: ['über', 'treten'], gloss: 'überschreiten (Gesetz); übergehen', level: 'B2', example: 'Er hat die Grenze übertreten.' },
    { de: 'der Vertrag', split: ['', 'Vertrag'], gloss: 'verbindliche Vereinbarung', level: 'B1', example: 'Der Vertrag gilt für zwei Jahre.' }
  ],
  gloss: 'Die Familie um <b>treten</b> zeigt den Schritt als Handlung: <b>betreten</b> ist hineingehen, <b>Eintreten</b> das Überschreiten der Schwelle, <b>vertreten</b> ist für jemanden einstehen.',
  contrast: '„Betreten“ und „eintreten“ sind fast gleich; „betreten“ steht mit einem Raum als Akkusativ (den Raum betreten), „eintreten“ steht allein (bitte eintreten).',
  examples: [
    { de: 'Sie vertritt die Abteilung im Ausschuss.', en: 'She represents the department on the committee.' },
    { de: 'Er tritt die neue Stelle im April an.', en: 'He is starting the new job in April.' }
  ]
},
{
  id: 'wf-geben',
  level: 'B1',
  title: 'geben',
  core: 'Hingabe oder Weitergabe',
  split: ['', 'geben'],
  words: [
    { de: 'angeben', split: ['an', 'geben'], gloss: 'prahlen; eine Angabe machen', level: 'B2', example: 'Bitte die richtige Adresse angeben.' },
    { de: 'aufgeben', split: ['auf', 'geben'], gloss: 'resignieren; eine Aufgabe aufgeben', level: 'A2', example: 'Gib nicht auf!' },
    { de: 'ausgeben', split: ['aus', 'geben'], gloss: 'Geld ausgeben; herausgeben', level: 'A2', example: 'Wie viel hast du ausgegeben?' },
    { de: 'eingeben', split: ['ein', 'geben'], gloss: 'Daten eingeben', level: 'A2', example: 'Gib das Passwort ein.' },
    { de: 'ergeben', split: ['er', 'geben'], gloss: 'sich ergeben; ergeben (Summe)', level: 'B1', example: 'Das Gespräch ergab nichts Neues.' },
    { de: 'zugeben', split: ['zu', 'geben'], gloss: 'einräumen, gestehen', level: 'B1', example: 'Das muss ich zugeben.' },
    { de: 'die Angabe', split: ['An', 'gabe'], gloss: 'gemachte Information', level: 'B1', example: 'Alle Angaben sind korrekt.' },
    { de: 'die Aufgabe', split: ['Auf', 'gabe'], gloss: 'eine zu erledigende Arbeit', level: 'A1', example: 'Die Aufgabe ist nicht leicht.' }
  ],
  gloss: 'Die Familie um <b>geben</b> verbindet Richtung und Zweck: <b>angeben</b> gibt Daten nach außen, <b>aufgeben</b> beschreibt das Loslassen, <b>ausgeben</b> gibt aus dem Beutel heraus.',
  contrast: '„Ausgeben“ (Geld) und „eingeben“ (Daten) haben gegensätzliche Richtungen, obwohl beide mit <b>-geben</b> enden.',
  examples: [
    { de: 'Ich gebe zu, dass ich mich geirrt habe.', en: 'I admit that I was wrong.' },
    { de: 'Bitte geben Sie Ihr Geburtsdatum an.', en: 'Please state your date of birth.' }
  ]
},
{
  id: 'wf-leben',
  level: 'B1',
  title: 'leben',
  core: 'am Leben sein, wohnen',
  split: ['', 'leben'],
  words: [
    { de: 'erleben', split: ['er', 'leben'], gloss: 'miterleben, erfahren', level: 'A2', example: 'Ich habe es selbst erlebt.' },
    { de: 'überleben', split: ['über', 'leben'], gloss: 'nicht sterben, weiterleben', level: 'B1', example: 'Er hat den Unfall überlebt.' },
    { de: 'das Ableben', split: ['Ab', 'leben'], gloss: 'das Sterben (nur als Nomen)', level: 'B2', example: 'Nach dem Ableben des Gründers …' },
    { de: 'beleben', split: ['be', 'leben'], gloss: 'Leben in etwas bringen', level: 'B2', example: 'Die Musik belebt die Stadt.' },
    { de: 'die Lebensmittel', split: ['Leben', 'mittel'], gloss: 'Nahrung', level: 'A1', example: 'Ich kaufe Lebensmittel ein.' },
    { de: 'der Lebenslauf', split: ['Leben', 'lauf'], gloss: 'tabellarische Lebensbeschreibung', level: 'A2', example: 'Bitte den Lebenslauf beilegen.' },
    { de: 'der Aufenthalt', split: ['Aufent', 'halt'], gloss: 'das Bleiben an einem Ort', level: 'B2', example: 'Wie war Ihr Aufenthalt?' }
  ],
  gloss: 'Faszinierend an der Familie <b>leben</b>: das Nomen <b>das Leben</b> und das Verb <b>leben</b> können das gleiche Wort sein, und daraus entstehen viele Komposita, etwa <b>Lebensmittel</b> und <b>Lebenslauf</b>.',
  contrast: '„Erleben“ ist keine längere Form von „leben“, sondern eine andere Handlung: etwas erleben ist ein Ereignis, leben ist ein Zustand.',
  examples: [
    { de: 'Wir haben viel Schönes erlebt.', en: 'We experienced a lot of good things.' },
    { de: 'Sie hat den Unfall überlebt.', en: 'She survived the accident.' }
  ]
},
{
  id: 'wf-legen',
  level: 'B1',
  title: 'legen',
  core: 'etwas flach hinbewegen',
  split: ['', 'legen'],
  words: [
    { de: 'auslegen', split: ['aus', 'legen'], gloss: 'ausbreiten; auslegen (erklären)', level: 'B2', example: 'Bitte die Ware auslegen.' },
    { de: 'belegen', split: ['be', 'legen'], gloss: 'belegen (beweisen); belegt (reserviert)', level: 'B1', example: 'Der Platz ist bereits belegt.' },
    { de: 'einlegen', split: ['ein', 'legen'], gloss: 'einlegen (einmachen); einlegen (vorlegen)', level: 'B2', example: 'Gemüse einlegen.' },
    { de: 'niederlegen', split: ['nieder', 'legen'], gloss: 'ablegen; hinlegen', level: 'B2', example: 'Bitte die Waffen niederlegen.' },
    { de: 'verlegen', split: ['ver', 'legen'], gloss: 'verlegen (verschieben); verlegt (verloren)', level: 'A2', example: 'Ich habe den Termin verlegt.' },
    { de: 'unterlegen', split: ['unter', 'legen'], gloss: 'etwas unter etwas legen; unterlegen (schwächer)', level: 'B2', example: 'Er war deutlich unterlegen.' },
    { de: 'zulegen', split: ['zu', 'legen'], gloss: 'sich etwas anschaffen; zunehmen', level: 'B2', example: 'Er hat sich ein neues Auto zugelegt.' }
  ],
  gloss: 'Bei der Familie <b>legen</b> verändert das Präfix nicht nur die Richtung, sondern auch das Ziel: <b>belegen</b> bedeutet belegen oder reservieren, <b>verlegen</b> bedeutet verschieben oder verlieren, <b>auslegen</b> bedeutet ausbreiten oder deuten.',
  contrast: 'Achtung bei „legen“ und „liegen“: man legt etwas hin, aber es liegt dann da. Ein häufiger Fehler.',
  examples: [
    { de: 'Wir haben den Termin verlegt.', en: 'We moved the appointment.' },
    { de: 'Der Platz ist schon belegt.', en: 'The seat is already taken.' }
  ]
},
{
  id: 'wf-fallen',
  level: 'B1',
  title: 'fallen',
  core: 'nach unten bewegen',
  split: ['', 'fallen'],
  words: [
    { de: 'auffallen', split: ['auf', 'fallen'], gloss: 'bemerkbar werden, ins Auge springen', level: 'B1', example: 'Das ist mir sofort aufgefallen.' },
    { de: 'einfallen', split: ['ein', 'fallen'], gloss: 'in den Sinn kommen', level: 'A2', example: 'Das ist mir nicht eingefallen.' },
    { de: 'gefallen', split: ['ge', 'fallen'], gloss: 'gut gefallen', level: 'A1', example: 'Das Bild gefällt mir.' },
    { de: 'ausfallen', split: ['aus', 'fallen'], gloss: 'nicht stattfinden; ausfallen (Haare)', level: 'B1', example: 'Der Zug fällt aus.' },
    { de: 'zerfallen', split: ['zer', 'fallen'], gloss: 'sich auflösen, auseinanderfallen', level: 'B2', example: 'Das Gebäude zerfällt langsam.' },
    { de: 'entfallen', split: ['ent', 'fallen'], gloss: 'wegfallen; entfallen (Prozent)', level: 'B2', example: 'Der Termin entfällt heute.' },
    { de: 'überfallen', split: ['über', 'fallen'], gloss: 'überfallen, plötzlich angreifen', level: 'B2', example: 'Sie wurden nachts überfallen.' }
  ],
  gloss: 'Der Stamm <b>fall</b> trägt die Bewegung nach unten. Aus dieser Bewegung entstehen viele Bedeutungen: etwas fällt auf (ins Auge), fällt ein (in den Kopf), fällt aus (weg). Bei <b>gefallen</b> ist aus dem Fallen ein Wohlgefallen geworden.',
  contrast: '„Gefallen“ ist gefällig oder nicht. „Missfallen“ ist das Gegenteil und wird nur schriftlich gebraucht.',
  examples: [
    { de: 'Mir fällt der Name nicht ein.', en: 'The name doesn’t come to mind.' },
    { de: 'Das Bild gefällt mir sehr.', en: 'I like the picture very much.' }
  ]
},
{
  id: 'wf-stellen',
  level: 'B1',
  title: 'stellen',
  core: 'etwas aufrecht hinstellen',
  split: ['', 'stellen'],
  words: [
    { de: 'aufstellen', split: ['auf', 'stellen'], gloss: 'hinstellen; aufstellen (Plan)', level: 'B1', example: 'Wir stellen Stühle auf.' },
    { de: 'feststellen', split: ['fest', 'stellen'], gloss: 'feststellen, bemerken', level: 'B1', example: 'Ich stelle einen Fehler fest.' },
    { de: 'vorstellen', split: ['vor', 'stellen'], gloss: 'sich vorstellen, jemanden vorstellen', level: 'A2', example: 'Darf ich mich vorstellen?' },
    { de: 'darstellen', split: ['dar', 'stellen'], gloss: 'abbilden, darstellen', level: 'B1', example: 'Das Diagramm stellt den Verlauf dar.' },
    { de: 'herstellen', split: ['her', 'stellen'], gloss: 'produzieren, herstellen', level: 'B1', example: 'Die Firma stellt Autos her.' },
    { de: 'einstellen', split: ['ein', 'stellen'], gloss: 'anstellen; einstellen (beenden)', level: 'B1', example: 'Sie haben einen neuen Kollegen eingestellt.' },
    { de: 'sicherstellen', split: ['sicher', 'stellen'], gloss: 'gewährleisten', level: 'B2', example: 'Wir müssen den Termin sicherstellen.' },
    { de: 'die Vorstellung', split: ['Vor', 'stellung'], gloss: 'Eindruck oder Aufführung', level: 'B1', example: 'Was für eine Vorstellung!' }
  ],
  gloss: 'Die Familie <b>stellen</b> ist für die Arbeitswelt unverzichtbar: <b>einstellen</b> bedeutet anstellen, <b>vorstellen</b> heißt zeigen oder sich präsentieren, <b>darstellen</b> heißt abbilden.',
  contrast: '„Vorstellen“ hat drei Bedeutungen: sich jemanden vorstellen (imagination), jemanden vorstellen (introduce), etwas vorstellen (present).',
  examples: [
    { de: 'Ich kann mir das gut vorstellen.', en: 'I can imagine that well.' },
    { de: 'Die Firma stellt Medikamente her.', en: 'The company produces medicines.' }
  ]
},
{
  id: 'wf-schlagen',
  level: 'B2',
  title: 'schlagen',
  core: 'mit Kraft treffen',
  split: ['', 'schlagen'],
  words: [
    { de: 'vorschlagen', split: ['vor', 'schlagen'], gloss: 'einen Vorschlag machen', level: 'A2', example: 'Ich schlage vor, dass wir warten.' },
    { de: 'zuschlagen', split: ['zu', 'schlagen'], gloss: 'schnell zugreifen; zuschlagen', level: 'B2', example: 'Der Preis war so gut, da habe ich zugeschlagen.' },
    { de: 'anschlagen', split: ['an', 'schlagen'], gloss: 'anschlagen (Ton); bekannt geben', level: 'B2', example: 'Die Glocke hat angeschlagen.' },
    { de: 'umschlagen', split: ['um', 'schlagen'], gloss: 'umschlagen (Wetter); umblättern', level: 'B2', example: 'Das Wetter ist umgeschlagen.' },
    { de: 'überschlagen', split: ['über', 'schlagen'], gloss: 'überschätzen; sich überschlagen', level: 'B2', example: 'Die Ereignisse haben sich überschlagen.' },
    { de: 'der Vorschlag', split: ['Vor', 'schlag'], gloss: 'eine Idee zur Entscheidung', level: 'A2', example: 'Das ist ein guter Vorschlag.' },
    { de: 'der Aufschlag', split: ['Auf', 'schlag'], gloss: 'Aufpreis; Aufschlag beim Sport', level: 'B1', example: 'Der Aufschlag beträgt zehn Prozent.' }
  ],
  gloss: 'Aus <b>schlagen</b> (mit Kraft treffen) wird in der Familie viel Bildliches: <b>vorschlagen</b> ist eine Idee vorwerfen, <b>umschlagen</b> ist plötzliche Veränderung, <b>überschlagen</b> ist zu viel des Guten.',
  contrast: '„Vorschlagen“ ist höflicher als „sagen“ und immer mit „dass“-Satz oder Akkusativ.',
  examples: [
    { de: 'Ich schlage vor, dass wir eine Pause machen.', en: 'I suggest that we take a break.' },
    { de: 'Das Wetter ist plötzlich umgeschlagen.', en: 'The weather suddenly changed.' }
  ]
},
{
  id: 'wf-hoeren',
  level: 'B1',
  title: 'hören',
  core: 'mit dem Ohr aufnehmen',
  split: ['', 'hören'],
  words: [
    { de: 'zuhören', split: ['zu', 'hören'], gloss: 'aufmerksam hören', level: 'A2', example: 'Bitte hör mir zu.' },
    { de: 'aufhören', split: ['auf', 'hören'], gloss: 'beenden', level: 'A2', example: 'Hör bitte auf!' },
    { de: 'angehören', split: ['an', 'hören'], gloss: 'jemandem zuhören (formell)', level: 'B2', example: 'Ich möchte dir nur kurz angehören.' },
    { de: 'überhören', split: ['über', 'hören'], gloss: 'absichtlich nicht hören', level: 'B2', example: 'Das habe ich überhört.' },
    { de: 'gehören', split: ['ge', 'hören'], gloss: 'jemandem gehören (Besitz)', level: 'A1', example: 'Das Buch gehört mir.' },
    { de: 'die Zugehörigkeit', split: ['Zu', 'gehörigkeit'], gloss: 'das Dazugehören', level: 'B2', example: 'Die Zugehörigkeit zur Gruppe ist wichtig.' },
    { de: 'die Anhörung', split: ['An', 'hörung'], gloss: 'offizielle Anhörung', level: 'B2', example: 'Die Anhörung findet im Mai statt.' }
  ],
  gloss: 'Diese Familie zeigt einen schönen Zufall der deutschen Sprache: <b>gehören</b> (Besitz) und <b>hören</b> (Gehör) sehen ähnlich aus, sind aber verschiedene Stämme. Für die Wortfamilie zählt nur das, was mit Hören zu tun hat.',
  contrast: '„Aufhören“ heißt beenden und hat nichts mit Hören zu tun – ein wichtiger Stolperstein für Lernende.',
  examples: [
    { de: 'Dieses Haus gehört meiner Familie.', en: 'This house belongs to my family.' },
    { de: 'Hör auf, mich zu unterbrechen.', en: 'Stop interrupting me.' }
  ]
},
/* ---------------------------- nachgetragen A1 ---------------------------- */
{
  id: 'wf-machen',
  level: 'A1',
  title: 'machen',
  core: 'tun, herstellen',
  split: ['', 'machen'],
  words: [
    { de: 'aufmachen', split: ['auf', 'machen'], gloss: 'öffnen', level: 'A1', example: 'Mach bitte das Fenster auf.' },
    { de: 'zumachen', split: ['zu', 'machen'], gloss: 'schließen', level: 'A1', example: 'Ich mache die Tür zu.' },
    { de: 'mitmachen', split: ['mit', 'machen'], gloss: 'teilnehmen', level: 'A1', example: 'Machst du mit?' },
    { de: 'anmachen', split: ['an', 'machen'], gloss: 'einschalten; auch: ansprechen', level: 'A2', example: 'Mach bitte das Licht an.' },
    { de: 'ausmachen', split: ['aus', 'machen'], gloss: 'ausschalten', level: 'A2', example: 'Mach das Radio aus.' },
    { de: 'nachmachen', split: ['nach', 'machen'], gloss: 'imitieren', level: 'A2', example: 'Mach mir das nicht nach!' },
    { de: 'fertigmachen', split: ['fertig', 'machen'], gloss: 'beenden; umgangssprachlich auch: zermürben', level: 'B1', example: 'Ich mache mich fertig und komme.' },
    { de: 'bekannt machen', split: ['bekannt', 'machen'], gloss: 'öffentlich mitteilen', level: 'B1', example: 'Wir machen das Ergebnis morgen bekannt.' }
  ],
  gloss: '<b>machen</b> ist das vielseitigste Verb im Deutschen. Mit Präfixen deckt es fast alles im Haus ab: <b>auf</b>/<b>zu</b> für Türen, <b>an</b>/<b>aus</b> für Geräte, <b>mit</b> für Teilnahme. Wenn dir ein Wort fehlt, kommst du mit „machen“ + Präfix oft durch.',
  contrast: '„Aufmachen“ und „öffnen“ sind fast gleich; „aufmachen“ ist mündlicher, „öffnen“ schriftlicher.',
  examples: [
    { de: 'Kannst du bitte das Fenster aufmachen?', en: 'Could you please open the window?' },
    { de: 'Mach das Licht aus, bevor du gehst.', en: 'Turn off the light before you go.' },
    { de: 'Wir machen morgen eine Prüfung.', en: 'We are taking an exam tomorrow.' }
  ]
},
{
  id: 'wf-gehen',
  level: 'A1',
  title: 'gehen',
  core: 'sich zu Fuß bewegen',
  split: ['', 'gehen'],
  words: [
    { de: 'ausgehen', split: ['aus', 'gehen'], gloss: 'abends weggehen; zu Ende gehen', level: 'A2', example: 'Wir gehen heute Abend aus.' },
    { de: 'eingehen', split: ['ein', 'gehen'], gloss: 'hineingehen; eintreffen (Post)', level: 'A2', example: 'Die Post ist heute eingegangen.' },
    { de: 'mitgehen', split: ['mit', 'gehen'], gloss: 'zusammen mitkommen', level: 'A1', example: 'Ich gehe mit.' },
    { de: 'weitergehen', split: ['weiter', 'gehen'], gloss: 'fortsetzen', level: 'A2', example: 'Gehen wir weiter?' },
    { de: 'vorgehen', split: ['vor', 'gehen'], gloss: 'vorausgehen; handeln', level: 'B1', example: 'So gehen wir nicht vor.' },
    { de: 'zurückgehen', split: ['zurück', 'gehen'], gloss: 'zurückkehren; sinken', level: 'A2', example: 'Die Zahlen gehen zurück.' },
    { de: 'der Ausgang', split: ['Aus', 'gang'], gloss: 'Tür nach draußen', level: 'A1', example: 'Der Ausgang ist links.' },
    { de: 'der Eingang', split: ['Ein', 'gang'], gloss: 'Tür nach innen', level: 'A1', example: 'Wir treffen uns am Eingang.' }
  ],
  gloss: '<b>gehen</b> ist ein Grundwort mit vielen Ableitungen, auch Nomen: aus gehen wird <b>der Ausgang</b>, aus ein gehen <b>der Eingang</b>. Wenn du das Verb kennst, verstehst du im Gebäude fast alle Schilder.',
  contrast: '„Gehen“ heißt zu Fuß gehen. Wer fährt, sagt „fahren“ – ein häufiger Fehler bei „ich gehe nach Hause“ und „ich fahre nach Hause“.',
  examples: [
    { de: 'Ich gehe zu Fuß zur Arbeit.', en: 'I walk to work.' },
    { de: 'Der Ausgang ist am Ende des Gangs.', en: 'The exit is at the end of the corridor.' },
    { de: 'Gehst du heute Abend mit?', en: 'Are you coming along tonight?' }
  ]
},
{
  id: 'wf-sehen',
  level: 'A1',
  title: 'sehen',
  core: 'mit den Augen wahrnehmen',
  split: ['', 'sehen'],
  words: [
    { de: 'aussehen', split: ['aus', 'sehen'], gloss: 'einen Eindruck machen', level: 'A1', example: 'Du siehst müde aus.' },
    { de: 'fernsehen', split: ['fern', 'sehen'], gloss: 'TV schauen', level: 'A1', example: 'Abends sehe ich fern.' },
    { de: 'wiedersehen', split: ['wieder', 'sehen'], gloss: 'erneut treffen', level: 'A1', example: 'Auf Wiedersehen!' },
    { de: 'ansehen', split: ['an', 'sehen'], gloss: 'gezielt betrachten', level: 'A2', example: 'Ich sehe mir den Film an.' },
    { de: 'vorsehen', split: ['vor', 'sehen'], gloss: 'planen, einplanen', level: 'B1', example: 'Der Plan sieht zwei Pausen vor.' },
    { de: 'übersehen', split: ['über', 'sehen'], gloss: 'nicht bemerken', level: 'B1', example: 'Ich habe das Schild übersehen.' },
    { de: 'die Ansicht', split: ['An', 'sicht'], gloss: 'Meinung; Blick', level: 'B1', example: 'Meiner Ansicht nach stimmt das.' },
    { de: 'die Aussicht', split: ['Aus', 'sicht'], gloss: 'Blick in die Ferne', level: 'A2', example: 'Das Zimmer hat Aussicht aufs Meer.' }
  ],
  gloss: 'Aus <b>sehen</b> wird <b>aussehen</b> (wie etwas wirkt) und <b>ansehen</b> (bewusst anschauen). Die Nomen <b>Ansicht</b> und <b>Aussicht</b> klingen ähnlich, meinen aber Verschiedenes: Meinung gegen Fernblick.',
  contrast: '„Auf Wiedersehen“ ist die feste Formel. „Wieder sehen“ ohne Zusammenziehung ist kein Abschied, sondern ein Treffen.',
  examples: [
    { de: 'Du siehst heute richtig gut aus.', en: 'You look really good today.' },
    { de: 'Von hier hat man eine schöne Aussicht.', en: 'From here you have a beautiful view.' },
    { de: 'Meiner Ansicht nach ist der Plan zu teuer.', en: 'In my view the plan is too expensive.' }
  ]
},
{
  id: 'wf-spielen',
  level: 'A1',
  title: 'spielen',
  core: 'sich spielerisch beschäftigen',
  split: ['', 'spielen'],
  words: [
    { de: 'mitspielen', split: ['mit', 'spielen'], gloss: 'teilnehmen am Spiel', level: 'A1', example: 'Spielst du mit?' },
    { de: 'vorspielen', split: ['vor', 'spielen'], gloss: 'jemandem etwas vorspielen', level: 'A2', example: 'Spiel mir das Lied vor.' },
    { de: 'ausspielen', split: ['aus', 'spielen'], gloss: 'zu Ende spielen; ausnutzen', level: 'B2', example: 'Er spielte seine Erfahrung aus.' },
    { de: 'überspielen', split: ['über', 'spielen'], gloss: 'ein Gefühl übertönen; auf ein Medium kopieren', level: 'B2', example: 'Sie überspielte ihre Nervosität.' },
    { de: 'das Spiel', split: ['', 'Spiel'], gloss: 'Spiel, Partie', level: 'A1', example: 'Das Spiel war spannend.' },
    { de: 'der Spieler', split: ['', 'Spieler'], gloss: 'Person, die spielt', level: 'A1', example: 'Der Spieler war verletzt.' },
    { de: 'der Mitspieler', split: ['Mit', 'spieler'], gloss: 'Person im selben Team', level: 'A2', example: 'Mein Mitspieler hat gepasst.' },
    { de: 'spielerisch', split: ['', 'spielerisch'], gloss: 'im Spiel, ohne Ernst', level: 'B1', example: 'Sie lernt Sprachen spielerisch.' }
  ],
  gloss: '<b>spielen</b> ist ein schönes Beispiel dafür, wie ein Verb und ein Nomen denselben Stamm teilen: <b>das Spiel</b>, <b>der Spieler</b>, <b>spielerisch</b>. Wenn du „spielen“ kennst, kannst du die ganze Reihe ableiten, ohne ein Wörterbuch.',
  contrast: 'Man spielt ein Instrument („Klavier spielen“), aber man spielt keine Musik im Sinne von „ich spiele Musik“ – das sagt man seltener und anders.',
  examples: [
    { de: 'Die Kinder spielen im Garten.', en: 'The children are playing in the garden.' },
    { de: 'Er spielt sehr gut Klavier.', en: 'He plays the piano very well.' },
    { de: 'Mein Mitspieler hat mir den Ball gegeben.', en: 'My teammate gave me the ball.' }
  ]
}
];
