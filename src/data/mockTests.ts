import type { ObjectiveQuestion, WritingTask, SpeakingTask } from "./exams";

export interface MockReadingPassage {
  label?: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
}

export interface MockReadingPart {
  id: string;
  teilLabel: string;
  title: string;
  instruction: string;
  suggestedMinutes: number;
  passages: MockReadingPassage[];
  questions: ObjectiveQuestion[];
}

export interface MockTestDefinition {
  id: string;
  title: string;
  provider: "goethe" | "telc";
  level: "a1" | "a2" | "b1" | "b2" | "c1";
  isFree: boolean;
  totalDurationMinutes: number;
  summary: string;
  lesenParts: MockReadingPart[];
  lesenQuestions: ObjectiveQuestion[];
  hoerenQuestions: ObjectiveQuestion[];
  schreibenTask: WritingTask;
  sprechenTask: SpeakingTask;
}

export const MOCK_LEVELS = ["a1", "a2", "b1", "b2", "c1"] as const;
export type MockLevel = (typeof MOCK_LEVELS)[number];

export const MOCK_LEVEL_DESC: Record<MockLevel, string> = {
  a1: "Start Deutsch 1 & telc A1 simulated full exams",
  a2: "Everyday communication, travel & appointments mock papers",
  b1: "Citizenship, residence & Zertifikat B1 full 5-part simulations",
  b2: "Workplace, forum debates & academic readiness full mock sets",
  c1: "Hochschule & C1 professional full-length mock tests",
};

