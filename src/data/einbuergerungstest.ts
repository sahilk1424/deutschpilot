export type CivicCategory =
  | "Politik in der Demokratie"
  | "Geschichte und Verantwortung"
  | "Mensch und Gesellschaft"
  | "Bundesland";

export interface CivicQuestion {
  id: string;
  category: CivicCategory;
  stateSlug?: string;
  question: string;
  englishHint: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const GERMAN_STATES = [
  { slug: "berlin", name: "Berlin", capital: "Berlin" },
  { slug: "bayern", name: "Bayern (Bavaria)", capital: "München" },
  { slug: "baden-wuerttemberg", name: "Baden-Württemberg", capital: "Stuttgart" },
  { slug: "brandenburg", name: "Brandenburg", capital: "Potsdam" },
  { slug: "bremen", name: "Bremen", capital: "Bremen" },
  { slug: "hamburg", name: "Hamburg", capital: "Hamburg" },
  { slug: "hessen", name: "Hessen", capital: "Wiesbaden" },
  { slug: "mecklenburg-vorpommern", name: "Mecklenburg-Vorpommern", capital: "Schwerin" },
  { slug: "niedersachsen", name: "Niedersachsen", capital: "Hannover" },
  { slug: "nordrhein-westfalen", name: "Nordrhein-Westfalen", capital: "Düsseldorf" },
  { slug: "rheinland-pfalz", name: "Rheinland-Pfalz", capital: "Mainz" },
  { slug: "saarland", name: "Saarland", capital: "Saarbrücken" },
  { slug: "sachsen", name: "Sachsen", capital: "Dresden" },
  { slug: "sachsen-anhalt", name: "Sachsen-Anhalt", capital: "Magdeburg" },
  { slug: "schleswig-holstein", name: "Schleswig-Holstein", capital: "Kiel" },
  { slug: "thueringen", name: "Thüringen", capital: "Erfurt" },
] as const;

export const GENERAL_CIVIC_QUESTIONS: CivicQuestion[] = [
  {
    id: "lid-1",
    category: "Politik in der Demokratie",
    question: "In Deutschland dürfen Menschen offen ihre Meinung gegen die Regierung sagen, weil …",
    englishHint: "People in Germany may openly criticize the government because of...",
    options: [
      "Religionsfreiheit gilt.",
      "Meinungsfreiheit gilt.",
      "Steuerpflicht gilt.",
      "Versammlungszwang gilt.",
    ],
    correctIndex: 1,
    explanation: "Artikel 5 des Grundgesetzes schützt die Meinungsfreiheit.",
  },
  {
    id: "lid-2",
    category: "Politik in der Demokratie",
    question: "Wie heißt die deutsche Verfassung?",
    englishHint: "What is Germany's constitution called?",
    options: ["Volksgesetz", "Grundgesetz", "Bundesordnung", "Staatsvertrag"],
    correctIndex: 1,
    explanation: "Das Grundgesetz (seit 1949) bildet die Verfassung der Bundesrepublik Deutschland.",
  },
  {
    id: "lid-3",
    category: "Politik in der Demokratie",
    question: "Welches Recht gehört zu den Grundrechten in Deutschland?",
    englishHint: "Which right is a constitutional basic right in Germany?",
    options: ["Waffenbesitz", "Pressefreiheit", "Faustrecht", "Zensur"],
    correctIndex: 1,
    explanation: "Pressefreiheit und Meinungsfreiheit zählen zu den Grundrechten im Grundgesetz.",
  },
  {
    id: "lid-4",
    category: "Politik in der Demokratie",
    question: "Wie viele Bundesländer hat die Bundesrepublik Deutschland?",
    englishHint: "How many federal states does Germany have?",
    options: ["14", "15", "16", "17"],
    correctIndex: 2,
    explanation: "Deutschland besteht aus 16 Bundesländern, darunter drei Stadtstaaten (Berlin, Hamburg, Bremen).",
  },
  {
    id: "lid-5",
    category: "Politik in der Demokratie",
    question: "Wer wählt in Deutschland den Bundeskanzler / die Bundeskanzlerin?",
    englishHint: "Who elects the Federal Chancellor in Germany?",
    options: [
      "Der Bundesrat",
      "Der Deutsche Bundestag",
      "Das Bundesverfassungsgericht",
      "Alle Bürgermeister direkt",
    ],
    correctIndex: 1,
    explanation: "Der Deutsche Bundestag wählt die Bundeskanzlerin oder den Bundeskanzler auf Vorschlag des Bundespräsidenten.",
  },
  {
    id: "lid-6",
    category: "Politik in der Demokratie",
    question: "Welche Farben hat die deutsche Bundesflagge?",
    englishHint: "What are the colors of the German national flag?",
    options: [
      "Schwarz-Rot-Gold",
      "Schwarz-Weiß-Rot",
      "Rot-Weiß-Gold",
      "Blau-Weiß-Schwarz",
    ],
    correctIndex: 0,
    explanation: "Die deutsche Flagge zeigt die waagerechten Streifen Schwarz-Rot-Gold.",
  },
  {
    id: "lid-7",
    category: "Politik in der Demokratie",
    question: "Was bedeutet ‚Gewaltenteilung‘ in einem Rechtsstaat?",
    englishHint: "What does separation of powers mean?",
    options: [
      "Alle Macht liegt beim Staatsoberhaupt.",
      "Gesetzgebung, Regierung und Gerichte kontrollieren sich gegenseitig.",
      "Nur die Polizei darf Gesetze ändern.",
      "Bürger dürfen keine Gerichte anrufen.",
    ],
    correctIndex: 1,
    explanation: "Legislative, Exekutive und Judikative sind getrennt und kontrollieren einander.",
  },
  {
    id: "lid-8",
    category: "Politik in der Demokratie",
    question: "Ab welchem Alter darf man in Deutschland bei der Bundestagswahl wählen?",
    englishHint: "At what age can citizens vote in German federal elections?",
    options: ["16 Jahre", "18 Jahre", "21 Jahre", "25 Jahre"],
    correctIndex: 1,
    explanation: "Bei Bundestagswahlen liegt das aktive Wahlalter bei 18 Jahren.",
  },
  {
    id: "lid-9",
    category: "Politik in der Demokratie",
    question: "Welches Organ ist für die Prüfung verfassungsrechtlicher Fragen zuständig?",
    englishHint: "Which body reviews constitutional questions?",
    options: [
      "Bundeskriminalamt",
      "Bundesverfassungsgericht",
      "Bundesrechnungshof",
      "Arbeitsgericht",
    ],
    correctIndex: 1,
    explanation: "Das Bundesverfassungsgericht in Karlsruhe wacht über die Einhaltung des Grundgesetzes.",
  },
  {
    id: "lid-10",
    category: "Politik in der Demokratie",
    question: "Wahlen in Deutschland sind allgemein, unmittelbar, frei, gleich und …",
    englishHint: "Elections in Germany are general, direct, free, equal, and...",
    options: ["öffentlich", "geheim", "freiwillig kostenpflichtig", "mündlich"],
    correctIndex: 1,
    explanation: "Jede Person wählt geheim in der Wahlkabine ohne äußeren Druck.",
  },
  {
    id: "lid-11",
    category: "Geschichte und Verantwortung",
    question: "Wann wurde die Bundesrepublik Deutschland gegründet?",
    englishHint: "When was the Federal Republic of Germany founded?",
    options: ["1933", "1945", "1949", "1989"],
    correctIndex: 2,
    explanation: "Mit der Verkündung des Grundgesetzes am 23. Mai 1949 wurde die Bundesrepublik gegründet.",
  },
  {
    id: "lid-12",
    category: "Geschichte und Verantwortung",
    question: "Wann fiel die Berliner Mauer?",
    englishHint: "When did the Berlin Wall fall?",
    options: ["1961", "1975", "1989", "1995"],
    correctIndex: 2,
    explanation: "Am 9. November 1989 öffneten sich die Grenzübergänge der Berliner Mauer.",
  },
  {
    id: "lid-13",
    category: "Geschichte und Verantwortung",
    question: "An welchem Tag feiert Deutschland den ‚Tag der Deutschen Einheit‘?",
    englishHint: "On which date is German Unity Day celebrated?",
    options: ["1. Mai", "17. Juni", "3. Oktober", "9. November"],
    correctIndex: 2,
    explanation: "Seit dem 3. Oktober 1990 ist Deutschland wiedervereinigt.",
  },
  {
    id: "lid-14",
    category: "Geschichte und Verantwortung",
    question: "Wie hieß der erste Bundeskanzler der Bundesrepublik Deutschland?",
    englishHint: "Who was the first Federal Chancellor of West Germany?",
    options: [
      "Willy Brandt",
      "Konrad Adenauer",
      "Helmut Schmidt",
      "Ludwig Erhard",
    ],
    correctIndex: 1,
    explanation: "Konrad Adenauer amtierte von 1949 bis 1963 als erster Bundeskanzler.",
  },
  {
    id: "lid-15",
    category: "Geschichte und Verantwortung",
    question: "Welcher Politiker war für seine Ostpolitik und den Kniefall in Warschau 1970 bekannt?",
    englishHint: "Which Chancellor is famous for Ostpolitik and the 1970 Warsaw Genuflection?",
    options: [
      "Helmut Kohl",
      "Willy Brandt",
      "Gerhard Schröder",
      "Walter Scheel",
    ],
    correctIndex: 1,
    explanation: "Willy Brandt erhielt 1971 den Friedensnobelpreis für seine Entspannungs- und Ostpolitik.",
  },
  {
    id: "lid-16",
    category: "Geschichte und Verantwortung",
    question: "Was ereignete sich am 20. Juli 1944 in Deutschland?",
    englishHint: "What happened on July 20, 1944?",
    options: [
      "Die Einführung der D-Mark",
      "Ein Attentatsversuch des militärischen Widerstands gegen Hitler",
      "Die Gründung der Europäischen Union",
      "Der Bau des Reichstagsgebäudes",
    ],
    correctIndex: 1,
    explanation: "Graf von Stauffenberg und Mitstreiter verübten am 20. Juli 1944 ein Attentat gegen das NS-Regime.",
  },
  {
    id: "lid-17",
    category: "Geschichte und Verantwortung",
    question: "In welchem Jahr trat der Vertrag zur Gründung der Bundesrepublik als Gründungsmitglied der EGKS in Kraft (Beginn der europäischen Integration)?",
    englishHint: "When did Germany join the European Coal and Steel Community (early EU)?",
    options: ["1951/1952", "1972", "1991", "2002"],
    correctIndex: 0,
    explanation: "1951 unterzeichnete Deutschland den Pariser Vertrag zur Montanunion (in Kraft 1952).",
  },
  {
    id: "lid-18",
    category: "Geschichte und Verantwortung",
    question: "Warum waren die Nürnberger Prozesse (1945–1949) historisch bedeutsam?",
    englishHint: "Why were the Nuremberg Trials historically significant?",
    options: [
      "Dort wurde der Euro beschlossen.",
      "NS-Hauptkriegsverbrecher wurden für Verbrechen gegen die Menschlichkeit verurteilt.",
      "Berlin wurde zur Hauptstadt erklärt.",
      "Die erste Bundestagswahl fand dort statt.",
    ],
    correctIndex: 1,
    explanation: "Die Nürnberger Prozesse legten wichtige Grundlagen für das moderne Völkerstrafrecht.",
  },
  {
    id: "lid-19",
    category: "Mensch und Gesellschaft",
    question: "Welche Schulform bereitet in Deutschland klassisch auf das Abitur und ein Studium vor?",
    englishHint: "Which secondary school track leads directly to the Abitur?",
    options: ["Grundschule", "Gymnasium", "Kita", "Berufsschule ohne Oberstufe"],
    correctIndex: 1,
    explanation: "Das Gymnasium schließt in der Regel mit der allgemeinen Hochschulreife (Abitur) ab.",
  },
  {
    id: "lid-20",
    category: "Mensch und Gesellschaft",
    question: "Was bedeutet Religionsfreiheit in Deutschland?",
    englishHint: "What does freedom of religion mean in Germany?",
    options: [
      "Jeder muss einer Kirche angehören.",
      "Jeder darf seinen Glauben frei wählen oder keine Religion haben.",
      "Feiertage dürfen nicht gefeiert werden.",
      "Der Staat bestimmt die Predigten.",
    ],
    correctIndex: 1,
    explanation: "Artikel 4 GG garantiert Glaubens-, Gewissens- und Bekenntnisfreiheit.",
  },
  {
    id: "lid-21",
    category: "Mensch und Gesellschaft",
    question: "Ab welchem Lebensjahr sind Personen in Deutschland in der Regel voll geschäftsfähig und volljährig?",
    englishHint: "At what age do people reach full legal adulthood in Germany?",
    options: ["14", "16", "18", "21"],
    correctIndex: 2,
    explanation: "Die Volljährigkeit tritt in Deutschland mit dem 18. Geburtstag ein.",
  },
  {
    id: "lid-22",
    category: "Mensch und Gesellschaft",
    question: "Wer trägt in Deutschland die Verantwortung für die Erziehung der Kinder in erster Linie?",
    englishHint: "Who has primary responsibility for raising children?",
    options: [
      "Die Nachbarschaft",
      "Die Eltern",
      "Das Finanzamt",
      "Die Vereine",
    ],
    correctIndex: 1,
    explanation: "Nach Artikel 6 GG sind Pflege und Erziehung der Kinder das natürliche Recht und die Pflicht der Eltern.",
  },
  {
    id: "lid-23",
    category: "Mensch und Gesellschaft",
    question: "Was ist eine duale Ausbildung in Deutschland?",
    englishHint: "What is dual vocational training (Ausbildung)?",
    options: [
      "Man lernt gleichzeitig im Ausbildungsbetrieb und in der Berufsschule.",
      "Man studiert zwei Fächer gleichzeitig online.",
      "Man arbeitet ausschließlich im Ausland.",
      "Man besucht nur Abendschulen ohne Praxis.",
    ],
    correctIndex: 0,
    explanation: "Die duale Ausbildung verbindet praktische Arbeit im Betrieb mit theoretischem Unterricht an der Berufsschule.",
  },
  {
    id: "lid-24",
    category: "Mensch und Gesellschaft",
    question: "Welche Versicherung ist in Deutschland für alle Einwohnerinnen und Einwohner gesetzlich vorgeschrieben?",
    englishHint: "Which insurance is mandatory for residents in Germany?",
    options: [
      "Reiserücktrittsversicherung",
      "Krankenversicherung",
      "Hausratversicherung",
      "Tierhalterversicherung",
    ],
    correctIndex: 1,
    explanation: "In Deutschland besteht eine allgemeine Krankenversicherungspflicht.",
  },
  {
    id: "lid-25",
    category: "Mensch und Gesellschaft",
    question: "Wie heißt die deutsche Sozialversicherung für den Fall von Arbeitslosigkeit?",
    englishHint: "Which social insurance covers unemployment?",
    options: [
      "Rentenversicherung",
      "Arbeitslosenversicherung",
      "Unfallversicherung",
      "Pflegeversicherung",
    ],
    correctIndex: 1,
    explanation: "Die Arbeitslosenversicherung unterstützt Beitragszahlende bei Jobverlust (z. B. Arbeitslosengeld I).",
  },
  {
    id: "lid-26",
    category: "Politik in der Demokratie",
    question: "Wie heißt das Parlament der Europäischen Union, das alle fünf Jahre direkt gewählt wird?",
    englishHint: "What is the directly elected parliament of the EU called?",
    options: [
      "Europarat",
      "Europäisches Parlament",
      "Bundesversammlung",
      "Ministerrat",
    ],
    correctIndex: 1,
    explanation: "Bürgerinnen und Bürger der EU wählen alle fünf Jahre das Europäische Parlament.",
  },
  {
    id: "lid-27",
    category: "Politik in der Demokratie",
    question: "Was versteht man unter der ‚Fünf-Prozent-Hürde‘ bei Bundestagswahlen?",
    englishHint: "What is the 5% threshold in German federal elections?",
    options: [
      "Nur 5 % der Bürger dürfen wählen.",
      "Eine Partei braucht grundsätzlich mindestens 5 % der Zweitstimmen für den Einzug über die Landesliste.",
      "Steuern steigen alle fünf Jahre um 5 %.",
      "Abgeordnete arbeiten 5 % im Ausland.",
    ],
    correctIndex: 1,
    explanation: "Die 5-%-Sperrklausel soll eine zu starke Zersplitterung des Parlaments verhindern.",
  },
  {
    id: "lid-28",
    category: "Geschichte und Verantwortung",
    question: "Wann wurde der Euro als Bargeld in Deutschland eingeführt?",
    englishHint: "When was Euro cash introduced in Germany?",
    options: ["1990", "1999", "2002", "2008"],
    correctIndex: 2,
    explanation: "Zum 1. Januar 2002 lösten Euro-Banknoten und -Münzen die D-Mark als Bargeld ab.",
  },
  {
    id: "lid-29",
    category: "Mensch und Gesellschaft",
    question: "Was bedeutet ‚Gleichberechtigung von Frauen und Männern‘ nach Artikel 3 GG?",
    englishHint: "What does gender equality under Article 3 mean?",
    options: [
      "Frauen dürfen nicht in Vollzeit arbeiten.",
      "Männer und Frauen haben vor dem Gesetz dieselben Rechte und Pflichten.",
      "Nur Männer dürfen wählen.",
      "Elternzeit gilt nur für Mütter.",
    ],
    correctIndex: 1,
    explanation: "Artikel 3 Absatz 2 GG stellt Männer und Frauen rechtlich gleich.",
  },
  {
    id: "lid-30",
    category: "Politik in der Demokratie",
    question: "Wer ist das Staatsoberhaupt der Bundesrepublik Deutschland?",
    englishHint: "Who is the head of state of Germany?",
    options: [
      "Der Bundespräsident / die Bundespräsidentin",
      "Der Bundestagspräsident",
      "Der Oberbürgermeister von Berlin",
      "Der Bundesbankpräsident",
    ],
    correctIndex: 0,
    explanation: "Der Bundespräsident bzw. die Bundespräsidentin repräsentiert die Bundesrepublik als Staatsoberhaupt.",
  },
];

export function getStateQuestions(stateSlug: string): CivicQuestion[] {
  const state =
    GERMAN_STATES.find((s) => s.slug === stateSlug) ?? GERMAN_STATES[0];
  const otherCapitals = GERMAN_STATES.filter((s) => s.slug !== state.slug)
    .slice(0, 3)
    .map((s) => s.capital);

  return [
    {
      id: `state-${state.slug}-1`,
      category: "Bundesland",
      stateSlug: state.slug,
      question: `Wie heißt die Landeshauptstadt von ${state.name}?`,
      englishHint: `What is the state capital of ${state.name}?`,
      options: [
        state.capital,
        otherCapitals[0] ?? "Frankfurt",
        otherCapitals[1] ?? "Köln",
        otherCapitals[2] ?? "Leipzig",
      ],
      correctIndex: 0,
      explanation: `Die Landeshauptstadt (bzw. Stadtstaat) von ${state.name} ist ${state.capital}.`,
    },
    {
      id: `state-${state.slug}-2`,
      category: "Bundesland",
      stateSlug: state.slug,
      question: `Wer leitet die Regierung im Bundesland ${state.name}?`,
      englishHint: `Who heads the state government in ${state.name}?`,
      options: [
        "Der Bundespräsident",
        state.slug === "berlin"
          ? "Der Regierende Bürgermeister / die Regierende Bürgermeisterin"
          : state.slug === "hamburg" || state.slug === "bremen"
          ? "Der Erste Bürgermeister / Präsident des Senats"
          : "Der Ministerpräsident / die Ministerpräsidentin",
        "Der Bundeskanzler",
        "Der Landrat",
      ],
      correctIndex: 1,
      explanation: `Jedes Bundesland wählt sein eigenes Landesparlament und eine eigene Landesregierung.`,
    },
    {
      id: `state-${state.slug}-3`,
      category: "Bundesland",
      stateSlug: state.slug,
      question: `Welches Bundesland vertritt der Landtag bzw. Senat in ${state.capital}?`,
      englishHint: `Which state does the parliament/senate in ${state.capital} represent?`,
      options: [
        state.name,
        "Schleswig-Holstein",
        "Saarland",
        "Mecklenburg-Vorpommern",
      ].map((x, idx, arr) =>
        idx > 0 && x === state.name ? "Nordrhein-Westfalen" : arr[idx]
      ) as [string, string, string, string],
      correctIndex: 0,
      explanation: `In ${state.capital} tagt das Landesparlament von ${state.name}.`,
    },
  ];
}
