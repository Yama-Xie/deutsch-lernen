/* ============================================================
   Redewendungen & häufige Wendungen
   Jeder Eintrag:
   { id, cat, de, literal?, tag (alltag|umgang|formell|geschaeft|freundschaft|reise),
     deExpl (Erklärung auf Deutsch – zuerst), enExpl (English explanation – optional zuschalten),
     example: {de, en}, note? }
   ============================================================ */

const PHRASE_CATS = [
  { id: 'alle', label: 'Alle', icon: 'layers' },
  { id: 'begruessung', label: 'Begrüßung & Abschied' },
  { id: 'hoeflich', label: 'Höflichkeit & Bitten' },
  { id: 'alltag', label: 'Alltag & Meinung' },
  { id: 'gefuehle', label: 'Gefühle & Reaktionen' },
  { id: 'arbeit', label: 'Arbeit & Termine' },
  { id: 'reise', label: 'Reisen & unterwegs' },
  { id: 'reden', label: 'Redewendungen' }
];

const PHRASES = [
/* ---------------- Begrüßung & Abschied ---------------- */
{
  id: 'p-servus',
  cat: 'begruessung', de: 'Servus!', tag: 'umgang',
  deExpl: 'Umgangssprachliche Begrüßung, vor allem in Süddeutschland und Österreich. Man benutzt sie sowohl beim Kommen als auch beim Gehen, also als Gruß <i>und</i> als Abschied. Unter Freunden und Kollegen ist sie sehr verbreitet.',
  enExpl: 'A casual greeting used mainly in southern Germany and Austria. It works both when you arrive and when you leave. Common among friends and colleagues.',
  example: { de: 'Servus, wie geht\'s dir? – Servus, bis morgen!', en: 'Hi, how are you? – Bye, see you tomorrow!' }
},
{
  id: 'p-moin',
  cat: 'begruessung', de: 'Moin!', tag: 'umgang',
  deExpl: 'Der typische Gruß im Norden Deutschlands. Er bedeutet nicht „Morgen“, sondern einfach „Hallo“ – und man sagt ihn den ganzen Tag, nicht nur am Vormittag.',
  enExpl: 'The typical greeting in northern Germany. It does not mean "morning" but simply "hello", and it is used all day long.',
  example: { de: 'Moin! Na, alles klar?', en: 'Hi! So, everything good?' }
},
{
  id: 'p-gruessgott',
  cat: 'begruessung', de: 'Grüß Gott!', tag: 'formell',
  deExpl: 'Höfliche Begrüßung in Süddeutschland und Österreich, besonders in Bayern. Sie klingt etwas traditionell und wird oft von älteren Menschen oder im ländlichen Raum benutzt.',
  enExpl: 'A polite greeting in southern Germany and Austria, especially Bavaria. It sounds slightly traditional and is often used by older people or in rural areas.',
  example: { de: 'Grüß Gott, kann ich Ihnen helfen?', en: 'Good day, can I help you?' }
},
{
  id: 'p-hallo-zusammen',
  cat: 'begruessung', de: 'Hallo zusammen!', tag: 'alltag',
  deExpl: 'Begrüßung für eine Gruppe. Sehr üblich in Meetings, im Büro oder in Chats. „Zusammen“ zeigt, dass man alle Anwesenden gemeinsam anspricht – freundlich und unkompliziert.',
  enExpl: 'A greeting for a group. Very common in meetings, at the office or in chats. "Zusammen" signals that you are addressing everyone together – friendly and informal.',
  example: { de: 'Hallo zusammen, ich fange dann mal an.', en: 'Hi everyone, I\'ll go ahead and start then.' }
},
{
  id: 'p-bis-spaeter',
  cat: 'begruessung', de: 'Bis später!', tag: 'alltag',
  deExpl: 'Abschiedsgruß, wenn man sich am selben Tag noch einmal sieht oder sehen könnte. Lockere Varianten: <i>Bis gleich!</i> (sehr bald) oder <i>Bis dann!</i> (unbestimmt).',
  enExpl: 'A farewell when you will meet again the same day. Looser variants: "Bis gleich!" (very soon) or "Bis dann!" (unspecified).',
  example: { de: 'Ich muss los – bis später!', en: 'I have to go – see you later!' }
},
{
  id: 'p-schoenes-wochenende',
  cat: 'begruessung', de: 'Schönes Wochenende!', tag: 'alltag',
  deExpl: 'Höflicher Wunsch am Freitag oder Samstag. Sehr üblich im Berufsleben, an der Kasse, im Gespräch mit Kollegen. Man wünscht dem anderen, dass er das Wochenende gut verbringt.',
  enExpl: 'A polite wish on Friday or Saturday. Very common at work, at the checkout, or with colleagues: you wish the other person a good weekend.',
  example: { de: 'Danke, Ihnen auch ein schönes Wochenende!', en: 'Thanks, you have a nice weekend too!' }
},

/* ---------------- Höflichkeit & Bitten ---------------- */
{
  id: 'p-ich-haette-gern',
  cat: 'hoeflich', de: 'Ich hätte gern …', tag: 'hoeflich',
  deExpl: 'Die höflichste Art, etwas zu bestellen oder zu erbitten. Sie basiert auf dem Konjunktiv II von <i>haben</i> und klingt dadurch freundlicher als <i>ich will</i> oder <i>ich möchte</i>. Man benutzt sie im Restaurant, im Café, im Laden.',
  enExpl: 'The most polite way to order or request something. It uses the Konjunktiv II of "haben" and sounds friendlier than "ich will". Used in restaurants, cafés and shops.',
  example: { de: 'Ich hätte gern einen Kaffee, bitte.', en: 'I would like a coffee, please.' }
},
{
  id: 'p-koennten-sie',
  cat: 'hoeflich', de: 'Könnten Sie …?', tag: 'hoeflich',
  deExpl: 'Höfliche Bitte an eine fremde oder ältere Person. Der Konjunktiv II (<i>könnten</i> statt <i>können</i>) macht die Bitte weicher und signalisiert Respekt. Ohne Konjunktiv wirkt sie schneller ungeduldig.',
  enExpl: 'A polite request to a stranger or older person. The Konjunktiv II softens the request and signals respect. Without it, the request can sound impatient.',
  example: { de: 'Könnten Sie mir bitte sagen, wo der Bahnhof ist?', en: 'Could you please tell me where the station is?' }
},
{
  id: 'p-entschuldigung',
  cat: 'hoeflich', de: 'Entschuldigung, darf ich mal kurz …', tag: 'alltag',
  deExpl: 'Höfliche Einleitung, wenn man jemanden anspricht oder an ihm vorbeimuss. Typisch im Bus, im Zug oder in einem vollen Raum. Man zeigt damit an, dass man stört und sich dessen bewusst ist.',
  enExpl: 'A polite way to address someone or to squeeze past them. Typical on buses, trains or in a crowded room: it signals that you are aware of bothering them.',
  example: { de: 'Entschuldigung, darf ich mal kurz vorbei?', en: 'Excuse me, may I just get past?' }
},
{
  id: 'p-kein-problem',
  cat: 'hoeflich', de: 'Kein Problem!', tag: 'alltag',
  deExpl: 'Antwort auf eine Entschuldigung oder auf einen Dank. Es bedeutet: Die Sache ist erledigt, ich habe kein Problem damit. Freundlich, sachlich, sehr häufig. Formellere Variante: <i>Keine Ursache</i> oder <i>Gern geschehen</i>.',
  enExpl: 'A reply to an apology or thanks. It means the matter is settled and no harm done. Friendly and very common. More formal: "Keine Ursache" or "Gern geschehen".',
  example: { de: 'Tut mir leid, dass ich so spät bin. – Kein Problem!', en: 'Sorry I\'m so late. – No problem!' }
},
{
  id: 'p-daumen-druecken',
  cat: 'hoeflich', de: 'die Daumen drücken', tag: 'alltag',
  deExpl: 'Wörtlich: die Daumen drücken. Gemeint ist: jemandem Glück für eine Sache wünschen, besonders vor einer Prüfung oder einem Termin. Die Geste ist üblich wie im Englischen das Kreuzen der Finger.',
  enExpl: 'Literally "to press the thumbs". It means to wish someone luck, especially before an exam or an appointment (like keeping your fingers crossed).',
  example: { de: 'Morgen habe ich meine Prüfung. – Ich drücke dir die Daumen!', en: 'I have my exam tomorrow. – I\'ll keep my fingers crossed!' }
},
{
  id: 'p-um-verstaendnis',
  cat: 'hoeflich', de: 'Ich bitte um Verständnis', tag: 'formell',
  deExpl: 'Formelle Wendung aus E-Mails, Briefen und Bekanntmachungen. Sie bittet darum, dass der andere für eine unangenehme Entscheidung oder eine Einschränkung Verständnis zeigt. Etwas distanziert, typisch im Geschäftsverkehr.',
  enExpl: 'A formal phrase from emails, letters and notices. It asks the reader to understand an inconvenient decision or restriction. Somewhat distant, typical in business.',
  example: { de: 'Leider müssen wir den Termin verschieben und bitten um Ihr Verständnis.', en: 'Unfortunately we have to postpone the appointment and ask for your understanding.' }
},

/* ---------------- Alltag & Meinung ---------------- */
{
  id: 'p-ich-finde',
  cat: 'alltag', de: 'Ich finde, dass …', tag: 'alltag',
  deExpl: 'Die wichtigste Wendung, um eine Meinung zu äußern. Mit <i>dass</i> folgt ein Nebensatz, das Verb steht am Ende. Kurzvariante ohne <i>dass</i>: <i>Ich finde das zu teuer.</i>',
  enExpl: 'The key phrase for expressing an opinion. With "dass" a subordinate clause follows and the verb goes to the end. Short version without "dass" is also common.',
  example: { de: 'Ich finde, dass wir zu wenig Zeit für die Planung haben.', en: 'I think we don\'t have enough time for planning.' }
},
{
  id: 'p-meiner-meinung-nach',
  cat: 'alltag', de: 'meiner Meinung nach', tag: 'alltag',
  deExpl: 'Bedeutet: Ich habe die Meinung, dass. Steht meist am Satzanfang; dann folgt das Verb direkt. Etwas formeller als <i>ich finde</i>, häufig in Diskussionen und Texten. Im Satz steht <b>meiner Meinung nach</b> zusammen, ohne Komma.',
  enExpl: 'Means "in my opinion". Usually at the beginning of a sentence, with the verb following directly. Slightly more formal than "ich finde".',
  example: { de: 'Meiner Meinung nach ist das die beste Lösung.', en: 'In my opinion, that is the best solution.' }
},
{
  id: 'p-auf-der-einen-seite',
  cat: 'alltag', de: 'auf der einen Seite … auf der anderen Seite', tag: 'formell',
  deExpl: 'Struktur, um zwei Seiten eines Themas zu zeigen (Vorteil/Nachteil, Pro/Contra). Typisch für Aufsätze, Diskussionen und B2-Prüfungen. Kurzformen: <b>einerseits … andererseits</b>.',
  enExpl: 'A structure to present two sides of a topic (pros/cons). Typical for essays, discussions and B2 exams. Shorter: "einerseits … andererseits".',
  example: { de: 'Auf der einen Seite ist Homeoffice bequem, auf der anderen Seite fehlt der persönliche Kontakt.', en: 'On the one hand remote work is convenient; on the other hand, personal contact is missing.' }
},
{
  id: 'p-das-heisst',
  cat: 'alltag', de: 'das heißt …', tag: 'alltag',
  deExpl: 'Leitet eine Erklärung oder Folge ein: etwas anders ausgedrückt. Kurzform in Chats: <b>d.h.</b> Oft benutzt, wenn man einen Gedanken präzisiert: <i>Wir müssen sparen, das heißt: weniger ausgeben.</i>',
  enExpl: 'Introduces an explanation or consequence, i.e. saying the same thing differently. Abbreviation: "d.h.".',
  example: { de: 'Er ist krank, das heißt: keine Vorlesung heute.', en: 'He\'s ill, which means: no lecture today.' }
},
{
  id: 'p-es-geht-um',
  cat: 'alltag', de: 'es geht um', tag: 'alltag',
  deExpl: 'Zeigt das Thema. Man sagt es, wenn man erklärt, worüber jemand jetzt spricht oder was der Kern des Gesprächs ist. Mit Akkusativ: <i>Es geht um das Geld.</i>',
  enExpl: 'Introduces the topic. Used when explaining what a conversation is about: "it\'s about". Followed by the accusative.',
  example: { de: 'Es geht um die Frage, ob wir den Umzug selbst machen.', en: 'It\'s about the question of whether we\'ll do the move ourselves.' }
},
{
  id: 'p-das-stimmt',
  cat: 'alltag', de: 'Das stimmt (so).', tag: 'alltag',
  deExpl: 'Aussage, dass man jemandem inhaltlich zustimmt. Unterschied zu <i>richtig</i>: <i>Das stimmt</i> bezieht sich auf die Aussage, <i>richtig</i> auf eine Antwort oder Lösung. Auch negativ: <i>Das stimmt nicht.</i>',
  enExpl: 'Says you agree with someone\'s statement. "Das stimmt" refers to the statement, "richtig" to an answer or solution. Negative: "Das stimmt nicht."',
  example: { de: 'Man lernt nie aus. – Das stimmt so!', en: 'You never stop learning. – That\'s true!' }
},
{
  id: 'p-wenn-ich-ehrlich-bin',
  cat: 'alltag', de: 'wenn ich ehrlich bin', tag: 'umgang',
  deExpl: 'Leitet eine offene, oft kritische Meinung ein. Man zeigt damit, dass man jetzt etwas sagt, was man sonst zurückhalten würde. Häufig in persönlichen Gesprächen.',
  enExpl: 'Introduces an honest, often critical opinion: "if I\'m honest". It signals you are saying something you might otherwise hold back.',
  example: { de: 'Wenn ich ehrlich bin, finde ich den Vorschlag nicht so gut.', en: 'To be honest, I don\'t think the proposal is that good.' }
},

/* ---------------- Gefühle & Reaktionen ---------------- */
{
  id: 'p-freude-auf',
  cat: 'gefuehle', de: 'sich auf etwas freuen', tag: 'alltag',
  deExpl: 'Beschreibt Vorfreude auf etwas, das noch bevorsteht. Das Reflexivpronomen gehört fest dazu, sonst ist der Satz falsch. Mit Akkusativ-Objekt (meist mit <i>auf</i>).',
  enExpl: 'Expresses looking forward to something upcoming. The reflexive pronoun is obligatory. Followed by "auf" + accusative.',
  example: { de: 'Ich freue mich auf unser Wiedersehen.', en: 'I\'m looking forward to seeing you again.' }
},
{
  id: 'p-auf-dem-schlauch',
  cat: 'reden', de: 'auf dem Schlauch stehen', tag: 'umgang',
  deExpl: 'Wörtlich: auf dem Schlauch stehen. Gemeint ist: etwas nicht verstehen oder nicht dahinterkommen, obwohl man nachdenkt. Man benutzt es oft im Gespräch, wenn man den Zusammenhang nicht begreift.',
  enExpl: 'Literally "to stand on the hose". It means to be slow to understand something despite thinking about it.',
  example: { de: 'Ich stehe gerade völlig auf dem Schlauch – kannst du das noch mal erklären?', en: 'I\'m totally lost right now – could you explain that again?' }
},
{
  id: 'p-alles-gut',
  cat: 'gefuehle', de: 'Alles gut!', tag: 'umgang',
  deExpl: 'Kurze, beruhigende Antwort: Es ist kein Problem, mach dir keine Gedanken. Sehr häufig in der Umgangssprache und in Chats. Auch als Reaktion auf eine Entschuldigung.',
  enExpl: 'A short, reassuring reply: it\'s fine, don\'t worry. Very frequent in casual speech and in chats, also as a reaction to an apology.',
  example: { de: 'Sorry, ich habe dich geweckt. – Alles gut!', en: 'Sorry I woke you. – It\'s all good!' }
},
{
  id: 'p-nervig',
  cat: 'gefuehle', de: 'Das geht mir auf die Nerven', tag: 'umgang',
  deExpl: 'Wörtlich: Es geht mir auf die Nerven. Gemeint ist: Etwas ist sehr störend und macht langsam wütend. Etwas stärker als <i>Das nervt</i>, aber nicht so stark wie ein Fluch.',
  enExpl: 'Literally "it gets on my nerves" – something is very annoying and slowly makes you angry. A bit stronger than "das nervt".',
  example: { de: 'Der Baulärm geht mir wirklich auf die Nerven.', en: 'The construction noise is really getting on my nerves.' }
},
{
  id: 'p-ueberwaeltigt',
  cat: 'gefuehle', de: 'völlig überwältigt sein', tag: 'alltag',
  deExpl: 'Beschreibt ein sehr starkes Gefühl, das man kaum verarbeiten kann – vor Freude, vor Stress oder vor Eindrücken. Oft im Zusammenhang mit neuen Situationen, Reisen oder großen Aufgaben.',
  enExpl: 'Means to be overwhelmed by a very strong feeling – joy, stress or impressions. Often used about new situations, travel or big tasks.',
  example: { de: 'Am ersten Arbeitstag war ich völlig überwältigt.', en: 'On my first day at work I was completely overwhelmed.' }
},
{
  id: 'p-haette-ich-gewusst',
  cat: 'gefuehle', de: 'Hätte ich das nur früher gewusst!', tag: 'umgang',
  deExpl: 'Bedauern über etwas in der Vergangenheit. Der Konjunktiv II der Vergangenheit (<i>hätte gewusst</i>) zeigt, dass es nicht mehr zu ändern ist. Typisch umgangssprachliche Form des Bedauerns.',
  enExpl: 'Regret about something in the past. The Konjunktiv II past ("hätte gewusst") shows it can no longer be changed.',
  example: { de: 'Hätte ich das nur früher gewusst – jetzt ist es zu spät.', en: 'If only I had known that earlier – now it\'s too late.' }
},
{
  id: 'p-ich-brauch-mal-pause',
  cat: 'gefuehle', de: 'Ich brauche mal eine Pause', tag: 'alltag',
  deExpl: '<i>Mal</i> ist eine Modalpartikel, die die Aussage lockert. Der Satz heißt: Ich brauche für eine Weile Ruhe. Sehr natürlich im Alltag und im Büro.',
  enExpl: '"Mal" is a modal particle that softens the statement. The sentence means: I need some quiet for a while.',
  example: { de: 'Wir machen jetzt mal zehn Minuten Pause, ja?', en: 'Let\'s take a ten-minute break now, shall we?' }
},

/* ---------------- Arbeit & Termine ---------------- */
{
  id: 'p-termin',
  cat: 'arbeit', de: 'einen Termin vereinbaren', tag: 'geschaeft',
  deExpl: 'Bedeutet: gemeinsam einen Zeitpunkt für ein Treffen festlegen. Sehr häufig am Telefon und in E-Mails. Typische Sätze: <i>Ich würde gern einen Termin vereinbaren.</i>',
  enExpl: 'Means to agree on a time for a meeting together. Very common on the phone and in emails.',
  example: { de: 'Ich würde gern einen Termin mit Frau Neumann vereinbaren.', en: 'I would like to arrange an appointment with Ms Neumann.' }
},
{
  id: 'p-bescheid-geben',
  cat: 'arbeit', de: 'Bescheid geben / Bescheid sagen', tag: 'geschaeft',
  deExpl: 'Bedeutet: kurz mitteilen, wie etwas weitergeht oder ob man teilnimmt – nicht die ausführliche Antwort. Sehr typisch im Berufsalltag. Achtung: großgeschrieben, ohne Artikel: <i>Bescheid geben</i>.',
  enExpl: 'Means to let someone know briefly about an outcome or whether you will attend – not a full answer. Very typical at work.',
  example: { de: 'Gib mir bitte bis Freitag Bescheid, ob du dabei bist.', en: 'Please let me know by Friday whether you\'re in.' }
},
{
  id: 'p-auf-den-punkt',
  cat: 'arbeit', de: 'auf den Punkt kommen', tag: 'geschaeft',
  deExpl: 'Wörtlich: zum Punkt kommen. Gemeint ist: ohne lange Einleitung das Wichtige sagen. Wird benutzt, wenn ein Gespräch zu lange dauert oder sich verliert – höflich in Meetings: <i>Kommen wir auf den Punkt.</i>',
  enExpl: 'Literally "to come to the point": to say what matters without a long introduction. Used when a discussion drags on.',
  example: { de: 'Kommen wir auf den Punkt: Wer macht die Präsentation?', en: 'Let\'s get to the point: who\'s doing the presentation?' }
},
{
  id: 'p-frist-einhalten',
  cat: 'arbeit', de: 'eine Frist einhalten', tag: 'geschaeft',
  deExpl: 'Bedeutet: einen Termin oder eine Frist genau so schaffen, wie er vereinbart wurde. Sehr formell, typisch für Verträge und Projektberichte. Gegenteil: <i>eine Frist überschreiten</i>.',
  enExpl: 'Means to meet a deadline exactly as agreed. Very formal, typical of contracts and project reports. Opposite: "eine Frist überschreiten".',
  example: { de: 'Leider können wir die Frist nicht einhalten.', en: 'Unfortunately we cannot meet the deadline.' }
},
{
  id: 'p-abstimmen',
  cat: 'arbeit', de: 'sich abstimmen (mit jemandem)', tag: 'geschaeft',
  deExpl: 'Bedeutet: kurz gemeinsam klären, wie man vorgeht, damit alle dieselbe Information haben. Typisch in Teams. Unterschied zu <i>entscheiden</i>: Beim Abstimmen geht es um die Koordination, nicht um die Entscheidung selbst.',
  enExpl: 'Means to coordinate briefly with someone so everyone is on the same page. Typical in teams. Different from "entscheiden": it\'s about coordination, not the decision itself.',
  example: { de: 'Bitte stimmen Sie sich für das Projekt mit der IT-Abteilung ab.', en: 'Please coordinate with the IT department for this project.' }
},
{
  id: 'p-unter-druck',
  cat: 'arbeit', de: 'unter Druck stehen', tag: 'alltag',
  deExpl: 'Bedeutet: stark belastet sein, weil man viel in kurzer Zeit schaffen muss oder wenn Erwartungen hoch sind. Häufig im Berufsleben: <i>Ich stehe gerade ziemlich unter Druck.</i>',
  enExpl: 'Means to be under heavy pressure from many tasks in little time or high expectations. Common in professional life.',
  example: { de: 'In der ersten Jahreshälfte stehen wir jedes Jahr unter Druck.', en: 'We\'re under pressure every year in the first half of the year.' }
},
{
  id: 'p-in-kauf-nehmen',
  cat: 'arbeit', de: 'etwas in Kauf nehmen', tag: 'formell',
  deExpl: 'Bedeutet: einen Nachteil bewusst akzeptieren, um einen Vorteil zu bekommen. Typisch in Diskussionen und Aufsätzen. Der Ausdruck ist nicht negativ gemeint, sondern neutral bis sachlich.',
  enExpl: 'Means to consciously accept a disadvantage in order to get an advantage. Typical in discussions and essays.',
  example: { de: 'Wer zentral wohnt, muss höhere Mieten in Kauf nehmen.', en: 'Anyone living centrally has to accept higher rents.' }
},

/* ---------------- Reisen & unterwegs ---------------- */
{
  id: 'p-wie-komme-ich',
  cat: 'reise', de: 'Wie komme ich am besten zu …?', tag: 'alltag',
  deExpl: 'Standardfrage nach dem Weg zu einem Ort. <i>Am besten</i> macht die Frage freundlicher und zeigt, dass man eine Empfehlung will, nicht nur eine Route.',
  enExpl: 'The standard question for how to get to a place. "Am besten" makes it a request for a recommendation, not just directions.',
  example: { de: 'Wie komme ich am besten zum Hauptbahnhof?', en: 'What\'s the best way to get to the main station?' }
},
{
  id: 'p-umsteigen',
  cat: 'reise', de: 'umsteigen müssen', tag: 'alltag',
  deExpl: 'Bedeutet: den Zug, Bus oder die U-Bahn wechseln, um weiterzukommen. Wichtiges Wort für Fahrpläne und Reisegespräche: <i>Sie müssen in Köln umsteigen.</i>',
  enExpl: 'Means to change trains, buses or metro lines to continue. Important for timetables and travel conversation.',
  example: { de: 'Sie müssen in Nürnberg in den Regionalexpress umsteigen.', en: 'You have to change to the regional express in Nuremberg.' }
},
{
  id: 'p-ausgebucht',
  cat: 'reise', de: 'Ausgebucht sein', tag: 'alltag',
  deExpl: 'Bedeutet: alle Plätze oder Zimmer sind schon vergeben. Typische Antwort in Hotels und Restaurants: <i>Leider sind wir ausgebucht.</i> Alternative: <i>Es ist alles belegt</i> (bei Zimmern).',
  enExpl: 'Means all seats or rooms have already been taken. A typical hotel and restaurant answer: "Leider sind wir ausgebucht."',
  example: { de: 'Für dieses Wochenende sind wir leider ausgebucht.', en: 'Unfortunately we\'re fully booked for this weekend.' }
},
{
  id: 'p-an-der-rezeption',
  cat: 'reise', de: 'sich an der Rezeption melden', tag: 'hoeflich',
  deExpl: 'Bedeutet: zum Empfang gehen und sich dort vorstellen oder Bescheid sagen. Typisch in Hotels und Firmengebäuden. <i>Sich melden</i> heißt hier: Kontakt aufnehmen.',
  enExpl: 'Means to go to the reception and introduce yourself or check in there. Typical in hotels and office buildings.',
  example: { de: 'Bitte melden Sie sich bei Ihrer Ankunft an der Rezeption.', en: 'Please check in at reception on arrival.' }
},
{
  id: 'p-zur-verfuegung',
  cat: 'reise', de: 'etwas zur Verfügung stellen', tag: 'formell',
  deExpl: 'Bedeutet: jemandem etwas dauerhaft oder vorübergehend geben, damit er es benutzen kann. Sehr häufig in Hotelbeschreibungen, Firmenangeboten und E-Mails.',
  enExpl: 'Means to make something available to someone to use. Very common in hotel descriptions, company offers and emails.',
  example: { de: 'Wir stellen Ihnen gern ein Fahrrad zur Verfügung.', en: 'We\'ll be happy to provide you with a bicycle.' }
},

/* ---------------- Redewendungen ---------------- */
{
  id: 'p-schwein-haben',
  cat: 'reden', de: 'Schwein haben', tag: 'umgang',
  deExpl: 'Wörtlich: ein Schwein haben. Gemeint ist: unerwartet Glück haben, oft in einer knappen oder gefährlichen Situation. Es ist positiv gemeint und leicht humorvoll – kein Schimpfwort.',
  enExpl: 'Literally "to have a pig". It means to have unexpected luck, often in a tight spot. It is positive and slightly humorous, not an insult.',
  example: { de: 'Ich habe einen Stau umfahren und hatte Schwein: keine Verspätung.', en: 'I avoided a traffic jam and got lucky: no delay.' }
},
{
  id: 'p-daumendrehen',
  cat: 'reden', de: 'Da drückt der Schuh', tag: 'umgang',
  deExpl: 'Wörtlich: Da drückt der Schuh. Gemeint ist: Genau hier liegt das Problem. Man sagt es, wenn man den eigentlichen Kern eines Problems benennen will, oft nach langen Diskussionen.',
  enExpl: 'Literally "that\'s where the shoe pinches". It means that is exactly where the problem lies, often after a long discussion.',
  example: { de: 'Die Miete ist zu hoch – da drückt der Schuh.', en: 'The rent is too high – that\'s where the problem is.' }
},
{
  id: 'p-toene',
  cat: 'reden', de: 'Töne spucken', tag: 'umgang',
  deExpl: 'Wörtlich: Töne spucken. Gemeint ist: groß sprechen, drohen oder frech werden. Meist ungläubig oder warnend formuliert: <i>Du willst so mit mir reden?</i> Der Ausdruck ist umgangssprachlich und kann etwas aggressiv wirken.',
  enExpl: 'Literally "to spit sounds": to talk big, threaten or get cheeky. Usually said in disbelief or as a warning. Colloquial and may sound a bit aggressive.',
  example: { de: 'Jetzt spuck mal nicht so große Töne – das musst du erst beweisen.', en: 'Don\'t talk so big – you\'ll have to prove that first.' }
},
{
  id: 'p-alles-in-butter',
  cat: 'reden', de: 'Alles ist in Butter', tag: 'umgang',
  deExpl: '(Veraltet-idiomatisch) „Alles ist gut, das Problem ist gelöst.“ Der Ausdruck stammt aus dem 17. Jahrhundert und wird heute nur noch selten und scherzhaft benutzt; häufiger sagt man: <i>alles in Ordnung</i> oder <i>es läuft</i>.',
  enExpl: '(Old-fashioned idiom) "Everything is fine, the problem is solved." It dates from the 17th century and is rarely used today except humorously; people usually say "alles in Ordnung".',
  example: { de: 'Die Rechnung hat geklappt – alles in Butter.', en: 'The invoice worked out – all good.' }
},
{
  id: 'p-ins-wasser-fallen',
  cat: 'reden', de: 'ins Wasser fallen', tag: 'umgang',
  deExpl: 'Wörtlich: ins Wasser fallen. Gemeint ist: ein Plan oder Termin findet nicht statt, scheitert oder wird gestrichen. Sehr häufig für Feiern, Ausflüge und Termine.',
  enExpl: 'Literally "to fall into the water": a plan or appointment falls through or is cancelled. Very common for parties, trips and appointments.',
  example: { de: 'Unser Ausflug ist leider ins Wasser gefallen.', en: 'Unfortunately our trip fell through.' }
},
{
  id: 'p-kopf-gehts',
  cat: 'reden', de: 'Sich den Kopf zerbrechen', tag: 'umgang',
  deExpl: 'Wörtlich: sich den Kopf zerbrechen. Gemeint ist: sehr intensiv über eine Frage nachdenken, fast zu viel. Mit Dativ-Reflexivpronomen: <i>Ich zerbreche mir den Kopf.</i>',
  enExpl: 'Literally "to break one\'s head": to think very hard about something. Takes a dative reflexive pronoun.',
  example: { de: 'Ich zerbreche mir schon den ganzen Tag den Kopf darüber.', en: 'I\'ve been racking my brain about it all day.' }
},
{
  id: 'p-auf-dem-laufenden',
  cat: 'arbeit', de: 'auf dem Laufenden bleiben', tag: 'geschaeft',
  deExpl: 'Bedeutet: immer die aktuellen Informationen haben, nichts Wichtiges verpassen. Sehr häufig in E-Mails: <i>Ich halte Sie auf dem Laufenden.</i> = Ich informiere Sie regelmäßig.',
  enExpl: 'Means to always have the latest information. Very common in emails: "Ich halte Sie auf dem Laufenden" = I\'ll keep you posted.',
  example: { de: 'Ich halte Sie über den Stand der Dinge auf dem Laufenden.', en: 'I\'ll keep you updated on how things stand.' }
},
{
  id: 'p-es-faellt-mir-schwer',
  cat: 'gefuehle', de: 'Es fällt mir schwer, …', tag: 'alltag',
  deExpl: 'Bedeutet: Etwas ist für mich schwierig (emotional oder praktisch). Es ist eine ehrliche, zurückhaltende Art zu sagen, dass man ein Problem hat – höflicher als <i>ich kann das nicht</i>.',
  enExpl: 'Means something is difficult for me, emotionally or practically. A candid, restrained way of saying you have a problem – more polite than "ich kann das nicht".',
  example: { de: 'Es fällt mir schwer, mich von alten Dingen zu trennen.', en: 'I find it hard to part with old things.' }
},
{
  id: 'p-nichts-dafuer',
  cat: 'hoeflich', de: 'Nichts dafür können', tag: 'umgang',
  deExpl: 'Bedeutet: an einer unangenehmen Sache keine Schuld haben. Man benutzt es, um sich zu entschuldigen oder um Mitgefühl zu zeigen: <i>Dafür kannst du nichts.</i>',
  enExpl: 'Means to be blameless for an unpleasant situation. Used to excuse yourself or to show sympathy.',
  example: { de: 'Es ist schiefgelaufen, aber die Kollegin konnte nichts dafür.', en: 'It went wrong, but the colleague couldn\'t help it.' }
},
{
  id: 'p-ich-bin-grad-unterwegs',
  cat: 'alltag', de: 'Ich bin gerade unterwegs', tag: 'alltag',
  deExpl: 'Sehr übliche Ausrede oder Information: Ich bin nicht zu Hause, ich bin auf dem Weg irgendwohin. Typisch am Telefon. Kurzform in Chats: <i>bin unterwegs</i>.',
  enExpl: 'Very common: I am not at home, I\'m on my way somewhere. Typical on the phone. Chat short form: "bin unterwegs".',
  example: { de: 'Ich rufe später zurück, ich bin gerade unterwegs.', en: 'I\'ll call back later, I\'m on the move right now.' }
},
{
  id: 'p-bescheid',
  cat: 'hoeflich', de: 'Sag Bescheid, wenn …', tag: 'alltag',
  deExpl: 'Bedeutet: Informiere mich, falls etwas passiert oder du etwas brauchst. Sehr hilfsbereit und freundlich. In formellen Situationen: <i>Geben Sie mir bitte Bescheid.</i>',
  enExpl: 'Means "let me know if …". Very helpful and friendly. In formal settings: "Geben Sie mir bitte Bescheid."',
  example: { de: 'Sag Bescheid, wenn du Hilfe brauchst.', en: 'Let me know if you need help.' }
},
{
  id: 'p-frag-nicht',
  cat: 'reden', de: 'Frag nicht!', tag: 'umgang',
  deExpl: 'Kurze Antwort, die sagt: Die Sache ist kompliziert oder unangenehm, ich will jetzt nicht darüber reden. Mit freundlichem Ton ist es humorvoll, mit genervtem Ton eine Abwehr.',
  enExpl: 'A short reply meaning: the matter is complicated or unpleasant, I don\'t want to talk about it now. Humorous in a friendly tone, defensive in an annoyed tone.',
  example: { de: 'Wie war das Meeting? – Frag nicht!', en: 'How was the meeting? – Don\'t ask!' }
},
{
  id: 'p-eine-frage',
  cat: 'hoeflich', de: 'Ich hätte da mal eine Frage', tag: 'alltag',
  deExpl: 'Sehr freundliche Einleitung, bevor man jemanden etwas fragt. <i>Mal</i> und <i>hätte</i> machen die Frage klein und unaufdringlich – gut geeignet in Vorlesungen, im Büro und im Laden.',
  enExpl: 'A very friendly lead-in before asking someone something. "Mal" and "hätte" make the question small and unobtrusive.',
  example: { de: 'Ich hätte da mal eine Frage zur Anmeldung.', en: 'I have a quick question about the registration.' }
},
{
  id: 'p-mir-ist-danach',
  cat: 'gefuehle', de: 'Mir ist nicht danach', tag: 'umgang',
  deExpl: 'Bedeutet: Ich habe jetzt keine Lust darauf / es passt mir gerade nicht emotional. Mit Dativ (<i>mir</i>), weil es ein Zustand ist. Alternativ: <i>Mir ist nicht danach zumute.</i>',
  enExpl: 'Means "I don\'t feel like it right now". Takes the dative ("mir") because it describes a state.',
  example: { de: 'Wir könnten heute ausgehen. – Mir ist nicht danach, ich bin müde.', en: 'We could go out tonight. – I don\'t feel like it, I\'m tired.' }
},
{
  id: 'p-schauen-wir-mal',
  cat: 'alltag', de: 'Schauen wir mal', tag: 'umgang',
  deExpl: 'Bedeutet: Wir warten ab und sehen dann weiter. Sehr typisch für unverbindliche Antworten. <i>Mal</i> ist hier eine Modalpartikel, die die Aussage offen und locker hält.',
  enExpl: 'Means "let\'s wait and see". Very typical for non-committal answers. "Mal" is a modal particle that keeps the statement open and casual.',
  example: { de: 'Ob das klappt? – Schauen wir mal.', en: 'Will that work out? – We\'ll see.' }
}
];