function buildA1ReadingParts(id: string): MockReadingPart[] {
  return [
    {
      id: `${id}-teil1`,
      teilLabel: "Teil 1",
      title: "Teil 1 · Private & berufliche E-Mails",
      instruction:
        "Lesen Sie die beiden E-Mails genau. Entscheiden Sie bei jeder Aussage: Richtig oder Falsch?",
      suggestedMinutes: 8,
      passages: [
        {
          label: "Text 1 · E-Mail",
          title: "Geburtstagsfeier am Samstag",
          subtitle: "Von: Katrin · An: Lukas",
          paragraphs: [
            "Lieber Lukas, vielen Dank für deine Nachricht! Ich habe mich sehr gefreut, dass du am Samstag zu meinem Geburtstag kommen möchtest. Da das Wetter am Wochenende schön und warm werden soll, feiern wir nicht in meiner Wohnung, sondern im Stadtpark neben dem kleinen Café.",
            "Wir treffen uns ab 15:30 Uhr auf der großen Wiese links vom Eingang. Du musst keine Getränke mitbringen, weil ich schon Wasser, Apfelsaft und Limonade gekauft habe. Wenn du möchtest, kannst du gern einen kleinen Salat oder Brot mitbringen – aber das ist natürlich kein Muss.",
            "Noch ein wichtiger Tipp für die Anfahrt: Die Straßenbahnlinie 4 fährt am Samstag wegen Bauarbeiten nur bis zum Hauptbahnhof. Nimm bitte ab dem Bahnhof den Bus Nummer 12 bis zur Haltestelle „Stadtpark Süd“. Ich freue mich auf dich!",
          ],
        },
        {
          label: "Text 2 · Mitteilung",
          title: "Änderung im Sprachkurs am Donnerstag",
          subtitle: "Von: Kursbüro Zentrum · An: Gruppe A1-Abend",
          paragraphs: [
            "Liebe Kursteilnehmerinnen und Kursteilnehmer, am kommenden Donnerstag kann unser Unterricht leider nicht wie gewohnt im Raum 204 im zweiten Stock stattfinden, weil dort neue Fenster eingebaut werden.",
            "Wir wechseln deshalb einmalig in den Raum 08 im Erdgeschoss direkt neben der Cafeteria. Die Uhrzeit bleibt gleich: Wir beginnen pünktlich um 18:15 Uhr und enden um 19:45 Uhr. Bitte bringen Sie Ihr Arbeitsbuch und die Hausaufgabe von Seite 42 mit.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l1`,
          type: "true_false",
          question: "1. Katrins Geburtstagsfeier findet in ihrer Wohnung statt.",
          options: ["Richtig", "Falsch"],
          correctIndex: 1,
          explanation: "Falsch: Katrin schreibt „feiern wir nicht in meiner Wohnung, sondern im Stadtpark“.",
        },
        {
          id: `${id}-l2`,
          type: "true_false",
          question: "2. Lukas soll Getränke für die Party kaufen.",
          options: ["Richtig", "Falsch"],
          correctIndex: 1,
          explanation: "Falsch: „Du musst keine Getränke mitbringen, weil ich schon Wasser, Apfelsaft und Limonade gekauft habe.“",
        },
        {
          id: `${id}-l3`,
          type: "true_false",
          question: "3. Am Samstag fährt die Straßenbahn 4 nicht bis zum Stadtpark.",
          options: ["Richtig", "Falsch"],
          correctIndex: 0,
          explanation: "Richtig: Wegen Bauarbeiten fährt Linie 4 nur bis zum Hauptbahnhof; ab dort nimmt man Bus 12.",
        },
        {
          id: `${id}-l4`,
          type: "true_false",
          question: "4. Der Deutschkurs beginnt am Donnerstag zu einer späteren Uhrzeit.",
          options: ["Richtig", "Falsch"],
          correctIndex: 1,
          explanation: "Falsch: Nur der Raum ändert sich (Raum 08 statt 204), „Die Uhrzeit bleibt gleich“.",
        },
      ],
    },
    {
      id: `${id}-teil2`,
      teilLabel: "Teil 2",
      title: "Teil 2 · Webseiten & Angebote vergleichen",
      instruction: "Lesen Sie die kurzen Texte A und B. Welche Anzeige passt zur Situation?",
      suggestedMinutes: 6,
      passages: [
        {
          label: "Anzeige A",
          title: "www.fahrrad-keller-nord.de",
          paragraphs: [
            "Gebrauchte Damen- und Herrenfahrräder ab 95 Euro! Geprüft in unserer Werkstatt, mit Licht und Gepäckträger. Öffnungszeiten: Montag bis Freitag 10:00–18:00 Uhr, Samstag geschlossen. Nur Barzahlung möglich.",
          ],
        },
        {
          label: "Anzeige B",
          title: "www.zweirad-samstag.de",
          paragraphs: [
            "Neue und gebrauchte Stadträder direkt am Bahnhof. Besondere Wochenend-Beratung jeden Samstag von 09:00 bis 16:00 Uhr (Montag Ruhetag). Bezahlung bar oder mit EC-Karte. Kostenlose Probefahrt vor dem Geschäft.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l5`,
          type: "mcq",
          question: "5. Sie arbeiten von Montag bis Freitag bis 19 Uhr und möchten am Samstag mit Karte ein Fahrrad kaufen.",
          options: ["Anzeige A", "Anzeige B"],
          correctIndex: 1,
          explanation: "Nur Anzeige B hat samstags geöffnet und akzeptiert Kartenzahlung.",
        },
        {
          id: `${id}-l6`,
          type: "mcq",
          question: "6. Sie suchen am Dienstagvormittag ein günstiges Fahrrad mit Gepäckträger und zahlen bar.",
          options: ["Anzeige A", "Anzeige B"],
          correctIndex: 0,
          explanation: "Anzeige A ist Dienstag geöffnet, bietet Räder mit Gepäckträger ab 95 € an und nimmt Barzahlung.",
        },
        {
          id: `${id}-l7`,
          type: "mcq",
          question: "7. Welche Aussage trifft auf das Geschäft in Anzeige B zu?",
          options: [
            "Man kann ein Fahrrad vor dem Kauf kostenlos testen.",
            "Das Geschäft ist am Montag von 09:00 bis 16:00 Uhr geöffnet.",
            "Man kann dort nur nagelneue Räder kaufen.",
          ],
          correctIndex: 0,
          explanation: "Anzeige B bietet „Kostenlose Probefahrt vor dem Geschäft“ und hat montags Ruhetag.",
        },
      ],
    },
    {
      id: `${id}-teil3`,
      teilLabel: "Teil 3",
      title: "Teil 3 · Schilder & Hinweise im Alltag",
      instruction: "Lesen Sie die drei Hinweise aus dem Alltag und prüfen Sie die Aussagen.",
      suggestedMinutes: 6,
      passages: [
        {
          label: "Schild 1 · Arztpraxis Dr. Lindner",
          title: "Sprechzeiten & Termine",
          paragraphs: [
            "Montag, Dienstag, Donnerstag: 08:00–12:00 Uhr und 14:30–17:30 Uhr. Mittwoch und Freitag nur vormittags geöffnet. Bitte bringen Sie zu jedem Besuch Ihre Versichertenkarte mit. Rezeptabholung auch ohne Termin möglich.",
          ],
        },
        {
          label: "Schild 2 · Stadtbücherei",
          title: "Lernraum im 1. Stock",
          paragraphs: [
            "Ruhezone! Telefonieren und laute Gespräche sind hier nicht erlaubt. Wasser in geschlossenen Flaschen dürfen Sie gern mitbringen, Essen und Kaffee bitte nur unten im Lesecafé.",
          ],
        },
        {
          label: "Schild 3 · Bäckerei Sonnenbrot",
          title: "Wochenend-Angebot",
          paragraphs: [
            "Jeden Sonntag von 07:30 bis 11:30 Uhr: 5 Brötchen nach Wahl + 1 Bauernbrot zum Paketpreis von 6,50 €. Nach 12 Uhr schließen wir am Sonntag.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l8`,
          type: "true_false",
          question: "8. Am Freitagnachmittag um 15:00 Uhr ist die Praxis Dr. Lindner geschlossen.",
          options: ["Richtig", "Falsch"],
          correctIndex: 0,
          explanation: "Richtig: Mittwoch und Freitag hat die Praxis nur vormittags geöffnet.",
        },
        {
          id: `${id}-l9`,
          type: "true_false",
          question: "9. Im Lernraum der Stadtbücherei darf man Sandwiches essen.",
          options: ["Richtig", "Falsch"],
          correctIndex: 1,
          explanation: "Falsch: Essen und Kaffee sind nur unten im Lesecafé erlaubt.",
        },
        {
          id: `${id}-l10`,
          type: "true_false",
          question: "10. Bei der Bäckerei Sonnenbrot kann man am Sonntagvormittag frisches Brot kaufen.",
          options: ["Richtig", "Falsch"],
          correctIndex: 0,
          explanation: "Richtig: Sonntags ist die Bäckerei bis 12:00 Uhr geöffnet.",
        },
      ],
    },
  ];
}

function buildA2ReadingParts(id: string): MockReadingPart[] {
  return [
    {
      id: `${id}-teil1`,
      teilLabel: "Teil 1",
      title: "Teil 1 · Zeitungsbericht lesen",
      instruction: "Lesen Sie den Artikel aus der Lokalzeitung und wählen Sie zu jeder Aufgabe die passende Antwort.",
      suggestedMinutes: 10,
      passages: [
        {
          label: "Lokalzeitung · Stadtgespräch",
          title: "Neuer Fahrradverleih am Bahnhof gestartet",
          paragraphs: [
            "Seit Anfang Mai stehen vor dem Nordeingang des Hauptbahnhofs fünfzig neue Leihfahrräder bereit. Das Projekt „StadtRad“ wurde gemeinsam von der Stadtverwaltung und den örtlichen Verkehrsbetrieben ins Leben gerufen, um kurze Wege im Zentrum umweltfreundlicher zu machen und die Buslinien im Berufsverkehr zu entlasten.",
            "Wer ein Rad nutzen möchte, lädt zuerst die kostenlose App auf sein Smartphone und registriert sich mit E-Mail-Adresse und Bankkarte. Danach scannt man einfach den QR-Code am Gepäckträger, und das elektronische Schloss öffnet sich automatisch. Die ersten zwanzig Minuten jeder Fahrt sind für alle Nutzerinnen und Nutzer komplett kostenlos.",
            "Besitzer einer Monatskarte für Bus und Bahn profitieren sogar noch mehr: Sie zahlen erst ab der fünfundvierzigsten Minute eine kleine Gebühr von einem Euro pro halber Stunde. „Viele Pendler fahren morgens zum Bahnhof, arbeiten zwei Kilometer weiter und steigen jetzt einfach aufs Rad um“, erklärt Projektleiterin Sabine Hoffmann.",
            "Wichtig ist allerdings die Rückgabe: Die Räder dürfen nicht überall in der Stadt abgestellt werden, sondern müssen an einer der achtzehn markierten Stationen eingerastet werden. Wer ein Fahrrad außerhalb einer Station abstellt, zahlt automatisch zehn Euro Servicegebühr. Bis zum Herbst sollen zehn weitere Stationen in den Außenbezirken hinzukommen.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l1`,
          type: "mcq",
          question: "1. Warum wurde das Projekt „StadtRad“ gestartet?",
          options: [
            "Um mehr Touristen für geführte Stadtrundfahrten zu gewinnen",
            "Um kurze Wege in der Innenstadt umweltfreundlicher zu machen und Busse zu entlasten",
            "Weil der Hauptbahnhof für mehrere Monate keine Busverbindung mehr hat",
          ],
          correctIndex: 1,
          explanation: "Im ersten Absatz steht, das Projekt soll kurze Wege umweltfreundlicher machen und Buslinien im Berufsverkehr entlasten.",
        },
        {
          id: `${id}-l2`,
          type: "mcq",
          question: "2. Wann zahlen Besitzer einer Monatskarte für eine Fahrt?",
          options: [
            "Sofort ab der ersten Minute",
            "Nach den ersten zwanzig Minuten",
            "Erst ab der 45. Minute",
          ],
          correctIndex: 2,
          explanation: "Monatskarten-Inhaber zahlen erst ab der fünfundvierzigsten Minute.",
        },
        {
          id: `${id}-l3`,
          type: "mcq",
          question: "3. Was passiert, wenn man das Fahrrad einfach vor dem eigenen Haus parkt?",
          options: [
            "Man bekommt eine Extra-Gebühr von zehn Euro berechnet.",
            "Das Schloss schließt nicht und man muss zurück zum Bahnhof fahren.",
            "Man erhält eine Verwarnung, zahlt beim ersten Mal aber nichts.",
          ],
          correctIndex: 0,
          explanation: "„Wer ein Fahrrad außerhalb einer Station abstellt, zahlt automatisch zehn Euro Servicegebühr.“",
        },
        {
          id: `${id}-l4`,
          type: "mcq",
          question: "4. Was ist für den Herbst geplant?",
          options: [
            "Die Räder werden auch ohne Smartphone nutzbar sein.",
            "Zehn neue Rückgabestationen entstehen außerhalb des Zentrums.",
            "Die kostenlose Fahrzeit wird auf zehn Minuten verkürzt.",
          ],
          correctIndex: 1,
          explanation: "Im letzten Satz: „Bis zum Herbst sollen zehn weitere Stationen in den Außenbezirken hinzukommen.“",
        },
      ],
    },
    {
      id: `${id}-teil2`,
      teilLabel: "Teil 2",
      title: "Teil 2 · Informationstafel im Bürgerhaus",
      instruction: "Lesen Sie die Übersicht über die Stockwerke des Bürgerhauses und ordnen Sie die Aufgaben zu.",
      suggestedMinutes: 10,
      passages: [
        {
          label: "Wegweiser Bürgerhaus am Markt",
          title: "Räume & Serviceangebote",
          paragraphs: [
            "Untergeschoss (UG): Fahrradwerkstatt „Selbsthilfe“ (Do–Sa 14–19 Uhr) · Kleiderkammer & Spendenannahme · Schließfächer.",
            "Erdgeschoss (EG): Empfang & Tourist-Info · Tagescafé mit Terrasse · Anmeldung für Deutsch- und Integrationskurse (Mo–Fr 09–15 Uhr) · Wickelraum.",
            "1. Obergeschoss (1. OG): Öffentliche Stadtteilbibliothek · Zeitungslesesaal · Kostenlose Internet-Arbeitsplätze mit Drucker · Hausaufgabenhilfe für Kinder (Di & Do 15–17 Uhr).",
            "2. Obergeschoss (2. OG): Großer Veranstaltungssaal · Musikproberäume · Beratungsstelle für Arbeit & Bewerbung (Termine nach Vereinbarung) · Sprachcafé am Mittwochabend.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l5`,
          type: "mcq",
          question: "5. Sie möchten Ihren Lebenslauf kontrollieren lassen und brauchen Tipps für ein Vorstellungsgespräch.",
          options: ["Untergeschoss (UG)", "Erdgeschoss (EG)", "2. Obergeschoss (2. OG)", "anderes Geschoss / nicht möglich"],
          correctIndex: 2,
          explanation: "Im 2. OG befindet sich die „Beratungsstelle für Arbeit & Bewerbung“.",
        },
        {
          id: `${id}-l6`,
          type: "mcq",
          question: "6. Ihr Sohn sucht nach der Schule jemanden, der ihm bei seinen Matheaufgaben hilft.",
          options: ["Erdgeschoss (EG)", "1. Obergeschoss (1. OG)", "2. Obergeschoss (2. OG)"],
          correctIndex: 1,
          explanation: "Im 1. OG findet dienstags und donnerstags die Hausaufgabenhilfe für Kinder statt.",
        },
        {
          id: `${id}-l7`,
          type: "mcq",
          question: "7. Sie haben zu Hause alte Wintermäntel, die Sie verschenken möchten.",
          options: ["Untergeschoss (UG)", "Erdgeschoss (EG)", "1. Obergeschoss (1. OG)"],
          correctIndex: 0,
          explanation: "Im Untergeschoss befindet sich die „Kleiderkammer & Spendenannahme“.",
        },
        {
          id: `${id}-l8`,
          type: "mcq",
          question: "8. Sie wollen sich am Dienstagvormittag persönlich zu einem B1-Kurs anmelden.",
          options: ["Untergeschoss (UG)", "Erdgeschoss (EG)", "2. Obergeschoss (2. OG)"],
          correctIndex: 1,
          explanation: "Die Kursanmeldung befindet sich im Erdgeschoss (Mo–Fr 09–15 Uhr).",
        },
      ],
    },
    {
      id: `${id}-teil3`,
      teilLabel: "Teil 3",
      title: "Teil 3 · Ausführliche E-Mail aus dem Betrieb",
      instruction: "Lesen Sie die E-Mail und entscheiden Sie, welche Aussage jeweils richtig ist.",
      suggestedMinutes: 10,
      passages: [
        {
          label: "Rundschreiben",
          title: "Betriebsausflug nach Heidelberg am 18. Juli",
          subtitle: "Von: Personalabteilung · An: Alle Mitarbeiterinnen und Mitarbeiter",
          paragraphs: [
            "Liebe Kolleginnen und Kollegen, wie im letzten Teammeeting besprochen findet unser jährlicher Betriebsausflug am Freitag, dem 18. Juli statt. Da einige von Ihnen zum ersten Mal dabei sind, schicke ich heute alle wichtigen Zeiten und Kosten im Überblick.",
            "Unser Reisebus fährt pünktlich um 08:15 Uhr vom Parkplatz hinter Gebäude B ab – bitte seien Sie spätestens zehn Minuten früher da, damit wir die Anwesenheit prüfen können. Nach der Ankunft in Heidelberg gegen 10:00 Uhr unternehmen wir gemeinsam eine neunzigminütige Stadtführung durch die Altstadt.",
            "Zum Mittagessen um 12:30 Uhr haben wir Plätze im Restaurant „Zur Alten Brücke“ reserviert. Die Firma übernimmt die Kosten für das Hauptgericht; Getränke sowie Kaffee am Nachmittag bezahlt bitte jeder selbst. Am Nachmittag haben Sie drei Stunden Zeit zur freien Verfügung, bevor der Bus um 17:30 Uhr wieder zurückfährt.",
            "Wer eine vegetarische oder vegane Mahlzeit wünscht oder am Ausflug nicht teilnehmen kann, trägt sich bitte bis spätestens Freitag nächster Woche in die Liste am Empfang oder direkt online im Intranet ein.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l9`,
          type: "mcq",
          question: "9. Wann sollen die Mitarbeiter am Treffpunkt sein?",
          options: [
            "Um 08:05 Uhr auf dem Parkplatz hinter Gebäude B",
            "Um 08:15 Uhr vor dem Haupteingang",
            "Um 10:00 Uhr direkt am Bahnhof in Heidelberg",
          ],
          correctIndex: 0,
          explanation: "Der Bus fährt um 08:15 Uhr ab, man soll mindestens zehn Minuten früher (= 08:05 Uhr) da sein.",
        },
        {
          id: `${id}-l10`,
          type: "mcq",
          question: "10. Was müssen die Teilnehmer beim Ausflug selbst bezahlen?",
          options: [
            "Den Reisebus und die Stadtführung",
            "Das Hauptgericht im Restaurant",
            "Die Getränke und den Kaffee am Nachmittag",
          ],
          correctIndex: 2,
          explanation: "„Die Firma übernimmt die Kosten für das Hauptgericht; Getränke sowie Kaffee am Nachmittag bezahlt bitte jeder selbst.“",
        },
        {
          id: `${id}-l11`,
          type: "mcq",
          question: "11. Was soll man tun, wenn man kein Fleisch isst?",
          options: [
            "Selbst ein Mittagessen für den Bus einpacken",
            "Sich rechtzeitig in die Liste am Empfang oder im Intranet eintragen",
            "Am Ausflugstag dem Busfahrer Bescheid sagen",
          ],
          correctIndex: 1,
          explanation: "Vegetarische/vegane Wünsche trägt man bis Freitag nächster Woche am Empfang oder im Intranet ein.",
        },
      ],
    },
  ];
}

function buildB1ReadingParts(
  id: string,
  provider: "goethe" | "telc"
): MockReadingPart[] {
  const isSet2 = id.endsWith("-2");
  return [
    {
      id: `${id}-teil1`,
      teilLabel: "Teil 1",
      title: "Teil 1 · Blogbeitrag & Erfahrungsbericht (~350 Wörter)",
      instruction:
        "Lesen Sie den folgenden Blogbeitrag vollständig durch. Entscheiden Sie danach, ob die fünf Aussagen richtig oder falsch sind.",
      suggestedMinutes: 12,
      passages: [
        {
          label: "Blog: Alltag & Beruf",
          title: isSet2
            ? "Ein Jahr ohne eigenes Auto – klappt das wirklich?"
            : "Von der Großstadt aufs Dorf: Mein erstes Jahr im Homeoffice",
          subtitle: isSet2
            ? "Von Hannah Seidel · veröffentlicht am 14. Oktober"
            : "Von Jonas Richter · veröffentlicht am 3. November",
          paragraphs: isSet2
            ? [
                "Als ich vor zwölf Monaten beschloss, meinen alten Kleinwagen zu verkaufen, hielten mich fast alle Freundinnen und Freunde für verrückt. ‚Du wohnst doch am Stadtrand und arbeitest zwanzig Kilometer entfernt im Gewerbegebiet!‘, warnte mein Bruder. Trotzdem wollte ich ausprobieren, ob man mit Deutschlandticket, Faltrad und Carsharing genauso zuverlässig durch den Alltag kommt – und ob man dabei tatsächlich Geld spart.",
                "Die ersten Wochen waren ehrlich gesagt anstrengender als erwartet. Zweimal verpasste ich morgens den Regionalzug um genau zwei Minuten, weil der Zubringerbus im Regen verspätet ankam. Statt um acht Uhr saß ich dann erst eine Dreiviertelstunde später am Schreibtisch. Außerdem musste ich meine großen Wocheneinkäufe völlig neu organisieren: Während ich früher einfach sechs Wasserflaschen und Kartoffelsäcke in den Kofferraum legte, passte in meinen Fahrradkorb nur das Nötigste.",
                "Nach drei Monaten änderte ich deshalb meine Routine. Für schwere Vorräte nutzte ich alle vier Wochen ein Carsharing-Auto direkt um die Ecke, für den täglichen Arbeitsweg kaufte ich mir ein leichtes Klapprad. Damit brauchte ich morgens zwar sieben Minuten länger als früher mit dem Pkw durch den Berufsverkehr, konnte während der kurzen Zugfahrt aber bereits Mails beantworten oder ein Buch lesen. Meine Laune war am Vormittag spürbar besser als nach der täglichen Suche nach einem freien Parkplatz.",
                "Auch finanziell fiel die Bilanz überraschend eindeutig aus. Für Versicherung, Steuer, Benzin und kleine Reparaturen hatte ich zuvor rund 340 Euro im Monat ausgegeben. Selbst wenn ich das Monatsticket, gelegentliche Carsharing-Fahrten und zweimal im Jahr ein Taxi zusammenzähle, liege ich heute im Schnitt bei knapp 115 Euro monatlich.",
                "Mein Fazit nach einem Jahr fällt dennoch differenziert aus: Für Familien mit drei kleinen Kindern in abgelegenen Dörfern ohne verlässlichen Takt ist ein eigenes Auto sicher kaum zu ersetzen. Für Alleinstehende oder Paare in Ballungsräumen dagegen fehlt oft nicht die Infrastruktur, sondern nur der Mut, gewohnte Abläufe einmal konsequent umzustellen.",
              ]
            : [
                "Fast acht Jahre lang habe ich in einer kleinen Zwei-Zimmer-Wohnung mitten in Frankfurt gewohnt. Alles lag direkt vor der Tür: Supermarkt, Bäcker, U-Bahn und mein Büro im Bankenviertel. Als mein Arbeitgeber vor gut einem Jahr dauerhaft drei Tage pro Woche mobiles Arbeiten erlaubte, stellten meine Partnerin und ich uns plötzlich die Frage, warum wir eigentlich weiter fast die Hälfte unseres Gehalts für eine laute Stadtwohnung ausgeben sollten.",
                "Nach längerer Suche fanden wir ein renoviertes Fachwerkhaus am Rand eines Dorfes im Taunus – mit großem Garten, Arbeitszimmer für jeden und Blick ins Grüne. Die Miete war sogar etwas niedriger als vorher. Anfangs fühlte sich jeder Morgen an wie Urlaub: Statt Straßenbahnklingeln hörten wir Vögel, und in der Mittagspause drehten wir eine kurze Runde durch den Wald.",
                "Die Ernüchterung folgte allerdings im ersten Winter. Schon im November merkten wir, wie abhängig man auf dem Land von funktionierendem Internet und pünktlichen Zügen ist. Als nach einem starken Sturm zwei Tage lang das Glasfasernetz ausfiel, musste ich frühmorgens fünfundvierzig Minuten mit dem Auto in ein Coworking-Büro in der Kreisstadt fahren, um eine wichtige Präsentation halten zu können. Zudem fiel der letzte Bus vom Bahnhof abends um 21:30 Uhr weg, sodass spontane Kinobesuche unter der Woche kaum noch stattfanden.",
                "Trotz dieser Umstellung bereue ich den Umzug keine Sekunde. Über den örtlichen Sportverein und das ehrenamtliche Reparatur-Café haben wir erstaunlich schnell Nachbarn kennengelernt, die uns sofort halfen, als unsere Heizung streikte. Das anonyme Nebeneinander aus der Großstadt vermisse ich nicht.",
                "Wer allerdings glaubt, ein Leben auf dem Dorf bedeute automatisch mehr Ruhe bei geringeren Kosten, sollte realistisch rechnen: Neben der günstigeren Miete fressen höhere Fahrtkosten und der Zeitaufwand für Erledigungen einen Teil der Ersparnis wieder auf. Entscheidend ist nicht der Wohnort allein, sondern wie gut Beruf und Alltag zusammenpassen.",
              ],
        },
      ],
      questions: isSet2
        ? [
            {
              id: `${id}-l1`,
              type: "true_false",
              question: "1. Hannahs Freunde fanden ihre Idee, das Auto zu verkaufen, von Anfang an vernünftig.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Fast alle Freundinnen und Freunde hielten sie zunächst für verrückt.",
            },
            {
              id: `${id}-l2`,
              type: "true_false",
              question: "2. In der Anfangszeit kam Hannah wegen verspäteter Busse zweimal zu spät zur Arbeit.",
              options: ["Richtig", "Falsch"],
              correctIndex: 0,
              explanation: "Richtig: Der Zubringerbus kam verspätet an, sodass sie den Regionalzug verpasste und 45 Minuten später im Büro saß.",
            },
            {
              id: `${id}-l3`,
              type: "true_false",
              question: "3. Mit Klapprad und Zug ist Hannah heute schneller am Arbeitsplatz als früher mit dem Auto.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Sie braucht „zwar sieben Minuten länger als früher mit dem Pkw“, nutzt die Zeit im Zug aber sinnvoll.",
            },
            {
              id: `${id}-l4`,
              type: "true_false",
              question: "4. Durch den Verzicht auf das eigene Auto spart Hannah im Durchschnitt über 200 Euro im Monat.",
              options: ["Richtig", "Falsch"],
              correctIndex: 0,
              explanation: "Richtig: Vorher 340 €/Monat, heute knapp 115 €/Monat (~225 € Ersparnis).",
            },
            {
              id: `${id}-l5`,
              type: "true_false",
              question: "5. Nach Hannahs Meinung kann wirklich jeder Haushalt in Deutschland problemlos ohne Auto leben.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Für Familien in abgelegenen Dörfern ohne verlässlichen Takt hält sie ein eigenes Auto kaum für ersetzbar.",
            },
          ]
        : [
            {
              id: `${id}-l1`,
              type: "true_false",
              question: "1. Jonas und seine Partnerin zogen aufs Land, weil sie in Frankfurt ihre Arbeitsplätze verloren hatten.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Sie zogen um, weil Jonas' Arbeitgeber drei Tage Homeoffice pro Woche erlaubte und die Stadtwohnung teuer und laut war.",
            },
            {
              id: `${id}-l2`,
              type: "true_false",
              question: "2. Das neue Haus im Taunus hatte mehr Platz und kostete weniger Miete als die Frankfurter Wohnung.",
              options: ["Richtig", "Falsch"],
              correctIndex: 0,
              explanation: "Richtig: Es bot Garten und zwei Arbeitszimmer, „Die Miete war sogar etwas niedriger als vorher.“",
            },
            {
              id: `${id}-l3`,
              type: "true_false",
              question: "3. Bei einem Internetausfall konnte Jonas seine Präsentation problemlos vom Dorf aus per Handy halten.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Er musste 45 Minuten mit dem Auto in ein Coworking-Büro in der Kreisstadt fahren.",
            },
            {
              id: `${id}-l4`,
              type: "true_false",
              question: "4. Durch Vereine und lokale Treffpunkte fanden sie leichter Kontakt zu Nachbarn als in der Stadt.",
              options: ["Richtig", "Falsch"],
              correctIndex: 0,
              explanation: "Richtig: Im Sportverein und Reparatur-Café lernten sie schnell hilfsbereite Nachbarn kennen.",
            },
            {
              id: `${id}-l5`,
              type: "true_false",
              question: "5. Auf dem Dorf spart man laut Jonas am Monatsende automatisch viel Geld.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: Höhere Fahrtkosten und Zeitaufwand fressen einen Teil der Mietersparnis wieder auf.",
            },
          ],
    },
    {
      id: `${id}-teil2`,
      teilLabel: "Teil 2",
      title: "Teil 2 · Pressebericht & Detailverständnis (~380 Wörter)",
      instruction:
        "Lesen Sie den Artikel aus einer deutschen Tageszeitung aufmerksam. Wählen Sie bei den Fragen 6 bis 9 jeweils die richtige Lösung (a, b oder c).",
      suggestedMinutes: 15,
      passages: [
        {
          label: "Gesellschaft & Kultur",
          title: "Reparieren statt Wegwerfen: Ein Abend im Repair-Café",
          paragraphs: [
            "Es riecht nach frischem Filterkaffee und heißem Lötzinn. Jeden zweiten Donnerstag verwandelt sich der Gemeinschaftsraum eines Nachbarschaftszentrums in Leipzig-Plagwitz in eine offene Werkstatt. An langen Holztischen sitzen Rentner mit Lupe, Studierende der Elektrotechnik und Schneiderinnen. Vor ihnen liegen keine gewöhnlichen Werkstücke, sondern das alltägliche Pech moderner Haushalte: ein Toaster, der nach zwei Jahren den Dienst versagt, eine aufgerissene Winterjacke oder ein wackeliger Holzstuhl.",
            "Organisiert wird das Repair-Café seit sechs Jahren von zwanzig Ehrenamtlichen. ‚Unsere wichtigste Regel lautet: Niemand gibt hier einfach sein Gerät ab und holt es fertig wieder ab‘, betont Mitgründer Martin Krause, während er gemeinsam mit einer Besucherin eine Kaffeemaschine aufschraubt. ‚Man bleibt am Tisch sitzen, schaut zu und packt selbst mit an.‘ Genau dieses Prinzip unterscheide das Projekt von einer klassischen gewerblichen Werkstatt, der das Café ausdrücklich keine Konkurrenz machen wolle.",
            "Wer ein Ersatzteil braucht – etwa ein spezielles Kabel oder einen neuen Reißverschluss –, kauft dieses vorab selbst oder zahlt den Einkaufspreis. Die Hilfe beim Schrauben, Nähen und Messen hingegen ist kostenlos; am Ausgang steht lediglich ein kleines Glas für freiwillige Spenden, aus denen Werkzeug und Kaffee bezahlt werden. Nach Zahlen des Vereins lassen sich rund sechzig Prozent aller mitgebrachten Gegenstände an einem einzigen Abend retten.",
            "Dass bei vielen Geräten oft schon ein winziges Bauteil für dreißig Cent über Mülltonne oder Weiterleben entscheidet, sorgt bei vielen Gästen für Erstaunen. Gleichzeitig beklagen die Helferinnen und Helfer eine ärgerliche Entwicklung: Immer häufiger verkleben Hersteller Gehäuse so fest, dass man sie ohne Beschädigung kaum öffnen kann.",
            "Dennoch verliert das Team den Optimismus nicht. Neben dem Schutz von Umwelt und Geldbeutel entsteht zwischen Lötkolben und Nähmaschine nämlich ganz nebenbei etwas, das im hektischen Alltag selten geworden ist: Man kommt mit Menschen aus dem eigenen Viertel ins Gespräch, die man sonst im Vorbeigehen kaum grüßen würde.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l6`,
          type: "mcq",
          question: "6. Wie funktioniert die Arbeit im Repair-Café laut Martin Krause?",
          options: [
            "Besucher lassen kaputte Geräte dort und holen sie am nächsten Tag ab.",
            "Besucher bleiben dabei, lernen zu und helfen gemeinsam mit den Ehrenamtlichen.",
            "Nur professionelle Handwerker dürfen Werkzeug benutzen.",
          ],
          correctIndex: 1,
          explanation: "Krause erklärt ausdrücklich, man gibt sein Gerät nicht einfach ab, sondern bleibt am Tisch sitzen und packt selbst mit an.",
        },
        {
          id: `${id}-l7`,
          type: "mcq",
          question: "7. Was müssen Gäste im Repair-Café bezahlen?",
          options: [
            "Einen festen Stundenlohn von zehn Euro an den Verein",
            "Nur benötigte Ersatzteile; alles Weitere basiert auf freiwilligen Spenden",
            "Ersatzteile werden ebenfalls komplett vom Verein bezahlt",
          ],
          correctIndex: 1,
          explanation: "Die Hilfe ist kostenlos, Spenden sind freiwillig, und Ersatzteile bringt man selbst mit oder zahlt den Einkaufspreis.",
        },
        {
          id: `${id}-l8`,
          type: "mcq",
          question: "8. Welches Problem erschwert die Arbeit der Ehrenamtlichen zunehmend?",
          options: [
            "Dass zu wenige Menschen noch Kaffee trinken möchten",
            "Dass immer weniger Freiwillige Zeit für Donnerstage haben",
            "Dass Hersteller Gehäuse oft fest verkleben und sich Geräte kaum öffnen lassen",
          ],
          correctIndex: 2,
          explanation: "Im vierten Absatz beklagen die Helfer fest verklebte Gehäuse moderner Geräte.",
        },
        {
          id: `${id}-l9`,
          type: "mcq",
          question: "9. Welchen positiven Nebeneffekt nennt der Text am Schluss?",
          options: [
            "Nachbarn lernen sich besser kennen und kommen miteinander ins Gespräch.",
            "Viele Jugendliche finden dort direkt eine bezahlte Ausbildungsstelle.",
            "Die Stadt Leipzig finanziert künftig alle Ersatzteile.",
          ],
          correctIndex: 0,
          explanation: "Im Schlussabsatz wird betont, dass man zwischen Lötkolben und Nähmaschine mit Menschen aus dem Viertel ins Gespräch kommt.",
        },
      ],
    },
    {
      id: `${id}-teil3`,
      teilLabel: "Teil 3",
      title: "Teil 3 · Sechs Anzeigen für vier Situationen (~340 Wörter)",
      instruction:
        "Lesen Sie zuerst die vier Situationen (10–13) und dann die sechs Anzeigen (A–F). Welche Anzeige passt zu welcher Situation? Achtung: Für eine Situation gibt es KEINE passende Anzeige.",
      suggestedMinutes: 12,
      passages: [
        {
          label: "Anzeige A",
          title: "Kochstudio „Löffelglück“ – Samstags-Workshops",
          paragraphs: [
            "Lust auf mediterrane Küche? Jeden Samstag von 11 bis 15 Uhr kochen maximal zehn Teilnehmer gemeinsam ein Drei-Gänge-Menü mit regionalen Zutaten. Keine Vorkenntnisse nötig! Kosten inkl. Rezeptheft und Getränken: 58 €. Zentrale Lage am Schillerplatz.",
          ],
        },
        {
          label: "Anzeige B",
          title: "Nachhilfe-Team „Klarblick“ (online & vor Ort)",
          paragraphs: [
            "Individuelle Prüfungsvorbereitung in Mathematik, Physik und Deutsch für Schülerinnen und Schüler der Klassen 8 bis 13. Einzelunterricht flexibel montags bis freitags nachmittags per Video oder in unseren Räumen in der Bahnhofstraße.",
          ],
        },
        {
          label: "Anzeige C",
          title: "Stadtsportclub West – Feierabend-Lauftreff",
          paragraphs: [
            "Offene Laufgruppe für Berufstätige ohne Leistungsdruck! Treffpunkt jeden Dienstag und Donnerstag um 18:30 Uhr am Parkeingang West. Tempo wird an Anfänger angepasst. Teilnahme kostenlos und ohne Vereinsmitgliedschaft möglich.",
          ],
        },
        {
          label: "Anzeige D",
          title: "Sprachbrücke – Deutsch für den Pflegeberuf (B2)",
          paragraphs: [
            "Abendkurs speziell für medizinische Fachkräfte und Pflegende: Dokumentation, Patientengespräche und Fachwortschatz. Immer montags und mittwochs von 19:00 bis 20:30 Uhr. Förderung über Bildungsgutschein möglich.",
          ],
        },
        {
          label: "Anzeige E",
          title: "Gartenverein „Grüne Oase“ sucht neue Pächter",
          paragraphs: [
            "Kleine Parzelle (220 m²) mit Geräteschuppen ab sofort frei. Ideal für Naturfreunde, die eigenes Gemüse anbauen möchten. Voraussetzung: mindestens 8 Stunden Gemeinschaftsarbeit pro Jahr und Wohnsitz im Stadtgebiet.",
          ],
        },
        {
          label: "Anzeige F",
          title: "Musikschule Klangwelt – Instrumenten-Verleih",
          paragraphs: [
            "Gitarre, Geige oder E-Piano erst einmal zu Hause ausprobieren, bevor man kauft! Faire Monatsmiete ab 18 € für Kinder und Erwachsene. Abholung nach kurzer Terminvereinbarung am Mittwoch- oder Freitagnachmittag.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l10`,
          type: "matching",
          question: "10. Tobias möchte nach der Arbeit mit anderen joggen gehen, aber noch keinen festen Vertrag unterschreiben.",
          options: ["Anzeige A", "Anzeige C", "Anzeige E", "Keine Anzeige passt"],
          correctIndex: 1,
          explanation: "Anzeige C bietet einen kostenlosen Feierabend-Lauftreff ohne Vereinsmitgliedschaft.",
        },
        {
          id: `${id}-l11`,
          type: "matching",
          question: "11. Frau Demir arbeitet im Krankenhaus und will gezielt Fachbegriffe und Gespräche mit Patienten auf Deutsch trainieren.",
          options: ["Anzeige B", "Anzeige D", "Anzeige F", "Keine Anzeige passt"],
          correctIndex: 1,
          explanation: "Anzeige D richtet sich gezielt an Pflegekräfte (Patientengespräche, Dokumentation, Fachwortschatz).",
        },
        {
          id: `${id}-l12`,
          type: "matching",
          question: "12. Miriam möchte am Sonntagvormittag einen veganen Backkurs in einer kleinen Gruppe besuchen.",
          options: ["Anzeige A", "Anzeige E", "Anzeige F", "Keine Anzeige passt"],
          correctIndex: 3,
          explanation: "Keine Anzeige passt: Anzeige A findet samstags (nicht sonntags) statt und behandelt mediterrane Küche, keinen veganen Backkurs.",
        },
        {
          id: `${id}-l13`,
          type: "matching",
          question: "13. Lukas möchte für seine achtjährige Tochter erst einmal ein Musikinstrument testen, statt sofort ein teures zu kaufen.",
          options: ["Anzeige B", "Anzeige C", "Anzeige F", "Keine Anzeige passt"],
          correctIndex: 2,
          explanation: "Anzeige F verleiht Gitarre, Geige und E-Piano zum Ausprobieren ab 18 €/Monat.",
        },
      ],
    },
    {
      id: `${id}-teil4`,
      teilLabel: "Teil 4",
      title: "Teil 4 · Lesermeinungen im Online-Forum (~340 Wörter)",
      instruction:
        "In einer Online-Zeitung diskutieren Leserinnen und Leser über das Thema: „Sollten Smartphones an allen weiterführenden Schulen komplett verboten werden?“ Lesen Sie die Beiträge und prüfen Sie, ob die jeweilige Person FÜR ein Komplettverbot ist (Ja / Nein).",
      suggestedMinutes: 12,
      passages: [
        {
          label: "Kommentar 1 · Markus, 44 (Vater von zwei Söhnen)",
          title: "„Endlich wieder echte Pausen auf dem Schulhof“",
          paragraphs: [
            "Seit die Schule meines jüngeren Sohnes vor einem halben Jahr eine klare Regel eingeführt hat – Handys bleiben ab 8 Uhr im Spind –, hat sich die Stimmung in den Pausen spürbar verändert. Früher standen alle in kleinen Ecken und starrten schweigend auf ihre Displays; heute spielen wieder deutlich mehr Kinder Tischtennis oder reden normal miteinander. Wer im Notfall seine Eltern anrufen muss, kann das jederzeit im Sekretariat tun. Für ein klares Verbot während des gesamten Schultages gibt es aus meiner Sicht keinen besseren Ersatz.",
          ],
        },
        {
          label: "Kommentar 2 · Aylin, 17 (Schülerin in der 11. Klasse)",
          title: "„Verbote bereiten uns nicht auf die Realität vor“",
          paragraphs: [
            "Natürlich nervt es, wenn im Unterricht heimlich gechattet wird oder ständig Nachrichten aufleuchten. Trotzdem halte ich ein pauschales Verbot auf dem gesamten Schulgelände für weltfremd. Im Englisch- und Biologieunterricht nutzen wir regelmäßig Lern-Apps, Wörterbücher und Umfragen auf dem eigenen Gerät, weil unsere Schule viel zu wenige Tablets besitzt. Sinnvoller wäre es, gemeinsam Regeln für den Unterricht aufzustellen und in Freistunden oder der Mittagspause selbstverantwortlich mit dem Handy umgehen zu lernen.",
          ],
        },
        {
          label: "Kommentar 3 · Frau Dr. Köhler, 52 (Schulleiterin)",
          title: "„Unterstufe schützen, Oberstufe vertrauen“",
          paragraphs: [
            "In den Klassen fünf bis sieben empfehle ich persönlich tatsächlich ein konsequentes Verbot, weil viele jüngere Kinder den Reiz sozialer Netzwerke noch kaum kontrollieren können. Gleichzeitig würde ich das Verbot niemals pauschal auf eine komplette Schule anwenden: Ab Klasse neun arbeiten Jugendliche selbstständiger, koordinieren Projektgruppen und sollten digitale Werkzeuge bewusst einsetzen dürfen. Ein einziges striktes Verbot für alle Jahrgänge lehne ich daher ab.",
          ],
        },
        {
          label: "Kommentar 4 · Stefan, 36 (Medienpädagoge)",
          title: "„Konzentration braucht einen bildschirmfreien Raum“",
          paragraphs: [
            "Aktuelle Studien zeigen ziemlich deutlich, dass allein das sichtbare Smartphone auf dem Tisch oder in der Hosentasche die Aufmerksamkeitsspanne senkt – selbst dann, wenn niemand darauf schaut. Deshalb plädiere ich ausdrücklich dafür, private Smartphones während der gesamten Schulzeit verpflichtend in verschlossenen Boxen aufzubewahren. Für digitale Aufgaben im Unterricht muss nicht das Privathandy herhalten, sondern das Land sollte stattdessen ausreichend Leihgeräte anschaffen.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l14`,
          type: "true_false",
          question: "14. Markus befürwortet ein vollständiges Handyverbot während des Schultages.",
          options: ["Ja", "Nein"],
          correctIndex: 0,
          explanation: "Ja: Markus lobt die Verbannung der Handys in den Spind und sieht für ein klares Verbot keinen besseren Ersatz.",
        },
        {
          id: `${id}-l15`,
          type: "true_false",
          question: "15. Aylin ist für ein Komplettverbot auf dem Schulgelände.",
          options: ["Ja", "Nein"],
          correctIndex: 1,
          explanation: "Nein: Aylin hält ein pauschales Verbot für weltfremd und wünscht sich selbstverantwortliche Regeln.",
        },
        {
          id: `${id}-l16`,
          type: "true_false",
          question: "16. Frau Dr. Köhler möchte Smartphones für alle Jahrgangsstufen komplett verbieten.",
          options: ["Ja", "Nein"],
          correctIndex: 1,
          explanation: "Nein: Sie lehnt ein striktes Verbot für alle Jahrgänge ab und will es nur für Klassen 5–7, nicht für die Oberstufe.",
        },
        {
          id: `${id}-l17`,
          type: "true_false",
          question: "17. Stefan unterstützt es, private Smartphones den ganzen Schultag wegzuschließen.",
          options: ["Ja", "Nein"],
          correctIndex: 0,
          explanation: "Ja: Stefan plädiert ausdrücklich dafür, private Smartphones während der gesamten Schulzeit wegzuschließen.",
        },
      ],
    },
    provider === "telc"
      ? {
          id: `${id}-teil5`,
          teilLabel: "Teil 5 (Sprachbausteine)",
          title: "Teil 5 · telc B1 Sprachbausteine im Kontext (~250 Wörter)",
          instruction:
            "Lesen Sie den folgenden formellen Brief aufmerksam durch und wählen Sie für die Lücken [18] bis [20] das grammatikalisch und inhaltlich passende Wort.",
          suggestedMinutes: 14,
          passages: [
            {
              label: "Sprachbausteine · Formeller Beschwerdebrief",
              title: "Reklamation: Defekter Schreibtischstuhl",
              paragraphs: [
                "Sehr geehrte Damen und Herren,",
                "am 12. Oktober habe ich in Ihrem Online-Shop einen ergonomischen Bürostuhl (Bestellnummer #48219) gekauft, [ 18 ] Modell im Katalog als besonders stabil beschrieben wurde. Die Lieferung erfolgte zwar pünktlich innerhalb von drei Werktagen, doch beim Auspacken musste ich leider feststellen, dass eine der fünf Rollen bereits gebrochen war.",
                "Zudem lässt sich die Rückenlehne nicht korrekt einrasten, [ 19 ] ich alle Schrauben genau nach der beiliegenden Anleitung festgezogen habe. Unter diesen Umständen kann ich den Stuhl im Arbeitsalltag leider überhaupt nicht nutzen.",
                "Ich bitte Sie deshalb, den Stuhl innerhalb der nächsten zehn Tage kostenlos umzutauschen oder mir ein passendes Ersatzteil zu schicken. [ 20 ] eine schnelle Antwort per E-Mail wäre ich Ihnen sehr dankbar.",
                "Mit freundlichen Grüßen\nDaniela Sommer",
              ],
            },
          ],
          questions: [
            {
              id: `${id}-l18`,
              type: "mcq",
              question: "18. Welche Ergänzung passt korrekt in Lücke [ 18 ]?",
              options: ["dessen", "deren", "welcher", "denen"],
              correctIndex: 0,
              explanation: "Relativpronomen Genitiv zu maskulinem/neutralem Vorgänger (,einen Bürostuhl, dessen Modell...') -> dessen.",
            },
            {
              id: `${id}-l19`,
              type: "mcq",
              question: "19. Welche Konjunktion passt korrekt in Lücke [ 19 ]?",
              options: ["weil", "obwohl", "damit", "falls"],
              correctIndex: 1,
              explanation: "Konzessiver Gegensatz (sie lässt sich nicht einrasten, obwohl ich alles festgezogen habe) -> obwohl.",
            },
            {
              id: `${id}-l20`,
              type: "mcq",
              question: "20. Welche Präposition ergänzt den Schlusssatz korrekt? („___ eine schnelle Antwort per E-Mail wäre ich Ihnen sehr dankbar.“)",
              options: ["Für", "Mit", "Nach", "An"],
              correctIndex: 0,
              explanation: "Feste Wendung im formellen Brief: ‚Für eine schnelle Antwort wäre ich Ihnen sehr dankbar‘ (dankbar sein für + Akkusativ).",
            },
          ],
        }
      : {
          id: `${id}-teil5`,
          teilLabel: "Teil 5",
          title: "Teil 5 · Offizielle Haus- und Nutzungsordnung (~290 Wörter)",
          instruction:
            "Lesen Sie den Auszug aus der Benutzerordnung einer Stadtbibliothek. Lösen Sie anschließend die drei Detailaufgaben.",
          suggestedMinutes: 14,
          passages: [
            {
              label: "Amtlicher Informationstext",
              title: "Benutzungsordnung der Stadtbibliothek (Auszug §§ 4–8)",
              paragraphs: [
                "§ 4 Anmeldung und Bibliotheksausweis: Alle Personen mit festem Wohnsitz in Deutschland können gegen Vorlage eines gültigen Personalausweises oder Reisepasses mit Meldebestätigung einen persönlichen Ausweis erhalten. Jugendliche unter sechzehn Jahren benötigen zusätzlich die schriftliche Unterschrift eines Erziehungsberechtigten. Der Ausweis ist nicht übertragbar; bei Verlust ist die Bibliothek unverzüglich zu informieren.",
                "§ 5 Ausleihfristen und Verlängerung: Bücher, Hörbücher und Sprachkurse werden für vier Wochen ausgeliehen. Zeitschriften sowie Spielfilme auf DVD unterliegen einer verkürzten Leihfrist von vierzehn Tagen. Sofern keine Vormerkung durch andere Leserinnen oder Leser vorliegt, kann jedes Medium bis zu dreimal um jeweils vierzehn Tage telefonisch oder im Online-Konto verlängert werden. Bestseller aus dem Sonderregal sind von jeder Verlängerung ausgeschlossen.",
                "§ 6 Verhalten in den Räumen: Mäntel, große Rucksäcke und Regenschirme müssen vor Betreten der Lesesäle in den kostenlosen Schließfächern im Foyer eingeschlossen werden (Pfand: 1-Euro-Münze). Das Mitführen von Tieren – mit Ausnahme ausgewiesener Begleithunde für Menschen mit Behinderung – ist untersagt.",
                "§ 7 Versäumnisgebühren: Bei verspäteter Rückgabe fallen ab dem dritten Werktag nach Fristablauf pro Medium und angefangener Woche zwei Euro Mahngebühr an.",
              ],
            },
          ],
          questions: [
            {
              id: `${id}-l18`,
              type: "mcq",
              question: "18. Wann darf man ein ausgeliehenes Buch NICHT verlängern?",
              options: [
                "Wenn man einen 15-jährigen Ausweis besitzt",
                "Wenn das Buch bereits von jemand anderem vorgemerkt wurde oder ein Bestseller ist",
                "Wenn man es zuvor schon einmal ausgeliehen hat",
              ],
              correctIndex: 1,
              explanation: "Laut § 5 ist eine Verlängerung bei Vorliegen einer Vormerkung oder bei Bestsellern aus dem Sonderregal ausgeschlossen.",
            },
            {
              id: `${id}-l19`,
              type: "mcq",
              question: "19. Was gilt laut § 6 für Taschen und Haustiere?",
              options: [
                "Kleine Hunde dürfen auf dem Arm in den Lesesaal mitgenommen werden.",
                "Für die Schließfächer muss man eine tägliche Mietgebühr zahlen.",
                "Große Rucksäcke gehören ins Schließfach; nur ausgewiesene Begleithunde sind erlaubt.",
              ],
              correctIndex: 2,
              explanation: "Schließfächer sind kostenlos (nur Pfandmünze), und nur Begleithunde für Menschen mit Behinderung sind gestattet.",
            },
            {
              id: `${id}-l20`,
              type: "mcq",
              question: "20. Wie hoch ist die Frist für Zeitschriften und DVDs?",
              options: ["14 Tage", "3 Wochen", "4 Wochen"],
              correctIndex: 0,
              explanation: "§ 5 nennt ausdrücklich „eine verkürzte Leihfrist von vierzehn Tagen“ für Zeitschriften und DVDs.",
            },
          ],
        },
  ];
}

function buildB2ReadingParts(
  id: string,
  provider: "goethe" | "telc"
): MockReadingPart[] {
  return [
    {
      id: `${id}-teil1`,
      teilLabel: "Teil 1",
      title: "Teil 1 · Vier Standpunkte zu einem Trendthema (~640 Wörter)",
      instruction:
        "Lesen Sie die vier Meinungsbeiträge aus einer Berufsdebatte („Soll die Vier-Tage-Woche bei vollem Gehalt zum neuen Standard werden?“). Ordnen Sie die Aussagen den passenden Personen zu.",
      suggestedMinutes: 16,
      passages: [
        {
          label: "Person A · Dr. Miriam Becker (Personalchefin eines Logistikbetriebs)",
          title: "„Gut gemeint, aber organisatorisch nicht für alle Branchen realistisch“",
          paragraphs: [
            "In kreativen Software-Agenturen mag es durchaus gelingen, dieselbe Arbeit durch weniger Meetings auf vier Tage zu verdichten. In unserem Logistikunternehmen mit täglichen Lieferfenstern zwischen sechs Uhr morgens und neun Uhr abends hingegen lässt sich die Anwesenheit im Lager nicht beliebig beschleunigen. Wenn jede Fachkraft nur noch zweiunddreißig Stunden arbeitet, müssten wir rund zwanzig Prozent mehr Personal einstellen.",
            "Angesichts des ohnehin dramatischen Fachkräftemangels bei Berufskraftfahrern und Disponenten wüsste ich schlicht nicht, woher diese zusätzlichen Bewerberinnen und Bewerber kommen sollten. Bevor die Politik flächendeckende Vorgaben diskutiert, sollte sie zuerst echte Schichtmodelle berücksichtigen.",
          ],
        },
        {
          label: "Person B · Lukas Lindner (Betriebsrat in einem Maschinenbau-Konzern)",
          title: "„Weniger Burn-out zahlt sich langfristig für beide Seiten aus“",
          paragraphs: [
            "Bei unserem zwölfmonatigen Pilotversuch in zwei Montageabteilungen lag die Skepsis der Geschäftsleitung anfangs sehr hoch. Doch schon nach einem halben Jahr gingen die krankheitsbedingten Ausfalltage um fast ein Viertel zurück. Ausgeruhte Beschäftigte machen nachweislich weniger Flüchtigkeitsfehler an teuren Präzisionsmaschinen.",
            "Gleichzeitig hatten wir im selben Zeitraum dreimal so viele qualifizierte Initiativbewerbungen wie im Vorjahr. Wer heute junge Fachkräfte gewinnen will, überzeugt längst nicht mehr nur über den letzten Euro Gehaltserhöhung, sondern über planbare Erholungszeit und Familienfreundlichkeit.",
          ],
        },
        {
          label: "Person C · Prof. Dr. Katja Sommer (Arbeitsmarktökonomin)",
          title: "„Ohne Prozessreform droht bloße Arbeitsverdichtung“",
          paragraphs: [
            "Unsere Begleitforschung zeigt ein klares Muster: Betriebe, die einfach den Freitag streichen und exakt dasselbe Aufgabenvolumen auf Montag bis Donnerstag verteilen, erzielen kurzfristig zwar nette Schlagzeilen, überlasten ihre Teams mittelfristig aber massiv. Ein Zehnstundentag an vier Tagen schadet der Konzentration sogar stärker als ein moderater Fünftagetakt.",
            "Produktivitätsneutral funktioniert das Modell ausschließlich dort, wo veraltete Berichtspflichten abgeschafft, Entscheidungswege abgekürzt und konzentrierte Fokuszeiten konsequent vor Störungen geschützt werden.",
          ],
        },
        {
          label: "Person D · Jonas Brandt (Gründer eines Handwerksbetriebs)",
          title: "„Wahlfreiheit schlägt ein starres Einheitsmodell“",
          paragraphs: [
            "In meinem Betrieb für Heizung und Sanitär gibt es Wochen, in denen Kundinnen dringend auf ihre neue Wärmepumpe warten – da arbeiten wir gern etwas länger. Dafür nehmen sich einige Gesellen im ruhigeren Februar zwei freie Wochen am Stück oder arbeiten freitags nur bis Mittag. Ein fixes Vier-Tage-Diktat würde unseren flexiblen Ausgleich kaputtmachen.",
            "Ich plädiere für Arbeitszeitkonten, bei denen jedes Teammitglied selbst entscheidet, ob es lieber jede Woche einen freien Tag möchte oder längere Auszeiten sammelt.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l1`,
          type: "matching",
          question: "1. Welche Person betont, dass sich durch das Modell Bewerberzahlen spürbar erhöht haben?",
          options: ["Person A", "Person B", "Person C", "Person D"],
          correctIndex: 1,
          explanation: "Lukas Lindner (Person B) berichtet von dreimal so vielen qualifizierten Initiativbewerbungen.",
        },
        {
          id: `${id}-l2`,
          type: "matching",
          question: "2. Wer warnt davor, identische Arbeitsmengen unreflektiert auf weniger Tage zusammenzudrängen?",
          options: ["Person A", "Person B", "Person C", "Person D"],
          correctIndex: 2,
          explanation: "Prof. Dr. Katja Sommer (Person C) warnt vor Arbeitsverdichtung und Zehnstundentagen ohne Prozessreform.",
        },
        {
          id: `${id}-l3`,
          type: "matching",
          question: "3. Wer bevorzugt saisonal anpassbare Arbeitszeitkonten statt eines einheitlichen freien Wochentags?",
          options: ["Person A", "Person B", "Person C", "Person D"],
          correctIndex: 3,
          explanation: "Jonas Brandt (Person D) spricht sich gegen ein starres Modell und für individuelle Arbeitszeitkonten aus.",
        },
        {
          id: `${id}-l4`,
          type: "matching",
          question: "4. Wer verweist auf konkrete Engpässe am Arbeitsmarkt als Hindernis für eine Ausweitung des Modells?",
          options: ["Person A", "Person B", "Person C", "Person D"],
          correctIndex: 0,
          explanation: "Dr. Miriam Becker (Person A) nennt den dramatischen Fachkräftemangel bei Kraftfahrern und Disponenten.",
        },
      ],
    },
    {
      id: `${id}-teil2`,
      teilLabel: "Teil 2",
      title: "Teil 2 · Analytischer Magazinartikel (~460 Wörter)",
      instruction:
        "Lesen Sie den folgenden Sachartikel vollständig und beantworten Sie die vier Verständnis- und Schlussfolgerungsfragen.",
      suggestedMinutes: 18,
      passages: [
        {
          label: "Wissenschaft & Stadtplanung",
          title: "Schwammstädte: Wie Metropolen dem Klimastress begegnen",
          paragraphs: [
            "Jahrzehntelang galt im europäischen Städtebau ein einfaches Prinzip für Regenwasser: Möglichst schnell weg damit. Über kilometerlange Betonrohre wurden gewaltige Wassermengen nach jedem Wolkenbruch in den nächsten Fluss geleitet. Was einst als Triumph moderner Ingenieurskunst gefeiert wurde, erweist sich in Zeiten immer häufigerer Wetterextreme zunehmend als riskante Fehlkonstruktion.",
            "Denn versiegelte Asphaltflächen speichern während sommerlicher Hitzeperioden nicht nur enorme Wärmemengen und heizen Innenstädte nachts weiter auf; bei plötzlichem Starkregen überfordern sie auch die unterirdische Kanalisation binnen Minuten. Keller laufen voll, während nur wenige Wochen später genau dasselbe Stadtgrün unter Trockenheit leidet, weil das kostbare Nass ungenutzt abgeflossen ist.",
            "Als Antwort darauf setzen Städte wie Kopenhagen, Wien und Berlin vermehrt auf das Konzept der sogenannten ‚Schwammstadt‘. Statt Regenwasser möglichst rasch abzuleiten, soll der Stadtraum es wie ein natürlicher Schwamm vor Ort aufnehmen, filtern und speichern. Begrünte Dächer bremsen den ersten Schauer ab, abgesenkte Rasenflächen und durchlässige Pflastersteine leiten Überschüsse ins Grundwasser oder in unterirdische Zisternen.",
            "Die Wirkung zeigt sich an Messwerten deutlich: In Pilotvierteln mit hohem Grünanteil und versickerungsfähigen Belägen sinken die gefühlten Lufttemperaturen an Hitzetagen um bis zu vier Grad Celsius. Zugleich entlasten bepflanzte Mulden das Abwassernetz spürbar und versorgen alte Straßenbäume während langer Dürrewochen mit gespeicherter Feuchtigkeit.",
            "Dennoch verläuft der Umbau zäh. Unter den Straßen liegen dicht gedrängte Strom-, Gas- und Glasfaserleitungen, die kaum Spielraum für tiefe Wurzelräume lassen. Zudem verteilen sich die Kosten oft ungleich: Während Tiefbauämter Millionen investieren müssen, profitieren langfristig vor allem Versicherer und Gesundheitskassen durch vermiedene Schäden. Erst wenn Stadtplanung, Wasserwirtschaft und Gebäudeeigentümer ihre Budgets verzahnen, wird aus einzelnen Modellstraßen eine wirklich widerstandsfähige Stadt.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l5`,
          type: "mcq",
          question: "5. Worin liegt laut Artikel das Hauptproblem der klassischen Regenwasser-Kanalisation?",
          options: [
            "Sie verschmutzt Trinkwasserbrunnen bereits nach wenigen Minuten Regen.",
            "Sie leitet Wasser rasch ab, versagt aber bei Starkregen und verschärft anschließende Trockenheit.",
            "Die Betonrohre lassen sich nur alle zwanzig Jahre technisch warten.",
          ],
          correctIndex: 1,
          explanation: "Bei Starkregen überfordert sie die Rohre, während kurz darauf das abgeleitete Wasser für Stadtbäume fehlt.",
        },
        {
          id: `${id}-l6`,
          type: "mcq",
          question: "6. Welche Funktion erfüllen begrünte Dächer und durchlässiges Pflaster in einer ‚Schwammstadt‘?",
          options: [
            "Sie beschleunigen den Wasserabfluss in nahegelegene Flüsse.",
            "Sie bremsen Niederschläge ab und speichern Feuchtigkeit lokal für Vegetation und Grundwasser.",
            "Sie ersetzen unterirdische Gas- und Stromleitungen vollständig.",
          ],
          correctIndex: 1,
          explanation: "Regenwasser wird vor Ort aufgenommen, verzögert, gefiltert und im Boden oder in Zisternen gespeichert.",
        },
        {
          id: `${id}-l7`,
          type: "mcq",
          question: "7. Was bremst laut Schlussabsatz eine schnelle flächendeckende Umsetzung?",
          options: [
            "Mangelndes Interesse der Stadtbevölkerung an grüneren Straßen",
            "Platzmangel durch bestehende Leitungen im Boden sowie getrennte Zuständigkeiten und Budgets",
            "Rechtliche Verbote von Dachbegrünungen in historischen Innenstädten",
          ],
          correctIndex: 1,
          explanation: "Dicht gedrängte Versorgungsleitungen sowie auseinanderfallende Investitionskosten und Nutzen bremsen den Umbau.",
        },
        {
          id: `${id}-l8`,
          type: "mcq",
          question: "8. Welche Aussage entspricht dem Gesamtton des Artikels?",
          options: [
            "Das Schwammstadt-Prinzip ist messbar wirksam, erfordert aber koordiniertes Handeln vieler Akteure.",
            "Pilotviertel konnten die Temperaturen trotz Umbaus bisher kaum senken.",
            "Klassische Rohrnetze werden bald komplett abgerissen.",
          ],
          correctIndex: 0,
          explanation: "Der Artikel belegt klare Kühleffekte (-4 °C), beschreibt aber realistische bauliche und finanzielle Hürden.",
        },
      ],
    },
    {
      id: `${id}-teil3`,
      teilLabel: "Teil 3",
      title: "Teil 3 · Kommentar zur Unternehmenskultur (~400 Wörter)",
      instruction: "Lesen Sie den Kommentar und prüfen Sie Haltung und Argumentation des Autors.",
      suggestedMinutes: 16,
      passages: [
        {
          label: "Feuilleton & Wirtschaft",
          title: "Lob des konstruktiven Irrtums – Warum Angst Innovationen lähmt",
          paragraphs: [
            "Kaum ein Begriff ziert derzeit mehr Unternehmensbroschüren als das Wort ‚Fehlerkultur‘. Auf Hochglanzfolien versprechen Vorstände, jedes Scheitern als wertvolle Lernchance zu begreifen. Im betrieblichen Alltag allerdings schlägt die rhetorische Großzügigkeit häufig verblüffend schnell in Schweigen um, sobald ein Projekt tatsächlich schiefgeht und unerwartete Kosten verursacht.",
            "Dabei ist längst belegt, dass Organisationen nicht wegen einzelner Fehlgriffe scheitern, sondern wegen verheimlichter Warnzeichen. Wo Mitarbeiterinnen befürchten müssen, für unpopuläre Bedenken öffentlich bloßgestellt zu werden, wandern kritische Hinweise nicht mehr rechtzeitig nach oben. Am Ende entsteht genau jene kollektive Blindheit, vor der sich Geschäftsleitungen eigentlich schützen wollen.",
            "Allerdings greift auch das modische Gegenextrem aus manchen Start-up-Ratgebern – jenes flotte ‚Fail fast, fail often‘ – deutlich zu kurz. Wer etwa in der Medizintechnik oder im Brückenbau arbeitet, darf keineswegs leichtfertig experimentieren; sorgfältige Risikoanalysen bleiben unverzichtbar.",
            "Echte Fehlertoleranz unterscheidet daher präzise zwischen vermeidbarer Nachlässigkeit und klug kalkuliertem Neuland. Erst wenn Teams gemeinsam analysieren dürfen, *warum* eine Annahme nicht aufgegangen ist, ohne sofort nach einem persönlichen Sündenbock zu suchen, wächst jene psychologische Sicherheit, aus der dauerhaft bessere Lösungen entstehen.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l9`,
          type: "mcq",
          question: "9. Welchen Widerspruch kritisiert der Autor im ersten Absatz?",
          options: [
            "Dass Fehlerkultur in Broschüren gelobt, in realen Krisen aber oft unterdrückt wird",
            "Dass Unternehmen zu viel Geld für externe Berater statt für Software ausgeben",
            "Dass Angestellte heute häufiger ihren Arbeitgeber wechseln als früher",
          ],
          correctIndex: 0,
          explanation: "Hochglanzversprechen stehen im Gegensatz zum Schweigen oder Druck, sobald wirklich Kosten entstehen.",
        },
        {
          id: `${id}-l10`,
          type: "mcq",
          question: "10. Welche Folge hat mangelnde psychologische Sicherheit laut zweitem Absatz?",
          options: [
            "Warnzeichen werden verschwiegen, bevor gegengesteuert werden kann.",
            "Abteilungen erfinden unnötig komplizierte neue Regeln.",
            "Kunden wenden sich ausschließlich größeren Konzernen zu.",
          ],
          correctIndex: 0,
          explanation: "Aus Angst vor Bloßstellung gelangen kritische Hinweise nicht rechtzeitig nach oben.",
        },
        {
          id: `${id}-l11`,
          type: "mcq",
          question: "11. Wie beurteilt der Autor das Schlagwort ‚Fail fast, fail often‘?",
          options: [
            "Er übernimmt es uneingeschränkt als Zukunftsrezept für alle Branchen.",
            "Er hält es in sicherheitskritischen Bereichen für zu oberflächlich.",
            "Er empfiehlt es ausschließlich für die öffentliche Verwaltung.",
          ],
          correctIndex: 1,
          explanation: "In Branchen wie Medizintechnik oder Brückenbau verbietet sich leichtfertiges Experimentieren.",
        },
        {
          id: `${id}-l12`,
          type: "mcq",
          question: "12. Was kennzeichnet dem Autor zufolge eine reife Fehlerkultur?",
          options: [
            "Gar keine Regeln mehr aufzustellen",
            "Ursachen gemeinsam zu analysieren statt nur einen Schuldigen zu suchen",
            "Sorgfältige Risikoanalysen durch spontane Bauchgefühle zu ersetzen",
          ],
          correctIndex: 1,
          explanation: "Teams analysieren ohne persönliche Sündenbocksuche, warum eine Annahme scheiterte.",
        },
      ],
    },
    {
      id: `${id}-teil4`,
      teilLabel: provider === "telc" ? "Teil 4 (Sprachbausteine B2)" : "Teil 4",
      title:
        provider === "telc"
          ? "Teil 4 · telc B2 Sprachbausteine: Kohäsion & Register (~300 Wörter)"
          : "Teil 4 · Hochschul-Richtlinie & Präzision (~320 Wörter)",
      instruction:
        provider === "telc"
          ? "Ergänzen Sie den Fachtext durch präzise Konnektoren und Ausdrücke auf B2-Niveau."
          : "Lesen Sie die Richtlinie für Praktika im Auslandsstudium und prüfen Sie die genauen Bedingungen.",
      suggestedMinutes: 15,
      passages: [
        {
          label: provider === "telc" ? "Sprachbausteine B2" : "Merkblatt Akademisches Auslandsamt",
          title:
            provider === "telc"
              ? "Digitales Arbeiten braucht verbindliche Ruhezeiten"
              : "Anerkennung von Pflichtpraktika im Ausland",
          paragraphs:
            provider === "telc"
              ? [
                  "Seit die mobile Erreichbarkeit in vielen Büroberufen zur Selbstverständlichkeit geworden ist, verschwimmen die Grenzen zwischen Arbeitszeit und Privatleben zunehmend. [ 13 ] Unternehmen auf den ersten Blick von flexiblen Mitarbeitenden profitieren, belegen aktuelle arbeitsmedizinische Auswertungen erhebliche Risiken für die Schlafqualität.",
                  "Wer spät abends noch dienstliche Nachrichten beantwortet, gerät häufig in einen Zustand dauerhafter innerer Bereitschaft. [ 14 ] empfiehlt es sich, feste Erreichbarkeitsfenster innerhalb des Teams verbindlich zu vereinbaren und automatische Abwesenheitsnotizen konsequent zu nutzen.",
                  "Darüber hinaus kommt den Führungskräften eine entscheidende Vorbildfunktion [ 15 ]: Solange Vorgesetzte selbst um Mitternacht E-Mails versenden, fühlen sich viele Teammitglieder indirekt unter Druck gesetzt, ebenfalls umgehend zu reagieren – [ 16 ] offiziell anderes behauptet wird.",
                ]
              : [
                  "1. Grundvoraussetzungen für die Anrechnung: Ein im Ausland absolviertes Praktikum kann nur dann als Pflichtmodul anerkannt werden, wenn vor Antritt der Tätigkeit ein unterschriebener Ausbildungsvertrag sowie eine Tätigkeitsbeschreibung beim Prüfungsamt eingereicht wurden. Nachträgliche Anträge nach Rückkehr werden grundsätzlich nicht bearbeitet.",
                  "2. Mindestdauer und Arbeitsumfang: Der zeitliche Umfang muss mindestens acht zusammenhängende Vollzeitwochen (mindestens 35 Stunden pro Woche) betragen. Eine Aufsplittung auf zwei verschiedene Betriebe bedarf einer vorab schriftlich begründeten Ausnahmegenehmigung.",
                  "3. Sprachliche Rahmenbedingungen: Die Arbeitssprache im gastgebenden Unternehmen kann Deutsch, Englisch oder eine jeweils vor Ort übliche Amtssprache sein. Der abschließende Praktikumsbericht hingegen ist zwingend auf Deutsch oder Englisch im Umfang von 12 bis 15 Seiten innerhalb von sechs Wochen nach Beendigung vorzulegen.",
                  "4. Vergütung und Versicherungsschutz: Eine monatliche Vergütung steht der Anerkennung nicht entgegen; fehlender Unfall- und Krankenversicherungsschutz führt jedoch zur Ablehnung der Genehmigung.",
                ],
        },
      ],
      questions:
        provider === "telc"
          ? [
              {
                id: `${id}-l13`,
                type: "mcq",
                question: "13. Welche Konjunktion passt in Lücke [ 13 ]?",
                options: ["Obschon", "Sofern", "Sobald", "Indem"],
                correctIndex: 0,
                explanation: "Konzessiver Gegensatz (obwohl/obschon Unternehmen profitieren -> Risiken): „Obschon“.",
              },
              {
                id: `${id}-l14`,
                type: "mcq",
                question: "14. Welches Adverb passt logisch an den Satzanfang [ 14 ]?",
                options: ["Deshalb", "Dennoch", "Stattdessen", "Allerdings"],
                correctIndex: 0,
                explanation: "Konsekutive Schlussfolgerung aus der Dauerbereitschaft: „Deshalb empfiehlt es sich…“.",
              },
              {
                id: `${id}-l15`,
                type: "mcq",
                question: "15. Welches trennbare Präfix vervollständigt „kommt ... ___“ (= eine Rolle fällt jemandem zu)?",
                options: ["zu", "an", "auf", "vor"],
                correctIndex: 0,
                explanation: "Feste Fügung: jemandem kommt eine Funktion zu -> „kommt ... zu“.",
              },
              {
                id: `${id}-l16`,
                type: "mcq",
                question: "16. Welche Konjunktion passt in Lücke [ 16 ]?",
                options: ["selbst wenn", "damit", "zumal", "sobald"],
                correctIndex: 0,
                explanation: "„… selbst wenn offiziell anderes behauptet wird“ drückt die trotzige Bedingung präzise aus.",
              },
            ]
          : [
              {
                id: `${id}-l13`,
                type: "mcq",
                question: "13. Wann lehnt das Prüfungsamt die Anerkennung sofort ab?",
                options: [
                  "Wenn das Praktikum vergütet wird",
                  "Wenn der Antrag erst nach Abschluss des Praktikums eingereicht wird",
                  "Wenn man im Betrieb Englisch statt Deutsch spricht",
                ],
                correctIndex: 1,
                explanation: "Nachträgliche Anträge nach Rückkehr werden grundsätzlich nicht bearbeitet.",
              },
              {
                id: `${id}-l14`,
                type: "mcq",
                question: "14. Was gilt für ein Praktikum in zwei unterschiedlichen Betrieben?",
                options: [
                  "Es ist generell streng verboten.",
                  "Es ist nur mit vorab schriftlich begründeter Ausnahmegenehmigung möglich.",
                  "Es verlängert die Pflichtdauer auf sechzehn Wochen.",
                ],
                correctIndex: 1,
                explanation: "Punkt 2: Eine Aufsplittung bedarf einer vorab schriftlich begründeten Ausnahmegenehmigung.",
              },
              {
                id: `${id}-l15`,
                type: "mcq",
                question: "15. In welcher Sprache muss der Abschlussbericht verfasst sein?",
                options: [
                  "In einer beliebigen Landessprache des Gastlandes",
                  "Ausschließlich auf Deutsch",
                  "Zwingend auf Deutsch oder Englisch",
                ],
                correctIndex: 2,
                explanation: "Punkt 3 erlaubt vor Ort jede übliche Amtssprache, verlangt für den Bericht aber zwingend Deutsch oder Englisch.",
              },
              {
                id: `${id}-l16`,
                type: "mcq",
                question: "16. Bis wann muss der Bericht abgegeben werden?",
                options: [
                  "Innerhalb von sechs Wochen nach Ende des Praktikums",
                  "Spätestens am letzten Arbeitstag vor Ort",
                  "Zu Beginn des nächsten Sommersemesters",
                ],
                correctIndex: 0,
                explanation: "Punkt 3 schreibt eine Abgabefrist von sechs Wochen nach Beendigung vor.",
              },
            ],
    },
  ];
}

function buildC1ReadingParts(
  id: string,
  provider: "goethe" | "telc"
): MockReadingPart[] {
  return [
    {
      id: `${id}-teil1`,
      teilLabel: "Teil 1",
      title: "Teil 1 · Wissenschaftlicher Fachartikel (~560 Wörter)",
      instruction:
        "Lesen Sie den akademischen Beitrag vollständig durch. Achten Sie bei den Aufgaben 1 bis 5 besonders auf Differenzierungen, Einschränkungen und logische Schlussfolgerungen.",
      suggestedMinutes: 25,
      passages: [
        {
          label: "Kognitionswissenschaft & Linguistik",
          title: "Wie Grammatik unsere Wahrnehmung subtil lenkt – jenseits alter Klischees",
          paragraphs: [
            "Kaum eine These der Sprachwissenschaft hat außerhalb der Fachwelt eine derart beharrliche Faszination ausgelöst wie die Behauptung, unsere Muttersprache bestimme wie ein unsichtbares Gefängnis, was wir überhaupt denken können. In ihrer radikalen Spielart aus der Mitte des zwanzigsten Jahrhunderts gilt diese Vorstellung heute empirisch als widerlegt: Niemand ist außerstande, einen Sachverhalt zu begreifen, nur weil der eigene Wortschatz dafür kein einzelnes Substantiv bereithält.",
            "Gleichwohl wäre es vorschnell, sprachliche Strukturen deshalb für kognitiv bedeutungslos zu erklären. Neuere Experimente der Psycholinguistik legen vielmehr nahe, dass grammatische Zwänge – also jene Informationen, die eine Sprache obligatorisch mitliefert – die Aufmerksamkeitslenkung beim Sprechen und Erinnern messbar prägen. Während das Englische etwa bei Verbformen kaum zwischen abgeschlossenen Handlungen und deren Dauer im Präteritum unterscheidet, zwingt das Deutsche durch Präfixe wie ‚auf-‘, ‚ver-‘ oder ‚durch-‘ sowie durch präzise Präpositionen zu einer permanenten räumlichen und zeitlichen Festlegung.",
            "Besonders eindrucksvoll zeigen sich solche Effekte in sogenannten Eyetracking-Studien zur Ereigniswahrnehmung. Zeigt man Versuchspersonen kurze Videoclips, in denen ein Mensch auf ein Gebäude zugeht, fixieren deutschsprachige Probanden überdurchschnittlich häufig bereits während der laufenden Bewegung den Zielpunkt – also das Haus –, weil das Deutsche tendenziell zielgerichtete Aussagen bevorzugt (,geht zum Haus‘). Englischsprachige Teilnehmende richten den Blick hingegen länger auf die Art der Fortbewegung selbst (,is walking‘).",
            "Entscheidend ist jedoch die methodische Einordnung solcher Befunde: Sie belegen keine geistige Über- oder Unterlegenheit einzelner Sprachgemeinschaften, sondern allenfalls trainierte Routinen der Informationsfilterung. Sobald man Probanden im Experiment bittet, während des Zuschauens leise Zahlen vor sich hin zu sprechen und dadurch das innere sprachliche Mitformulieren blockiert, verschwinden die kulturell unterschiedlichen Blickmuster beinahe vollständig.",
            "Gerade für fortgeschrittene Lernerinnen und Lerner auf C1-Niveau ergibt sich daraus eine bemerkenswerte praktische Konsequenz: Eine Fremdsprache wirklich kompetent zu beherrschen erschöpft sich keineswegs im Auswendiglernen längerer Vokabellisten. Es verlangt vielmehr die Umstellung der eigenen Aufmerksamkeit auf jene grammatischen Kategorien, die die Zielsprache unermüdlich einfordert – etwa im Deutschen das konsequente Markieren von Richtung gegenüber bloßem Ort.",
            "Wer umgekehrt glaubt, übersetzte Sätze könnten Gedanken stets verlustfrei abbilden, verkennt jene feinen Akzentverschiebungen, durch die jede Sprache bereits in Sekundenbruchteilen festlegt, welches Detail eines komplexen Geschehens überhaupt als mitteilenswert gilt.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l1`,
          type: "mcq",
          question: "1. Wie beurteilt der Text die radikale These, Sprache begrenze grundsätzlich unser Denkvermögen?",
          options: [
            "Sie wurde durch neue Eyetracking-Studien inzwischen vollständig bestätigt.",
            "Sie gilt heute wissenschaftlich als widerlegt.",
            "Sie trifft ausschließlich auf Sprachen ohne geschriebene Literatur zu.",
          ],
          correctIndex: 1,
          explanation: "Im ersten Absatz heißt es ausdrücklich, diese radikale Spielart gelte heute empirisch als widerlegt.",
        },
        {
          id: `${id}-l2`,
          type: "mcq",
          question: "2. Welcher Unterschied zeigte sich beim Betrachten von Bewegungsvideos?",
          options: [
            "Deutschsprachige erkannten das Gebäude insgesamt schneller als alle anderen.",
            "Englischsprachige verwechselten häufiger verschiedene Gebäudetypen.",
            "Deutschsprachige blickten eher vorab auf das Ziel, Englischsprachige länger auf die Art der Bewegung.",
          ],
          correctIndex: 2,
          explanation: "Absatz 3 beschreibt, dass deutsche Probanden häufiger den Zielpunkt fixierten, englische länger die Bewegungsart.",
        },
        {
          id: `${id}-l3`,
          type: "mcq",
          question: "3. Was beweist das Experiment mit dem leisen Zahlen-Sprechen während des Zuschauens?",
          options: [
            "Dass unterschiedliche Blickmuster auf sprachgebundene Routinen zurückgehen, nicht auf biologische Unterschiede",
            "Dass Menschen beim Zählen grundsätzlich langsamer auf Bildschirme reagieren",
            "Dass nur zweisprachige Personen komplexe Szenen gleichzeitig verfolgen können",
          ],
          correctIndex: 0,
          explanation: "Wird das innere sprachliche Mitformulieren blockiert, verschwinden die unterschiedlichen Blickmuster fast völlig.",
        },
        {
          id: `${id}-l4`,
          type: "mcq",
          question: "4. Welche Schlussfolgerung zieht der Autor für das Lernen einer Sprache auf C1-Niveau?",
          options: [
            "Man sollte sich im Zweifel ausschließlich auf Wortschatz statt auf Grammatik konzentrieren.",
            "Kompetenz erfordert auch die Anpassung der Aufmerksamkeit an zielsprachlich obligatorische Merkmale.",
            "Grammatische Unterschiede spielen bei fortgeschrittener Flüssigkeit keine messbare Rolle mehr.",
          ],
          correctIndex: 1,
          explanation: "Absatz 5 betont die Umstellung der eigenen Aufmerksamkeit auf verbindliche grammatische Kategorien wie Richtung vs. Ort.",
        },
        {
          id: `${id}-l5`,
          type: "mcq",
          question: "5. Welche Überschrift fasst die Kernaussage des Artikels am präzisesten zusammen?",
          options: [
            "Warum automatische Übersetzungsprogramme das Denken bald vereinheitlichen",
            "Gewohnheiten im Kopf: Wie obligatorische Grammatik die Blickrichtung formt",
            "Weshalb das Deutsche eine präzisere Wissenschaftssprache ist als das Englische",
          ],
          correctIndex: 1,
          explanation: "Der Text vermeidet Wertungen über Überlegenheit und erklärt stattdessen sprachliche Aufmerksamkeitsroutinen.",
        },
      ],
    },
    {
      id: `${id}-teil2`,
      teilLabel: "Teil 2",
      title: "Teil 2 · Vier Expertisen zu KI in der Hochschullehre (~680 Wörter)",
      instruction:
        "Lesen Sie die vier wissenschaftlichen Stellungnahmen zum Einsatz generativer KI in Universitätsprüfungen und ordnen Sie die differenzierten Aussagen zu.",
      suggestedMinutes: 22,
      passages: [
        {
          label: "Expertise A · Prof. Dr. Henrik Voigt (Hochschuldidaktik)",
          title: "„Die traditionelle Hausarbeit als alleiniger Leistungsnachweis ist am Ende“",
          paragraphs: [
            "Wer heute noch glaubt, eine zu Hause verfasste dreiseitige Literaturzusammenfassung lasse Rückschlüsse auf das eigenständige Denken Studierender zu, ignoriert schlicht die technische Realität. Plagiatsdetektoren reagieren auf sprachlich geglättete KI-Ausgaben inzwischen nahezu blind und produzieren überdies gefährlich viele Falschverdächtigungen bei sauber arbeitenden Nichtmuttersprachlern.",
            "Statt auf immer neue Überwachungssoftware zu setzen, müssen Studiengänge mutig auf mündliche Verteidigungen, Prozessprotokolle und praxisnahe Fallstudien umstellen. Entscheidend ist nicht, ob ein Text makellos klingt, sondern ob jemand seine Argumentationsschritte im freien Gespräch begründen kann.",
          ],
        },
        {
          label: "Expertise B · Dr. Nadia Al-Mansoor (Computerlinguistik)",
          title: "„Verdeckte Muster bleiben erkennbar – doch das eigentliche Problem ist tiefer“",
          paragraphs: [
            "Dass Sprachmodelle beeindruckend flüssige Prosa erzeugen, täuscht darüber hinweg, dass ihnen jeder eigene Bezug zur empirischen Realität fehlt. In wissenschaftlichen Arbeiten erfinden sie gelegentlich plausibel klingende Quellenangaben oder verflachen komplexe Forschungskontroversen zu harmonischen Allgemeinplätzen.",
            "Gerade Erstsemester bemerken diese subtilen Fehlleistungen mangels Fachwissen häufig nicht. Unser Hauptauftrag an den Hochschulen besteht deshalb darin, systematische Quellenkritik und Verifikationskompetenz viel früher als bisher verpflichtend zu vermitteln.",
          ],
        },
        {
          label: "Expertise C · Prof. Dr. Sabine Kröger (Rechtswissenschaften)",
          title: "„Rechtssicherheit verlangt klare Transparenzregeln statt pauschaler Verbote“",
          paragraphs: [
            "Aus prüfungsrechtlicher Sicht lässt sich ein totales Nutzungsverbot für digitale Schreibassistenten außerhalb streng beaufsichtigter Klausursäle kaum gerichtsfest durchsetzen. Verbote ohne wirksame Kontrollmöglichkeit untergraben zudem die Fairness gegenüber redlichen Studierenden, die sich freiwillig daran halten.",
            "Deutlich tragfähiger ist eine detaillierte Dokumentationspflicht: Wer Sprachmodelle etwa zur stilistischen Überarbeitung oder Gliederung nutzt, legt die verwendeten Eingabeaufforderungen im Anhang offen. Täuschungsversuche beginnen juristisch nicht beim Einsatz eines Werkzeugs, sondern bei dessen Verschweigen.",
          ],
        },
        {
          label: "Expertise D · Moritz Lindemann (Referent für Chancengleichheit)",
          title: "„Leistungsstarke Bezahlmodelle drohen soziale Hürden zu verschärfen“",
          paragraphs: [
            "In der Debatte um Prüfungsformate geht eine zentrale soziale Frage oft unter: Während frei zugängliche Standardversionen vieler KI-Werkzeuge spürbare Schwächen aufweisen, bieten teure Pro-Abos deutlich bessere Analysefunktionen. Wenn Hochschulen fortan wie selbstverständlich voraussetzen, dass alle Studierenden erstklassige Assistenzsysteme privat finanzieren, benachteiligt dies einkommensschwache Gruppen unmittelbar.",
            "Sollen digitale Werkzeuge regulärer Bestandteil akademischer Ausbildung werden, müssen Universitätsbibliotheken allen Immatrikulierten datenschutzkonforme Zugänge kostenfrei zur Verfügung stellen.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l6`,
          type: "matching",
          question: "6. Welche Person weist auf die Gefahr hin, dass Detektoren ehrliche Studierende fälschlich belasten?",
          options: ["Expertise A", "Expertise B", "Expertise C", "Expertise D"],
          correctIndex: 0,
          explanation: "Prof. Voigt (Expertise A) warnt vor gefährlich vielen Falschverdächtigungen insbesondere bei Nichtmuttersprachlern.",
        },
        {
          id: `${id}-l7`,
          type: "matching",
          question: "7. Wer kritisiert aus Fairnessgründen ein faktisch nicht kontrollierbares Verbot?",
          options: ["Expertise A", "Expertise B", "Expertise C", "Expertise D"],
          correctIndex: 2,
          explanation: "Prof. Kröger (Expertise C) erläutert, nicht durchsetzbare Verbote benachteiligten redliche Studierende.",
        },
        {
          id: `${id}-l8`,
          type: "matching",
          question: "8. Wer fordert kostenfreie Campus-Lizenzen zur Vermeidung sozialer Ungleichheit?",
          options: ["Expertise A", "Expertise B", "Expertise C", "Expertise D"],
          correctIndex: 3,
          explanation: "Moritz Lindemann (Expertise D) verlangt freien Zugang über Universitätsbibliotheken gegen soziale Spaltung.",
        },
        {
          id: `${id}-l9`,
          type: "matching",
          question: "9. Wer betont, dass gerade Studienanfänger inhaltliche Erfindungen der Modelle leicht übersehen?",
          options: ["Expertise A", "Expertise B", "Expertise C", "Expertise D"],
          correctIndex: 1,
          explanation: "Dr. Al-Mansoor (Expertise B) hebt fehlendes Fachwissen bei Erstsemestern und erfundene Quellen hervor.",
        },
      ],
    },
    {
      id: `${id}-teil3`,
      teilLabel: provider === "telc" ? "Teil 3 (C1 Sprachbausteine & Kohärenz)" : "Teil 3",
      title:
        provider === "telc"
          ? "Teil 3 · C1 Wissenschaftlicher Essay: Kohärenz & Präzision (~440 Wörter)"
          : "Teil 3 · C1 Essay: Textlogik & Argumentationsstruktur (~440 Wörter)",
      instruction:
        "Lesen Sie den folgenden geisteswissenschaftlichen Essay und prüfen Sie sowohl die fehlenden gedanklichen Verknüpfungen [10–13] als auch die Gesamtaussage [14–15].",
      suggestedMinutes: 23,
      passages: [
        {
          label: "C1 Textkohärenz & Wissenschaftsstil",
          title: "Die Produktivität des Umwegs: Zur Verteidigung zweckfreier Grundlagenforschung",
          paragraphs: [
            "In Zeiten angespannter öffentlicher Haushalte gerät wissenschaftliche Forschung unter zunehmenden Rechtfertigungsdruck. Forschungsministerien wie Förderstiftungen fordern verständlicherweise nachprüfbare gesellschaftliche Erträge – idealerweise innerhalb überschaubarer Förderperioden von drei bis fünf Jahren. [ 10 ] gerät eine Disziplin wie die Grundlagenforschung, deren Erkenntnisse nicht selten erst Jahrzehnte später in technische Anwendungen münden, systematisch in die Defensive.",
            "Ein Blick in die Wissenschaftsgeschichte belegt indes eindrucksvoll, wie kurzsichtig eine rein anwendungsfixierte Steuerung wäre. Als Mathematiker im neunzehnten Jahrhundert Eigenschaften nichteuklidischer Räume untersuchten, schien dieses Unterfangen bar jeder praktischen Relevanz. [ 11 ] bildeten exakt jene vermeintlich nutzlosen Gleichungen Jahrzehnte später das unverzichtbare Fundament für die allgemeine Relativitätstheorie – ohne die wiederum moderne Satellitennavigation heute um Kilometer danebenläge.",
            "Freilich bedeutet das Plädoyer für geistigen Freiraum nicht, Steuergelder ohne Rechenschaftspflicht zu verteilen. Begutachtungsverfahren durch unabhängige Fachgremien sorgen dafür, dass Fördermittel anhand methodischer Qualität [ 12 ] anhand modischer Versprechungen vergeben werden. Entscheidend bleibt jedoch die Anerkennung, dass echte Entdeckungen ihrem Wesen nach unplanbar sind: Man kann ein konkretes Ziel erst dann gezielt optimieren, wenn seine bloße Möglichkeit zuvor überhaupt entdeckt wurde.",
            "Zudem droht durch ein Übermaß an kurzfristigem Verwertungsdruck ein schleichender Kulturwandel innerhalb junger Forschungsteams. Wer seine akademische Karriere ausschließlich über risikofreie Anschlussprojekte absichern muss, meidet kühne Fragestellungen mit hohem Scheiterrisiko. Langfristige Innovationskraft entsteht aber gerade dort, wo Irrtümer nicht sofort als Verschwendung abgestempelt werden, [ 13 ] Neugier weiterhin einen geschützten Raum findet.",
          ],
        },
      ],
      questions: [
        {
          id: `${id}-l10`,
          type: "mcq",
          question: "10. Welche Überleitung verknüpft den zweiten und dritten Satz [ 10 ] präzise?",
          options: [
            "Infolgedessen",
            "Gleichwohl",
            "Nichtsdestoweniger",
            "Ungeachtet dessen",
          ],
          correctIndex: 0,
          explanation: "Folgebeziehung: Durch den Fokus auf schnelle Erträge gerät die Grundlagenforschung -> ‚Infolgedessen‘ in die Defensive.",
        },
        {
          id: `${id}-l11`,
          type: "mcq",
          question: "11. Welcher Konnektor passt in Lücke [ 11 ] für den historischen Gegensatz?",
          options: ["Gleichwohl", "Folglich", "Demnach", "Mithin"],
          correctIndex: 0,
          explanation: "Konzessiv-adversativer Umschlag (schien ohne Relevanz — gleichwohl bildeten die Gleichungen später das Fundament).",
        },
        {
          id: `${id}-l12`,
          type: "mcq",
          question: "12. Welche Fügung passt grammatisch und inhaltlich in Lücke [ 12 ]?",
          options: ["statt", "infolge", "zwecks", "einschließlich"],
          correctIndex: 0,
          explanation: "„anhand methodischer Qualität statt anhand modischer Versprechungen“.",
        },
        {
          id: `${id}-l13`,
          type: "mcq",
          question: "13. Welche Ergänzung schließt die „nicht …, ___“-Struktur in [ 13 ] korrekt ab?",
          options: [
            "sondern zweckfreie",
            "obschon zweckfreie",
            "damit zweckfreie",
            "weder zweckfreie",
          ],
          correctIndex: 0,
          explanation: "Korrekte Satzklammer „nicht sofort …, sondern zweckfreie Neugier …“.",
        },
        {
          id: `${id}-l14`,
          type: "mcq",
          question: "14. Welche Position nimmt der Autor zur Evaluation von Forschungsgeldern ein?",
          options: [
            "Er lehnt jede Qualitätskontrolle bei Grundlagenforschung strikt ab.",
            "Er befürwortet strenge Begutachtung nach methodischer Güte statt kurzfristiger Verwertbarkeit.",
            "Er fordert, Mathematik künftig vollständig privatwirtschaftlich zu finanzieren.",
          ],
          correctIndex: 1,
          explanation: "Absatz 3 befürwortet ausdrücklich Begutachtung durch Fachgremien anhand methodischer Qualität.",
        },
        {
          id: `${id}-l15`,
          type: "mcq",
          question: "15. Was illustriert das historische Beispiel der nichteuklidischen Geometrie?",
          options: [
            "Dass Satellitennavigation bereits im 19. Jahrhundert technisch möglich gewesen wäre",
            "Dass scheinbar zweckfreie Erkenntnisse verzögert enorme praktische Bedeutung erlangen können",
            "Dass theoretische Mathematik leichter zu prüfen ist als angewandte Physik",
          ],
          correctIndex: 1,
          explanation: "Absatz 2 zeigt am Weg von der Geometrie über Einstein bis zum GPS den verspäteten praktischen Nutzen.",
        },
      ],
    },
  ];
}

function buildHoerenQuestions(
  id: string,
  level: "a1" | "a2" | "b1" | "b2" | "c1",
  provider: "goethe" | "telc"
): ObjectiveQuestion[] {
  if (level === "a1") {
    return [
      {
        id: `${id}-h1`,
        type: "true_false",
        audioScript: [
          {
            speaker: "Ansage",
            line:
              provider === "goethe"
                ? "Achtung am Gleis drei: Der Regionalzug nach Stuttgart fährt heute nicht um neun Uhr fünfzehn, sondern erst um neun Uhr fünfundzwanzig ab."
                : "Liebe Kundinnen und Kunden, unsere Bäckerei schließt heute wegen einer Zählung bereits um achtzehn Uhr statt um neunzehn Uhr.",
          },
        ],
        question:
          provider === "goethe"
            ? "Der Zug nach Stuttgart fährt heute früher als geplant ab."
            : "Die Bäckerei schließt heute später als normal.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation:
          provider === "goethe"
            ? "Falsch: Der Zug fährt erst um 09:25 Uhr statt 09:15 Uhr (zehn Minuten später)."
            : "Falsch: Sie schließt bereits um 18:00 Uhr statt 19:00 Uhr.",
      },
      {
        id: `${id}-h2`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Lena",
            line: "Hallo Jonas, treffen wir uns am Samstag um 14 Uhr vor dem Kino? – Jonas: Um 14 Uhr arbeite ich noch. Geht es um 16 Uhr vor dem Café nebenan?",
          },
        ],
        question: "Wann möchte Jonas sich am Samstag treffen?",
        options: ["Um 14:00 Uhr", "Um 16:00 Uhr", "Am Sonntag"],
        correctIndex: 1,
        explanation: "Jonas schlägt 16 Uhr vor dem Café vor, weil er um 14 Uhr noch arbeitet.",
      },
      {
        id: `${id}-h3`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Rezeption",
            line: "Guten Tag, Zimmer zwölf liegt im ersten Stock links. Das Frühstück gibt es morgen ab sieben Uhr im Erdgeschoss.",
          },
        ],
        question: "Wo wird das Frühstück serviert?",
        options: ["Im ersten Stock", "Im Erdgeschoss", "Im zweiten Stock"],
        correctIndex: 1,
        explanation: "Die Rezeption sagt ausdrücklich „im Erdgeschoss“.",
      },
    ];
  }

  if (level === "a2") {
    return [
      {
        id: `${id}-h1`,
        type: "true_false",
        audioScript: [
          {
            speaker: "Praxis am Markt",
            line:
              provider === "goethe"
                ? "Hier ist die Zahnarztpraxis Dr. Weber. Ihr Termin am Donnerstag muss auf Freitag, zehn Uhr dreißig verschoben werden. Bitte rufen Sie zurück, falls das nicht passt."
                : "Guten Tag Herr Khan, Ihre bestellte Brille ist fertig. Sie können sie ab heute Nachmittag bis 18:30 Uhr abholen; am Samstag haben wir geschlossen.",
          },
        ],
        question:
          provider === "goethe"
            ? "Der Zahnarzttermin findet weiterhin am Donnerstag statt."
            : "Man kann die Brille auch am Samstag abholen.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation:
          provider === "goethe"
            ? "Falsch: Der Termin wurde auf Freitag 10:30 Uhr verschoben."
            : "Falsch: Am Samstag ist das Geschäft geschlossen.",
      },
      {
        id: `${id}-h2`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Clara",
            line: "Sag mal Ben, fahren wir am Sonntag mit dem Bus zum Museum? – Ben: Nein, der Bus fährt sonntags nur jede Stunde. Lass uns lieber die U-Bahn nehmen, die hält direkt davor.",
          },
        ],
        question: "Wie möchten Clara und Ben zum Museum fahren?",
        options: ["Mit dem Bus", "Mit der U-Bahn", "Mit dem Fahrrad"],
        correctIndex: 1,
        explanation: "Ben schlägt die U-Bahn vor, weil sie direkt vor dem Museum hält.",
      },
      {
        id: `${id}-h3`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Durchsage Schwimmbad",
            line: "Wegen eines Schulwettkampfs bleibt das große Sportbecken heute Vormittag bis elf Uhr dreißig reserviert. Danach steht es allen Gästen frei zur Verfügung.",
          },
        ],
        question: "Ab wann dürfen alle Gäste ins große Sportbecken?",
        options: ["Ab 10:00 Uhr", "Ab 11:30 Uhr", "Erst morgen"],
        correctIndex: 1,
        explanation: "Bis 11:30 Uhr ist es reserviert, danach für alle geöffnet.",
      },
    ];
  }

  if (level === "b1") {
    return [
      {
        id: `${id}-h1`,
        type: "true_false",
        audioScript: [
          {
            speaker: "Radiomoderator",
            line:
              provider === "goethe"
                ? "Immer mehr Städte testen kostenlose Fahrradverleih-Tage am ersten Samstag im Monat. Kritiker bemängeln allerdings, dass in vielen Vororten noch sichere Abstellboxen an S-Bahn-Stationen fehlen."
                : "In einer aktuellen Umfrage gaben 68 Prozent der Pendler an, auf das Auto zu verzichten, wenn Busse im Zehn-Minuten-Takt fahren würden – ein günstiges Ticket allein reiche dafür oft nicht aus.",
          },
        ],
        question:
          provider === "goethe"
            ? "In allen Vororten gibt es bereits ausreichend viele sichere Fahrradboxen."
            : "Allein billigere Fahrkarten überzeugen die Mehrheit der befragten Pendler vom Umstieg.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation:
          provider === "goethe"
            ? "Falsch: Kritiker bemängeln fehlende sichere Abstellboxen in vielen Vororten."
            : "Falsch: Entscheidend ist vor allem ein dichterer Zehn-Minuten-Takt.",
      },
      {
        id: `${id}-h2`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Miriam",
            line: "Seit ich drei Tage pro Woche im Homeoffice arbeite, spare ich täglich anderthalb Stunden Pendelzeit. Nur der spontane Austausch beim Mittagessen mit den Kolleginnen fehlt mir etwas.",
          },
        ],
        question: "Was vermisst Miriam im Homeoffice?",
        options: [
          "Längere Arbeitswege mit der S-Bahn",
          "Den lockeren Kontakt mit Kolleginnen in der Mittagspause",
          "Ein ruhiges Arbeitszimmer zu Hause",
        ],
        correctIndex: 1,
        explanation: "Sie erwähnt ausdrücklich den spontanen Austausch beim Mittagessen.",
      },
      {
        id: `${id}-h3`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Kursleiter",
            line: "Denken Sie bitte daran: Die schriftliche Anmeldung für die freiwillige Stadtführung endet schon am Mittwochmittag um zwölf Uhr, nicht erst am Freitag.",
          },
        ],
        question: "Bis wann müssen sich Interessierte für die Stadtführung anmelden?",
        options: ["Bis Mittwoch 12:00 Uhr", "Bis Donnerstagabend", "Bis Freitagmittag"],
        correctIndex: 0,
        explanation: "Anmeldeschluss ist bereits Mittwoch um 12:00 Uhr.",
      },
    ];
  }

  if (level === "b2") {
    return [
      {
        id: `${id}-h1`,
        type: "true_false",
        audioScript: [
          {
            speaker: "Wirtschaftsredaktion",
            line:
              provider === "goethe"
                ? "Nach der Einführung flexibler Gleitzeit berichten Personalabteilungen nicht nur von weniger Kurzfrist-Ausfällen, sondern auch von einer messbar höheren Bewerbungsquote bei Fachkräften."
                : "Obwohl viele Unternehmen Weiterbildungsbudgets bereitstellen, nutzen laut Studien vor allem Beschäftigte diese Angebote, deren Vorgesetzte Lernzeiten aktiv im Dienstplan freihalten.",
          },
        ],
        question:
          provider === "goethe"
            ? "Flexible Gleitzeit erschwert die Gewinnung qualifizierter Bewerberinnen und Bewerber."
            : "Allein die Bereitstellung eines Budgets garantiert bereits eine gleichmäßige Nutzung von Weiterbildungen.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation:
          provider === "goethe"
            ? "Falsch: Die Bewerbungsquote bei Fachkräften ist messbar gestiegen."
            : "Falsch: Entscheidend ist, dass Vorgesetzte Lernzeiten aktiv im Dienstplan freihalten.",
      },
      {
        id: `${id}-h2`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Interviewpartnerin Dr. Kroll",
            line: "Reine Online-Konferenzen senken zwar Reisekosten erheblich, erschweren aber bei komplexen Verhandlungen das Lesen leiser Zwischentöne und das informelle Vertrauen im Pausengespräch.",
          },
        ],
        question: "Worauf weist Dr. Kroll bezüglich reiner Online-Konferenzen hin?",
        options: [
          "Sie verursachen höhere Reisekosten als Präsenztreffen.",
          "Informelles Vertrauen und subtile Signale lassen sich digital schwerer erfassen.",
          "Sie eignen sich ausschließlich für kurze Status-Updates.",
        ],
        correctIndex: 1,
        explanation: "Sie benennt Zwischentöne und informelles Vertrauen als Schwachstelle bei komplexen Verhandlungen.",
      },
      {
        id: `${id}-h3`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Stadtplanung Podcast",
            line: "Begrünte Innenhöfe wirken in Hitzesommern nicht bloß optisch angenehmer – Messungen zeigen am späten Nachmittag bis zu vier Grad niedrigere Oberflächentemperaturen als auf versiegelten Plätzen.",
          },
        ],
        question: "Welchen messbaren Effekt nennt der Beitrag für begrünte Innenhöfe?",
        options: [
          "Vier Prozent mehr Wohnfläche",
          "Deutlich geringere Hitzebelastung am späten Nachmittag",
          "Vollständige Vermeidung von Starkregen",
        ],
        correctIndex: 1,
        explanation: "Messungen ergaben bis zu vier Grad niedrigere Temperaturen.",
      },
    ];
  }

  // C1
  return [
    {
      id: `${id}-h1`,
      type: "true_false",
      audioScript: [
        {
          speaker: "Prof. Dr. Seidel (Vortrag)",
          line:
            provider === "goethe"
              ? "In der Wissenschaftskommunikation besteht die Gefahr nicht allein in sachlicher Vereinfachung, sondern darin, vorläufige Modellannahmen gegenüber der Öffentlichkeit als unumstößliche Gewissheit darzustellen."
              : "Interdisziplinäre Forschungsverbünde scheitern in der Praxis selten am Mangel an Daten, sondern zumeist an inkompatiblen Begriffsdefinitionen zwischen den beteiligten Disziplinen.",
        },
      ],
      question:
        provider === "goethe"
          ? "Laut Vortrag ist jede sprachliche Vereinfachung in der Wissenschaftskommunikation grundsätzlich unzulässig."
          : "Mangelnde Datenmengen sind die häufigste Ursache für Probleme in interdisziplinären Teams.",
      options: ["Richtig", "Falsch"],
      correctIndex: 1,
      explanation:
        provider === "goethe"
          ? "Falsch: Kritisiert wird nicht Vereinfachung an sich, sondern das Ausgeben vorläufiger Modelle als Gewissheit."
          : "Falsch: Entscheidend sind oft inkompatible Begriffsdefinitionen, nicht fehlende Daten.",
    },
    {
      id: `${id}-h2`,
      type: "mcq",
      audioScript: [
        {
          speaker: "Podiumsdiskussion",
          line: "Automatisierte Übersetzungssysteme entlasten zwar im Tagesgeschäft Routineprozesse, ersetzen jedoch bei rechtlich bindenden Verträgen keineswegs die Haftungsprüfung durch fachkundige Juristinnen.",
        },
      ],
      question: "Welche Position vertritt der Redebeitrag zu automatisierten Übersetzungssystemen?",
      options: [
        "Sie machen juristische Fachprüfungen bei Verträgen weitgehend überflüssig.",
        "Sie erleichtern Routineabläufe, ersetzen aber bei bindenden Verträgen keine Fachprüfung.",
        "Sie dürfen im betrieblichen Alltag grundsätzlich nicht verwendet werden.",
      ],
      correctIndex: 1,
      explanation: "Routineprozesse werden entlastet, juristische Haftungsprüfung bleibt unverzichtbar.",
    },
    {
      id: `${id}-h3`,
      type: "mcq",
      audioScript: [
        {
          speaker: "Kolloquium",
          line: "Wer Langzeitdaten aus mehreren Jahrzehnten auswertet, muss methodische Änderungen bei der Erhebung herausrechnen, um keinen künstlichen Trend zu interpretieren.",
        },
      ],
      question: "Was wird bei der Auswertung mehrjähriger Datensätze angemahnt?",
      options: [
        "Wechsel in der Erhebungsmethodik systematisch zu berücksichtigen",
        "Ältere Datensätze prinzipiell vollständig zu verwerfen",
        "Nur qualitative Interviews statt Zahlenreihen zu verwenden",
      ],
      correctIndex: 0,
      explanation: "Erhebungsmethodische Änderungen müssen herausgerechnet werden.",
    },
  ];
}

