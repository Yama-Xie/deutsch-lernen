/* ============================================================
   Hörverstehen-Texte  ·  A1 – B2
   { id, level, title, topic, lines:[{spk, de, en}], questions:[{q, options, answer, why}] }
   Sprecher-Kürzel: A, B, C → Namen werden im UI gemappt.
   ============================================================ */

const LISTENING = [

/* ---------------------------------------------------- A1 */
{
  id: 'h-a1-kursanmeldung',
  level: 'A1',
  title: 'An der Sprachschule',
  topic: 'Anmeldung · Alltag',
  intro: 'Anna kommt an die Rezeption einer Sprachschule und möchte einen Deutschkurs buchen.',
  lines: [
    { spk: 'A', de: 'Guten Tag! Kann ich Ihnen helfen?', en: 'Good day! Can I help you?' },
    { spk: 'B', de: 'Ja, guten Tag. Ich suche einen Deutschkurs für Anfänger.', en: 'Yes, good day. I\'m looking for a German course for beginners.' },
    { spk: 'A', de: 'Sehr gern. Wir haben einen Kurs am Montag und einen am Donnerstag.', en: 'Certainly. We have a course on Monday and one on Thursday.' },
    { spk: 'B', de: 'Wann ist der Kurs am Montag?', en: 'When is the Monday course?' },
    { spk: 'A', de: 'Von 18 bis 20 Uhr, zweimal pro Woche.', en: 'From 6 to 8 p.m., twice a week.' },
    { spk: 'B', de: 'Das ist gut. Ich arbeite bis 17 Uhr. Wie teuer ist der Kurs?', en: 'That\'s good. I work until 5 p.m. How much is the course?' },
    { spk: 'A', de: 'Vierhundertzwanzig Euro für drei Monate. Bücher sind inklusive.', en: 'Four hundred and twenty euros for three months. Books are included.' },
    { spk: 'B', de: 'Perfekt. Kann ich mich heute anmelden?', en: 'Perfect. Can I register today?' },
    { spk: 'A', de: 'Ja, natürlich. Füllen Sie bitte dieses Formular aus.', en: 'Yes, of course. Please fill in this form.' }
  ],
  questions: [
    { q: 'Welchen Kurs sucht die Person?', options: ['Einen Spanischkurs', 'Einen Deutschkurs für Anfänger', 'Einen Englischkurs'], answer: 1, why: 'Der Satz lautet: „Ich suche einen Deutschkurs für Anfänger.“' },
    { q: 'Wann findet der Kurs statt?', options: ['Montags von 18 bis 20 Uhr', 'Montags von 8 bis 10 Uhr', 'Donnerstags von 17 bis 19 Uhr'], answer: 0, why: '„Von 18 bis 20 Uhr, zweimal pro Woche.“' },
    { q: 'Was kostet der Kurs?', options: ['210 Euro', '420 Euro', '480 Euro'], answer: 1, why: '„Vierhundertzwanzig Euro für drei Monate.“' },
    { q: 'Warum passt der Kurs der Person?', options: ['Weil er billig ist', 'Weil sie/er bis 17 Uhr arbeitet', 'Weil er am Wochenende ist'], answer: 1, why: 'Der Kurs beginnt um 18 Uhr, die Person arbeitet bis 17 Uhr.' }
  ]
},
{
  id: 'h-a1-supermarkt',
  level: 'A1',
  title: 'Im Supermarkt',
  topic: 'Einkaufen · Zahlen',
  intro: 'Ein kurzes Gespräch an der Kasse.',
  lines: [
    { spk: 'A', de: 'Guten Tag, zusammen oder getrennt?', en: 'Good day, together or separately?' },
    { spk: 'B', de: 'Zusammen, bitte. Haben Sie auch Zeitungen?', en: 'Together, please. Do you also have newspapers?' },
    { spk: 'A', de: 'Ja, dort hinten links, neben der Kasse.', en: 'Yes, back there on the left, next to the checkout.' },
    { spk: 'B', de: 'Danke. Und ich brauche noch eine Tüte.', en: 'Thanks. And I still need a bag.' },
    { spk: 'A', de: 'Die Tüte kostet zwanzig Cent. Zusammen sind das dreiundzwanzig Euro fünfzig.', en: 'The bag costs twenty cents. Altogether that\'s twenty-three euros fifty.' },
    { spk: 'B', de: 'Kann ich mit Karte bezahlen?', en: 'Can I pay by card?' },
    { spk: 'A', de: 'Natürlich. Bitte schön – und hier ist Ihr Kassenbon.', en: 'Of course. Here you go – and here is your receipt.' }
  ],
  questions: [
    { q: 'Was möchte der Kunde zusätzlich kaufen?', options: ['Eine Flasche Wasser', 'Eine Zeitung und eine Tüte', 'Ein Brot'], answer: 1, why: 'Er fragt nach Zeitungen und braucht noch eine Tüte.' },
    { q: 'Wo liegen die Zeitungen?', options: ['Hinten links neben der Kasse', 'Vorne am Eingang', 'Neben dem Brot'], answer: 0, why: '„Dort hinten links, neben der Kasse.“' },
    { q: 'Wie viel muss der Kunde bezahlen?', options: ['20,50 Euro', '23,50 Euro', '25,30 Euro'], answer: 1, why: '„Zusammen sind das dreiundzwanzig Euro fünfzig.“' }
  ]
},
{
  id: 'h-a1-nachbarin',
  level: 'A1',
  title: 'Die neue Nachbarin',
  topic: 'Wohnen · Kennenlernen',
  intro: 'Zwei Nachbarn sprechen im Hausflur miteinander.',
  lines: [
    { spk: 'A', de: 'Hallo! Sind Sie die Neue aus dem dritten Stock?', en: 'Hello! Are you the new person from the third floor?' },
    { spk: 'B', de: 'Ja, genau. Ich heiße Lea. Ich bin letzte Woche eingezogen.', en: 'Yes, exactly. I\'m Lea. I moved in last week.' },
    { spk: 'A', de: 'Willkommen! Ich bin Herr Krause, ich wohne im zweiten Stock.', en: 'Welcome! I\'m Mr Krause, I live on the second floor.' },
    { spk: 'B', de: 'Freut mich. Die Wohnung ist schön, aber die Heizung funktioniert nicht.', en: 'Nice to meet you. The flat is nice, but the heating doesn\'t work.' },
    { spk: 'A', de: 'Oh, das tut mir leid. Der Hausmeister kommt immer am Dienstag.', en: 'Oh, I\'m sorry. The caretaker always comes on Tuesdays.' },
    { spk: 'B', de: 'Gut zu wissen. Haben Sie vielleicht einen Schlüssel für den Keller?', en: 'Good to know. Do you perhaps have a key for the basement?' },
    { spk: 'A', de: 'Nein, den bekommen Sie im Büro. Das ist im Erdgeschoss rechts.', en: 'No, you get that at the office. It\'s on the ground floor, on the right.' }
  ],
  questions: [
    { q: 'Wo wohnt Lea?', options: ['Im Erdgeschoss', 'Im zweiten Stock', 'Im dritten Stock'], answer: 2, why: '„Sind Sie die Neue aus dem dritten Stock?“ – Ja.' },
    { q: 'Was funktioniert nicht in der Wohnung?', options: ['Das Wasser', 'Die Heizung', 'Der Aufzug'], answer: 1, why: '„… aber die Heizung funktioniert nicht.“' },
    { q: 'Wann kommt der Hausmeister?', options: ['Am Montag', 'Am Dienstag', 'Am Donnerstag'], answer: 1, why: '„Der Hausmeister kommt immer am Dienstag.“' },
    { q: 'Wo bekommt Lea den Kellerschlüssel?', options: ['Bei Herrn Krause', 'Im Büro im Erdgeschoss', 'Beim Hausmeister'], answer: 1, why: '„Den bekommen Sie im Büro. Das ist im Erdgeschoss rechts.“' }
  ]
},
{
  id: 'h-a1-arzttermin',
  level: 'A1',
  title: 'Ein Termin beim Arzt',
  topic: 'Gesundheit · Telefon',
  intro: 'Eine Patientin ruft in einer Arztpraxis an.',
  lines: [
    { spk: 'A', de: 'Praxis Doktor Weber, guten Morgen. Was kann ich für Sie tun?', en: 'Dr Weber\'s practice, good morning. What can I do for you?' },
    { spk: 'B', de: 'Guten Morgen. Ich möchte einen Termin machen. Ich habe Halsschmerzen und Fieber.', en: 'Good morning. I\'d like to make an appointment. I have a sore throat and a fever.' },
    { spk: 'A', de: 'Haben Sie heute Zeit? Um 15 Uhr wäre noch etwas frei.', en: 'Do you have time today? There\'s still something free at 3 p.m.' },
    { spk: 'B', de: 'Heute geht es leider nicht. Ich arbeite bis 17 Uhr.', en: 'Today doesn\'t work unfortunately. I work until 5 p.m.' },
    { spk: 'A', de: 'Kein Problem. Dann morgen um 8 Uhr 30?', en: 'No problem. Then tomorrow at 8:30?' },
    { spk: 'B', de: 'Ja, das passt. Muss ich einen Termin bezahlen?', en: 'Yes, that works. Do I have to pay for an appointment?' },
    { spk: 'A', de: 'Nein, nein. Bringen Sie bitte Ihre Versichertenkarte mit.', en: 'No, no. Please bring your insurance card.' }
  ],
  questions: [
    { q: 'Welche Beschwerden hat die Patientin?', options: ['Bauchschmerzen', 'Halsschmerzen und Fieber', 'Kopfschmerzen'], answer: 1, why: '„Ich habe Halsschmerzen und Fieber.“' },
    { q: 'Wann ist der neue Termin?', options: ['Heute um 15 Uhr', 'Morgen um 8:30 Uhr', 'Morgen um 15 Uhr'], answer: 1, why: '„Dann morgen um 8 Uhr 30?“ – „Ja, das passt.“' },
    { q: 'Was soll die Patientin mitbringen?', options: ['Ihre Versichertenkarte', 'Geld', 'Ein Rezept'], answer: 0, why: '„Bringen Sie bitte Ihre Versichertenkarte mit.“' }
  ]
},

/* ---------------------------------------------------- A2 */
{
  id: 'h-a2-wohnungssuche',
  level: 'A2',
  title: 'Wohnungssuche',
  topic: 'Wohnen · Telefonat',
  intro: 'Ein Mann ruft wegen einer Anzeige für eine Wohnung an.',
  lines: [
    { spk: 'A', de: 'Hallo, Sie haben wegen der Wohnung angerufen?', en: 'Hello, you called about the flat?' },
    { spk: 'B', de: 'Ja, genau. Ich habe Ihre Anzeige im Internet gesehen. Ist die Wohnung noch frei?', en: 'Yes, exactly. I saw your ad online. Is the flat still available?' },
    { spk: 'A', de: 'Ja, ab dem ersten Oktober. Sie hat zwei Zimmer, eine Küche und einen Balkon.', en: 'Yes, from the first of October. It has two rooms, a kitchen and a balcony.' },
    { spk: 'B', de: 'Wie groß ist die Wohnung und wie hoch ist die Miete?', en: 'How big is the flat and how high is the rent?' },
    { spk: 'A', de: 'Sechzig Quadratmeter, achtzehn Euro kalt. Ich muss Ihnen aber sagen: Die Wohnung ist im vierten Stock, und es gibt keinen Aufzug.', en: 'Sixty square metres, 18 euros cold rent. I must tell you though: the flat is on the fourth floor and there is no lift.' },
    { spk: 'B', de: 'Das ist kein Problem, ich bin noch fit. Wann könnte ich die Wohnung sehen?', en: 'That\'s no problem, I\'m still fit. When could I view the flat?' },
    { spk: 'A', de: 'Am Samstag zwischen zehn und zwölf. Bitte bringen Sie die üblichen Unterlagen mit.', en: 'On Saturday between ten and twelve. Please bring the usual documents.' },
    { spk: 'B', de: 'Gut. Vielen Dank für die Informationen. Bis Samstag!', en: 'Good. Many thanks for the information. See you Saturday!' }
  ],
  questions: [
    { q: 'Ab wann ist die Wohnung frei?', options: ['Ab dem 1. September', 'Ab dem 1. Oktober', 'Sofort'], answer: 1, why: '„Ja, ab dem ersten Oktober.“' },
    { q: 'Wie groß ist die Wohnung?', options: ['40 Quadratmeter', '60 Quadratmeter', '80 Quadratmeter'], answer: 1, why: '„Sechzig Quadratmeter.“' },
    { q: 'Was ist der Nachteil der Wohnung?', options: ['Sie ist zu teuer.', 'Sie liegt im vierten Stock und hat keinen Aufzug.', 'Sie hat keinen Balkon.'], answer: 1, why: 'Der Vermieter sagt es ausdrücklich: vierter Stock, kein Aufzug.' },
    { q: 'Wann kann der Interessent die Wohnung sehen?', options: ['Am Freitagabend', 'Am Samstag von 10 bis 12 Uhr', 'Am Sonntagmorgen'], answer: 1, why: '„Am Samstag zwischen zehn und zwölf.“' }
  ]
},
{
  id: 'h-a2-job',
  level: 'A2',
  title: 'Ein neuer Job',
  topic: 'Arbeit · Vorstellungsgespräch',
  intro: 'Ein Vorstellungsgespräch in einem kleinen Unternehmen.',
  lines: [
    { spk: 'A', de: 'Guten Tag, Frau Bergmann. Nehmen Sie Platz. Erzählen Sie mir bitte etwas über sich.', en: 'Good day, Ms Bergmann. Please have a seat. Tell me a little about yourself.' },
    { spk: 'B', de: 'Gern. Ich habe drei Jahre als Verkäuferin gearbeitet und spreche Englisch und ein wenig Spanisch.', en: 'With pleasure. I worked as a sales assistant for three years and speak English and a little Spanish.' },
    { spk: 'A', de: 'Warum möchten Sie zu uns wechseln?', en: 'Why do you want to move to us?' },
    { spk: 'B', de: 'Weil ich gern mehr Verantwortung hätte. Bei meiner alten Firma gibt es dafür keine Möglichkeit.', en: 'Because I would like to have more responsibility. At my old company there is no opportunity for that.' },
    { spk: 'A', de: 'Verstehe. Die Stelle wäre von Montag bis Freitag, manchmal am Samstag.', en: 'I see. The position would be Monday to Friday, sometimes Saturday.' },
    { spk: 'B', de: 'Samstag ist kein Problem. Wie viele Mitarbeiter hat Ihr Team?', en: 'Saturday is no problem. How many employees are in your team?' },
    { spk: 'A', de: 'Sechs Leute. Wir melden uns bis Ende der Woche bei Ihnen.', en: 'Six people. We\'ll get back to you by the end of the week.' }
  ],
  questions: [
    { q: 'Wie lange hat Frau Bergmann als Verkäuferin gearbeitet?', options: ['Ein Jahr', 'Drei Jahre', 'Sechs Jahre'], answer: 1, why: '„Ich habe drei Jahre als Verkäuferin gearbeitet.“' },
    { q: 'Warum will sie die Stelle?', options: ['Wegen des Gehalts', 'Wegen mehr Verantwortung', 'Weil sie umziehen möchte'], answer: 1, why: '„Weil ich gern mehr Verantwortung hätte.“' },
    { q: 'Die Stelle ist manchmal …', options: ['am Abend', 'am Samstag', 'am Sonntag'], answer: 1, why: '„… manchmal am Samstag.“' },
    { q: 'Wann kommt die Antwort?', options: ['Bis Ende der Woche', 'Nächsten Monat', 'Heute Abend'], answer: 0, why: '„Wir melden uns bis Ende der Woche.“' }
  ]
},
{
  id: 'h-a2-reise',
  level: 'A2',
  title: 'Eine Reise planen',
  topic: 'Reisen · Freizeit',
  intro: 'Freunde sprechen über einen Wochenendausflug.',
  lines: [
    { spk: 'A', de: 'Was machen wir am Wochenende? Hast du schon eine Idee?', en: 'What are we doing this weekend? Do you have an idea yet?' },
    { spk: 'B', de: 'Ich möchte gern an die Ostsee fahren. Mit dem Zug dauert es drei Stunden.', en: 'I\'d like to go to the Baltic Sea. By train it takes three hours.' },
    { spk: 'A', de: 'Das ist weit. Hättest du nicht Lust auf etwas, das näher ist?', en: 'That\'s far. Wouldn\'t you like something closer?' },
    { spk: 'B', de: 'Doch, eigentlich schon. Aber wir haben beide lange nicht geschwommen.', en: 'Yeah, actually maybe. But neither of us has swum in a long time.' },
    { spk: 'A', de: 'Also gut. Nehmen wir den Zug am Samstag um sieben. Der kostet nur neunzehn Euro mit dem Sparpreis.', en: 'Alright then. Let\'s take the train on Saturday at seven. It only costs nineteen euros with the saver fare.' },
    { spk: 'B', de: 'Perfekt. Ich buche die Tickets online und suche eine Unterkunft für eine Nacht.', en: 'Perfect. I\'ll book the tickets online and look for accommodation for one night.' },
    { spk: 'A', de: 'Und ich packe Brote für die Fahrt ein. Wunderbar!', en: 'And I\'ll pack some sandwiches for the trip. Wonderful!' }
  ],
  questions: [
    { q: 'Wohin wollen die beiden fahren?', options: ['An die Ostsee', 'In die Berge', 'Nach Hamburg'], answer: 0, why: '„Ich möchte gern an die Ostsee fahren.“' },
    { q: 'Warum will B nicht in die Nähe?', options: ['Weil sie gern schwimmen möchten', 'Weil es dort zu teuer ist', 'Weil sie müde sind'], answer: 0, why: '„Aber wir haben beide lange nicht geschwommen.“' },
    { q: 'Wie viel kostet der Zug?', options: ['19 Euro', '90 Euro', '29 Euro'], answer: 0, why: '„… nur neunzehn Euro mit dem Sparpreis.“' },
    { q: 'Wer kümmert sich um die Unterkunft?', options: ['A', 'B', 'Beide zusammen'], answer: 1, why: 'B sagt: „… suche eine Unterkunft für eine Nacht.“' }
  ]
},
{
  id: 'h-a2-umzug',
  level: 'A2',
  title: 'Hilfe beim Umzug',
  topic: 'Alltag · Vereinbarungen',
  intro: 'Zwei Kollegen sprechen über das kommende Wochenende.',
  lines: [
    { spk: 'A', de: 'Du, ich ziehe am Samstag um. Kannst du mir helfen?', en: 'Hey, I\'m moving on Saturday. Can you help me?' },
    { spk: 'B', de: 'Wann fängst du an? Ich muss bis zwölf arbeiten.', en: 'When do you start? I have to work until twelve.' },
    { spk: 'A', de: 'Wir fangen um zwei an. Ich habe einen Transporter gemietet.', en: 'We\'re starting at two. I\'ve rented a van.' },
    { spk: 'B', de: 'Gut. Aber ich muss um sieben Uhr abends zu einer Geburtstagsfeier.', en: 'Good. But I have to go to a birthday party at seven in the evening.' },
    { spk: 'A', de: 'Das reicht. Am meisten Arbeit ist der Schrank. Er ist sehr schwer.', en: 'That\'s enough. The hardest part is the wardrobe. It\'s very heavy.' },
    { spk: 'B', de: 'Dann brauchen wir jemanden, der kräftig anpacken kann. Ich frage Martin.', en: 'Then we need someone who can lend a hand with strength. I\'ll ask Martin.' },
    { spk: 'A', de: 'Gute Idee. Danach gibt es Pizza für alle.', en: 'Good idea. Afterwards there\'s pizza for everyone.' }
  ],
  questions: [
    { q: 'Wann fangen sie mit dem Umzug an?', options: ['Um zwei Uhr', 'Um zwölf Uhr', 'Um sieben Uhr'], answer: 0, why: '„Wir fangen um zwei an.“' },
    { q: 'Warum muss B um sieben Uhr gehen?', options: ['Weil er arbeiten muss', 'Wegen einer Geburtstagsfeier', 'Weil der Transporter zurück muss'], answer: 1, why: '„… zu einer Geburtstagsfeier.“' },
    { q: 'Was ist das schwierigste Möbelstück?', options: ['Die Couch', 'Der Schrank', 'Der Tisch'], answer: 1, why: '„Am meisten Arbeit ist der Schrank.“' },
    { q: 'Was bekommen die Helfer?', options: ['Geld', 'Pizza', 'Ein Geschenk'], answer: 1, why: '„Danach gibt es Pizza für alle.“' }
  ]
},

/* ---------------------------------------------------- B1 */
{
  id: 'h-b1-weiterbildung',
  level: 'B1',
  title: 'Weiterbildung im Beruf',
  topic: 'Arbeit · Bildung',
  intro: 'Eine Radiointerviewsituation: Eine Mitarbeiterin berichtet über eine Weiterbildung.',
  lines: [
    { spk: 'A', de: 'Frau Yilmaz, Sie machen seit einem halben Jahr eine Weiterbildung. Wie ist es dazu gekommen?', en: 'Ms Yilmaz, you\'ve been doing further training for six months. How did that come about?' },
    { spk: 'B', de: 'Mein Arbeitgeber hat angeboten, die Kosten zu übernehmen, wenn ich die Hälfte meiner Freizeit investiere. Das habe ich gemacht.', en: 'My employer offered to cover the costs if I invest half of my free time. That\'s what I did.' },
    { spk: 'A', de: 'Wie sah Ihr Alltag während dieser Zeit aus?', en: 'What did your everyday life look like during that time?' },
    { spk: 'B', de: 'An drei Abenden in der Woche hatte ich Online-Unterricht, dazu kam am Samstag ein Praxistag. Es war anstrengend, aber ich habe viel gelernt.', en: 'On three evenings a week I had online classes, plus a practical day on Saturday. It was exhausting, but I learned a lot.' },
    { spk: 'A', de: 'Was hat Ihnen am besten gefallen?', en: 'What did you like best?' },
    { spk: 'B', de: 'Der Austausch mit den Kollegen aus anderen Abteilungen. Ich habe verstanden, wie unsere Prozesse wirklich zusammenhängen.', en: 'The exchange with colleagues from other departments. I understood how our processes really fit together.' },
    { spk: 'A', de: 'Würden Sie es anderen empfehlen?', en: 'Would you recommend it to others?' },
    { spk: 'B', de: 'Auf jeden Fall – aber nur, wenn man weiß, worauf man sich einlässt. Ohne die Unterstützung meiner Familie hätte ich es nicht geschafft.', en: 'Definitely – but only if you know what you\'re getting into. Without my family\'s support I wouldn\'t have managed it.' }
  ],
  questions: [
    { q: 'Wer hat die Kosten für die Weiterbildung übernommen?', options: ['Frau Yilmaz selbst', 'Der Arbeitgeber', 'Die Familie'], answer: 1, why: '„Mein Arbeitgeber hat angeboten, die Kosten zu übernehmen …“' },
    { q: 'Wie war der Zeitplan?', options: ['Drei Abende pro Woche und Samstag', 'Jeden Tag Online-Unterricht', 'Nur am Wochenende'], answer: 0, why: '„An drei Abenden in der Woche … am Samstag ein Praxistag.“' },
    { q: 'Was hat ihr besonders gut gefallen?', options: ['Die Prüfungen', 'Der Austausch mit Kollegen aus anderen Abteilungen', 'Die Online-Plattform'], answer: 1, why: '„Der Austausch mit den Kollegen aus anderen Abteilungen.“' },
    { q: 'Wovon hängt ihre Empfehlung ab?', options: ['Von den Kosten', 'Davon, ob man weiß, worauf man sich einlässt', 'Vom Arbeitgeber'], answer: 1, why: '„… aber nur, wenn man weiß, worauf man sich einlässt.“' }
  ]
},
{
  id: 'h-b1-verkehr',
  level: 'B1',
  title: 'Verkehr in der Stadt',
  topic: 'Umwelt · Stadtleben',
  intro: 'Ein Gespräch zwischen zwei Freundinnen über den Verkehr in ihrer Stadt.',
  lines: [
    { spk: 'A', de: 'Seit die neue Fahrradstraße offen ist, bin ich viel schneller in der Arbeit.', en: 'Since the new cycle street opened, I get to work much faster.' },
    { spk: 'B', de: 'Ich bin da hin- und hergerissen. Für Radfahrer ist es super, aber die Autofahrer brauchen jetzt andere Wege.', en: 'I\'m torn. For cyclists it\'s great, but drivers now need other routes.' },
    { spk: 'A', de: 'Stimmt. Ein Bekannter von mir fährt mit dem Auto und hat sich beschwert, dass er zehn Minuten länger braucht.', en: 'True. An acquaintance of mine drives and complained that he needs ten minutes longer.' },
    { spk: 'B', de: 'Auf der anderen Seite werden in der Theorie weniger Unfälle passieren. In Kopenhagen hat das gut funktioniert.', en: 'On the other hand, in theory there will be fewer accidents. In Copenhagen that worked well.' },
    { spk: 'A', de: 'Ist es denn schon zu früh, um Ergebnisse zu beurteilen?', en: 'Is it too early to judge the results?' },
    { spk: 'B', de: 'Nach drei Monaten wohl schon. Die Stadt will im Herbst Zahlen vorlegen.', en: 'After three months, probably yes. The city plans to present figures in autumn.' },
    { spk: 'A', de: 'Dann warten wir ab. Ich genieße jedenfalls die ruhigeren Straßen.', en: 'Then let\'s wait and see. In any case, I\'m enjoying the quieter streets.' }
  ],
  questions: [
    { q: 'Was ist neu in der Stadt?', options: ['Eine U-Bahn-Linie', 'Eine Fahrradstraße', 'Eine Autostraße'], answer: 1, why: '„Seit die neue Fahrradstraße offen ist …“' },
    { q: 'Wie empfindet B die Situation?', options: ['Eindeutig positiv', 'Eindeutig negativ', 'Hin- und hergerissen'], answer: 2, why: 'Sie sagt selbst: „Ich bin da hin- und hergerissen.“' },
    { q: 'Wie viel länger braucht der Bekannte mit dem Auto?', options: ['Zehn Minuten', 'Drei Minuten', 'Eine halbe Stunde'], answer: 0, why: '„… dass er zehn Minuten länger braucht.“' },
    { q: 'Wann gibt es Zahlen zur Entwicklung?', options: ['Im Frühling', 'Im Herbst', 'In zwei Jahren'], answer: 1, why: '„Die Stadt will im Herbst Zahlen vorlegen.“' }
  ]
},
{
  id: 'h-b1-ernaehrung',
  level: 'B1',
  title: 'Gesunde Ernährung',
  topic: 'Gesundheit · Gewohnheiten',
  intro: 'Ein Podcast-Gespräch über Ernährung im Alltag.',
  lines: [
    { spk: 'A', de: 'Viele Menschen wollen gesünder essen, aber im Alltag scheitert es oft. Woran liegt das?', en: 'Many people want to eat more healthily, but everyday life often gets in the way. Why is that?' },
    { spk: 'B', de: 'Meistens nicht am Willen, sondern an der Zeit. Wenn man um Sieben nach Hause kommt, greift man nicht mehr zum Kochlöffel, sondern zum Telefon.', en: 'Usually not a matter of willpower but of time. When you get home at seven, you don\'t reach for a spoon – you reach for your phone.' },
    { spk: 'A', de: 'Was raten Sie konkret?', en: 'What do you recommend specifically?' },
    { spk: 'B', de: 'Am Sonntag ein paar Mahlzeiten vorbereiten. Das klingt banal, aber es funktioniert besser als jeder Vorsatz.', en: 'Prepare a few meals on Sunday. It sounds trivial, but it works better than any resolution.' },
    { spk: 'A', de: 'Und was ist mit dem Essen in der Kantine?', en: 'And what about eating in the canteen?' },
    { spk: 'B', de: 'Da hilft es, sich vorher zu entscheiden, statt spontan zu wählen. Wer erst am Buffet überlegt, nimmt statistisch mehr Fett und Zucker.', en: 'It helps to decide in advance rather than choosing spontaneously. Anyone who only thinks at the buffet takes in more fat and sugar, statistically.' },
    { spk: 'A', de: 'Also: planen statt verbieten?', en: 'So: plan rather than forbid?' },
    { spk: 'B', de: 'Genau. Verbote halten selten länger als zwei Wochen.', en: 'Exactly. Bans rarely last longer than two weeks.' }
  ],
  questions: [
    { q: 'Was ist laut B der Hauptgrund für schlechtes Essverhalten?', options: ['Fehlender Wille', 'Zeitmangel', 'Zu hohe Preise'], answer: 1, why: '„Meistens nicht am Willen, sondern an der Zeit.“' },
    { q: 'Welchen konkreten Tipp gibt B?', options: ['Mehr Sport machen', 'Am Sonntag Mahlzeiten vorbereiten', 'Kein Fleisch essen'], answer: 1, why: '„Am Sonntag ein paar Mahlzeiten vorbereiten.“' },
    { q: 'Was sollte man in der Kantine tun?', options: ['Vorher entscheiden', 'Das Buffet meiden', 'Kein Dessert essen'], answer: 0, why: '„… sich vorher zu entscheiden, statt spontan zu wählen.“' },
    { q: 'Wie steht B zu Verboten?', options: ['Sie sind die beste Lösung.', 'Sie halten selten lange.', 'Sie sind illegal.'], answer: 1, why: '„Verbote halten selten länger als zwei Wochen.“' }
  ]
},
{
  id: 'h-b1-stadt-land',
  level: 'B1',
  title: 'Stadt oder Land?',
  topic: 'Gesellschaft · Lebensstil',
  intro: 'Zwei Personen mit unterschiedlichen Lebensmodellen erzählen.',
  lines: [
    { spk: 'A', de: 'Ich lebe seit fünf Jahren in Berlin und könnte mir nichts anderes mehr vorstellen. Alles ist in der Nähe.', en: 'I\'ve lived in Berlin for five years and can\'t imagine anything else. Everything is nearby.' },
    { spk: 'B', de: 'Ich habe es umgekehrt gemacht. Nach dem Studium zurück in mein Dorf – viele dachten, ich bin verrückt.', en: 'I did the opposite. After university I went back to my village – many thought I was crazy.' },
    { spk: 'A', de: 'Fehlt dir nicht die Kultur? Keine Konzerte, keine Museen?', en: 'Don\'t you miss culture? No concerts, no museums?' },
    { spk: 'B', de: 'Doch, manchmal. Aber dafür habe ich ein Haus mit Garten und zahle die Hälfte der Miete. Und nach Berlin fahre ich zwei Stunden.', en: 'Yes, sometimes. But in return I have a house with a garden and pay half the rent. And I can drive to Berlin in two hours.' },
    { spk: 'A', de: 'Und wie ist es beruflich? Du arbeitest doch auch remote, oder?', en: 'And what about work? You work remotely too, right?' },
    { spk: 'B', de: 'Genau. Ohne Internet wäre das nicht möglich. Drei Tage von zu Hause, zwei Tage im Büro.', en: 'Exactly. Without the internet that wouldn\'t be possible. Three days from home, two days at the office.' },
    { spk: 'A', de: 'Fair. Ich gebe zu: Manchmal beneide ich dich um die Ruhe.', en: 'Fair enough. I admit: sometimes I envy you for the calm.' }
  ],
  questions: [
    { q: 'Wo lebt A?', options: ['In Berlin', 'In einem Dorf', 'In Hamburg'], answer: 0, why: '„Ich lebe seit fünf Jahren in Berlin …“' },
    { q: 'Was ist Bs wichtigster Vorteil?', options: ['Günstigere Miete und Natur', 'Kürzere Arbeitswege', 'Bessere Schulen'], answer: 0, why: '„… ein Haus mit Garten und zahle die Hälfte der Miete.“' },
    { q: 'Wie arbeitet B?', options: ['Nur im Büro', 'Drei Tage zu Hause, zwei im Büro', 'Nur abends'], answer: 1, why: '„Drei Tage von zu Hause, zwei Tage im Büro.“' },
    { q: 'Was gibt A am Ende zu?', options: ['Dass er/sie umziehen will', 'Dass er/sie manchmal die Ruhe beneidet', 'Dass es ihm/ihr zu teuer ist'], answer: 1, why: '„Manchmal beneide ich dich um die Ruhe.“' }
  ]
},

/* ---------------------------------------------------- B2 */
{
  id: 'h-b2-ki-beruf',
  level: 'B2',
  title: 'Künstliche Intelligenz und Beruf',
  topic: 'Technologie · Debatte',
  intro: 'Ausschnitt einer Podiumsdiskussion aus dem Radio.',
  lines: [
    { spk: 'A', de: 'Herr Doktor Neumann, Sie sagen, künstliche Intelligenz werde weniger Arbeitsplätze vernichten, als viele befürchten. Wie kommen Sie zu dieser Einschätzung?', en: 'Dr Neumann, you say AI will destroy fewer jobs than many fear. How do you arrive at that assessment?' },
    { spk: 'B', de: 'Weil sich Tätigkeiten verschieben, nicht Berufe verschwinden. Bestimmte Routineaufgaben werden automatisiert, während die Anforderungen an Koordination und Bewertung wachsen.', en: 'Because activities shift, not professions disappear. Certain routine tasks get automated while demands for coordination and judgement grow.' },
    { spk: 'A', de: 'Das klingt optimistisch. Kritiker behaupten hingegen, dass vor allem einfache Tätigkeiten betroffen seien – und gerade die Beschäftigten mit geringer Qualifikation keine Zeit hätten, sich umzuschulen.', en: 'That sounds optimistic. Critics, on the other hand, claim that simple activities are especially affected – and precisely the low-skilled workers would have no time to retrain.' },
    { spk: 'B', de: 'Dieser Einwand ist berechtigt. Das Problem ist aber weniger die Technologie als die Weiterbildungspolitik. Wenn wir Qualifizierung als betriebliche Routine verankern, ließe sich ein großer Teil der Risiken abfedern.', en: 'That objection is justified. But the problem is less the technology than education policy. If we anchor qualification as a routine part of business, a large part of the risks could be cushioned.' },
    { spk: 'A', de: 'Und wer soll das bezahlen?', en: 'And who is supposed to pay for that?' },
    { spk: 'B', de: 'Letztlich alle, die profitieren. Unternehmen, die Automatisierung nutzen, sollten sich an den Kosten beteiligen. Das wäre eine faire Verteilung des Gewinns.', en: 'Ultimately everyone who profits. Companies that use automation should contribute to the costs. That would be a fair distribution of the gains.' },
    { spk: 'A', de: 'Ein letzter Punkt: Was raten Sie jemandem, der heute eine Ausbildung beginnt?', en: 'One last point: what would you advise someone starting an apprenticeship today?' },
    { spk: 'B', de: 'Lernen, Fragen zu stellen. Wer weiß, welche Fragen relevant sind, ersetzt keine Maschine – er steuert sie.', en: 'Learn to ask questions. Anyone who knows which questions matter doesn\'t get replaced by a machine – they steer it.' }
  ],
  questions: [
    { q: 'Was ist die These von Herrn Neumann?', options: ['KI vernichtet alle Arbeitsplätze', 'Tätigkeiten verschieben sich, Berufe verschwinden seltener', 'KI ist wirkungslos'], answer: 1, why: '„… weil sich Tätigkeiten verschieben, nicht Berufe verschwinden.“' },
    { q: 'Welchen Einwand nennt der Moderator?', options: ['Dass gering qualifizierte Beschäftigte keine Zeit für Umschulung haben', 'Dass KI zu teuer ist', 'Dass Firmen nicht investieren wollen'], answer: 0, why: 'Er erwähnt ausdrücklich diese Kritik.' },
    { q: 'Wie bewertet Neumann diesen Einwand?', options: ['Er lehnt ihn ab', 'Er nennt ihn berechtigt', 'Er hält ihn für irrelevant'], answer: 1, why: '„Dieser Einwand ist berechtigt.“' },
    { q: 'Welche Lösung schlägt er vor?', options: ['Weiterbildung als betriebliche Routine, finanziert von den profitierenden Unternehmen', 'Ein Verbot der Automatisierung', 'Höhere Steuern für Arbeitnehmer'], answer: 0, why: 'Er fordert betriebliche Routine und Kostenbeteiligung der Unternehmen.' },
    { q: 'Was rät er Berufseinsteigern?', options: ['Technik zu meiden', 'Fragen zu stellen lernen', 'Sich selbstständig zu machen'], answer: 1, why: '„Lernen, Fragen zu stellen.“' }
  ]
},
{
  id: 'h-b2-sprache-lernen',
  level: 'B2',
  title: 'Wie lernt man eine Sprache wirklich?',
  topic: 'Bildung · Sprachdidaktik',
  intro: 'Ein Gespräch mit einer Sprachlehrerin über Lernmethoden.',
  lines: [
    { spk: 'A', de: 'Frau Roth, Sie unterrichten seit zwanzig Jahren Deutsch als Fremdsprache. Was hat sich verändert?', en: 'Ms Roth, you\'ve been teaching German as a foreign language for twenty years. What has changed?' },
    { spk: 'B', de: 'Früher stand die Grammatik im Mittelpunkt, heute beginnt man mit Situationen. Das ist vernünftig – man kann einen Konjunktiv nicht in einer Pause anwenden, die man nicht kennt.', en: 'Grammar used to be central; today you start with situations. That is sensible – you cannot use a subjunctive in a situation you don\'t know.' },
    { spk: 'A', de: 'Was ist denn der häufigste Fehler von Lernenden?', en: 'And what is the most common mistake learners make?' },
    { spk: 'B', de: 'Der Anspruch, Sätze erst dann zu sagen, wenn sie fehlerfrei sind. Das führt dazu, dass man schweigt. Lieber unvollständig sprechen und später korrigieren.', en: 'The demand to say sentences only when they are error-free. The consequence is silence. Better to speak incompletely and correct later.' },
    { spk: 'A', de: 'Und wie viel Grammatik sollte man Ihrer Meinung nach lernen?', en: 'And how much grammar should one learn in your opinion?' },
    { spk: 'B', de: 'Soviel, dass man merkt, warum die Dinge funktionieren – nicht soviel, dass man vor lauter Regeln nicht mehr zum Sprechen kommt.', en: 'Enough to understand why things work – but not so much that you can\'t speak for all the rules.' },
    { spk: 'A', de: 'Kann man auf Deutsch lernen, ohne im Land zu leben?', en: 'Can you learn German without living in the country?' },
    { spk: 'B', de: 'Selbstverständlich. Aber man braucht Gelegenheiten, die Sprache als Sprache zu benutzen, nicht nur als Übung. Wer nur Aufgaben löst, bleibt in der Rolle des Lernenden.', en: 'Of course. But you need opportunities to use the language as language, not only as an exercise. Anyone who only solves exercises stays in the role of learner.' }
  ],
  questions: [
    { q: 'Was hat sich im Unterricht verändert?', options: ['Man beginnt mit Situationen statt mit Grammatik', 'Man lernt nur noch online', 'Man schreibt mehr Tests'], answer: 0, why: '„Früher stand die Grammatik im Mittelpunkt, heute beginnt man mit Situationen.“' },
    { q: 'Was sollte man laut Roth vermeiden?', options: ['Fehler zu machen', 'Erst sprechen, wenn alles fehlerfrei ist', 'Viele Regeln zu lesen'], answer: 1, why: 'Sie kritisiert genau diesen Anspruch.' },
    { q: 'Wie viel Grammatik empfiehlt sie?', options: ['Möglichst viel', 'Nur so viel, dass man Zusammenhänge erkennt', 'Keine'], answer: 1, why: '„Soviel, dass man merkt, warum die Dinge funktionieren …“' },
    { q: 'Was ist ohne Auslandsaufenthalt nötig?', options: ['Gelegenheiten, die Sprache wirklich zu benutzen', 'Ein Online-Kurs', 'Mehr Grammatikbücher'], answer: 0, why: '„… aber man braucht Gelegenheiten, die Sprache als Sprache zu benutzen.“' }
  ]
},
{
  id: 'h-b2-wissenschaft',
  level: 'B2',
  title: 'Warum wir schlafen',
  topic: 'Wissenschaft · Gesundheit',
  intro: 'Ein Ausschnitt aus einem Wissenschaftsmagazin.',
  lines: [
    { spk: 'A', de: 'Schlaf wurde lange als Phase betrachtet, in der das Gehirn einfach abschaltet. Das sei ein grundlegendes Missverständnis, sagen Forschende heute.', en: 'Sleep was long regarded as a phase in which the brain simply shuts down. That is a fundamental misunderstanding, researchers say today.' },
    { spk: 'B', de: 'In der Tat. Während des Schlafs werden Erlebnisse des Tages verarbeitet, und zwar vor allem solche, die emotional aufgeladen waren.', en: 'Indeed. During sleep, the day\'s experiences are processed – especially those that were emotionally charged.' },
    { spk: 'A', de: 'Kann man daraus einen praktischen Nutzen ziehen?', en: 'Can a practical benefit be derived from that?' },
    { spk: 'B', de: 'Bedingt. Es gibt Hinweise darauf, dass Gelerntes besser im Gedächtnis bleibt, wenn man nach dem Lernen einige Stunden schläft, bevor man es abfragt.', en: 'To some extent. There are indications that what is learned stays in memory better if you sleep for a few hours after learning before testing yourself.' },
    { spk: 'A', de: 'Und was ist mit der verbreiteten Empfehlung, vor einer Prüfung durchzumachen?', en: 'And what about the widespread advice to pull an all-nighter before an exam?' },
    { spk: 'B', de: 'Die ist schlichtweg falsch. Entzug von Schlaf beeinträchtigt die Fähigkeit, Informationen abzurufen, erheblich – unabhängig davon, wie gut man vorbereitet ist.', en: 'It is simply wrong. Sleep deprivation significantly impairs the ability to retrieve information – regardless of how well prepared you are.' },
    { spk: 'A', de: 'Was wäre demnach die beste Strategie?', en: 'What would therefore be the best strategy?' },
    { spk: 'B', de: 'Verteiltes Lernen über mehrere Tage, ausreichend Schlaf – und keine Angst vor dem Vergessen, denn das gehört zum Lernen dazu.', en: 'Spaced learning over several days, sufficient sleep – and no fear of forgetting, because that is part of learning.' }
  ],
  questions: [
    { q: 'Was war die frühere These über Schlaf?', options: ['Dass das Gehirn im Schlaf abschaltet', 'Dass Schlaf ungesund ist', 'Dass man wenig Schlaf braucht'], answer: 0, why: '„Schlaf wurde lange als Phase betrachtet, in der das Gehirn einfach abschaltet.“' },
    { q: 'Welche Erlebnisse werden im Schlaf vor allem verarbeitet?', options: ['Emotional aufgeladene', 'Neutrale', 'Fremde'], answer: 0, why: '„… vor allem solche, die emotional aufgeladen waren.“' },
    { q: 'Was wird über die „Nachtschicht vor der Prüfung“ gesagt?', options: ['Sie hilft besonders', 'Sie ist schlichtweg falsch', 'Sie ist nur für Studenten sinnvoll'], answer: 1, why: '„Die ist schlichtweg falsch.“' },
    { q: 'Was ist die empfohlene Strategie?', options: ['Verteiltes Lernen und ausreichend Schlaf', 'Möglichst kurzfristig lernen', 'Nur am Vortag lernen'], answer: 0, why: '„Verteiltes Lernen über mehrere Tage, ausreichend Schlaf …“' }
  ]
},
{
  id: 'h-b2-wohnen',
  level: 'B2',
  title: 'Gentrifizierung in der Stadt',
  topic: 'Stadtpolitik · Gesellschaft',
  intro: 'Ein Gespräch zwischen einem Aktivisten und einer Stadtplanerin.',
  lines: [
    { spk: 'A', de: 'In meinem Viertel sind die Mieten in fünf Jahren um vierzig Prozent gestiegen. Das ist kein Zufall, sondern Resultat politischer Entscheidungen.', en: 'In my neighbourhood rents have risen by forty percent in five years. That is not an accident but the result of political decisions.' },
    { spk: 'B', de: 'Da stimme ich Ihnen teilweise zu. Allerdings ist die Lage komplizierter, als es klingt: Die Nachfrage wächst schneller als der Neubau, und Bauen wird zunehmend teurer.', en: 'I partly agree. However, the situation is more complicated than it sounds: demand grows faster than new construction, and building is becoming increasingly expensive.' },
    { spk: 'A', de: 'Aber die Folge ist doch, dass Menschen verdrängt werden, die dort ihr ganzes Leben gewohnt haben.', en: 'But the consequence is that people who have lived there all their lives are pushed out.' },
    { spk: 'B', de: 'Unbestritten. Genau deshalb setzen wir auf sozialen Wohnungsbau und auf Vorkaufsrechte, wenn ganze Häuser verkauft werden.', en: 'Undisputed. That is precisely why we rely on social housing and on pre-emptive purchase rights when whole buildings are sold.' },
    { spk: 'A', de: 'Und wie viele Wohnungen sind so tatsächlich entstanden?', en: 'And how many flats have actually been created that way?' },
    { spk: 'B', de: 'Zugegeben: zu wenige. Zwischen Anspruch und Wirklichkeit liegt bei diesem Thema eine Lücke, die sich nicht in zwei Legislaturperioden schließt.', en: 'Admittedly: too few. In this matter there is a gap between aspiration and reality that cannot be closed in two legislative periods.' },
    { spk: 'A', de: 'Das ist die ehrlichste Antwort, die ich seit Langem gehört habe.', en: 'That is the most honest answer I\'ve heard in a long time.' }
  ],
  questions: [
    { q: 'Um wie viel sind die Mieten gestiegen?', options: ['Um 14 Prozent', 'Um 40 Prozent', 'Um 4 Prozent'], answer: 1, why: '„… um vierzig Prozent gestiegen.“' },
    { q: 'Welches Argument bringt die Stadtplanerin?', options: ['Die Nachfrage wächst schneller als der Neubau', 'Mieten sind gesetzlich festgelegt', 'Es gibt zu wenige Mieter'], answer: 0, why: 'Sie nennt Nachfrage und Baukosten.' },
    { q: 'Auf welche Instrumente setzt die Stadt?', options: ['Auf sozialen Wohnungsbau und Vorkaufsrechte', 'Auf Mietverbote', 'Auf Steuererhöhungen'], answer: 0, why: '„… auf sozialen Wohnungsbau und auf Vorkaufsrechte …“' },
    { q: 'Wie bewertet sie den eigenen Erfolg?', options: ['Als sehr groß', 'Als zu gering', 'Als ausreichend'], answer: 1, why: '„Zugegeben: zu wenige.“' }
  ]
},
{
  id: 'h-b2-ehrenamt',
  level: 'B2',
  title: 'Ehrenamt und Gesellschaft',
  topic: 'Gesellschaft · Engagement',
  intro: 'Ein Interview über freiwilliges Engagement.',
  lines: [
    { spk: 'A', de: 'Sie koordinieren seit Jahren Freiwilligenprojekte. Ist die Bereitschaft, sich zu engagieren, gesunken?', en: 'You\'ve been coordinating volunteer projects for years. Has the willingness to get involved declined?' },
    { spk: 'B', de: 'Nicht grundsätzlich, aber sie hat sich verändert. Früher hat man sich für Jahre an einen Verein gebunden, heute engagiert man sich eher projektbezogen für einige Wochen.', en: 'Not fundamentally, but it has changed. People used to commit to an association for years; today they tend to get involved in a project for a few weeks.' },
    { spk: 'A', de: 'Ist das ein Problem für die Organisationen?', en: 'Is that a problem for the organisations?' },
    { spk: 'B', de: 'Es erfordert ein Umdenken. Man kann nicht mehr davon ausgehen, dass jemand zehn Jahre bleibt. Dafür bringt jedes Projekt neue Fähigkeiten mit, die vorher niemand hatte.', en: 'It requires a rethink. You can no longer assume someone will stay ten years. But each project brings new skills that nobody had before.' },
    { spk: 'A', de: 'Was motiviert Menschen heute am meisten?', en: 'What motivates people most today?' },
    { spk: 'B', de: 'Der Wunsch, etwas Konkretes zu bewirken, und die Möglichkeit, selbst zu bestimmen, wann und wie viel man beiträgt. Reine Pflichtgefühl-Argumente funktionieren kaum noch.', en: 'The wish to achieve something concrete and the possibility of deciding for yourself when and how much you contribute. Arguments based purely on duty hardly work any more.' },
    { spk: 'A', de: 'Und was raten Sie jemandem, der sich zum ersten Mal engagieren möchte?', en: 'And what would you advise someone who wants to volunteer for the first time?' },
    { spk: 'B', de: 'Klein anfangen. Ein Nachmittag pro Monat ist besser als ein guter Vorsatz, der nach drei Wochen endet.', en: 'Start small. One afternoon a month is better than a good intention that ends after three weeks.' }
  ],
  questions: [
    { q: 'Wie hat sich das Engagement verändert?', options: ['Es ist ganz verschwunden', 'Es ist projektbezogener und kurzfristiger geworden', 'Es ist nur noch bei älteren Menschen vorhanden'], answer: 1, why: '„… heute engagiert man sich eher projektbezogen für einige Wochen.“' },
    { q: 'Was ist die positive Seite dieser Entwicklung?', options: ['Neue Fähigkeiten durch wechselnde Freiwillige', 'Weniger Verwaltungsaufwand', 'Mehr Geld'], answer: 0, why: '„Dafür bringt jedes Projekt neue Fähigkeiten mit …“' },
    { q: 'Was motiviert Menschen heute?', options: ['Pflichtgefühl', 'Konkrete Wirkung und Selbstbestimmung', 'Bezahlung'], answer: 1, why: 'Sie nennt konkrete Wirkung und Selbstbestimmung.' },
    { q: 'Was empfiehlt sie Einsteigern?', options: ['Klein anfangen', 'Sofort ein Verein gründen', 'Erst eine Ausbildung machen'], answer: 0, why: '„Klein anfangen.“' }
  ]
},
{
  id: 'h-b2-dialekt',
  level: 'B2',
  title: 'Dialekte und Standardsprache',
  topic: 'Sprache · Kultur',
  intro: 'Ein Gespräch mit einer Sprachwissenschaftlerin.',
  lines: [
    { spk: 'A', de: 'Man hört oft, Dialekte würden aussterben. Stimmt das?', en: 'One often hears that dialects are dying out. Is that true?' },
    { spk: 'B', de: 'In ihrer traditionellen Form ja, in einer neuen Form nein. Was verschwindet, ist der alte Ortsdialekt; was bleibt, ist eine regionale Färbung der Standardsprache.', en: 'In their traditional form yes, in a new form no. What disappears is the old local dialect; what remains is a regional colouring of the standard language.' },
    { spk: 'A', de: 'Ist das ein Verlust?', en: 'Is that a loss?' },
    { spk: 'B', de: 'Für die Linguistik ist es zunächst eine Veränderung, kein Verlust. Sprachwandel ist normal. Kulturell kann man es natürlich anders bewerten.', en: 'For linguistics it is first of all a change, not a loss. Language change is normal. Culturally, of course, one can assess it differently.' },
    { spk: 'A', de: 'Sollte man Dialekte in der Schule fördern?', en: 'Should dialects be promoted at school?' },
    { spk: 'B', de: 'Nicht fördern im Sinne von unterrichten, aber auch nicht unterdrücken. Kinder, die den Dialekt der Großeltern kennen, haben einen leichteren Zugang zu anderen germanischen Sprachen – das ist ein belegbarer Vorteil.', en: 'Not promote in the sense of teaching, but not suppress either. Children who know their grandparents\' dialect have easier access to other Germanic languages – that is a demonstrable advantage.' },
    { spk: 'A', de: 'Und wie steht es mit dem Prestige?', en: 'And what about prestige?' },
    { spk: 'B', de: 'Da hat sich viel verändert. Was früher als ungebildet galt, wird heute häufig als authentisch und sympathisch wahrgenommen.', en: 'A lot has changed there. What used to count as uneducated is often perceived today as authentic and likeable.' }
  ],
  questions: [
    { q: 'Was verschwindet laut der Wissenschaftlerin?', options: ['Der alte Ortsdialekt', 'Die Standardsprache', 'Die regionale Färbung'], answer: 0, why: '„Was verschwindet, ist der alte Ortsdialekt …“' },
    { q: 'Wie bewertet sie den Wandel fachlich?', options: ['Als Verlust', 'Als normale Veränderung', 'Als Katastrophe'], answer: 1, why: '„Für die Linguistik ist es zunächst eine Veränderung, kein Verlust.“' },
    { q: 'Welchen Vorteil nennt sie für Kinder mit Dialekt?', options: ['Leichterer Zugang zu anderen germanischen Sprachen', 'Bessere Noten', 'Mehr Selbstbewusstsein'], answer: 0, why: 'Das nennt sie als „belegbaren Vorteil“.' },
    { q: 'Wie hat sich das Prestige verändert?', options: ['Dialekte gelten heute eher als authentisch und sympathisch', 'Dialekte gelten als gebildet', 'Es hat sich nichts verändert'], answer: 0, why: '„… heute häufig als authentisch und sympathisch wahrgenommen.“' }
  ]
}

];
