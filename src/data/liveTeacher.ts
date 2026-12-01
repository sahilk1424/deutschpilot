export interface LiveTeacherTopic {
  id: string;
  title: string;
  category: "Exam Practice" | "Role-play" | "Vocabulary" | "Grammar";
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  exam: "Goethe" | "TELC" | "ÖSD" | "DTZ";
  partLabel: string;
  description: string;
  starterPrompt: string;
  targetPhrases: string[];
}

export const LIVE_TEACHER_TOPICS: LiveTeacherTopic[] = [
  {
    id: "goethe-a1-vorstellung",
    title: "Sich vorstellen & persönliche Daten",
    category: "Exam Practice",
    level: "A1",
    exam: "Goethe",
    partLabel: "Teil 1 · Vorstellung",
    description:
      "Practice introducing yourself clearly with name, age, country, city, languages, and hobbies.",
    starterPrompt:
      "Guten Tag! Ich bin Frau Weber. Wie heißen Sie, woher kommen Sie und welche Sprachen sprechen Sie?",
    targetPhrases: [
      "Ich heiße… und komme aus…",
      "Ich wohne seit… in…",
      "Meine Hobbys sind…",
    ],
  },
  {
    id: "goethe-a2-alltag-gespraech",
    title: "Wochenendpläne & Freizeit tauschen",
    category: "Exam Practice",
    level: "A2",
    exam: "Goethe",
    partLabel: "Teil 2 · Über sich erzählen",
    description:
      "Talk about how you spend your weekends, favorite sports, and past Perfekt activities.",
    starterPrompt:
      "Hallo! Was machen Sie normalerweise am Wochenende, und was haben Sie letzten Sonntag gemacht?",
    targetPhrases: [
      "Am Wochenende gehe ich gern…",
      "Letzten Sonntag bin ich… gefahren.",
      "Das hat mir sehr gut gefallen.",
    ],
  },
  {
    id: "telc-b1-gemeinsam-planen",
    title: "Eine Abschiedsparty gemeinsam planen",
    category: "Exam Practice",
    level: "B1",
    exam: "TELC",
    partLabel: "Teil 3 · Gemeinsam planen",
    description:
      "Coordinate time, location, food, drinks, and a gift with Frau Weber playing your exam partner.",
    starterPrompt:
      "Hallo! Unser Kurs endet nächste Woche und wir wollen eine kleine Party organisieren. Wann passt es dir am besten?",
    targetPhrases: [
      "Wann hättest du Zeit?",
      "Ich schlage vor, dass wir…",
      "Das ist eine gute Idee, aber…",
    ],
  },
  {
    id: "dtz-bildbeschreibung",
    title: "Alltagssituation auf einem Foto beschreiben",
    category: "Exam Practice",
    level: "B1",
    exam: "DTZ",
    partLabel: "Teil 2 · Über ein Bild sprechen",
    description:
      "Describe people, setting, mood, and connect the scene to your own experience in Germany.",
    starterPrompt:
      "Auf diesem Foto sieht man eine Familie beim Einkaufen auf dem Wochenmarkt. Was fällt Ihnen als Erstes auf und wie kaufen Sie selbst ein?",
    targetPhrases: [
      "Auf dem Foto sehe ich…",
      "Im Vordergrund / Im Hintergrund…",
      "In meinem Heimatland ist das…",
    ],
  },
  {
    id: "osd-b1-meinung-homeoffice",
    title: "Kurzvortrag: Homeoffice vs. Büro",
    category: "Exam Practice",
    level: "B1",
    exam: "ÖSD",
    partLabel: "Teil 2 · Thema präsentieren",
    description:
      "Present pros, cons, and your personal stance on remote work and respond to follow-up questions.",
    starterPrompt:
      "Bitte präsentieren Sie kurz Ihre Meinung zum Thema ‚Arbeiten im Homeoffice‘ – welche Vor- und Nachteile sehen Sie?",
    targetPhrases: [
      "Einerseits…, andererseits…",
      "Aus meiner Sicht überwiegen die Vorteile…",
      "Zusammenfassend möchte ich sagen…",
    ],
  },
  {
    id: "goethe-b2-debatte-ki",
    title: "Diskussion: Künstliche Intelligenz im Unterricht",
    category: "Exam Practice",
    level: "B2",
    exam: "Goethe",
    partLabel: "Teil 2 · Diskussion",
    description:
      "Argue pros and cons of AI tools in schools and universities while countering partner points.",
    starterPrompt:
      "Sollten Lernende im Sprachunterricht regelmäßig KI-Tools nutzen dürfen, oder schadet das dem selbstständigen Denken?",
    targetPhrases: [
      "Dem möchte ich hinzufügen, dass…",
      "Ein nicht zu unterschätzender Nachteil ist…",
      "Voraussetzung dafür wäre allerdings…",
    ],
  },
  {
    id: "telc-c1-kurzvortrag-mobilitaet",
    title: "Hochschul-Vortrag: Zukunft der Stadtmobilität",
    category: "Exam Practice",
    level: "C1",
    exam: "TELC",
    partLabel: "Teil 1 · Präsentation",
    description:
      "Deliver an academic mini-presentation comparing public transit subsidies and congestion pricing.",
    starterPrompt:
      "Bitte stellen Sie kurz dar, welche Maßnahmen Großstädte ergreifen können, um Pendelverkehr nachhaltig zu reduzieren.",
    targetPhrases: [
      "Zunächst ist festzuhalten, dass…",
      "Daraus lässt sich ableiten…",
      "Abschließend bleibt zu klären…",
    ],
  },
  {
    id: "roleplay-arzttermin",
    title: "Beim Arzt einen Termin vereinbaren",
    category: "Role-play",
    level: "A2",
    exam: "TELC",
    partLabel: "Alltagsdialog",
    description:
      "Call a medical practice, describe symptoms politely, and agree on an appointment slot.",
    starterPrompt:
      "Praxis Dr. Hoffmann, guten Morgen! Was kann ich heute für Sie tun?",
    targetPhrases: [
      "Ich hätte gern einen Termin.",
      "Ich habe seit zwei Tagen…",
      "Passt es Ihnen um… Uhr?",
    ],
  },
  {
    id: "roleplay-restaurant",
    title: "Im Restaurant bestellen & nachfragen",
    category: "Role-play",
    level: "A1",
    exam: "Goethe",
    partLabel: "Alltagsdialog",
    description:
      "Order food and drinks politely, ask about ingredients, and ask for the bill.",
    starterPrompt:
      "Guten Abend! Haben Sie schon gewählt, oder darf ich Ihnen zuerst etwas zu trinken bringen?",
    targetPhrases: [
      "Ich hätte gern…",
      "Ist das Gericht vegetarisch?",
      "Die Rechnung, bitte!",
    ],
  },
  {
    id: "roleplay-wohnungsbesichtigung",
    title: "Wohnungsbesichtigung & Fragen an den Vermieter",
    category: "Role-play",
    level: "B1",
    exam: "DTZ",
    partLabel: "Alltagsdialog",
    description:
      "Ask about Warmmiete, Nebenkosten, Kaution, public transport, and move-in dates.",
    starterPrompt:
      "Willkommen zur Besichtigung! Die Wohnung hat 58 Quadratmeter. Welche Fragen haben Sie zur Lage oder zu den Kosten?",
    targetPhrases: [
      "Wie hoch sind die Nebenkosten?",
      "Ab wann wäre die Wohnung frei?",
      "Sind Haustiere erlaubt?",
    ],
  },
  {
    id: "roleplay-reklamation",
    title: "Reklamation im Elektronikgeschäft",
    category: "Role-play",
    level: "B2",
    exam: "Goethe",
    partLabel: "Konfliktlösung",
    description:
      "Complain politely yet firmly about a defective laptop and negotiate a repair or refund.",
    starterPrompt:
      "Guten Tag, Sie möchten ein Gerät reklamieren? Erzählen Sie mir bitte genau, was passiert ist.",
    targetPhrases: [
      "Leider funktioniert das Gerät nicht wie vereinbart.",
      "Ich bestehe auf einer schnellen Lösung.",
      "Könnten wir eine Rückerstattung vereinbaren?",
    ],
  },
  {
    id: "grammar-weil-obwohl",
    title: "Konversation mit ‚weil‘, ‚obwohl‘ & ‚deshalb‘",
    category: "Grammar",
    level: "B1",
    exam: "Goethe",
    partLabel: "Satzbau-Training",
    description:
      "Answer natural lifestyle questions while practicing correct subordinate-clause verb placement.",
    starterPrompt:
      "Warum lernen Sie Deutsch, und was machen Sie manchmal, obwohl Sie wenig Zeit haben?",
    targetPhrases: [
      "Ich lerne Deutsch, weil ich… möchte.",
      "Obwohl ich müde bin, lerne ich…",
      "Deshalb übe ich jeden Tag.",
    ],
  },
  {
    id: "grammar-perfekt-erzaehlen",
    title: "Über die letzte Reise im Perfekt berichten",
    category: "Grammar",
    level: "A2",
    exam: "ÖSD",
    partLabel: "Perfekt im Gespräch",
    description:
      "Practice choosing 'haben' vs. 'sein' naturally while telling a short travel story.",
    starterPrompt:
      "Wohin sind Sie im letzten Urlaub gefahren und was hat Ihnen dort am besten gefallen?",
    targetPhrases: [
      "Ich bin mit dem Zug nach… gefahren.",
      "Wir haben viele Museen besucht.",
      "Das Wetter war traumhaft.",
    ],
  },
  {
    id: "grammar-konjunktiv2",
    title: "Höfliche Bitten & Wünsche im Konjunktiv II",
    category: "Grammar",
    level: "B2",
    exam: "TELC",
    partLabel: "Grammatik im Gespräch",
    description:
      "Practice 'hätte gern', 'könnten Sie', and 'wäre es möglich' in realistic workplace scenarios.",
    starterPrompt:
      "Stellen Sie sich vor, Sie möchten Ihren Urlaub um drei Tage verschieben. Wie fragen Sie Ihre Chefin höflich?",
    targetPhrases: [
      "Wäre es möglich, dass…",
      "Ich wäre Ihnen sehr dankbar, wenn…",
      "Könnten wir das vielleicht verschieben?",
    ],
  },
  {
    id: "vocab-arbeit-beruf",
    title: "Beruf, Bewerbung & Arbeitsalltag",
    category: "Vocabulary",
    level: "B1",
    exam: "DTZ",
    partLabel: "Wortschatz aktiv",
    description:
      "Use key workplace nouns and verbs (Bewerbung, Vorstellungsgespräch, Schichtdienst, Kollegium) in context.",
    starterPrompt:
      "Erzählen Sie mir bitte von Ihrem Traumberuf oder Ihrer bisherigen Berufserfahrung!",
    targetPhrases: [
      "Ich habe Erfahrung im Bereich…",
      "Mir ist Teamarbeit sehr wichtig.",
      "Ich möchte mich beruflich weiterentwickeln.",
    ],
  },
  {
    id: "vocab-umwelt-c1",
    title: "Nachhaltigkeit, Mobilität & Stadtleben",
    category: "Vocabulary",
    level: "C1",
    exam: "Goethe",
    partLabel: "Akademischer Wortschatz",
    description:
      "Debate urban mobility, climate policy, and behavioral incentives at C1 fluency.",
    starterPrompt:
      "Wie sollten Großstädte den öffentlichen Nahverkehr gestalten, um den Individualverkehr spürbar zu reduzieren?",
    targetPhrases: [
      "In Anbetracht der Tatsache, dass…",
      "Es bedarf gezielter Anreize…",
      "Dem lässt sich entgegenhalten, dass…",
    ],
  },
];