function buildSchreibenTask(
  id: string,
  level: "a1" | "a2" | "b1" | "b2" | "c1",
  provider: "goethe" | "telc"
): WritingTask {
  const P = provider.toUpperCase();
  if (level === "a1") {
    return {
      id: `${id}-s1`,
      title: `${P} A1 Schreiben · Kurze Nachricht an eine Freundin`,
      scenario: "Sie möchten am Samstag mit Ihrer Bekannten Anna in der Stadt Kaffee trinken gehen.",
      bullets: [
        "Schreiben Sie: Warum schreiben Sie Anna?",
        "Machen Sie einen Vorschlag: Wo und wann treffen?",
        "Fragen Sie: Hat Anna am Samstag Zeit?",
      ],
      targetWords: 35,
      register: "informal",
      modelAnswer:
        "Liebe Anna,\n\nwie geht es dir? Hast du am Samstag Nachmittag Zeit? Ich möchte gern mit dir einen Kaffee trinken gehen.\n\nWollen wir uns um 15 Uhr vor dem Café am Marktplatz treffen? Bitte schreib mir kurz!\n\nViele Grüße\nAlex",
      whyItFits: "Deckt alle drei Leitpunkte kurz, klar und korrekt im A1-Format ab.",
      typicalTrap: "Einen der drei Punkte weglassen oder formelle Anrede ‚Sehr geehrte‘ bei Freunden nutzen.",
    };
  }
  if (level === "a2") {
    return {
      id: `${id}-s1`,
      title: `${P} A2 Schreiben · E-Mail ans Kursbüro`,
      scenario: "Sie besuchen einen Deutschkurs, können aber am nächsten Dienstag wegen eines Arzttermins nicht kommen.",
      bullets: [
        "Entschuldigen Sie sich und nennen Sie den Grund.",
        "Fragen Sie nach den Hausaufgaben für Dienstag.",
        "Schreiben Sie, wann Sie wieder im Unterricht sind.",
      ],
      targetWords: 60,
      register: "semi-formal",
      modelAnswer:
        "Sehr geehrte Frau Weber,\n\nleider kann ich am kommenden Dienstag nicht zum Deutschkurs kommen, weil ich morgens einen wichtigen Zahnarzttermin habe.\n\nKönnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Am Donnerstag bin ich wieder pünktlich im Unterricht.\n\nVielen Dank und freundliche Grüße\nAlex",
      whyItFits: "Höfliche Sie-Anrede, kausaler Nebensatz mit ‚weil‘, klare Beantwortung aller Punkte.",
      typicalTrap: "Verbendstellung nach ‚weil‘ vergessen.",
    };
  }
  if (level === "b1") {
    return {
      id: `${id}-s1`,
      title: `${P} B1 Schreiben · ${provider === "goethe" ? "Forenbeitrag & persönliche E-Mail" : "Halbformelle Beschwerde / Antwort"}`,
      scenario:
        provider === "goethe"
          ? "Ihr Freund Lukas überlegt, sein altes Auto zu verkaufen und komplett aufs Fahrrad und den Nahverkehr umzusteigen."
          : "In Ihrer Mietwohnung funktioniert die Heizung im Wohnzimmer seit drei Tagen nicht richtig.",
      bullets:
        provider === "goethe"
          ? [
              "Schildern Sie Ihre eigenen Erfahrungen mit dem Nahverkehr oder Fahrrad.",
              "Begründen Sie Vor- und Nachteile des Verzichts aufs Auto.",
              "Machen Sie einen konkreten Vorschlag für Lukas.",
            ]
          : [
              "Beschreiben Sie das Problem genau und seit wann es besteht.",
              "Erklären Sie, welche Maßnahmen Sie bereits probiert haben.",
              "Bitten Sie um einen schnellen Handwerker-Termin mit Uhrzeitvorschlag.",
            ],
      targetWords: 90,
      register: provider === "goethe" ? "informal" : "semi-formal",
      modelAnswer:
        provider === "goethe"
          ? "Lieber Lukas,\n\nich habe gelesen, dass du dein Auto verkaufen möchtest, und finde die Idee eigentlich sehr mutig! Seit zwei Jahren fahre ich selbst fast nur noch mit dem Fahrrad und der S-Bahn zur Arbeit.\n\nEinerseits spart man enorm viel Geld für Benzin, Versicherung und Parkplätze. Andererseits braucht man bei starkem Regen etwas Geduld. Ich schlage vor, dass du dein Auto zunächst einen Monat lang stehen lässt und den Alltag per Zeitkarte testest.\n\nViele Grüße\nAlex"
          : "Sehr geehrter Herr Becker,\n\nseit drei Tagen wird der Heizkörper in meinem Wohnzimmer leider nicht mehr warm, obwohl das Thermostat voll aufgedreht ist.\n\nIch habe die Heizung bereits zweimal entlüftet, doch das Problem besteht weiterhin. Bei den aktuellen Außentemperaturen ist es abends sehr kalt in der Wohnung.\n\nKönnten Sie bitte bis Freitag einen Techniker vorbeischicken? Ich bin täglich ab 16 Uhr zu Hause.\n\nMit freundlichen Grüßen\nAlex",
      whyItFits: "Klare Struktur mit Konnektoren (obwohl, einerseits/andererseits), passendes Register und logische Absätze.",
      typicalTrap: "Registerwechsel zwischen ‚Sie‘ und ‚du‘ mitten im Text.",
    };
  }
  if (level === "b2") {
    return {
      id: `${id}-s1`,
      title: `${P} B2 Schreiben · ${provider === "goethe" ? "Diskussionsbeitrag: Vier-Tage-Woche" : "Formelle Reklamation an ein Weiterbildungsinstitut"}`,
      scenario:
        provider === "goethe"
          ? "Schreiben Sie für ein Online-Wirtschaftsforum eine fundierte Stellungnahme zur Einführung der Vier-Tage-Woche."
          : "Ein gebuchter Online-Fachkurs fiel zweimal technisch aus; zudem stimmte das Materialniveau nicht mit der Beschreibung überein.",
      bullets:
        provider === "goethe"
          ? [
              "Äußern Sie Ihre eigene Position klar begründet.",
              "Nennen Sie Vorteile für Beschäftigte und mögliche Risiken für Betriebe.",
              "Schlagen Sie realistische Rahmenbedingungen für die Umsetzung vor.",
            ]
          : [
              "Legen Sie die aufgetretenen Mängel sachlich dar.",
              "Begründen Sie Ihren Anspruch auf anteilige Erstattung oder Ersatztermin.",
              "Setzen Sie eine angemessene Antwortfrist im formellen Ton.",
            ],
      targetWords: 150,
      register: "formal",
      modelAnswer:
        provider === "goethe"
          ? "Die Debatte um eine Vier-Tage-Woche bei vollem Lohnausgleich berührt zentrale Fragen moderner Arbeitsorganisation. Grundsätzlich halte ich dieses Modell für zukunftsweisend, sofern es branchenspezifisch gestaltet wird.\n\nFür Beschäftigte bietet ein zusätzlicher freier Tag spürbare Entlastung und fördert Gesundheit sowie Vereinbarkeit von Familie und Beruf. Allerdings lässt sich in Bereichen mit Präsenzpflicht wie Pflege oder Logistik die Arbeitszeit nicht einfach verdichten, ohne neues Personal einzustellen.\n\nDaher empfiehlt es sich, interne Abläufe und Besprechungen zunächst konsequent zu verschlanken und Pilotphasen transparent auszuwerten."
          : "Sehr geehrte Damen und Herren,\n\nim vergangenen Monat habe ich an Ihrem Kurs ‚Wirtschaftsdeutsch B2‘ teilgenommen. Leider kam es am 12. und 19. Mai zu mehrstündigen Serverausfällen, sodass zwei Sitzungen entfielen.\n\nDarüber hinaus entsprachen die bereitgestellten Unterlagen eher dem Niveau A2–B1 statt des zugesagten Fachniveaus. Angesichts dieser Mängel bitte ich um eine anteilige Rückerstattung von 40 Prozent der Kursgebühr oder um einen kostenlosen Ersatzkurs im kommenden Monat.\n\nBitte teilen Sie mir Ihre Entscheidung innerhalb von 14 Tagen mit.\n\nMit freundlichen Grüßen\nAlex",
      whyItFits: "Differenzierte Argumentation im B2-Register, klare Absatzstruktur und präziser Wortschatz.",
      typicalTrap: "Umgangssprachliche Wendungen statt sachlich-formeller Formulierungen.",
    };
  }

  // C1
  return {
    id: `${id}-s1`,
    title: `${P} C1 Schreiben · Wissenschafts- & Gesellschaftskommentar`,
    scenario:
      "Sollen öffentliche Fördermittel vorrangig in unmittelbar wirtschaftlich verwertbare Forschung fließen oder weiterhin stark die zweckfreie Grundlagenforschung stützen?",
    bullets: [
      "Formulieren Sie eine differenzierte Einleitung zur Ausgangsfrage.",
      "Wägen Sie wirtschaftliche Planbarkeit gegen langfristige Erkenntnisgewinne ab.",
      "Begründen Sie Ihr Fazit mit konkreten Kriterien zur Forschungsförderung.",
    ],
    targetWords: 220,
    register: "formal",
    modelAnswer:
      "Angesichts knapper öffentlicher Haushalte gewinnt die Frage nach der zweckmäßigen Verteilung von Forschungsgeldern erheblich an Dringlichkeit. Während Befürworter anwendungsorientierter Programme rasche gesellschaftliche Erträge einfordern, warnt die Grundlagenforschung vor einer Verengung wissenschaftlicher Neugier.\n\nAuf den ersten Blick erscheint es nachvollziehbar, steuerfinanzierte Mittel bevorzugt auf drängende Probleme wie Energiewende oder Medizin zu lenken. Gleichwohl zeigt die Wissenschaftsgeschichte eindrucksvoll, dass bahnbrechende Innovationen häufig aus zunächst zweckfreien Fragen hervorgegangen sind.\n\nAus diesem Grund sollte sich Forschungsförderung nicht einseitig an kurzfristiger Verwertbarkeit orientieren, sondern methodische Qualität zum entscheidenden Maßstab erheben.",
    whyItFits: "Gehobener Nominalstil, komplexe Konnektoren (‚Gleichwohl‘, ‚Angesichts‘) und präzise Thesenführung.",
    typicalTrap: "Abweichen in rein subjektive Behauptungen ohne argumentatives Abwägen.",
  };
}

