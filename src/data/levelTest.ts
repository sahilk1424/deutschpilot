export type LevelBand = "A1" | "A2" | "B1" | "B2" | "C1";
export type LevelTestSkill = "GRAMMAR" | "VOCABULARY" | "READING";

export interface LevelTestQuestion {
  id: string;
  number: number;
  level: LevelBand;
  skill: LevelTestSkill;
  passage?: string;
  passageTitle?: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const LEVEL_TEST_QUESTIONS: LevelTestQuestion[] = [
  // A1 (5 questions)
  {
    id: "lt-1",
    number: 1,
    level: "A1",
    skill: "GRAMMAR",
    prompt: "Ich ___ aus Spanien und wohne jetzt in München.",
    options: ["komme", "kommst", "kommt", "kommen"],
    correctIndex: 0,
    explanation: "With 'ich', regular verbs take the ending -e: ich komme.",
  },
  {
    id: "lt-2",
    number: 2,
    level: "A1",
    skill: "VOCABULARY",
    prompt: "Am Morgen trinke ich gern eine ___ Kaffee.",
    options: ["Tasse", "Flasche", "Gabel", "Zeitung"],
    correctIndex: 0,
    explanation: "'eine Tasse Kaffee' means a cup of coffee.",
  },
  {
    id: "lt-3",
    number: 3,
    level: "A1",
    skill: "GRAMMAR",
    prompt: "Haben Sie ___ Bruder oder eine Schwester?",
    options: ["ein", "einen", "eine", "einem"],
    correctIndex: 1,
    explanation: "'haben' takes the Accusative case; masculine 'der Bruder' becomes 'einen Bruder'.",
  },
  {
    id: "lt-4",
    number: 4,
    level: "A1",
    skill: "READING",
    passageTitle: "Schild im Supermarkt",
    passage:
      "Bäckerei Sonnenschein: Montag bis Freitag von 06:30 bis 18:00 Uhr geöffnet. Am Samstag schließen wir um 13:00 Uhr. Sonntag Ruhetag.",
    prompt: "Wann kann man am Samstag Brot kaufen?",
    options: [
      "Am Nachmittag um 15:00 Uhr",
      "Bis 13:00 Uhr mittags",
      "Den ganzen Tag bis 18:00 Uhr",
      "Am Samstag ist geschlossen",
    ],
    correctIndex: 1,
    explanation: "The sign says 'Am Samstag schließen wir um 13:00 Uhr' (closes at 1:00 PM).",
  },
  {
    id: "lt-5",
    number: 5,
    level: "A1",
    skill: "READING",
    passageTitle: "Kurznachricht von Lukas",
    passage:
      "Hallo Sara, mein Zug hat leider 20 Minuten Verspätung. Ich komme erst um 17:20 Uhr am Bahnhof an. Warte bitte im Café!",
    prompt: "Warum kommt Lukas später?",
    options: [
      "Er hat den Bus verpasst.",
      "Er trinkt zuerst einen Kaffee.",
      "Sein Zug kommt später an.",
      "Er arbeitet bis 17:20 Uhr.",
    ],
    correctIndex: 2,
    explanation: "'hat 20 Minuten Verspätung' means his train is delayed by 20 minutes.",
  },

  // A2 (5 questions)
  {
    id: "lt-6",
    number: 6,
    level: "A2",
    skill: "GRAMMAR",
    prompt: "Gestern ___ wir mit dem Fahrrad an den See gefahren.",
    options: ["haben", "sind", "werden", "hatten"],
    correctIndex: 1,
    explanation: "Verbs of movement like 'fahren' form the Perfekt with 'sein': wir sind gefahren.",
  },
  {
    id: "lt-7",
    number: 7,
    level: "A2",
    skill: "VOCABULARY",
    prompt: "Meine Jacke ist nass geworden, deshalb hänge ich sie zum ___ auf.",
    options: ["Trocknen", "Kochen", "Bezahlen", "Buchen"],
    correctIndex: 0,
    explanation: "'zum Trocknen aufhängen' means to hang something up to dry.",
  },
  {
    id: "lt-8",
    number: 8,
    level: "A2",
    skill: "GRAMMAR",
    prompt: "Ich nehme heute den Regenschirm mit, ___ es vielleicht regnet.",
    options: ["aber", "weil", "oder", "sondern"],
    correctIndex: 1,
    explanation: "'weil' introduces a causal subordinate clause and pushes the verb ('regnet') to the end.",
  },
  {
    id: "lt-9",
    number: 9,
    level: "A2",
    skill: "READING",
    passageTitle: "Anzeige: Sprachpartner gesucht",
    passage:
      "Ich heiße Mira, bin 26 und lerne seit vier Monaten Deutsch. Ich suche jemanden für ein Tandem-Treffen zweimal pro Woche am Abend. Dafür helfe ich gern bei Spanisch oder Englisch.",
    prompt: "Was bietet Mira an?",
    options: [
      "Sie gibt bezahlten Nachhilfeunterricht.",
      "Sie hilft bei Spanisch oder Englisch im Austausch.",
      "Sie sucht nur am Wochenende jemanden.",
      "Sie spricht schon fließend Deutsch.",
    ],
    correctIndex: 1,
    explanation: "Mira offers help with Spanish or English in exchange for German tandem practice.",
  },
  {
    id: "lt-10",
    number: 10,
    level: "A2",
    skill: "READING",
    passageTitle: "E-Mail vom Vermieter",
    passage:
      "Liebe Mieterinnen und Mieter, am Donnerstag wird zwischen 09:00 und 11:30 Uhr die Heizung im ganzen Haus überprüft. Bitte lassen Sie die Tür zur Wohnung zugänglich oder geben Sie den Schlüssel beim Hausmeister ab.",
    prompt: "Was sollen die Bewohner bis Donnerstag tun?",
    options: [
      "Die Heizung komplett ausschalten.",
      "Den Zugang zur Wohnung ermöglichen.",
      "Die Miete früher überweisen.",
      "Den Hausmeister am Abend anrufen.",
    ],
    correctIndex: 1,
    explanation: "Tenants must allow access to the apartment or leave the key with the caretaker.",
  },

  // B1 (5 questions)
  {
    id: "lt-11",
    number: 11,
    level: "B1",
    skill: "GRAMMAR",
    prompt: "___ es den ganzen Vormittag stark geregnet hat, sind wir wandern gegangen.",
    options: ["Obwohl", "Deshalb", "Weil", "Trotzdem"],
    correctIndex: 0,
    explanation: "'Obwohl' (although) expresses a concession and keeps the verb at the end of the subordinate clause.",
  },
  {
    id: "lt-12",
    number: 12,
    level: "B1",
    skill: "VOCABULARY",
    prompt: "Bevor man den Arbeitsvertrag unterschreibt, sollte man alle Bedingungen sorgfältig ___.",
    options: ["prüfen", "vergessen", "verspäten", "verlieren"],
    correctIndex: 0,
    explanation: "'Bedingungen sorgfältig prüfen' means to review terms carefully.",
  },
  {
    id: "lt-13",
    number: 13,
    level: "B1",
    skill: "GRAMMAR",
    prompt: "Wenn ich mehr Zeit ___, würde ich jeden Tag einen Roman lesen.",
    options: ["habe", "hätte", "hatte", "werde"],
    correctIndex: 1,
    explanation: "Hypothetical conditional sentences use Konjunktiv II: 'Wenn ich mehr Zeit hätte, würde ich...'",
  },
  {
    id: "lt-14",
    number: 14,
    level: "B1",
    skill: "READING",
    passageTitle: "Homeoffice im Wandel",
    passage:
      "Viele Betriebe bieten inzwischen hybride Arbeitsmodelle an. Studien zeigen, dass Beschäftigte an Homeoffice-Tagen oft konzentrierter arbeiten, sich aber manchmal den spontanen Austausch an der Kaffeemaschine zurückwünschen.",
    prompt: "Welche Aussage stimmt laut dem Text?",
    options: [
      "Mitarbeitende sind im Büro immer produktiver.",
      "Hybride Modelle verbinden Vorteile, lassen aber manchmal informelle Gespräche vermissen.",
      "Niemand möchte mehr von zu Hause aus arbeiten.",
      "Betriebe verbieten inzwischen das Homeoffice.",
    ],
    correctIndex: 1,
    explanation: "People work with more focus at home, yet sometimes miss casual exchanges at the coffee machine.",
  },
  {
    id: "lt-15",
    number: 15,
    level: "B1",
    skill: "READING",
    passageTitle: "Kundenhinweis der Stadtbibliothek",
    passage:
      "Ausgeliehene Medien können nun bis zu dreimal online verlängert werden, sofern keine Vormerkung durch eine andere Person vorliegt. Bei verspäteter Rückgabe fällt ab dem ersten Werktag eine Gebühr an.",
    prompt: "Wann ist eine Online-Verlängerung NICHT möglich?",
    options: [
      "Wenn das Buch schon dreimal verlängert wurde oder reserviert ist.",
      "Wenn man am Wochenende zu Hause ist.",
      "Wenn es sich um ein gedrucktes Buch handelt.",
      "Wenn man eine Gebühr bezahlt hat.",
    ],
    correctIndex: 0,
    explanation: "Renewals are capped at three times and blocked if another reader has reserved ('Vormerkung') the item.",
  },

  // B2 (5 questions)
  {
    id: "lt-16",
    number: 16,
    level: "B2",
    skill: "GRAMMAR",
    prompt: "Die neue Straßenbahnlinie konnte ___ der schwierigen Bauarbeiten pünktlich eröffnet werden.",
    options: ["trotz", "wegen", "aufgrund", "anstatt"],
    correctIndex: 0,
    explanation: "'trotz + Genitiv' means 'despite'—matching the contrast between difficult construction and opening on time.",
  },
  {
    id: "lt-17",
    number: 17,
    level: "B2",
    skill: "VOCABULARY",
    prompt: "Die Kommissionsmitglieder konnten sich nach langen Verhandlungen schließlich auf einen Kompromiss ___.",
    options: ["einigen", "entfernen", "behaupten", "widersprechen"],
    correctIndex: 0,
    explanation: "'sich auf etwas (Akk.) einigen' is the fixed idiomatic verb phrase for agreeing on a compromise.",
  },
  {
    id: "lt-18",
    number: 18,
    level: "B2",
    skill: "GRAMMAR",
    prompt: "Die Ergebnisse der Studie, ___ Aussagekraft zunächst angezweifelt wurde, fanden weltweit Beachtung.",
    options: ["deren", "dessen", "denen", "derer"],
    correctIndex: 0,
    explanation: "Relative pronoun in Genitive plural referring to 'die Ergebnisse': 'deren Aussagekraft'.",
  },
  {
    id: "lt-19",
    number: 19,
    level: "B2",
    skill: "READING",
    passageTitle: "Stadtgrün gegen Hitzeinseln",
    passage:
      "Begrünte Dächer und schattenspendende Alleen senken die Oberflächentemperatur in dicht bebauten Vierteln nachweislich um mehrere Grad. Dennoch scheitern Projekte oft nicht am fehlenden Willen der Kommunen, sondern an langfristigen Pflegekosten.",
    prompt: "Was bremst laut Text die Umsetzung vieler Begrünungsprojekte?",
    options: [
      "Wissenschaftliche Zweifel an der Kühlwirkung",
      "Laufende Ausgaben für die Instandhaltung",
      "Mangelndes Interesse der Stadtverwaltungen",
      "Zu niedrige Temperaturen im Sommer",
    ],
    correctIndex: 1,
    explanation: "The text identifies long-term maintenance costs ('langfristigen Pflegekosten') as the main obstacle.",
  },
  {
    id: "lt-20",
    number: 20,
    level: "B2",
    skill: "READING",
    passageTitle: "Leserbrief zur Digitalisierung",
    passage:
      "Dass digitale Formulare Behördengänge beschleunigen können, steht außer Frage. Problematisch wird es jedoch dort, wo analoge Alternativen ersatzlos gestrichen werden und ältere Bürgerinnen und Bürger faktisch ausgeschlossen bleiben.",
    prompt: "Welche Position vertritt die Autorin des Leserbriefs?",
    options: [
      "Digitale Behördengänge sollten komplett abgeschafft werden.",
      "Digitale Angebote sind sinnvoll, solange nicht-digitale Wege erhalten bleiben.",
      "Ältere Menschen nutzen grundsätzlich lieber Online-Portale.",
      "Formulare sollten ausschließlich per Post verschickt werden.",
    ],
    correctIndex: 1,
    explanation: "She values digital speed but warns against eliminating offline alternatives completely.",
  },

  // C1 (5 questions)
  {
    id: "lt-21",
    number: 21,
    level: "C1",
    skill: "GRAMMAR",
    prompt: "___ der Tatsache, dass verlässliche Daten vorlagen, zögerte der Vorstand mit einer Entscheidung.",
    options: ["Ungeachtet", "Infolge", "Mangels", "Zwecks"],
    correctIndex: 0,
    explanation: "'Ungeachtet + Genitiv' means 'regardless of / notwithstanding'—the only concessive preposition here.",
  },
  {
    id: "lt-22",
    number: 22,
    level: "C1",
    skill: "VOCABULARY",
    prompt: "Der Vortragende verstand es, komplexe wirtschaftliche Zusammenhänge äußerst ___ darzulegen.",
    options: ["prägnant", "flüchtig", "zweifelhaft", "überflüssig"],
    correctIndex: 0,
    explanation: "'prägnant' means concise, clear, and to the point—positive academic/C1 register.",
  },
  {
    id: "lt-23",
    number: 23,
    level: "C1",
    skill: "GRAMMAR",
    prompt: "Es ist davon ___, dass sich der Energiebedarf bis 2035 deutlich verlagern wird.",
    options: ["auszugehen", "ausgegangen", "ausgehen", "ausgehend"],
    correctIndex: 0,
    explanation: "'es ist davon auszugehen, dass...' is a formal C1 modal passive construction ('sein + zu + Infinitiv').",
  },
  {
    id: "lt-24",
    number: 24,
    level: "C1",
    skill: "READING",
    passageTitle: "Wissenschaftskommunikation im Wandel",
    passage:
      "Wer Forschungsergebnisse in knappen sozialen Medienformaten zuspitzt, gewinnt zwar Reichweite, läuft aber Gefahr, methodische Vorbehalte und statistische Unsicherheiten bis zur Unkenntlichkeit zu verkürzen.",
    prompt: "Worauf macht der Absatz aufmerksam?",
    options: [
      "Kurze Formate verbessern stets die methodische Genauigkeit.",
      "Stark verkürzte Darstellung kann wichtige wissenschaftliche Einschränkungen verdecken.",
      "Forschende sollten soziale Medien vollständig meiden.",
      "Statistische Unsicherheiten spielen für die Öffentlichkeit keine Rolle.",
    ],
    correctIndex: 1,
    explanation: "Compressing research for short formats risks stripping out crucial methodological caveats.",
  },
  {
    id: "lt-25",
    number: 25,
    level: "C1",
    skill: "READING",
    passageTitle: "Aufmerksamkeit als knappe Ressource",
    passage:
      "In einer von ständigen Benachrichtigungen geprägten Arbeitskultur wird ungestörte Denkarbeit zunehmend zum Privileg. Unternehmen, die konzentrierte Fokuszeiten institutionalisieren, berichten nicht nur von weniger Flüchtigkeitsfehlern, sondern auch von nachhaltigerer Innovationskraft.",
    prompt: "Welche Schlussfolgerung legt der Text nahe?",
    options: [
      "Permanente Erreichbarkeit steigert die Innovationskraft.",
      "Strukturell geschützte Fokusphasen zahlen sich qualitativ für Organisationen aus.",
      "Benachrichtigungen lassen sich im Berufsleben nicht reduzieren.",
      "Flüchtigkeitsfehler hängen ausschließlich von der Arbeitszeitdauer ab.",
    ],
    correctIndex: 1,
    explanation: "Institutionalizing protected focus blocks reduces careless errors and strengthens long-term innovation.",
  },
];

export function evaluateLevelTest(answers: Record<string, number>) {
  const levels: LevelBand[] = ["A1", "A2", "B1", "B2", "C1"];
  const levelBreakdown: Record<LevelBand, { correct: number; total: number }> = {
    A1: { correct: 0, total: 5 },
    A2: { correct: 0, total: 5 },
    B1: { correct: 0, total: 5 },
    B2: { correct: 0, total: 5 },
    C1: { correct: 0, total: 5 },
  };
  const skillBreakdown: Record<LevelTestSkill, { correct: number; total: number }> = {
    GRAMMAR: { correct: 0, total: 0 },
    VOCABULARY: { correct: 0, total: 0 },
    READING: { correct: 0, total: 0 },
  };

  let totalCorrect = 0;

  for (const q of LEVEL_TEST_QUESTIONS) {
    skillBreakdown[q.skill].total += 1;
    const picked = answers[q.id];
    if (picked === q.correctIndex) {
      totalCorrect += 1;
      levelBreakdown[q.level].correct += 1;
      skillBreakdown[q.skill].correct += 1;
    }
  }

  // Band-consistency + cumulative rule
  let estimatedBand: "Pre-A1" | LevelBand = "Pre-A1";
  if (levelBreakdown.A1.correct >= 3 && totalCorrect >= 4) estimatedBand = "A1";
  if (estimatedBand === "A1" && levelBreakdown.A2.correct >= 3 && totalCorrect >= 9)
    estimatedBand = "A2";
  if (estimatedBand === "A2" && levelBreakdown.B1.correct >= 3 && totalCorrect >= 14)
    estimatedBand = "B1";
  if (estimatedBand === "B1" && levelBreakdown.B2.correct >= 3 && totalCorrect >= 19)
    estimatedBand = "B2";
  if (estimatedBand === "B2" && levelBreakdown.C1.correct >= 3 && totalCorrect >= 22)
    estimatedBand = "C1";

  const percentage = Math.round((totalCorrect / LEVEL_TEST_QUESTIONS.length) * 100);

  const recommendedLevelSlug =
    estimatedBand === "Pre-A1" ? "a1" : estimatedBand.toLowerCase();

  return {
    estimatedBand,
    totalCorrect,
    totalQuestions: LEVEL_TEST_QUESTIONS.length,
    percentage,
    levelBreakdown,
    skillBreakdown,
    recommendedProviderPath: `/goethe/${recommendedLevelSlug}`,
    recommendedMockPath: `/mock-test/${recommendedLevelSlug}`,
    levels,
  };
}
