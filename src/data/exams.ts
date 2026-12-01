export type ProviderSlug = "goethe" | "telc" | "osd" | "dtz" | "testdaf";
export type LevelSlug = "a1" | "a2" | "b1" | "b2" | "c1" | "a2-b1" | "paper";
export type SkillSlug = "lesen" | "hoeren" | "schreiben" | "sprechen";

export interface ObjectiveQuestion {
  id: string;
  type: "true_false" | "mcq" | "matching";
  passageTitle?: string;
  passage?: string;
  audioScript?: { speaker: string; line: string }[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trapNote?: string;
}

export interface WritingTask {
  id: string;
  title: string;
  scenario: string;
  bullets: string[];
  targetWords: number;
  register: "formal" | "semi-formal" | "informal";
  modelAnswer: string;
  whyItFits: string;
  typicalTrap: string;
}

export interface SpeakingTask {
  id: string;
  title: string;
  scenario: string;
  prompts: string[];
  redemittel: string[];
  sampleDialogue: { speaker: "A" | "B"; line: string }[];
  whyItWorks: string;
  typicalTrap: string;
}

export interface TeilDefinition {
  slug: string;
  title: string;
  subtitle: string;
  taskTypes: string[];
  durationMinutes: number;
  questionCount: number;
  isFreePreview?: boolean;
  objectiveQuestions?: ObjectiveQuestion[];
  writingTask?: WritingTask;
  speakingTask?: SpeakingTask;
}

export interface SkillSectionData {
  skill: SkillSlug;
  label: string;
  englishLabel: string;
  totalDurationMinutes: number;
  summary: string;
  hasFreeBeispiel: boolean;
  beispielAnchor: string;
  parts: TeilDefinition[];
  faqs: { q: string; a: string }[];
}

export interface ProviderMeta {
  slug: ProviderSlug;
  name: string;
  shortName: string;
  tagline: string;
  questionCountBadge: string;
  accentColor: string;
  overviewSummary: string;
  officialNote: string;
  levels: {
    slug: LevelSlug;
    label: string;
    cefrGroup: string;
    questionCount: number;
    comingSoon?: boolean;
    summary: string;
    writtenMinutes: number;
    oralMinutes: number;
    passRule: string;
  }[];
}

export const PROVIDERS: Record<ProviderSlug, ProviderMeta> = {
  goethe: {
    slug: "goethe",
    name: "Goethe-Zertifikat",
    shortName: "GOETHE",
    tagline: "Globally recognized modular German certificates from A1 to C1.",
    questionCountBadge: "A1–C1 · 4 Skills",
    accentColor: "emerald",
    overviewSummary:
      "Goethe-Institut exams verify German proficiency for visas, Ausbildung, employment, and university entry across all CEFR bands.",
    officialNote:
      "Independent practice format modeled on Goethe A1–C1 modules (Lesen, Hören, Schreiben, Sprechen). Not affiliated with Goethe-Institut.",
    levels: [
      {
        slug: "a1",
        label: "Goethe-Zertifikat A1: Start Deutsch 1",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Everyday greetings, simple signs, short messages, and personal introduction.",
        writtenMinutes: 65,
        oralMinutes: 15,
        passRule: "60/100 points overall",
      },
      {
        slug: "a2",
        label: "Goethe-Zertifikat A2",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Routine work/travel conversations, short emails, and everyday announcements.",
        writtenMinutes: 90,
        oralMinutes: 15,
        passRule: "60/100 points overall",
      },
      {
        slug: "b1",
        label: "Goethe-Zertifikat B1",
        cefrGroup: "Independent User",
        questionCount: 24,
        summary: "Four independent modules for citizenship, residence, and daily independence.",
        writtenMinutes: 165,
        oralMinutes: 15,
        passRule: "60/100 per module",
      },
      {
        slug: "b2",
        label: "Goethe-Zertifikat B2",
        cefrGroup: "Independent User",
        questionCount: 24,
        summary: "Complex arguments, forum debates, formal complaints, and professional fluency.",
        writtenMinutes: 190,
        oralMinutes: 15,
        passRule: "60/100 per module",
      },
      {
        slug: "c1",
        label: "Goethe-Zertifikat C1",
        cefrGroup: "Proficient User",
        questionCount: 24,
        summary: "Academic & professional texts, nuanced lectures, and structured essays.",
        writtenMinutes: 190,
        oralMinutes: 20,
        passRule: "60/100 per module",
      },
    ],
  },
  telc: {
    slug: "telc",
    name: "telc Deutsch",
    shortName: "TELC",
    tagline: "Career, university, and residency exams with Sprachbausteine drills.",
    questionCountBadge: "A1–C1 · 4 Skills",
    accentColor: "cyan",
    overviewSummary:
      "telc exams combine Reading & Sprachbausteine (grammar-in-context) with Listening, Writing, and paired Speaking.",
    officialNote:
      "Independent training modeled on telc Deutsch A1–C1. Not affiliated with telc gGmbH.",
    levels: [
      {
        slug: "a1",
        label: "telc Deutsch A1",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Foundational vocabulary, simple forms, and basic everyday comprehension.",
        writtenMinutes: 65,
        oralMinutes: 15,
        passRule: "60% overall (36/60 pts)",
      },
      {
        slug: "a2",
        label: "telc Deutsch A2",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Everyday service interactions, short notices, and brief personal letters.",
        writtenMinutes: 70,
        oralMinutes: 15,
        passRule: "60% overall",
      },
      {
        slug: "b1",
        label: "telc Deutsch B1 (Zertifikat Deutsch)",
        cefrGroup: "Independent User",
        questionCount: 24,
        summary: "Includes Leseverstehen, Sprachbausteine, Hörverstehen, Schreiben, and paired Sprechen.",
        writtenMinutes: 150,
        oralMinutes: 15,
        passRule: "≥60% Written (135/225) & ≥60% Oral (45/75)",
      },
      {
        slug: "b2",
        label: "telc Deutsch B2",
        cefrGroup: "Independent User",
        questionCount: 24,
        summary: "Workplace communication, formal requests, and detailed magazine articles.",
        writtenMinutes: 140,
        oralMinutes: 16,
        passRule: "≥60% Written & ≥60% Oral",
      },
      {
        slug: "c1",
        label: "telc Deutsch C1 Hochschule",
        cefrGroup: "Proficient User",
        questionCount: 24,
        summary: "University-entry academic reading, listening, essay writing, and oral defense.",
        writtenMinutes: 220,
        oralMinutes: 16,
        passRule: "≥60% Written & ≥60% Oral",
      },
    ],
  },
  osd: {
    slug: "osd",
    name: "ÖSD Zertifikat",
    shortName: "ÖSD",
    tagline: "Austrian, Swiss, and German pluricentric exam preparation.",
    questionCountBadge: "A1–B1 · 4 Skills",
    accentColor: "amber",
    overviewSummary:
      "ÖSD certificates are recognized across Austria, Germany, and Switzerland, featuring pluricentric DACH listening scenarios.",
    officialNote:
      "Independent training modeled on ÖSD A1–B1. B2 and C1 tracks are coming soon. Not affiliated with ÖSD.",
    levels: [
      {
        slug: "a1",
        label: "ÖSD Zertifikat A1",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Includes free interactive samples for Lesen, Hören, Schreiben, and Sprechen.",
        writtenMinutes: 65,
        oralMinutes: 10,
        passRule: "60/100 overall",
      },
      {
        slug: "a2",
        label: "ÖSD Zertifikat A2",
        cefrGroup: "Basic User",
        questionCount: 24,
        summary: "Everyday DACH travel, work, and appointment communication.",
        writtenMinutes: 90,
        oralMinutes: 15,
        passRule: "60/100 overall",
      },
      {
        slug: "b1",
        label: "ÖSD Zertifikat B1",
        cefrGroup: "Independent User",
        questionCount: 24,
        summary: "Joint modular B1 standard with free interactive samples in every skill.",
        writtenMinutes: 165,
        oralMinutes: 15,
        passRule: "60/100 per module",
      },
      {
        slug: "b2",
        label: "ÖSD Zertifikat B2",
        cefrGroup: "Independent User",
        questionCount: 0,
        comingSoon: true,
        summary: "Upper-intermediate pluricentric exam track — Coming Soon.",
        writtenMinutes: 190,
        oralMinutes: 15,
        passRule: "60/100 per module",
      },
      {
        slug: "c1",
        label: "ÖSD Zertifikat C1",
        cefrGroup: "Proficient User",
        questionCount: 0,
        comingSoon: true,
        summary: "Advanced academic & professional exam track — Coming Soon.",
        writtenMinutes: 210,
        oralMinutes: 20,
        passRule: "60/100 per module",
      },
    ],
  },
  dtz: {
    slug: "dtz",
    name: "DTZ (Deutsch-Test für Zuwanderer)",
    shortName: "DTZ",
    tagline: "Scaled A2–B1 integration course exam for life and work in Germany.",
    questionCountBadge: "Scaled A2–B1 · 4 Skills",
    accentColor: "teal",
    overviewSummary:
      "DTZ assesses everyday life in Germany across Hören, Lesen, Schreiben, and Sprechen (including photo description).",
    officialNote:
      "Independent DTZ preparation. Written block: 100 min · Oral block: 16 min · B1 threshold: 75–100 pts (A2: 35–74.5 pts).",
    levels: [
      {
        slug: "a2-b1",
        label: "DTZ Scaled A2–B1",
        cefrGroup: "Integration Exam",
        questionCount: 24,
        summary: "Single scaled exam awarding either A2 or B1 based on skill thresholds.",
        writtenMinutes: 100,
        oralMinutes: 16,
        passRule: "B1 requires Sprechen B1 + Hören/Lesen or Schreiben B1",
      },
    ],
  },
  testdaf: {
    slug: "testdaf",
    name: "TestDaF (B2–C1)",
    shortName: "TestDaF",
    tagline: "Academic German exam for university admission (TDN 3, 4, and 5).",
    questionCountBadge: "Paper B2–C1 · 4 Skills",
    accentColor: "sky",
    overviewSummary:
      "TestDaF evaluates university-level German across Paper-Based and Digital formats, scoring each skill into TDN 3, TDN 4, or TDN 5.",
    officialNote:
      "Paper-Based TestDaF is fully active. Digital TestDaF is marked Coming Soon.",
    levels: [
      {
        slug: "paper",
        label: "TestDaF Paper-Based (B2–C1)",
        cefrGroup: "University Admission",
        questionCount: 24,
        summary: "Leseverstehen, Hörverstehen, Schriftlicher Ausdruck, and Mündlicher Ausdruck.",
        writtenMinutes: 190,
        oralMinutes: 35,
        passRule: "TDN 4 in all 4 sections for most German universities",
      },
    ],
  },
};

function getBandComplexity(level: string): "basic" | "intermediate" | "advanced" {
  const l = level.toLowerCase();
  if (l === "a1" || l === "a2") return "basic";
  if (l === "b2" || l === "c1" || l === "paper") return "advanced";
  return "intermediate";
}

export function getSkillSection(
  provider: ProviderSlug,
  level: string,
  skill: SkillSlug
): SkillSectionData {
  const levelUpper = level.toUpperCase();
  const provName = PROVIDERS[provider]?.shortName ?? provider.toUpperCase();
  const band = getBandComplexity(level);
  const beispielAnchor = `${provider}-${level}-${skill}-beispiel`;

  if (skill === "lesen") {
    const advancedPassageQ: ObjectiveQuestion =
      band === "advanced"
        ? {
            id: `${provider}-${level}-lesen-adv-1`,
            type: "mcq",
            passageTitle: "Wissenschaft & Arbeitswelt: Vier-Tage-Woche auf dem Prüfstand",
            passage:
              "Eine großangelegte Pilotstudie in mehr als sechzig mittelständischen Betrieben zeigt, dass eine Reduktion der Wochenarbeitszeit bei vollem Lohnausgleich nur dann ohne Produktivitätsverlust gelingt, wenn interne Besprechungen konsequent verschlankt, Berichtspflichten gekürzt und digitale Abläufe standardisiert werden.\n\nUnternehmen, die hingegen lediglich den Freitag aus dem Dienstplan strichen, ohne ihre Arbeitsprozesse organisatorisch anzupassen, verzeichneten häufig steigenden Zeitdruck und späte Überstunden an den übrigen vier Werktagen. Positive Effekte auf Krankenstand und Bewerberzahlen stellten sich stabil erst nach einer sechsmonatigen Übergangsphase ein.",
            question: "Welche Schlussfolgerung lässt sich aus der Studie ziehen?",
            options: [
              "Eine Arbeitszeitverkürzung funktioniert nur in Verbindung mit strukturellen Prozessanpassungen.",
              "Betriebe mit Vier-Tage-Woche verzichten grundsätzlich auf digitale Werkzeuge.",
              "Lohneinbußen sind die wichtigste Voraussetzung für höhere Produktivität.",
            ],
            correctIndex: 0,
            explanation:
              "Die Produktivität bleibt nur erhalten, wenn gleichzeitig Besprechungen verschlankt und Abläufe standardisiert werden.",
            trapNote: "Achten Sie auf den Unterschied zwischen bloßem Streichen eines Arbeitstags und organisatorischer Reform.",
          }
        : {
            id: `${provider}-${level}-lesen-t4-1`,
            type: "mcq",
            passageTitle: "Lesermeinung: Öffentlicher Nahverkehr im Berufsalltag",
            passage:
              "Als täglicher Pendler lese ich oft, niedrigere Ticketpreise würden sofort mehr Menschen zum Umstieg vom Auto auf Bus und Bahn bewegen. Aus meiner eigenen Erfahrung am Stadtrand stimmt das nur zum Teil: Für Berufstätige ist nicht allein der Preis entscheidend, sondern vor allem die Verlässlichkeit der Anschlüsse.\n\nWenn mein Zubringerbus regelmäßig fünf Minuten zu spät am Bahnhof ankommt und der Zug ohne Wartezeit abfährt, stehe ich trotz des günstigsten Monatsabos bei Regen zwanzig Minuten länger am Bahnsteig.",
            question: "Was kritisiert der Autor vor allem?",
            options: [
              "Die hohen Preise für Einzelfahrkarten",
              "Unpünktliche Verbindungen, durch die man Anschlüsse verpasst",
              "Dass zu viele Menschen mit dem Auto fahren",
            ],
            correctIndex: 1,
            explanation: "Der Text betont die Verlässlichkeit der Anschlüsse gegenüber dem Ticketpreis.",
          };

    return {
      skill: "lesen",
      label: "Lesen",
      englishLabel: "Reading Comprehension",
      totalDurationMinutes: band === "basic" ? 30 : band === "advanced" ? 70 : 65,
      summary: `${provName} ${levelUpper} Lesen trains rapid scanning of everyday notices, situational matching, and deep inference across ${band === "advanced" ? "academic & workplace essays" : "emails, signs, and short reports"}.`,
      hasFreeBeispiel: true,
      beispielAnchor,
      parts: [
        {
          slug: "teil1",
          title: "Teil 1 · Kurze Mitteilungen & Alltagstexte",
          subtitle: "True / False comprehension on messages and announcements",
          taskTypes: ["True/False", "Richtig/Falsch"],
          durationMinutes: 12,
          questionCount: 5,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-lesen-t1-q1`,
              type: "true_false",
              passageTitle: "Nachricht von Tobias (Alltag & Einkauf)",
              passage:
                "Hallo Miriam,\n\nich bin heute etwas früher von der Arbeit weggekommen, weil unser Nachmittagstermin schon um 15:30 Uhr beendet war. Auf dem Rückweg bin ich dann direkt am Biomarkt ausgestiegen und habe frisches Gemüse, Nudeln und Käse besorgt.\n\nDu brauchst also nach Feierabend nicht mehr in den Supermarkt zu gehen – ruh dich im Zug lieber ein bisschen aus. Wollen wir um 19:00 Uhr zusammen kochen oder zuerst noch kurz spazieren gehen?",
              question: "Miriam muss nach der Arbeit noch Lebensmittel einkaufen.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation:
                "Falsch: Tobias writes 'ich habe ... besorgt. Du brauchst also nicht mehr in den Supermarkt zu gehen.'",
              trapNote: "Watch out for 'nicht mehr ... brauchen' (no longer need to).",
            },
            {
              id: `${provider}-${level}-lesen-t1-q2`,
              type: "true_false",
              passageTitle: "Aushang im Wohnhaus (Hausverwaltung)",
              passage:
                "Liebe Hausbewohnerinnen und Hausbewohner,\n\nwegen einer planmäßigen Sicherheitsprüfung durch den TÜV bleibt der Personenaufzug im Vorderhaus am kommenden Dienstag zwischen 08:30 und 12:00 Uhr außer Betrieb. Die Techniker tauschen außerdem die Beleuchtung in der Kabine aus.\n\nBitte nutzen Sie während dieser Zeit das Treppenhaus. Ab Mittag steht Ihnen der Aufzug wieder ohne Einschränkung zur Verfügung.",
              question: "Am Dienstagnachmittag um 14:00 Uhr funktioniert der Aufzug wieder.",
              options: ["Richtig", "Falsch"],
              correctIndex: 0,
              explanation:
                "Richtig: Maintenance ends at 12:00 Uhr ('Ab Mittag wieder ohne Einschränkung zur Verfügung').",
            },
            {
              id: `${provider}-${level}-lesen-t1-q3`,
              type: "mcq",
              passageTitle: "Kursänderung Volkshochschule",
              passage:
                "Liebe Kursteilnehmende,\n\nin Raum 204 werden in dieser Woche leider neue Beamer installiert, weshalb es dort am Mittwoch ziemlich laut sein wird. Unser Deutschkurs findet daher am kommenden Mittwoch ausnahmsweise in Raum 112 im Erdgeschoss direkt neben der Cafeteria statt.\n\nDie gewohnte Uhrzeit (18:00 bis 19:30 Uhr) sowie Ihr Lehrmaterial bleiben völlig unverändert.",
              question: "Was ändert sich am Mittwoch?",
              options: [
                "Der Kurs beginnt später als sonst.",
                "Der Kurs findet in einem anderen Raum statt.",
                "Der Kurs fällt diese Woche aus.",
              ],
              correctIndex: 1,
              explanation:
                "Only the room changes (Raum 112 instead of 204); schedule remains 18:00–19:30 Uhr.",
            },
            {
              id: `${provider}-${level}-lesen-t1-q4`,
              type: "true_false",
              passageTitle: "Badeordnung im Hallenbad Stadtmitte",
              passage:
                "Zur Sicherheit unserer jüngsten Gäste gilt im gesamten Schwimmerbereich: Kinder unter 8 Jahren dürfen das tiefe Sportbecken sowie das Sprungbecken ausschließlich in direkter Begleitung einer erwachsenen Aufsichtsperson nutzen.\n\nIm flachen Nichtschwimmerbecken steht für Familien ausreichend Platz bereit. Schwimmflügel können gegen einen kleinen Pfand an der Kasse ausgeliehen werden.",
              question: "Ein sechsjähriges Kind darf allein im tiefen Becken schwimmen.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation:
                "Falsch: Children under 8 require an adult companion ('ausschließlich in direkter Begleitung').",
            },
            {
              id: `${provider}-${level}-lesen-t1-q5`,
              type: "mcq",
              passageTitle: "Einladung zum Nachbarschaftsfest",
              passage:
                "Liebe Nachbarinnen und Nachbarn aus Haus A und B,\n\nam kommenden Samstag feiern wir ab 15 Uhr endlich wieder unser jährliches Hoffest! Der Hausbeirat stellt Bierbänke auf und sorgt bereits für kalte Getränke, Brötchen sowie Grillgut – auch vegetarisch.\n\nWer besonders gern backt oder kocht, kann natürlich einen kleinen Salat oder Kuchen für das Buffet mitbringen – das ist aber ausdrücklich freiwillig.",
              question: "Was müssen die Gäste unbedingt mitbringen?",
              options: [
                "Eigene Getränke",
                "Einen Salat oder Kuchen",
                "Nichts – Salate und Kuchen sind freiwillig",
              ],
              correctIndex: 2,
              explanation:
                "Drinks and food are already provided; bringing salad or cake is explicitly optional ('ausdrücklich freiwillig').",
            },
          ],
        },
        {
          slug: "teil2",
          title: "Teil 2 · Anzeigen & Situationen zuordnen",
          subtitle: "Match caller situations to the right advertisement",
          taskTypes: ["Zuordnungsaufgabe", "Scanning"],
          durationMinutes: 15,
          questionCount: 3,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-lesen-t2-q1`,
              type: "matching",
              passageTitle: "Anzeigenübersicht",
              passage:
                "Anzeige A: Fahrrad-Werkstatt Blitz – Reparaturen innerhalb von 24 Stunden, Mo–Sa 09–18 Uhr.\nAnzeige B: Stadtbücherei Nord – Kostenlose Lernräume mit WLAN für alle Ausweisinhaber.\nAnzeige C: Sprachcafé Mitte – Jeden Donnerstag ab 18:30 Uhr kostenlos Deutsch sprechen bei Tee und Gebäck.",
              question:
                "Situation 1: Lena möchte abends nach der Arbeit locker Deutsch üben, ohne einen teuren Kurs zu buchen. Welche Anzeige passt?",
              options: ["Anzeige A", "Anzeige B", "Anzeige C", "Keine passt"],
              correctIndex: 2,
              explanation:
                "Anzeige C offers free casual German conversation on Thursday evenings at 18:30.",
            },
            {
              id: `${provider}-${level}-lesen-t2-q2`,
              type: "matching",
              passageTitle: "Anzeigenübersicht",
              passage:
                "Anzeige A: Fahrrad-Werkstatt Blitz – Reparaturen innerhalb von 24 Stunden.\nAnzeige B: Stadtbücherei Nord – Ruhige Lernräume mit WLAN.\nAnzeige C: Sprachcafé Mitte – Donnerstags ab 18:30 Uhr.",
              question:
                "Situation 2: Karim braucht am Wochenende einen ruhigen Platz zum Lernen mit Internet.",
              options: ["Anzeige A", "Anzeige B", "Anzeige C", "Keine passt"],
              correctIndex: 1,
              explanation:
                "Anzeige B specifically provides quiet study rooms with Wi-Fi.",
            },
            {
              id: `${provider}-${level}-lesen-t2-q3`,
              type: "mcq",
              passageTitle: "Artikel: Carsharing in der Großstadt",
              passage:
                "Immer mehr Haushalte verzichten auf ein eigenes Auto, weil Parkplätze knapp und Versicherungen teuer sind. Carsharing schließt diese Lücke besonders bei gelegentlichen Wochenendausflügen.",
              question: "Warum entscheiden sich laut Text viele gegen ein eigenes Auto?",
              options: [
                "Weil Züge überall kostenlos sind",
                "Wegen knapper Parkplätze und hoher laufender Kosten",
                "Weil Carsharing nur unter der Woche erlaubt ist",
              ],
              correctIndex: 1,
              explanation:
                "The text mentions 'weil Parkplätze knapp und Versicherungen teuer sind'.",
            },
          ],
        },
        {
          slug: "teil3",
          title: "Teil 3 · Detailverständnis & Meinungstexte",
          subtitle: "Longer informational texts and nuanced multiple choice",
          taskTypes: ["Multiple Choice", "Inference"],
          durationMinutes: 20,
          questionCount: 2,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-lesen-t3-q1`,
              type: "mcq",
              passageTitle: "Erfahrungsbericht: Schichtarbeit und Freizeit",
              passage:
                "Seit Januar arbeite ich als Krankenpflegerin im wechselnden Früh- und Spätdienst. Auf den ersten Blick hat das durchaus angenehme Seiten: Vormittags sind die Supermärkte angenehm leer, und ich bekomme ohne monatelange Wartezeit problemlos Arzt- oder Behördentermine.\n\nDie Kehrseite zeigt sich allerdings am Abend. Fast alle meine Freundinnen und Freunde arbeiten klassisch von neun bis fünf. Wenn sie sich um 18:30 Uhr zum Sport oder Abendessen treffen, stecke ich oft mitten in meiner Spätschicht. Deshalb sehen wir uns unter der Woche kaum noch, obwohl ich abends nach Dienstende gar nicht mehr selbst koche, sondern nur schnell etwas Wärmes aufwärme.",
              question: "Warum sieht die Autorin ihre Freunde unter der Woche seltener?",
              options: [
                "Weil sie abends lange kochen muss",
                "Weil ihre Arbeitszeiten nicht zu denen ihrer Freunde passen",
                "Weil sie keinen Urlaub bekommt",
              ],
              correctIndex: 1,
              explanation:
                "She works shifts while her friends work 9-to-5; cooking is explicitly negated ('gar nicht mehr selbst koche').",
              trapNote: "Typical distractor: repeating 'kochen' from the text even though it's negated.",
            },
            {
              id: `${provider}-${level}-lesen-t3-q2`,
              type: "true_false",
              passageTitle: "Richtlinie für Praktikanten",
              passage:
                "Studierende, die ein Pflichtpraktikum von mindestens acht Wochen absolvieren, erhalten am Ende automatisch ein qualifiziertes Arbeitszeugnis. Bei kürzeren Orientierungspraktika wird lediglich eine Teilnahmebescheinigung ausgestellt.",
              question: "Wer drei Wochen schnuppert, bekommt ebenfalls ein ausführliches Arbeitszeugnis.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation:
                "Falsch: Shorter orientation internships only receive a 'Teilnahmebescheinigung'.",
            },
          ],
        },
        {
          slug: "teil4",
          title: `Teil 4 · ${band === "advanced" ? "Wissenschaft & Kommentar (B2–C1)" : "Meinungen & Leserbriefe"}`,
          subtitle: "Argument structure, stance detection, and subtle qualifiers",
          taskTypes: ["Argument Analysis", "Multiple Choice"],
          durationMinutes: 18,
          questionCount: 2,
          isFreePreview: true,
          objectiveQuestions: [
            advancedPassageQ,
            {
              id: `${provider}-${level}-lesen-t4-2`,
              type: "true_false",
              passageTitle: "Hinweis zur Weiterbildung",
              passage:
                "Mitarbeitende, die einen Sprachkurs außerhalb der regulären Arbeitszeit belegen, können eine Kostenerstattung von bis zu 75 Prozent beantragen, sofern ein schriftlicher Antrag vor Kursbeginn vorliegt.",
              question: "Man kann die Erstattung auch erst nach Abschluss des Kurses erstmalig beantragen.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation:
                "Falsch: A written application must be submitted BEFORE the course starts ('vor Kursbeginn').",
            },
          ],
        },
      ],
      faqs: [
        {
          q: `How should I pace ${provName} ${levelUpper} Lesen?`,
          a: "Read the questions before scanning the text, mark qualifiers like 'nicht', 'nur', or 'erst', and never leave any answer blank.",
        },
        {
          q: "Are all free samples and Teil exercises completely free?",
          a: "Yes! Every practice section, explanation, and AI coaching tool on Learn German with AI is 100% free.",
        },
      ],
    };
  }

  if (skill === "hoeren") {
    return {
      skill: "hoeren",
      label: "Hören",
      englishLabel: "Listening Comprehension",
      totalDurationMinutes: band === "basic" ? 20 : 40,
      summary: `${provName} ${levelUpper} Hören trains real-time comprehension of announcements, voicemails, everyday dialogues, and radio interviews with adjustable playback speed.`,
      hasFreeBeispiel: true,
      beispielAnchor,
      parts: [
        {
          slug: "teil1",
          title: "Teil 1 · Ansagen & Telefonnachrichten",
          subtitle: "Listen to announcements and identify key facts",
          taskTypes: ["Audio + True/False", "Multiple Choice"],
          durationMinutes: 10,
          questionCount: 3,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-hoeren-t1-q1`,
              type: "true_false",
              audioScript: [
                {
                  speaker: "Mitarbeiterin",
                  line: "Guten Tag, hier ist die Praxis Dr. Meier. Frau Schulz, Ihr Termin morgen um zehn Uhr muss leider verschoben werden. Könnten Sie um 15 Uhr 30 vorbeikommen? Bitte rufen Sie uns bis 17 Uhr kurz zurück.",
                },
              ],
              question: "Der Arzttermin morgen wurde komplett abgesagt und findet nächste Woche statt.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation:
                "Falsch: The appointment is moved to tomorrow at 15:30, not canceled for next week.",
            },
            {
              id: `${provider}-${level}-hoeren-t1-q2`,
              type: "mcq",
              audioScript: [
                {
                  speaker: "Bahndurchsage",
                  line: "Achtung am Gleis vier: Der Regionalexpress nach Hannover fährt heute wegen einer Bauweiche nicht von Gleis vier, sondern ausnahmsweise von Gleis sieben ab. Die Abfahrtszeit um zwölf Uhr zwölf bleibt gleich.",
                },
              ],
              question: "Was sollen die Fahrgäste nach Hannover tun?",
              options: [
                "Auf Gleis vier warten",
                "Zu Gleis sieben gehen",
                "Einen späteren Zug um 12:30 Uhr nehmen",
              ],
              correctIndex: 1,
              explanation:
                "The train departs from track 7 ('ausnahmsweise von Gleis sieben') at the usual time.",
            },
            {
              id: `${provider}-${level}-hoeren-t1-q3`,
              type: "mcq",
              audioScript: [
                {
                  speaker: "Jonas",
                  line: "Hey Mia, ich stehe gerade am Bahnhofskiosk. Soll ich dir eine Zeitung mitbringen? Und vergiss nicht, dein Ladegerät einzupacken – meins liegt noch bei meiner Schwester.",
                },
              ],
              question: "Woran erinnert Jonas Mia?",
              options: [
                "Sie soll ihr eigenes Ladegerät mitnehmen.",
                "Sie soll eine Zeitung am Kiosk kaufen.",
                "Sie soll seine Schwester anrufen.",
              ],
              correctIndex: 0,
              explanation:
                "Jonas reminds Mia: 'vergiss nicht, dein Ladegerät einzupacken'.",
            },
          ],
        },
        {
          slug: "teil2",
          title: "Teil 2 · Alltagsgespräche & Interviews",
          subtitle: "Longer dialogue with opinion and detail questions",
          taskTypes: ["Audio + MCQ", "Transcript Review"],
          durationMinutes: 15,
          questionCount: 2,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-hoeren-t2-q1`,
              type: "mcq",
              audioScript: [
                {
                  speaker: "Moderator",
                  line: "Frau Berger, Sie leiten ein Repair-Café in Leipzig. Wer kommt meistens zu Ihnen?",
                },
                {
                  speaker: "Frau Berger",
                  line: "Am Anfang dachten wir, es kämen vor allem Studierende mit wenig Geld. Tatsächlich kommen heute Menschen jeden Alters – viele wollen einfach nicht sofort alles wegwerfen, sondern gemeinsam lernen, wie man einen Toaster oder ein Fahrrad repariert.",
                },
              ],
              question: "Was überraschte Frau Berger an den Besucherinnen und Besuchern?",
              options: [
                "Dass nur Studierende vorbeikommen",
                "Dass alle Altersgruppen aus Nachhaltigkeits- und Lerninteresse kommen",
                "Dass niemand Fahrräder mitbringt",
              ],
              correctIndex: 1,
              explanation:
                "She expected mainly students, yet people of all ages come to avoid waste and learn repairs together.",
            },
            {
              id: `${provider}-${level}-hoeren-t2-q2`,
              type: "true_false",
              audioScript: [
                {
                  speaker: "Kundenservice",
                  line: "Ihr Paket liegt nicht bei Nachbarn, sondern kann ab morgen 10 Uhr in der Paketstation direkt am Südausgang des Bahnhofs abgeholt werden.",
                },
              ],
              question: "Der Empfänger muss das Paket bei seinen Nachbarn abholen.",
              options: ["Richtig", "Falsch"],
              correctIndex: 1,
              explanation: "Falsch: It is waiting at the Paketstation near the south station exit.",
            },
          ],
        },
        {
          slug: "teil3",
          title: "Teil 3 · Vorträge & Fachgespräche",
          subtitle: "Extended radio/lecture comprehension with distractors",
          taskTypes: ["Lecture Audio", "Inference"],
          durationMinutes: 15,
          questionCount: 1,
          isFreePreview: true,
          objectiveQuestions: [
            {
              id: `${provider}-${level}-hoeren-t3-q1`,
              type: "mcq",
              audioScript: [
                {
                  speaker: "Dr. Richter",
                  line: "Schlafmangel beeinträchtigt nicht nur die Konzentration am nächsten Tag, sondern hemmt auch die Festigung neuer Vokabeln im Langzeitgedächtnis. Wer abends dreißig Minuten lernt und ausreichend schläft, behält deutlich mehr als jemand, der bis zwei Uhr nachts paukt.",
                },
              ],
              question: "Was empfiehlt Dr. Richter für effektives Vokabellernen?",
              options: [
                "Bis tief in die Nacht möglichst viele Listen wiederholen",
                "Kürzer lernen und auf ausreichend Schlaf achten",
                "Vokabeln ausschließlich morgens vor dem Frühstück üben",
              ],
              correctIndex: 1,
              explanation: "Adequate sleep consolidates new vocabulary better than late-night cramming.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "How does the audio player work?",
          a: "It uses built-in German speech synthesis (`de-DE`) so every listening task works reliably at 0.75×, 1×, 1.25×, and 1.5× speeds.",
        },
      ],
    };
  }

  if (skill === "schreiben") {
    return {
      skill: "schreiben",
      label: "Schreiben",
      englishLabel: "Written Expression",
      totalDurationMinutes: band === "basic" ? 25 : 60,
      summary: `${provName} ${levelUpper} Schreiben evaluates structured emails, forum opinions, formal requests, and academic essays with instant Frau Weber AI rubric scoring.`,
      hasFreeBeispiel: true,
      beispielAnchor,
      parts: [
        {
          slug: "teil1",
          title: "Teil 1 · E-Mail / Persönliche Nachricht",
          subtitle: "Write a structured response covering all content bullets",
          taskTypes: ["Guided Email", "AI Rubric Evaluation"],
          durationMinutes: 25,
          questionCount: 1,
          isFreePreview: true,
          writingTask: {
            id: `${provider}-${level}-schreiben-t1`,
            title: "Einladung zur Wohnungsbesichtigung & Einweihungsfeier",
            scenario:
              "Sie sind vor zwei Wochen in eine neue Wohnung umgezogen und möchten Ihren Freund / Ihre Freundin Paul zu einem kleinen Abendessen am Samstag einladen.",
            bullets: [
              "Beschreiben Sie kurz Ihre neue Wohnung (Lage, Zimmer).",
              "Schlagen Sie eine Uhrzeit am Samstag vor und erklären Sie den Weg.",
              "Schreiben Sie, was Paul mitbringen oder nicht mitbringen soll.",
            ],
            targetWords: band === "basic" ? 40 : 85,
            register: "informal",
            modelAnswer:
              "Lieber Paul,\n\nich bin endlich gut in meiner neuen Wohnung angekommen! Sie hat zwei helle Zimmer, einen kleinen Balkon und liegt ganz ruhig in der Nähe vom Stadtpark.\n\nDeshalb möchte ich dich am Samstag um 19:00 Uhr herzlich zum Abendessen einladen. Vom Hauptbahnhof nimmst du einfach die Straßenbahn Linie 4 bis zur Haltestelle ‚Parkstraße‘, von dort sind es nur noch drei Minuten zu Fuß.\n\nDu brauchst kein Essen mitzubringen, weil ich schon eine große Lasagne vorbereite. Vielleicht könntest du nur gute Laune und ein Getränk mitbringen?\n\nIch freue mich sehr auf dich!\nViele Grüße\nLukas",
            whyItFits:
              "Covers all 3 bullet points smoothly, opens/closes in natural informal register ('Lieber Paul' / 'Viele Grüße'), and uses causal connectors ('Deshalb', 'weil').",
            typicalTrap:
              "Forgetting to mention how to get there ('Weg erklären') or mixing 'Sie' and 'du' in the same email.",
          },
        },
        {
          slug: "teil2",
          title: "Teil 2 · Formelle Anfrage / Beschwerde",
          subtitle: "Formal workplace or customer service message",
          taskTypes: ["Formal Letter", "AI Evaluation"],
          durationMinutes: 30,
          questionCount: 1,
          isFreePreview: true,
          writingTask: {
            id: `${provider}-${level}-schreiben-t2`,
            title: "Terminverschiebung bei der Sprachschule",
            scenario:
              "Sie besuchen einen Deutschkurs am Abend, aber nächste Woche haben Sie einen wichtigen beruflichen Termin und können am Dienstag nicht teilnehmen.",
            bullets: [
              "Erklären Sie höflich, warum Sie am Dienstag fehlen.",
              "Bitten Sie um die Kursmaterialien und Hausaufgaben.",
              "Fragen Sie nach einem möglichen Ersatztermin.",
            ],
            targetWords: band === "basic" ? 45 : 95,
            register: "formal",
            modelAnswer:
              "Sehr geehrte Frau Keller,\n\nich schreibe Ihnen, weil ich am kommenden Dienstag leider nicht am Abendkurs teilnehmen kann. An diesem Tag habe ich einen wichtigen Termin bei einem Kunden außerhalb der Stadt.\n\nKönnten Sie mir bitte die Arbeitsblätter und die Hausaufgaben per E-Mail schicken? Außerdem wollte ich fragen, ob ich den verpassten Unterricht vielleicht am Donnerstag in der Parallelklasse nachholen darf.\n\nVielen Dank im Voraus für Ihre Unterstützung!\nMit freundlichen Grüßen\nNadia Mansour",
            whyItFits:
              "Maintains consistent formal 'Sie' register, clearly explains the absence, and makes two polite requests with Konjunktiv II ('Könnten Sie...').",
            typicalTrap:
              "Using 'Hallo' or 'Viele Grüße' in a formal letter to an instructor or company.",
          },
        },
        {
          slug: "teil3",
          title: "Teil 3 · Forumsbeitrag / Stellungnahme",
          subtitle: "Express a reasoned opinion on an everyday or academic topic",
          taskTypes: ["Opinion Essay", "Connectors & Argumentation"],
          durationMinutes: 35,
          questionCount: 1,
          isFreePreview: true,
          writingTask: {
            id: `${provider}-${level}-schreiben-t3`,
            title: "Meinungsaustausch: Autofreie Innenstädte",
            scenario:
              "In einem Online-Forum wird diskutiert, ob Autos aus Innenstädten verbannt werden sollten. Verfassen Sie einen sachlichen Beitrag.",
            bullets: [
              "Nennen Sie Ihre eigene Meinung zum Thema.",
              "Begründen Sie Ihre Ansicht mit mindestens zwei Argumenten.",
              "Nennen Sie eine Alternative oder Voraussetzung für die Umsetzung.",
            ],
            targetWords: band === "advanced" ? 160 : 90,
            register: "semi-formal",
            modelAnswer:
              "Hallo zusammen,\n\nich habe eure Beiträge mit großem Interesse gelesen und möchte auch meine Sichtweise teilen. Meiner Meinung nach sind autofreie Innenstädte ein wichtiger Schritt für lebenswertere Städte.\n\nEinerseits sinken dadurch Lärm und Luftverschmutzung deutlich, sodass Familien und ältere Menschen sich sicherer bewegen können. Andererseits funktioniert eine solche Regelung nur, wenn gleichzeitig der öffentliche Nahverkehr ausgebaut wird und verlässliche Park-and-Ride-Angebote am Stadtrand entstehen.\n\nZusammenfassend befürworte ich weniger Autoverkehr im Zentrum, sofern gute Alternativen für Pendler bereitstehen.\nBeste Grüße\nDaniel",
            whyItFits:
              "Uses balanced connectors ('Einerseits... Andererseits...', 'sodass', 'sofern') and covers opinion, two arguments, and practical condition.",
            typicalTrap:
              "Listing opinions without supporting reasons or forgetting to suggest a practical alternative.",
          },
        },
      ],
      faqs: [
        {
          q: "How does Frau Weber evaluate my writing?",
          a: "Click 'Evaluate with Frau Weber' below your text box to get instant scoring across Task Completion, Coherence, Grammar, and Vocabulary.",
        },
      ],
    };
  }

  return {
    skill: "sprechen",
    label: "Sprechen",
    englishLabel: "Oral Communication",
    totalDurationMinutes: 15,
    summary: `${provName} ${levelUpper} Sprechen assesses spontaneous interaction, planning a shared activity, presenting a topic, and responding to partner questions.`,
    hasFreeBeispiel: true,
    beispielAnchor,
    parts: [
      {
        slug: "teil1",
        title: "Teil 1 · Gemeinsam etwas planen",
        subtitle: "Interactive partner planning dialogue with prompt bullets",
        taskTypes: ["Partner Planning", "Redemittel", "Live AI Roleplay"],
        durationMinutes: 6,
        questionCount: 1,
        isFreePreview: true,
        speakingTask: {
          id: `${provider}-${level}-sprechen-t1`,
          title: "Ein gemeinsames Wochenende im Sommer planen",
          scenario:
            "Sie und Ihre Gesprächspartnerin möchten am kommenden Wochenende zusammen einen Tagesausflug machen. Planen Sie gemeinsam alle Details.",
          prompts: [
            "Wohin fahren? (See, Berge oder Nachbarstadt)",
            "Wann und wie fahren? (Zug, Fahrrad oder Auto)",
            "Was mitnehmen? (Essen, Getränke, Kleidung)",
            "Was machen bei schlechtem Wetter?",
          ],
          redemittel: [
            "Was hältst du davon, wenn wir…?",
            "Wann passt es dir am besten?",
            "Ich schlage vor, dass wir den Zug um 9 Uhr nehmen.",
            "Falls es regnet, könnten wir stattdessen…",
          ],
          sampleDialogue: [
            {
              speaker: "A",
              line: "Hallo! Hast du Lust, am Samstag einen Tagesausflug an den See zu machen?",
            },
            {
              speaker: "B",
              line: "Oh ja, super Idee! Sollen wir morgens um neun Uhr mit dem Regionalzug fahren?",
            },
            {
              speaker: "A",
              line: "Gern, dann brauchen wir keinen Parkplatz suchen. Ich bringe belegte Brötchen und Obst mit. Was meinst du?",
            },
            {
              speaker: "B",
              line: "Perfekt! Dann kümmere ich mich um Wasser und eine Picknickdecke. Und falls es regnet, gehen wir einfach ins Museum.",
            },
          ],
          whyItWorks:
            "Both speakers react directly to each other's suggestions, divide responsibilities clearly, and cover the fallback plan naturally.",
          typicalTrap:
            "Reading your bullet points as a monologue without asking your partner 'Was meinst du?' or reacting to their answer.",
        },
      },
      {
        slug: "teil2",
        title: "Teil 2 · Thema präsentieren & diskutieren",
        subtitle: "Short structured presentation + follow-up questions",
        taskTypes: ["Presentation", "Pro & Contra"],
        durationMinutes: 8,
        questionCount: 1,
        isFreePreview: true,
        speakingTask: {
          id: `${provider}-${level}-sprechen-t2`,
          title: "Sollten Geschäfte auch sonntags geöffnet sein?",
          scenario:
            "Präsentieren Sie kurz Vor- und Nachteile von Sonntagsöffnungszeiten und nennen Sie Ihre eigene Meinung.",
          prompts: [
            "Eigene Erfahrung im Heimatland / Alltag",
            "Vorteile für Berufstätige",
            "Nachteile für Verkaufspersonal und Familien",
            "Persönliches Fazit",
          ],
          redemittel: [
            "Mein Thema heute lautet…",
            "Ein wichtiger Vorteil ist, dass…",
            "Andererseits darf man nicht vergessen, dass…",
            "Zusammenfassend bin ich der Ansicht, dass…",
          ],
          sampleDialogue: [
            {
              speaker: "A",
              line: "Ich möchte heute über das Thema Sonntagsöffnung sprechen. In meinem Heimatland sind Supermärkte auch am Sonntag geöffnet.",
            },
            {
              speaker: "B",
              line: "Und wie siehst du die Situation hier in Deutschland?",
            },
            {
              speaker: "A",
              line: "Einerseits wäre es für Berufstätige praktisch. Andererseits finde ich einen gemeinsamen Ruhetag für Familien sehr wertvoll.",
            },
          ],
          whyItWorks:
            "Follows a clear 4-step arc (Intro → Experience → Pro/Con → Conclusion) in natural, connected German.",
          typicalTrap:
            "Skipping personal examples or finishing in 20 seconds without giving reasons.",
        },
      },
      {
        slug: "teil3",
        title: "Teil 3 · Rückfragen & Spontane Reaktion",
        subtitle: "Handle follow-up questions and politely agree or disagree",
        taskTypes: ["Follow-Up Q&A", "Debate Redemittel"],
        durationMinutes: 5,
        questionCount: 1,
        isFreePreview: true,
        speakingTask: {
          id: `${provider}-${level}-sprechen-t3`,
          title: "Nachfragen souverän beantworten",
          scenario:
            "Ihre Partnerin fragt kritisch nach, ob digitale Lernmaterialien gedruckte Bücher vollständig ersetzen sollten.",
          prompts: [
            "Kurz auf die Rückfrage eingehen",
            "Ein konkretes Beispiel aus dem eigenen Lernen geben",
            "Höflich einen Kompromiss formulieren",
          ],
          redemittel: [
            "Das ist ein interessanter Gedanke, allerdings…",
            "Aus eigener Erfahrung kann ich sagen, dass…",
            "Am besten kombiniert man beide Möglichkeiten.",
          ],
          sampleDialogue: [
            {
              speaker: "B",
              line: "Braucht man im digitalen Zeitalter überhaupt noch gedruckte Lehrbücher?",
            },
            {
              speaker: "A",
              line: "Teilweise schon! Digitale Übungen geben sofortiges Feedback, aber bei längeren Texten lese ich persönlich konzentrierter auf Papier.",
            },
          ],
          whyItWorks:
            "Acknowledges the partner's point ('Teilweise schon!') before presenting a balanced personal comparison.",
          typicalTrap:
            "Answering only 'Ja' or 'Nein' without giving an explanation.",
        },
      },
    ],
    faqs: [
      {
        q: "Can I practice this speaking task live with voice?",
        a: "Yes! Click 'Practice Live with Frau Weber' inside any speaking task to launch the interactive voice & transcript studio for free.",
      },
    ],
  };
}

export function getSkillStats(
  provider: ProviderSlug,
  level: string,
  skill: SkillSlug
) {
  const section = getSkillSection(provider, level, skill);
  const parts = section.parts.length;
  const items = section.parts.reduce((sum, p) => sum + p.questionCount, 0);
  return { parts, items };
}

export function getLevelInteractiveItemCount(
  provider: ProviderSlug,
  level: string
) {
  return (["lesen", "hoeren", "schreiben", "sprechen"] as SkillSlug[]).reduce(
    (sum, sk) => sum + getSkillStats(provider, level, sk).items,
    0
  );
}