function buildSprechenTask(
  id: string,
  level: "a1" | "a2" | "b1" | "b2" | "c1",
  provider: "goethe" | "telc"
): SpeakingTask {
  const P = provider.toUpperCase();
  if (level === "a1") {
    return {
      id: `${id}-sp1`,
      title: `${P} A1 Sprechen · Vorstellen & um etwas bitten`,
      scenario: "Stellen Sie sich kurz vor (Name, Herkunft, Wohnort, Sprachen) und fragen Sie Ihren Partner nach einem Getränk oder Termin.",
      prompts: ["Wie heißen Sie?", "Woher kommen Sie?", "Was trinken Sie gern?", "Wann treffen wir uns?"],
      redemittel: ["Ich heiße … und komme aus …", "Ich wohne in …", "Hätten Sie am Freitag Zeit?"],
      sampleDialogue: [
        { speaker: "A", line: "Hallo, ich heiße Samira und wohne in Köln. Woher kommst du?" },
        { speaker: "B", line: "Ich komme aus Peru und arbeite hier. Möchtest du einen Kaffee?" },
      ],
      whyItWorks: "Klare einfache Hauptsätze im Präsens mit direkter Rückfrage.",
      typicalTrap: "Nur einzelne Wörter nennen statt ganzer Sätze.",
    };
  }
  if (level === "a2") {
    return {
      id: `${id}-sp1`,
      title: `${P} A2 Sprechen · Gemeinsam einen Ausflug planen`,
      scenario: "Sie möchten am Sonntag mit Ihrer Lernpartnerin einen kleinen Tagesausflug machen.",
      prompts: ["Wohin fahren?", "Mit welchem Verkehrsmittel?", "Was mitbringen?", "Treffpunkt & Uhrzeit"],
      redemittel: ["Wollen wir am Sonntag nach … fahren?", "Wir könnten den Zug um 9 Uhr nehmen.", "Ich bringe gern Brötchen mit."],
      sampleDialogue: [
        { speaker: "A", line: "Hast du Lust, am Sonntag an den See zu fahren? Das Wetter soll schön werden." },
        { speaker: "B", line: "Gute Idee! Nehmen wir die S-Bahn um 10:15 Uhr? Ich bringe Getränke mit." },
      ],
      whyItWorks: "Deckt Ziel, Verkehrsmittel, Proviant und Uhrzeit interaktiv ab.",
      typicalTrap: "Vorschläge des Partners ignorieren statt darauf einzugehen.",
    };
  }
  if (level === "b1") {
    return {
      id: `${id}-sp1`,
      title: `${P} B1 Sprechen · Gemeinsam etwas planen (Abschiedsfeier)`,
      scenario: "Ihre Deutschklasse hat die B1-Prüfung bestanden. Planen Sie gemeinsam eine kleine Feier am Wochenende.",
      prompts: ["Wo feiern?", "Welche Speisen & Getränke?", "Musik oder Programm?", "Einladungen & Kosten"],
      redemittel: ["Ich schlage vor, dass wir …", "Was hältst du davon, wenn jeder …?", "Einverstanden, dann kümmere ich mich um …"],
      sampleDialogue: [
        { speaker: "A", line: "Wo könnten wir unsere Abschlussfeier machen – im Stadtpark oder bei mir im Hof?" },
        { speaker: "B", line: "Im Hof haben wir Musik und ein Dach, falls es regnet. Jeder könnte ein Gericht mitbringen." },
      ],
      whyItWorks: "Verknüpft Vorschläge mit ‚falls‘/‚damit‘ und übernimmt konkrete Aufgaben.",
      typicalTrap: "Einen Monolog halten statt abwechselnd nachzuhaken.",
    };
  }
  if (level === "b2") {
    return {
      id: `${id}-sp1`,
      title: `${P} B2 Sprechen · Kontroverse Diskussion: Homeoffice-Pflicht oder Präsenzkultur`,
      scenario: "Diskutieren Sie die Vor- und Nachteile verpflichtender Bürotage im Vergleich zu freier Ortswahl.",
      prompts: ["Produktivität & Fokus", "Teamzusammenhalt", "Einarbeitung neuer Kolleginnen", "Fairer Kompromiss"],
      redemittel: ["Auf der einen Seite …, auf der anderen Seite …", "Dem möchte ich widersprechen, weil …", "Als Kompromiss schlage ich zwei gemeinsame Teamtage vor."],
      sampleDialogue: [
        { speaker: "A", line: "Präsenzpflicht an zwei festen Tagen stärkt den informellen Austausch erheblich, besonders für neue Teammitglieder." },
        { speaker: "B", line: "Da stimme ich zu – dennoch sollte für konzentrierte Einzelarbeit weiterhin flexibles Homeoffice möglich bleiben." },
      ],
      whyItWorks: "Begründetes Zustimmen, Widersprechen und Kompromissbildung im B2-Register.",
      typicalTrap: "Behauptungen ohne Begründung oder fehlendes Eingehen auf Gegenargumente.",
    };
  }

  // C1
  return {
    id: `${id}-sp1`,
    title: `${P} C1 Sprechen · Wissenschaftliches Streitgespräch: KI in der Hochschullehre`,
    scenario: "Nehmen Sie strukturiert Stellung zu Chancen und Grenzen generativer KI-Werkzeuge in Seminararbeiten und Prüfungen.",
    prompts: ["Quellenkritik & Eigenleistung", "Didaktische Chancen", "Prüfungsformate der Zukunft", "Verbindliche Leitlinien"],
    redemittel: ["Differenziert betrachtet lässt sich festhalten, dass …", "Entscheidend scheint mir hierbei die Abgrenzung zwischen …", "Zusammenfassend plädiere ich für …"],
    sampleDialogue: [
      { speaker: "A", line: "Ein pauschales Verbot geht an der Arbeitsrealität vorbei; entscheidend ist vielmehr die transparente Dokumentation eingesetzter Werkzeuge." },
      { speaker: "B", line: "Zustimmung – parallel müssen Hochschulen jedoch mündliche Verteidigungen stärker gewichten, um eigenständiges Denken abzusichern." },
    ],
    whyItWorks: "Präzise wissenschaftliche Lexik, klare Strukturmarker und fundierte Synthese.",
    typicalTrap: "Vage Allgemeinplätze ohne klare Kriterien oder Differenzierung.",
  };
}