export const LIVE_TEACHER_FAQS = [
  {
    q: "How does Live Speaking Practice with Frau Weber work?",
    a: "Choose your CEFR level, target exam, lesson focus, and speaking part. You can speak using your browser microphone (German speech recognition) or type directly. Frau Weber responds in natural German with spoken audio, gentle grammar corrections, and an actionable Redemittel tip.",
  },
  {
    q: "Are there daily limits or paid plans?",
    a: "No! Live Speaking Practice and Frau Weber AI coaching are 100% free with no subscriptions, paywalls, or paid booster packs.",
  },
  {
    q: "Does Frau Weber correct my pronunciation and grammar?",
    a: "Yes. After every turn, Frau Weber checks your sentence structure, case endings, and register, providing a brief, encouraging correction without interrupting your conversational flow.",
  },
  {
    q: "Are my transcripts saved?",
    a: "Signed-in learners can review transcripts during the session and save key corrections or Redemittel straight into My Notebook.",
  },
  {
    q: "Which exams are covered in Exam Practice mode?",
    a: "Exam Practice covers Goethe, TELC, ÖSD, and DTZ speaking tasks—from A1 self-introductions and B1 joint planning to B2/C1 structured presentations and debates.",
  },
  {
    q: "Can I use Live Speaking Practice if my microphone isn't working?",
    a: "Yes! Every session supports instant text input alongside voice recognition, and you can toggle German text-to-speech audio playback on or off anytime.",
  },
];
