import type { ObjectiveQuestion, WritingTask, SpeakingTask } from "./exams";

export interface MockTestDefinition {
  id: string;
  title: string;
  provider: "goethe" | "telc";
  level: "a1" | "a2" | "b1" | "b2" | "c1";
  isFree: boolean;
  totalDurationMinutes: number;
  summary: string;
  lesenQuestions: ObjectiveQuestion[];
  hoerenQuestions: ObjectiveQuestion[];
  schreibenTask: WritingTask;
  sprechenTask: SpeakingTask;
}

export const MOCK_LEVEL_COUNTS: Record<string, { total: number; desc: string }> = {
  a1: { total: 20, desc: "Start Deutsch 1 & telc A1 simulated full exams" },
  a2: { total: 20, desc: "Everyday communication & travel mock papers" },
  b1: { total: 30, desc: "Citizenship, residence & Zertifikat B1 full simulations" },
  b2: { total: 20, desc: "Workplace & academic readiness full mock sets" },
  c1: { total: 45, desc: "Hochschule & C1 professional full-length mock tests" },
};

function buildMockSet(
  id: string,
  title: string,
  provider: "goethe" | "telc",
  level: "a1" | "a2" | "b1" | "b2" | "c1",
  duration: number
): MockTestDefinition {
  const L = level.toUpperCase();
  return {
    id,
    title,
    provider,
    level,
    isFree: true,
    totalDurationMinutes: duration,
    summary: `Full 4-skill timed simulation modeled on ${provider.toUpperCase()} ${L} weighting and pass rules.`,
    lesenQuestions: [
      {
        id: `${id}-l1`,
        type: "true_false",
        passageTitle: "Mitteilung am Schwarzen Brett",
        passage:
          level === "a1"
            ? "Hallo Nachbarn! Unser Keller wird am Freitag geputzt. Bitte stellen Sie bis Donnerstagabend keine Fahrräder in den Flur."
            : "Liebe Hausbewohner, aufgrund von Reinigungsarbeiten im Untergeschoss bitten wir Sie, den Kellerflur bis Donnerstag um 20 Uhr freizuräumen.",
        question: "Am Freitagvormittag sollen keine Fahrräder im Kellerflur stehen.",
        options: ["Richtig", "Falsch"],
        correctIndex: 0,
        explanation: "The notice asks residents to clear the hallway by Thursday evening for Friday cleaning.",
      },
      {
        id: `${id}-l2`,
        type: "mcq",
        passageTitle: "Anzeige: Sportverein Aktiv",
        passage:
          "Schnupperwoche im Sportverein Aktiv! Vom 5. bis 11. Juni können alle Interessierten kostenlos an Yoga-, Schwimm- und Laufkursen teilnehmen. Anmeldung nur online.",
        question: "Wie meldet man sich für die Schnupperwoche an?",
        options: [
          "Direkt vor Ort an der Kasse",
          "Über das Internet",
          "Per Postkarte",
        ],
        correctIndex: 1,
        explanation: "'Anmeldung nur online' means registration is online only.",
      },
      {
        id: `${id}-l3`,
        type: "mcq",
        passageTitle: "Kurzer Bericht: Bibliotheks-App",
        passage:
          "Seit Einführung der digitalen Ausleih-App sparen Besucher durchschnittlich zehn Minuten am Schalter. Dennoch nutzen viele ältere Mitglieder weiterhin lieber die persönliche Beratung.",
        question: "Was zeigt der Bericht über die neue App?",
        options: [
          "Sie ersetzt alle Mitarbeiter komplett.",
          "Sie spart Zeit, aber persönliche Hilfe bleibt gefragt.",
          "Niemand möchte sie ausprobieren.",
        ],
        correctIndex: 1,
        explanation: "Visitors save time, yet older members still appreciate personal guidance.",
      },
      {
        id: `${id}-l4`,
        type: "true_false",
        passageTitle: "Kundenhinweis Stadtwerke",
        passage:
          "Am kommenden Montag wird zwischen 09:00 und 11:00 Uhr das Wasser in der Schillerstraße kurz abgestellt. Danach kann das Leitungswasser wie gewohnt verwendet werden.",
        question: "Die Wasserversorgung wird am Montagnachmittag unterbrochen.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation: "Falsch: The interruption is in the morning between 09:00 and 11:00.",
      },
    ],
    hoerenQuestions: [
      {
        id: `${id}-h1`,
        type: "true_false",
        audioScript: [
          {
            speaker: "Ansage",
            line: "Liebe Kundinnen und Kunden, unsere Bäckerei schließt heute wegen einer betrieblichen Versammlung bereits um siebzehn Uhr statt um neunzehn Uhr. Morgen sind wir wieder ab sechs Uhr dreißig für Sie da.",
          },
        ],
        question: "Die Bäckerei hat heute länger geöffnet als normal.",
        options: ["Richtig", "Falsch"],
        correctIndex: 1,
        explanation: "Falsch: It closes earlier today at 17:00 instead of 19:00.",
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
        options: ["Mit dem Bus", "Mit der U-Bahn", "Mit dem Auto"],
        correctIndex: 1,
        explanation: "Ben suggests taking the U-Bahn because it stops right in front of the museum.",
      },
      {
        id: `${id}-h3`,
        type: "mcq",
        audioScript: [
          {
            speaker: "Rezeption",
            line: "Das Frühstück servieren wir am Wochenende bis zehn Uhr dreißig im zweiten Stock. Ihren Zimmerschlüssel können Sie bis elf Uhr an der Rezeption abgeben.",
          },
        ],
        question: "Bis wann muss der Zimmerschlüssel zurückgegeben werden?",
        options: ["Bis 10:00 Uhr", "Bis 10:30 Uhr", "Bis 11:00 Uhr"],
        correctIndex: 2,
        explanation: "Check-out / key drop-off is until 11:00 ('bis elf Uhr').",
      },
    ],
    schreibenTask: {
      id: `${id}-s1`,
      title: `${provider.toUpperCase()} ${L} Schreiben · Rückmeldung auf eine Einladung`,
      scenario:
        "Ihre Kollegin Nina lädt Sie zu ihrem Geburtstagsfrühstück am Sonntag um 10:00 Uhr in ein Café ein.",
      bullets: [
        "Bedanken Sie sich für die Einladung und sagen Sie zu.",
        "Fragen Sie, ob Sie etwas mitbringen können.",
        "Schreiben Sie, ob Sie pünktlich kommen oder etwas später.",
      ],
      targetWords: level === "a1" ? 35 : 85,
      register: "informal",
      modelAnswer:
        "Liebe Nina,\n\nvielen Dank für deine nette Einladung zum Geburtstagsfrühstück! Ich komme am Sonntag sehr gern um 10:00 Uhr ins Café.\n\nSoll ich vielleicht frische Blumen oder einen kleinen Kuchen mitbringen? Ich werde auf jeden Fall pünktlich da sein.\n\nBis Sonntag!\nViele Grüße\nAlex",
      whyItFits: "Answers all three bullets politely in clear, natural German.",
      typicalTrap: "Omitting whether you'll arrive on time or slightly late.",
    },
    sprechenTask: {
      id: `${id}-sp1`,
      title: `${provider.toUpperCase()} ${L} Sprechen · Kurze Vorstellung & Planung`,
      scenario:
        "Stellen Sie sich kurz vor und planen Sie gemeinsam einen Kinobesuch am Freitagabend.",
      prompts: [
        "Welcher Film?",
        "Welche Uhrzeit?",
        "Wo treffen wir uns?",
        "Etwas danach essen?",
      ],
      redemittel: [
        "Hast du am Freitagabend Zeit?",
        "Welchen Film möchtest du sehen?",
        "Wir könnten uns um 19:30 Uhr vor dem Kino treffen.",
      ],
      sampleDialogue: [
        {
          speaker: "A",
          line: "Hallo! Hast du Lust, am Freitag zusammen ins Kino zu gehen?",
        },
        {
          speaker: "B",
          line: "Ja, gern! Um 20 Uhr läuft eine deutsche Komödie. Passt dir das?",
        },
      ],
      whyItWorks: "Covers film choice, time, and meeting point concisely.",
      typicalTrap: "Forgetting to check your partner's preference.",
    },
  };
}