function buildMockSet(
  id: string,
  title: string,
  provider: "goethe" | "telc",
  level: "a1" | "a2" | "b1" | "b2" | "c1",
  duration: number
): MockTestDefinition {
  const L = level.toUpperCase();
  const lesenParts =
    level === "a1"
      ? buildA1ReadingParts(id)
      : level === "a2"
      ? buildA2ReadingParts(id)
      : level === "b1"
      ? buildB1ReadingParts(id, provider)
      : level === "b2"
      ? buildB2ReadingParts(id, provider)
      : buildC1ReadingParts(id, provider);

  const lesenQuestions = lesenParts.flatMap((part) => part.questions);

  return {
    id,
    title,
    provider,
    level,
    isFree: true,
    totalDurationMinutes: duration,
    summary: `Full 4-skill timed simulation modeled on ${provider.toUpperCase()} ${L} weighting, reading length (${lesenParts.length} Teile, ${lesenQuestions.length} Fragen), and pass rules.`,
    lesenParts,
    lesenQuestions,
    hoerenQuestions: buildHoerenQuestions(id, level, provider),
    schreibenTask: buildSchreibenTask(id, level, provider),
    sprechenTask: buildSprechenTask(id, level, provider),
  };
}

export const MOCK_TESTS: MockTestDefinition[] = [
  buildMockSet("goethe-a1-mock-1", "Goethe-Zertifikat A1 – Start Deutsch 1 Mock", "goethe", "a1", 80),
  buildMockSet("telc-a1-mock-1", "telc Deutsch A1 – Mock Exam", "telc", "a1", 80),
  buildMockSet("goethe-a2-mock-1", "Goethe-Zertifikat A2 – Mock Exam", "goethe", "a2", 105),
  buildMockSet("telc-a2-mock-1", "telc Deutsch A2 – Mock Exam", "telc", "a2", 85),
  buildMockSet("goethe-b1-mock-1", "Goethe-Zertifikat B1 – Mock Exam", "goethe", "b1", 180),
  buildMockSet("telc-b1-mock-1", "telc Deutsch B1 – Mock Exam", "telc", "b1", 165),
  buildMockSet("goethe-b2-mock-1", "Goethe-Zertifikat B2 – Mock Exam", "goethe", "b2", 205),
  buildMockSet("telc-b2-mock-1", "telc Deutsch B2 – Mock Exam", "telc", "b2", 156),
  buildMockSet("goethe-c1-mock-1", "Goethe-Zertifikat C1 – Mock Exam", "goethe", "c1", 210),
  buildMockSet("telc-c1-mock-1", "telc Deutsch C1 Hochschule – Mock Exam", "telc", "c1", 236),
];

export function getFilteredMockTests({
  level,
  provider = "all",
}: {
  level?: string;
  provider?: "all" | "goethe" | "telc";
} = {}) {
  return MOCK_TESTS.filter(
    (m) =>
      (!level || m.level === level.toLowerCase()) &&
      (provider === "all" || m.provider === provider)
  );
}

export function getMockCount(
  level?: string,
  provider: "all" | "goethe" | "telc" = "all"
) {
  return getFilteredMockTests({ level, provider }).length;
}
