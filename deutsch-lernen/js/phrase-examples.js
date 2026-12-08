/* Zusätzliche Beispielsätze für jede Redewendung.
   Jeder Eintrag: { de, en, note? } – note ist eine kurze Gebrauchshinweise auf Deutsch. */

const PHRASE_EXAMPLES = {
  'p-servus': [
    { de: 'Servus, lang nicht gesehen! Wie läuft’s?', en: 'Hi, haven’t seen you in ages! How’s it going?', note: 'Unter Freunden, wenn man sich länger nicht getroffen hat.' },
    { de: 'Noch ein Kaffee? – Nein danke, ich muss los. Servus!', en: 'Another coffee? – No thanks, I’ve got to go. Bye!', note: 'Beim Abschied – dieselbe Wendung wie bei der Begrüßung.' },
    { de: 'Servus beinand, setzt euch doch!', en: 'Hi everyone, take a seat!', note: '„beinand“ ist bairisch für „zusammen“ – sehr umgangssprachlich.' }
  ],
  'p-moin': [
    { de: 'Moin moin, der Kaffee ist schon fertig.', en: 'Morning, the coffee’s already made.', note: 'Doppeltes „Moin“ gilt im Norden als besonders freundlich.' },
    { de: 'Moin! Na, noch nichts vom Sturm gehört?', en: 'Morning! Heard anything about the storm yet?', note: 'Typischer Gesprächseinstieg im Norden, zu jeder Tageszeit.' },
    { de: 'Moin, wir sehen uns dann nach der Pause.', en: 'Morning, see you after the break.', note: 'Auch am Nachmittag verwendbar – „Moin“ ist keine Uhrzeitangabe.' }
  ],
  'p-gruessgott': [
    { de: 'Grüß Gott, wir haben einen Tisch für zwei reserviert.', en: 'Good day, we have a table for two reserved.', note: 'Im Restaurant im Süden völlig normal.' },
    { de: 'Grüß Gott! Darf ich Ihnen behilflich sein?', en: 'Good day! May I help you?', note: 'Höfliche Anrede durch Verkaufspersonal, oft mit „Sie“.' },
    { de: 'Grüß Gott, Frau Huber, schön Sie zu sehen.', en: 'Good day, Mrs Huber, nice to see you.', note: 'Auch mit Namen – wirkt förmlich, aber herzlich.' }
  ],
  'p-hallo-zusammen': [
    { de: 'Hallo zusammen, ich möchte kurz den Stand zusammenfassen.', en: 'Hi everyone, I’d like to briefly summarise where we are.', note: 'Standard in Meetings und Videokonferenzen.' },
    { de: 'Hallo zusammen, danke, dass ihr so kurzfristig gekommen seid.', en: 'Hi everyone, thanks for coming at such short notice.', note: 'Freundlich, wenn man unangekündigt ein Meeting einberuft.' },
    { de: 'Hallo zusammen, ich bin neu im Team und stelle mich kurz vor.', en: 'Hi everyone, I’m new to the team and will introduce myself briefly.', note: 'Typische Begrüßung in einer Vorstellungsrunde.' }
  ],
  'p-bis-spaeter': [
    { de: 'Ich gehe in die Mittagspause – bis später!', en: 'I’m going to lunch – see you later!', note: 'Für kurze Abwesenheiten, man sieht sich noch am selben Tag.' },
    { de: 'Bis später, ich muss noch schnell zur Post.', en: 'See you later, I just need to run to the post office.', note: 'Locker, ohne feste Uhrzeit.' },
    { de: 'Tschüss, bis später im Kurs!', en: 'Bye, see you later in class!', note: 'Kombination mit „Tschüss“ ist sehr gebräuchlich.' }
  ],
  'p-schoenes-wochenende': [
    { de: 'Ich wünsche Ihnen ein schönes Wochenende!', en: 'Have a nice weekend!', note: 'Formell mit „Ihnen“ – typisch im Kundengespräch.' },
    { de: 'Dir auch ein schönes Wochenende – erhol dich gut!', en: 'You too, have a nice weekend – get some rest!', note: 'Antwort mit „Dir auch“ unter Kollegen.' },
    { de: 'Schönes Wochenende schon mal – bis Montag!', en: 'Have a good weekend in advance – see you Monday!', note: '„Schon mal“ deutet an, dass man sich vorher nicht mehr sieht.' }
  ],
  'p-ich-haette-gern': [
    { de: 'Ich hätte gern die Karte, wenn Sie so nett wären.', en: 'I’d like the menu, if you’d be so kind.', note: 'Sehr höflich – Ideal im Restaurant oder Café.' },
    { de: 'Ich hätte gern zwei Fahrkarten nach Köln, bitte.', en: 'I’d like two tickets to Cologne, please.', note: 'Standardformel am Ticketschalter.' },
    { de: 'Ich hätte gern mehr Zeit für dieses Projekt.', en: 'I’d like more time for this project.', note: 'Auch im Beruf: höfliche Bitte um Ressourcen.' }
  ],
  'p-koennten-sie': [
    { de: 'Könnten Sie das bitte noch einmal wiederholen?', en: 'Could you please repeat that?', note: 'Die höflichste Art nachzufragen.' },
    { de: 'Könnten Sie mir einen Termin für nächste Woche anbieten?', en: 'Could you offer me an appointment next week?', note: 'Gängig am Telefon oder per E-Mail.' },
    { de: 'Könnten Sie sich das bis Freitag ansehen?', en: 'Could you take a look at it by Friday?', note: 'Konjunktiv II macht Anfragen im Job verbindlicher.' }
  ],
  'p-entschuldigung': [
    { de: 'Entschuldigung, darf ich mal kurz fragen, wie spät es ist?', en: 'Excuse me, may I just ask what time it is?', note: 'Fremde ansprechen im öffentlichen Raum.' },
    { de: 'Entschuldigung, ich glaube, das ist mein Platz.', en: 'Excuse me, I think that’s my seat.', note: 'Höflich auf einen Fehler hinweisen, ohne Streit.' },
    { de: 'Entschuldigung, darf ich mal kurz durch?', en: 'Excuse me, may I just get past?', note: 'Im vollen Zug oder Bus unverzichtbar.' }
  ],
  'p-kein-problem': [
    { de: 'Kannst du eine halbe Stunde länger bleiben? – Kein Problem!', en: 'Can you stay half an hour longer? – No problem!', note: 'Kurz und unkompliziert unter Kollegen.' },
    { de: 'Noch ein Kaffee? – Kein Problem, ich mache gleich welchen.', en: 'Another coffee? – No problem, I’ll make some in a moment.', note: 'Zusage ohne Aufhebens.' },
    { de: 'Kein Problem, das machen wir später.', en: 'No problem, we’ll do that later.', note: 'Auch als Vertröstung ohne Termin.' }
  ],
  'p-daumen-druecken': [
    { de: 'Ich drücke dir für das Vorstellungsgespräch die Daumen.', en: 'I’ll keep my fingers crossed for your interview.', note: 'Wörtlich „die Daumen drücken“ – im Deutschen Plural.' },
    { de: 'Drück uns die Daumen, dass das Wetter hält!', en: 'Keep your fingers crossed for us that the weather holds!', note: 'Auftrag an den anderen im Imperativ.' },
    { de: 'Er hat den Daumen gedrückt, und es hat geklappt.', en: 'He kept his fingers crossed, and it worked out.', note: 'Vergangenheitsform im Nebensatz mit „dass“.' }
  ],
  'p-um-verstaendnis': [
    { de: 'Der Termin fällt leider aus; ich bitte um Ihr Verständnis.', en: 'Unfortunately the appointment is cancelled; I ask for your understanding.', note: 'Feste Formel für unangenehme Nachrichten.' },
    { de: 'Wir bitten um Verständnis, dass die Öffnungszeiten geändert wurden.', en: 'We ask for your understanding that the opening hours have changed.', note: 'Sehr typisch in Aushängen und E-Mails.' },
    { de: 'Ich bitte um Verständnis, aber das kann ich nicht entscheiden.', en: 'I ask for your understanding, but I can’t decide that.', note: 'Höfliche Zurückweisung im Beruf.' }
  ],
  'p-ich-finde': [
    { de: 'Ich finde, dass wir mehr Zeit für Rückfragen brauchen.', en: 'I think we need more time for questions.', note: 'Meinungsäußerung mit Beleg siehe Nebensatz.' },
    { de: 'Ich finde, das sollten wir noch einmal besprechen.', en: 'I think we should discuss that again.', note: 'Kurzform ohne „dass“ – das Verb bleibt Position 2.' },
    { de: 'Ich finde, du solltest dich entschuldigen.', en: 'I think you should apologise.', note: 'Kritik, aber als persönliche Sicht formuliert.' }
  ],
  'p-meiner-meinung-nach': [
    { de: 'Meiner Meinung nach ist die Diashow zu voll.', en: 'In my opinion, the slides are too crowded.', note: 'Locker, wenn eine klare Position gefragt ist.' },
    { de: 'Meiner Meinung nach sollten wir die Zahlen prüfen.', en: 'In my opinion we should check the figures.', note: 'Zurückhaltend, wenn eine Person ihre Position klarmachen will.' },
    { de: 'Das ist meiner Meinung nach ein gutes Zeichen.', en: 'That’s a good sign in my opinion.', note: 'Kann auch im Nachfeld stehen: …., meiner Meinung nach.' }
  ],
  'p-auf-der-einen-seite': [
    { de: 'Auf der einen Seite würde ich gern wechseln, auf der anderen Seite ist die Stelle riskant.', en: 'On one hand I’d like to switch jobs, on the other the position is risky.', note: 'Struktur für ein ausgewogenes Argumentieren.' },
    { de: 'Auf der einen Seite ist das günstig, auf der anderen Seite dauert es länger.', en: 'On one hand it’s cheap, on the other it takes longer.', note: 'Standardmuster für Vor- und Nachteile.' },
    { de: 'Auf der einen Seite sehe ich das Problem – auf der anderen Seite ist es lösbar.', en: 'On one hand I see the problem – on the other it’s solvable.', note: 'Mildert eine Kritik ab und klingt sachlich.' }
  ],
  'p-das-heisst': [
    { de: 'Die App stürzt ab, das heißt: Wir müssen neu starten.', en: 'The app crashes, that means we have to restart.', note: '„das heißt“ erklärt die Konsequenz, oft mit Doppelpunkt.' },
    { de: 'Alle kommen, das heißt, wir brauchen zwölf Stühle.', en: 'Everyone’s coming, that means we need twelve chairs.', note: 'Zum Glücklichstellen einer Folgerung.' },
    { de: 'Mein Pass ist abgelaufen, das heißt: kein Urlaub dieses Jahr.', en: 'My passport has expired, that means no holiday this year.', note: 'Auch ironisch – der Ton macht die Pointe.' }
  ],
  'p-es-geht-um': [
    { de: 'Es geht um deine Gesundheit, nicht um den Job.', en: 'It’s about your health, not the job.', note: 'Betonung auf das Thema, eine umfassende Absicht zu bezeichnen.' },
    { de: 'Worum geht es im Meeting? – Es geht um den neuen Zeitplan.', en: 'What’s the meeting about? – It’s about the new schedule.', note: 'Frageform „Worum geht es?“ ist sehr häufig.' },
    { de: 'Es geht um 200 Euro – kein großes Thema.', en: 'It’s about 200 euros – no big deal.', note: 'Umgangssprachlich verkürzend für Geld- und Zahlenfragen.' }
  ],
  'p-das-stimmt': [
    { de: 'Das stimmt, da hast du völlig recht.', en: 'That’s true, you’re absolutely right.', note: 'Zustimmung mit Verstärkung durch „völlig“.' },
    { de: 'Das stimmt so nicht, das war anders.', en: 'That’s not quite right, it was different.', note: 'Höflicher Widerspruch mit „so nicht“.' },
    { de: 'Stimmt, daran hatte ich gar nicht gedacht.', en: 'True, I hadn’t thought of that.', note: 'Kurzform „Stimmt“ statt „Das stimmt“.' }
  ],
  'p-wenn-ich-ehrlich-bin': [
    { de: 'Wenn ich ehrlich bin: Ich verstehe die Entscheidung nicht.', en: 'To be honest: I don’t understand the decision.', note: 'Doppelpunkt signalisiert eine Klarstellung.' },
    { de: 'Wenn ich ganz ehrlich bin, gefällt mir das Design nicht.', en: 'To be completely honest, I don’t like the design.', note: '„ganz ehrlich“ verstärkt die Offenheit.' },
    { de: 'Wenn ich ehrlich bin, habe ich das vergessen.', en: 'To be honest, I forgot that.', note: 'Geständnis-Ton, meist gefolgt von einer Entschuldigung.' }
  ],
  'p-freude-auf': [
    { de: 'Ich freue mich auf das Konzert am Freitag.', en: 'I’m looking forward to the concert on Friday.', note: 'Auf zukünftige Ereignisse – „auf“ + Akkusativ.' },
    { de: 'Wir freuen uns auf deinen Besuch!', en: 'We’re looking forward to your visit!', note: 'Standardformel für Gäste.' },
    { de: 'Ich habe mich sehr auf die Ferien gefreut.', en: 'I was really looking forward to the holidays.', note: 'Perfekt: „sich gefreut“ – Dativ des Reflexivpronomens.' }
  ],
  'p-auf-dem-schlauch': [
    { de: 'Ich stehe völlig auf dem Schlauch – wie geht der Code noch mal?', en: 'I’m completely lost – what’s the code again?', note: 'Selbstironisch, wenn man etwas Einfaches nicht versteht.' },
    { de: 'Sorry, ich stand gerade total auf dem Schlauch.', en: 'Sorry, I was just being really slow.', note: 'Entschuldigung für einen Denkfehler.' },
    { de: 'Bei Mathe stehe ich oft auf dem Schlauch.', en: 'I often get stuck with maths.', note: 'Mit „bei“ + Thema, um den Bereich zu nennen.' }
  ],
  'p-alles-gut': [
    { de: 'Alles gut, das kann passieren.', en: 'It’s fine, that can happen.', note: 'Beruhigende Antwort auf eine Entschuldigung.' },
    { de: 'Es ist wirklich alles gut – mach dir keine Sorgen.', en: 'Everything’s really fine – don’t worry.', note: 'Mit „wirklich“ gegen Zweifel.' },
    { de: 'Alles gut bei dir? – Ja, danke der Nachfrage.', en: 'Everything okay with you? – Yes, thanks for asking.', note: 'Kann auch als Frage nach dem Befinden wirken.' }
  ],
  'p-nervig': [
    { de: 'Dieser Baulärm geht mir jeden Morgen auf die Nerven.', en: 'That construction noise gets on my nerves every morning.', note: 'Mit Zeitangabe für wiederkehrende Störungen.' },
    { de: 'Geh mir bitte nicht auf die Nerven, ich muss mich konzentrieren.', en: 'Please don’t get on my nerves, I need to concentrate.', note: 'Direkter Imperativ – nur unter Vertrauten.' },
    { de: 'Das ständige Warten geht mir auf die Nerven.', en: 'The constant waiting really irritates me.', note: 'Auch für Situationen, nicht nur Personen.' }
  ],
  'p-ueberwaeltigt': [
    { de: 'Von der Menge an Informationen war ich völlig überwältigt.', en: 'I was completely overwhelmed by the amount of information.', note: 'Mit „von“ + Dativ für den Auslöser.' },
    { de: 'Ich bin überwältigt von eurer Hilfe – danke!', en: 'I’m overwhelmed by your help – thank you!', note: 'Auch positiv: dankbar gerührt sein.' },
    { de: 'Am ersten Tag war sie überwältigt und wusste nicht, wo anfangen.', en: 'On her first day she was overwhelmed and didn’t know where to start.', note: 'Kann Überforderung oder Rührung ausdrücken.' }
  ],
  'p-haette-ich-gewusst': [
    { de: 'Hätte ich gewusst, dass der Zug ausfällt, wäre ich früher losgefahren.', en: 'Had I known the train was cancelled, I’d have left earlier.', note: 'Irrealer Bedingungssatz – entspricht „wenn ich gewusst hätte“.' },
    { de: 'Hätte ich das nur früher gewusst!', en: 'If only I had known that earlier!', note: 'Klage über eine verpasste Gelegenheit.' },
    { de: 'Hätte ich von dem Stau gewusst, wäre ich zu Hause geblieben.', en: 'Had I known about the traffic jam, I’d have stayed home.', note: '„von etwas wissen“ + Dativ.' }
  ],
  'p-ich-brauch-mal-pause': [
    { de: 'Ich brauche mal eine Pause, sonst kann ich mich nicht mehr konzentrieren.', en: 'I need a break, or I can’t concentrate anymore.', note: 'Begründung im zweiten Satz.' },
    { de: 'Lass uns eine Pause machen – ich brauche mal frische Luft.', en: 'Let’s take a break – I need some fresh air.', note: 'Im Plural „eine Pause machen“.' },
    { de: 'Nach drei Stunden hatte ich wirklich eine Pause verdient.', en: 'After three hours I really deserved a break.', note: '„verdient haben“ passt gut zum Pausen-Thema.' }
  ],
  'p-termin': [
    { de: 'Ich möchte einen Termin für eine Beratung vereinbaren.', en: 'I’d like to arrange an appointment for a consultation.', note: 'Wunschformel mit „möchte“.' },
    { de: 'Wir haben einen Termin für nächsten Dienstag vereinbart.', en: 'We arranged an appointment for next Tuesday.', note: 'Perfekt „vereinbart“ – Dativobjekt mit „für“. ' },
    { de: 'Können wir einen neuen Termin vereinbaren? Der erste passt mir nicht.', en: 'Can we arrange a new appointment? The first one doesn’t suit me.', note: 'Verschieben mit Begründung.' }
  ],
  'p-bescheid-geben': [
    { de: 'Bitte gib mir bis Freitag Bescheid, ob du mitkommst.', en: 'Please let me know by Friday whether you’re coming along.', note: 'Mit Frist und „ob“-Nebensatz.' },
    { de: 'Ich gebe dir heute Abend Bescheid.', en: 'I’ll let you know tonight.', note: 'Zusage, sich zu melden.' },
    { de: 'Sag mir bitte rechtzeitig Bescheid, wenn du Hilfe brauchst.', en: 'Please let me know in good time if you need help.', note: '„rechtzeitig“ zeigt, dass es dringend sein kann.' }
  ],
  'p-auf-den-punkt': [
    { de: 'Kommen wir auf den Punkt: Wer übernimmt die Aufgabe?', en: 'Let’s get to the point: who’s taking on the task?', note: 'Typisch für Moderation von Meetings.' },
    { de: 'Er kommt selten auf den Punkt – seine Mails sind endlos.', en: 'He rarely gets to the point – his emails are endless.', note: 'Kritik am Redestil.' },
    { de: 'Komm bitte auf den Punkt, ich habe nur fünf Minuten.', en: 'Please get to the point, I only have five minutes.', note: 'Direkt, aber nicht unhöflich.' }
  ],
  'p-frist-einhalten': [
    { de: 'Wir müssen die Frist unbedingt einhalten, sonst wird der Auftrag storniert.', en: 'We absolutely must meet the deadline, otherwise the order will be cancelled.', note: 'Mit Konsequenz im zweiten Teil.' },
    { de: 'Die Frist wurde nicht eingehalten, deshalb gibt es eine Verzögerung.', en: 'The deadline wasn’t met, so there’s a delay.', note: 'Passivform „wurde eingehalten“.' },
    { de: 'Können wir die Frist um zwei Wochen verlängern?', en: 'Can we extend the deadline by two weeks?', note: 'Frist + „verlängern“ für eine andere Lösung.' }
  ],
  'p-abstimmen': [
    { de: 'Bitte stimm dich mit der IT ab, bevor du etwas änderst.', en: 'Please coordinate with IT before you change anything.', note: '„mit“ + Dativ für die Person.' },
    { de: 'Wir haben uns auf einen gemeinsamen Vorschlag abgestimmt.', en: 'We coordinated on a joint proposal.', note: '„auf“ + Akkusativ für das Ergebnis.' },
    { de: 'Die Abstimmung zwischen den Teams dauert zu lange.', en: 'Coordination between the teams is taking too long.', note: 'Nomen „die Abstimmung“. ' }
  ],
  'p-unter-druck': [
    { de: 'Im Dezember stehen wir jedes Jahr unter Druck.', en: 'Every December we’re under pressure.', note: 'Mit Zeitangabe für wiederkehrende Belastung.' },
    { de: 'Unter Druck arbeite ich schneller, aber weniger gründlich.', en: 'Under pressure I work faster but less carefully.', note: 'Ehrliche Selbsteinschätzung.' },
    { de: 'Sie hat unter großem Druck eine gute Entscheidung getroffen.', en: 'She made a good decision under great pressure.', note: 'Kann auch anerkennend verwendet werden.' }
  ],
  'p-in-kauf-nehmen': [
    { de: 'Für den Job nehme ich einen langen Arbeitsweg in Kauf.', en: 'I accept a long commute for the job.', note: '„für“ + Akkusativ für den Zweck.' },
    { de: 'Wer billig kauft, muss schlechte Qualität in Kauf nehmen.', en: 'If you buy cheap, you have to put up with poor quality.', note: 'Sprichwörtlicher Ton.' },
    { de: 'Um pünktlich zu sein, habe ich einen Umweg in Kauf genommen.', en: 'To be on time, I accepted a detour.', note: 'Perfekt mit „genommen“.' }
  ],
  'p-wie-komme-ich': [
    { de: 'Wie komme ich am besten zum Flughafen?', en: 'What’s the best way to get to the airport?', note: '„am besten“ fragt nach dem optimalen Weg.' },
    { de: 'Entschuldigung, wie komme ich am besten zur nächsten Apotheke?', en: 'Excuse me, what’s the best way to the nearest pharmacy?', note: 'Mit „Entschuldigung“ als höflichem Einstieg.' },
    { de: 'Wie komme ich am besten von hier zum Bahnhof?', en: 'What’s the best way from here to the station?', note: 'Mit „von hier“ als Ausgangspunkt.' }
  ],
  'p-umsteigen': [
    { de: 'Du musst in Frankfurt in den ICE nach München umsteigen.', en: 'You have to change in Frankfurt to the ICE to Munich.', note: '„in“ + Akkusativ für das Ziel des Umstiegs.' },
    { de: 'Der Anschluss ist knapp – nur fünf Minuten zum Umsteigen.', en: 'The connection is tight – only five minutes to change.', note: 'Nomen „Umsteigen“ bleibt großgeschrieben.' },
    { de: 'Wir sind in Nürnberg umgestiegen und waren pünktlich da.', en: 'We changed in Nuremberg and arrived on time.', note: 'Perfekt mit „umgestiegen“. ' }
  ],
  'p-ausgebucht': [
    { de: 'Das Hotel ist für dieses Wochenende leider ausgebucht.', en: 'Unfortunately the hotel is fully booked this weekend.', note: '„leider“ macht die Absage freundlicher.' },
    { de: 'Alle Kurse sind bis Januar ausgebucht.', en: 'All courses are fully booked until January.', note: 'Mit Zeitraum „bis“. ' },
    { de: 'Ist das Restaurant heute Abend noch frei oder ausgebucht?', en: 'Is the restaurant free tonight or fully booked?', note: '„belegt/frei“ als Gegenstück zu „ausgebucht“. ' }
  ],
  'p-an-der-rezeption': [
    { de: 'Bitte melden Sie sich an der Rezeption, Sie bekommen dort den Schlüssel.', en: 'Please check in at reception, you’ll get the key there.', note: 'Formell mit „Sie“ – Standard im Hotel.' },
    { de: 'Ich habe mich an der Rezeption gemeldet und mein Paket abgeholt.', en: 'I reported to reception and picked up my parcel.', note: 'Auch für Zustellungen und Besuche.' },
    { de: 'Können Sie mir sagen, wo ich mich an der Rezeption melden muss?', en: 'Can you tell me where I need to check in at reception?', note: 'Frage nach dem Weg innerhalb des Gebäudes.' }
  ],
  'p-zur-verfuegung': [
    { de: 'Wir stellen Ihnen ein Fahrrad kostenlos zur Verfügung.', en: 'We’ll provide you with a bike free of charge.', note: '„kostenlos“ als Zusatz zur Leistung.' },
    { de: 'Der Raum steht uns morgen ab neun zur Verfügung.', en: 'The room is available to us from nine tomorrow.', note: 'Als Zustand: „zur Verfügung stehen“. ' },
    { de: 'Können Sie uns die Daten bis Freitag zur Verfügung stellen?', en: 'Can you make the data available to us by Friday?', note: 'Höfliche Bitte um Daten.' }
  ],
  'p-schwein-haben': [
    { de: 'Wir hatten Schwein: Der Sturm hat unser Haus verschont.', en: 'We were lucky: the storm spared our house.', note: 'Glück bei einem Unglück, das andere traf.' },
    { de: 'Du hast echt Schwein gehabt, dass du den Zug noch erwischt hast.', en: 'You were really lucky to catch the train.', note: 'Perfekt „Schwein gehabt“ ist die übliche Form im Rückblick.' },
    { de: 'Bei der Prüfung hatte ich Schwein – genau die Themen, die ich gelernt hatte.', en: 'I was lucky in the exam – exactly the topics I’d studied.', note: 'Auch für Prüfungen und Zufallstreffer.' }
  ],
  'p-daumendrehen': [
    { de: 'Da drückt der Schuh: Wir haben zu wenig Personal.', en: 'That’s the problem: we don’t have enough staff.', note: 'Nach dem Doppelpunkt folgt das eigentliche Problem.' },
    { de: 'Beim Preis drückt der Schuh – alles andere passt.', en: 'The price is the sticking point – everything else fits.', note: 'Nennt man den Bereich mit „bei“. ' },
    { de: 'Wenn es irgendwo drückt, dann bei der Finanzierung.', en: 'If there’s a problem anywhere, it’s the financing.', note: 'Umgangssprachlich für „das ist der wunde Punkt“. ' }
  ],
  'p-toene': [
    { de: 'Er spuckt große Töne, hat aber noch nichts geliefert.', en: 'He talks big but hasn’t delivered anything yet.', note: 'Kritik an Angeberei.' },
    { de: 'Spuck keine großen Töne, bevor du die Prüfung bestanden hast.', en: 'Don’t talk big before you’ve passed the exam.', note: 'Imperativ als Warnung.' },
    { de: 'Nach dem Erfolg spuckte sie große Töne – das kam nicht gut an.', en: 'After the success she talked big – that didn’t go down well.', note: 'Präteritum „spuckte“. ' }
  ],
  'p-alles-in-butter': [
    { de: 'Der Umzug ist geschafft – alles in Butter!', en: 'The move is done – all good!', note: 'Erleichterung nach einer Anstrengung.' },
    { de: 'Mach dir keine Sorgen, alles ist in Butter.', en: 'Don’t worry, everything’s fine.', note: 'Beruhigende Antwort auf Sorgen.' },
    { de: 'Nach dem Gespräch war alles in Butter – kein Streit mehr.', en: 'After the talk everything was fine – no more arguing.', note: 'Auch für geklärte Konflikte.' }
  ],
  'p-ins-wasser-fallen': [
    { de: 'Unser Picknick ist ins Wasser gefallen – es regnet seit dem Morgen.', en: 'Our picnic fell through – it’s been raining since morning.', note: 'Meist für geplante Aktivitäten im Freien.' },
    { de: 'Der Urlaub ist ins Wasser gefallen, weil ich krank wurde.', en: 'The holiday fell through because I got ill.', note: 'Mit „weil“ als Begründung.' },
    { de: 'Hoffentlich fällt die Feier nicht ins Wasser.', en: 'Hopefully the party won’t fall through.', note: 'Häufig mit „hoffentlich“ als Wunsch.' }
  ],
  'p-kopf-gehts': [
    { de: 'Ich zerbreche mir den Kopf über die Lösung.', en: 'I’m racking my brains over the solution.', note: '„über“ + Akkusativ für das Problem.' },
    { de: 'Zerbrich dir nicht den Kopf – wir finden eine Lösung.', en: 'Don’t rack your brains – we’ll find a solution.', note: 'Beruhigend im Imperativ.' },
    { de: 'Sie hat sich lange den Kopf zerbrochen und dann aufgegeben.', en: 'She racked her brains for a long time and then gave up.', note: 'Perfekt „zerbrochen“. ' }
  ],
  'p-auf-dem-laufenden': [
    { de: 'Ich halte Sie über die Entwicklung auf dem Laufenden.', en: 'I’ll keep you updated on the developments.', note: 'Sehr typische Formel im Beruf.' },
    { de: 'Bleib bitte auf dem Laufenden, was den Umzug angeht.', en: 'Please keep me posted about the move.', note: '„was … angeht“ = „bezüglich“. ' },
    { de: 'Wir sind über den Stand der Dinge auf dem Laufenden.', en: 'We’re up to date on the state of things.', note: 'Zustandsform „auf dem Laufenden sein“. ' }
  ],
  'p-es-faellt-mir-schwer': [
    { de: 'Es fällt mir schwer, „nein“ zu sagen.', en: 'I find it hard to say no.', note: 'Infinitivsatz mit „zu“. ' },
    { de: 'Es ist ihm schwergefallen, sich zu entschuldigen.', en: 'He found it hard to apologise.', note: 'Perfekt: „ist … schwergefallen“. ' },
    { de: 'Es fällt mir schwer, das ohne weitere Informationen zu beurteilen.', en: 'I find it difficult to judge that without further information.', note: 'Höfliche Zurückhaltung im Beruf.' }
  ],
  'p-nichts-dafuer': [
    { de: 'Der Zug hatte Verspätung – dafür kann ich nichts.', en: 'The train was late – that’s not my fault.', note: 'Kurzform „dafür kann ich nichts“. ' },
    { de: 'Sie konnte nichts dafür, dass der Termin vergessen wurde.', en: 'She wasn’t to blame for the appointment being forgotten.', note: 'Mit „dass“-Nebensatz.' },
    { de: 'Nimm es ihm nicht übel, er kann nichts dafür.', en: 'Don’t hold it against him, it’s not his fault.', note: 'Entlastung einer Person.' }
  ],
  'p-ich-bin-grad-unterwegs': [
    { de: 'Kann ich dich in zehn Minuten zurückrufen? Ich bin gerade unterwegs.', en: 'Can I call you back in ten minutes? I’m on the go right now.', note: 'Standardhöflichkeit am Telefon.' },
    { de: 'Ich bin gerade unterwegs, schreib mir bitte kurz.', en: 'I’m out and about right now, just send me a message.', note: 'Alternative: schriftlich antworten.' },
    { de: 'Sie war gerade unterwegs, als ich angerufen habe.', en: 'She was on the go when I called.', note: 'Präteritum für eine Situation in der Vergangenheit.' }
  ],
  'p-bescheid': [
    { de: 'Sag Bescheid, wenn du früher gehen willst.', en: 'Let me know if you want to leave earlier.', note: 'Kurz und direkt, unter Kollegen üblich.' },
    { de: 'Ich sage dir Bescheid, sobald ich etwas weiß.', en: 'I’ll let you know as soon as I know anything.', note: '„sobald“ + Verb am Ende.' },
    { de: 'Hat er schon Bescheid gesagt? – Noch nicht.', en: 'Has he let us know yet? – Not yet.', note: 'Frageform im Perfekt.' }
  ],
  'p-frag-nicht': [
    { de: 'Wie war die Prüfung? – Frag nicht!', en: 'How was the exam? – Don’t ask!', note: 'Kurzantwort, die sagt: es war schlimm.' },
    { de: 'Frag nicht, was der Umzug gekostet hat.', en: 'Don’t ask what the move cost.', note: 'Mit Nebensatz als Ergänzung.' },
    { de: 'Frag nicht, wie es hier aussieht – Chaos pur.', en: 'Don’t ask what it looks like here – total chaos.', note: 'Oft mit einem Bild danach, das alles erklärt.' }
  ],
  'p-eine-frage': [
    { de: 'Ich hätte da mal eine Frage zum Formular.', en: 'I’ve got a quick question about the form.', note: 'Sehr typische Einleitung in E-Mails.' },
    { de: 'Ich hätte da mal eine Frage: Ist der Platz noch frei?', en: 'Quick question: is this seat still free?', note: 'Mit Doppelpunkt geht es direkt zur Sache.' },
    { de: 'Ich hätte da mal eine Frage, und zwar zum Ablauf.', en: 'I have a quick question, namely about the procedure.', note: '„und zwar“ präzisiert das Thema.' }
  ],
  'p-mir-ist-danach': [
    { de: 'Mir ist heute nicht nach Feiern, ich bleibe zu Hause.', en: 'I don’t feel like celebrating today, I’m staying home.', note: '„nach“ + Dativ für die Tätigkeit.' },
    { de: 'Mir ist danach, einfach mal spazieren zu gehen.', en: 'I feel like just going for a walk.', note: 'Positive Form ohne „nicht“. ' },
    { de: 'War dir danach, oder hast du dich nur verpflichtet gefühlt?', en: 'Did you feel like it, or did you just feel obliged?', note: 'Nachfrage nach der eigenen Motivation.' }
  ],
  'p-schauen-wir-mal': [
    { de: 'Ob das klappt? Schauen wir mal.', en: 'Will it work? We’ll see.', note: 'Typisch für eine offene Prognose.' },
    { de: 'Schauen wir mal, wie das Wetter morgen wird.', en: 'Let’s see what the weather’s like tomorrow.', note: 'Mit „wie“-Nebensatz. ' },
    { de: 'Schauen wir mal – ich bin vorsichtig optimistisch.', en: 'We’ll see – I’m cautiously optimistic.', note: 'Häufig mit einer Einschätzung danach.' }
  ]
};