export const MOCK_TESTS: MockTestDefinition[] = [
  buildMockSet("telc-a1-mock-1", "telc Deutsch A1 – Mock Test 1", "telc", "a1", 80),
  buildMockSet("telc-a1-mock-2", "telc Deutsch A1 – Mock Test 2", "telc", "a1", 80),
  buildMockSet("goethe-a1-mock-1", "Goethe-Zertifikat A1 – Mock Test 1", "goethe", "a1", 80),
  buildMockSet("goethe-a1-mock-2", "Goethe-Zertifikat A1 – Mock Test 2", "goethe", "a1", 80),
  buildMockSet("telc-a2-mock-1", "telc Deutsch A2 – Mock Test 1", "telc", "a2", 85),
  buildMockSet("goethe-a2-mock-1", "Goethe-Zertifikat A2 – Mock Test 1", "goethe", "a2", 105),
  buildMockSet("goethe-a2-mock-2", "Goethe-Zertifikat A2 – Mock Test 2", "goethe", "a2", 105),
  buildMockSet("telc-b1-mock-1", "telc Deutsch B1 – Mock Test 1", "telc", "b1", 165),
  buildMockSet("telc-b1-mock-2", "telc Deutsch B1 – Mock Test 2", "telc", "b1", 165),
  buildMockSet("goethe-b1-mock-1", "Goethe-Zertifikat B1 – Mock Test 1", "goethe", "b1", 180),
  buildMockSet("goethe-b1-mock-2", "Goethe-Zertifikat B1 – Mock Test 2", "goethe", "b1", 180),
  buildMockSet("goethe-b2-mock-1", "Goethe-Zertifikat B2 – Mock Test 1", "goethe", "b2", 205),
  buildMockSet("telc-b2-mock-1", "telc Deutsch B2 – Mock Test 1", "telc", "b2", 156),
  buildMockSet("goethe-c1-mock-1", "Goethe-Zertifikat C1 – Mock Test 1", "goethe", "c1", 210),
  buildMockSet("telc-c1-mock-1", "telc Deutsch C1 Hochschule – Mock Test 1", "telc", "c1", 236),
];
