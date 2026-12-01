export interface GrammarExercise {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarLesson {
  slug: string;
  title: string;
  level: "A1" | "A2" | "B1" | "B2";
  summary: string;
  rules: {
    heading: string;
    body: string;
    examples: { de: string; en: string }[];
  }[];
  exercises: GrammarExercise[];
}

export interface GrammarCollection {
  slug: string;
  title: string;
  levelRange: string;
  isFree: boolean;
  lessonCount: number;
  exerciseCount: number;
  description: string;
  lessons: GrammarLesson[];
}

export const GRAMMAR_COLLECTIONS: GrammarCollection[] = [
  {
    slug: "nouns-and-articles",
    title: "Nouns & Articles",
    levelRange: "A1–B1",
    isFree: true,
    lessonCount: 6,
    exerciseCount: 150,
    description:
      "Master der/die/das gender patterns, plural endings, definite/indefinite articles, and case shifts.",
    lessons: [
      {
        slug: "definite-articles-nominative",
        title: "Definite Articles (der, die, das) & Gender Signals",
        level: "A1",
        summary: "Reliable noun endings that predict masculine, feminine, and neuter gender.",
        rules: [
          {
            heading: "1. High-Probability Endings",
            body: "Endings give strong clues: -ung, -heit, -keit, -schaft, -tion are feminine (die); -chen, -lein, -ment, -um are neuter (das); days, months, seasons, and -er (for people/tools) are masculine (der).",
            examples: [
              { de: "die Wohnung, die Gesundheit", en: "the apartment, the health (-ung / -heit → die)" },
              { de: "das Mädchen, das Zentrum", en: "the girl, the center (-chen / -um → das)" },
              { de: "der Montag, der Lehrer", en: "Monday, the teacher (days / -er → der)" },
            ],
          },
        ],
        exercises: [
          { id: "na-1", prompt: "___ Wohnung liegt sehr zentral.", options: ["Der", "Die", "Das", "Den"], correctIndex: 1, explanation: "Nouns ending in -ung are always feminine: die Wohnung." },
          { id: "na-2", prompt: "Ich fahre jeden Tag mit ___ Bus zur Arbeit.", options: ["der", "den", "dem", "das"], correctIndex: 2, explanation: "'mit' always requires Dative; masculine 'der Bus' becomes 'dem Bus'." },
          { id: "na-3", prompt: "___ Museum öffnet um zehn Uhr.", options: ["Der", "Die", "Das", "Dem"], correctIndex: 2, explanation: "Nouns ending in -um are neuter: das Museum." },
          { id: "na-4", prompt: "Brauchst du heute ___ Regenschirm?", options: ["ein", "einen", "eine", "einem"], correctIndex: 1, explanation: "'brauchen' takes Accusative; masculine 'der Regenschirm' becomes 'einen Regenschirm'." },
        ],
      },
      {
        slug: "plural-forms-and-negation",
        title: "Plural Endings & Negation with kein-",
        level: "A1",
        summary: "When to use nicht vs. kein- and how common nouns form plurals.",
        rules: [
          {
            heading: "1. kein vs. nicht",
            body: "Use kein/keine to negate nouns with an indefinite article (ein/eine) or no article at all. Use nicht to negate verbs, adjectives, adverbs, and definite nouns.",
            examples: [
              { de: "Ich habe keine Zeit.", en: "I have no time." },
              { de: "Ich komme heute nicht.", en: "I am not coming today." },
            ],
          },
        ],
        exercises: [
          { id: "np-1", prompt: "Tut mir leid, ich habe heute ___ Bargeld dabei.", options: ["nicht", "kein", "keine", "keinen"], correctIndex: 1, explanation: "'das Bargeld' is neuter singular → 'kein Bargeld'." },
          { id: "np-2", prompt: "Wir wohnen ___ weit vom Bahnhof entfernt.", options: ["kein", "keine", "nicht", "nichts"], correctIndex: 2, explanation: "Negating the adverb/adjective 'weit' uses 'nicht'." },
          { id: "np-3", prompt: "In dieser Straße gibt es ___ Parkplätze.", options: ["nicht", "kein", "keine", "keinen"], correctIndex: 2, explanation: "Plural 'Parkplätze' negates with 'keine'." },
        ],
      },
    ],
  },
  {
    slug: "verbs",
    title: "Verbs & Tenses",
    levelRange: "A1–B2",
    isFree: true,
    lessonCount: 8,
    exerciseCount: 200,
    description: "Present, Perfekt (haben vs. sein), Präteritum, modal verbs, and separable prefixes.",
    lessons: [
      {
        slug: "perfekt-haben-vs-sein",
        title: "Perfekt: When to Choose haben vs. sein",
        level: "A2",
        summary: "Movement, state changes, and irregular participles.",
        rules: [
          {
            heading: "1. The Movement & State-Change Rule",
            body: "Most German verbs form the Perfekt with haben. Verbs indicating movement from A to B (fahren, gehen, fliegen) or a change of state (aufwachen, einschlafen) plus sein/bleiben/werden take sein.",
            examples: [
              { de: "Wir sind nach Hamburg geflogen.", en: "We flew to Hamburg." },
              { de: "Ich habe gestern viel gelernt.", en: "I studied a lot yesterday." },
            ],
          },
        ],
        exercises: [
          { id: "vb-1", prompt: "Am Wochenende ___ wir zwei Stunden im Park spazieren gegangen.", options: ["haben", "sind", "wurden", "hatten"], correctIndex: 1, explanation: "'gehen' is a movement verb → 'wir sind ... gegangen'." },
          { id: "vb-2", prompt: "Hast du die E-Mail schon ___?", options: ["schreiben", "geschrieben", "geschreibt", "schrieb"], correctIndex: 1, explanation: "Irregular Partizip II of 'schreiben' is 'geschrieben'." },
        ],
      },
      {
        slug: "separable-and-modal-verbs",
        title: "Separable Prefix Verbs & Modal Klammer",
        level: "A1",
        summary: "Verb-bracket structure with anrufen, einkaufen, müssen, and können.",
        rules: [
          {
            heading: "1. Prefix Goes to the End",
            body: "In main clauses without a modal verb, separable prefixes (ab-, an-, auf-, ein-, mit-, vor-, zurück-) split off to the end of the sentence.",
            examples: [
              { de: "Ich rufe dich heute Abend an.", en: "I'll call you tonight." },
              { de: "Ich muss dich heute Abend anrufen.", en: "I have to call you tonight (stays together with modal verb)." },
            ],
          },
        ],
        exercises: [
          { id: "vb-3", prompt: "Der Zug ___ um 08:15 Uhr in Köln ___.", options: ["kommt / an", "ankommt / —", "an / kommt", "kommen / an"], correctIndex: 0, explanation: "Separable verb 'ankommen' splits into 'kommt ... an'." },
          { id: "vb-4", prompt: "Morgen ___ ich früh ___.", options: ["muss / aufstehen", "muss / stehe auf", "aufstehe / muss", "müsse / aufstehen"], correctIndex: 0, explanation: "With modal 'muss', the infinitive 'aufstehen' stays intact at the end." },
        ],
      },
    ],
  },
  {
    slug: "pronouns",
    title: "Pronouns",
    levelRange: "A1–B2",
    isFree: true,
    lessonCount: 5,
    exerciseCount: 125,
    description: "Personal, possessive, reflexive, and relative pronouns across all four cases.",
    lessons: [
      {
        slug: "relative-pronouns",
        title: "Relative Clauses (der, die, das, denen, deren)",
        level: "B1",
        summary: "Connect ideas cleanly without repeating nouns.",
        rules: [
          {
            heading: "1. Gender from the Noun, Case from the Clause",
            body: "The relative pronoun matches the gender and number of the noun it refers to, while its case depends on its grammatical role inside the relative clause.",
            examples: [
              { de: "Der Kollege, dem ich geholfen habe, dankt mir.", en: "The colleague whom I helped thanks me." },
            ],
          },
        ],
        exercises: [
          { id: "pr-1", prompt: "Die Frau, ___ wir gestern geholfen haben, wohnt nebenan.", options: ["die", "der", "den", "dem"], correctIndex: 1, explanation: "'helfen' takes Dative; feminine 'die Frau' in Dative is 'der'." },
          { id: "pr-2", prompt: "Das Buch, ___ ich gerade lese, ist sehr spannend.", options: ["der", "die", "das", "dem"], correctIndex: 2, explanation: "Accusative neuter 'das Buch' stays 'das'." },
        ],
      },
      {
        slug: "reflexive-pronouns",
        title: "Reflexive Verbs (sich freuen, sich beeilen, sich merken)",
        level: "A2",
        summary: "Accusative vs. Dative reflexive pronouns (mich vs. mir).",
        rules: [
          {
            heading: "1. mich vs. mir",
            body: "Use 'mich/dich' unless there is another direct Accusative object in the sentence, in which case the person becomes Dative ('mir/dir').",
            examples: [
              { de: "Ich wasche mich.", en: "I wash myself (Accusative)." },
              { de: "Ich wasche mir die Hände.", en: "I wash my hands (Dative 'mir' + Accusative 'die Hände')." },
            ],
          },
        ],
        exercises: [
          { id: "pr-3", prompt: "Ich freue ___ sehr auf die Prüfung.", options: ["mir", "mich", "sich", "uns"], correctIndex: 1, explanation: "'sich freuen auf' takes Accusative 'mich'." },
          { id: "pr-4", prompt: "Ich merke ___ dieses neue Wort sofort.", options: ["mich", "mir", "dich", "sich"], correctIndex: 1, explanation: "'dieses neue Wort' is Accusative, so the reflexive is Dative 'mir'." },
        ],
      },
    ],
  },
  {
    slug: "adjectives",
    title: "Adjectives",
    levelRange: "A2–B2",
    isFree: true,
    lessonCount: 5,
    exerciseCount: 125,
    description: "Adjective declension endings (-e, -en, -er, -es) and comparative/superlative forms.",
    lessons: [
      {
        slug: "adjective-endings-overview",
        title: "Adjective Endings After der / ein / No Article",
        level: "A2",
        summary: "Three clean tables instead of guesswork.",
        rules: [
          {
            heading: "1. Weak vs. Mixed Endings",
            body: "After a clear definite article (der/die/das), adjectives only ever take -e or -en. In Dative, Genitive, and Plural they almost always take -en.",
            examples: [
              { de: "mit dem neuen Laptop", en: "with the new laptop (Dative → -en)" },
            ],
          },
        ],
        exercises: [
          { id: "adj-1", prompt: "Ich trinke morgens gern einen ___ Kaffee.", options: ["heißen", "heißer", "heiße", "heißes"], correctIndex: 0, explanation: "Accusative masculine after 'einen' takes -en: einen heißen Kaffee." },
          { id: "adj-2", prompt: "Das ___ Auto steht vor der Tür.", options: ["rote", "roten", "rotes", "roter"], correctIndex: 0, explanation: "Nominative neuter after 'das' takes -e: das rote Auto." },
        ],
      },
      {
        slug: "comparative-superlative",
        title: "Comparatives & Superlatives (als vs. wie)",
        level: "A2",
        summary: "Comparing people, cities, and prices cleanly.",
        rules: [
          {
            heading: "1. so ... wie vs. -er ... als",
            body: "Use 'so + Grundform + wie' for equal comparisons, and 'Komparativ (-er) + als' for unequal comparisons.",
            examples: [
              { de: "Berlin ist größer als München.", en: "Berlin is bigger than Munich." },
              { de: "Zugfahren ist genauso bequem wie Fliegen.", en: "Train travel is just as comfortable as flying." },
            ],
          },
        ],
        exercises: [
          { id: "adj-3", prompt: "Heute ist es deutlich wärmer ___ gestern.", options: ["wie", "als", "denn", "dass"], correctIndex: 1, explanation: "Comparative 'wärmer' always pairs with 'als'." },
          { id: "adj-4", prompt: "Ich trinke am ___ grünen Tee.", options: ["liebsten", "lieber", "gernsten", "mehr"], correctIndex: 0, explanation: "The irregular superlative of 'gern' is 'am liebsten'." },
        ],
      },
    ],
  },
  {
    slug: "adverbs",
    title: "Adverbs & Word Order",
    levelRange: "A2–B1",
    isFree: true,
    lessonCount: 4,
    exerciseCount: 100,
    description: "TeKaMoLo order (Temporal, Kausal, Modal, Lokal) and connectors like deshalb/trotzdem.",
    lessons: [
      {
        slug: "tekamolo-order",
        title: "TeKaMoLo: Natural Adverb Order",
        level: "B1",
        summary: "When → Why → How → Where inside German main clauses.",
        rules: [
          {
            heading: "1. The TeKaMoLo Sequence",
            body: "Put Time (wann?), Reason (warum?), Manner (wie?), and Place (wohin?) in that order after the conjugated verb.",
            examples: [
              { de: "Ich fahre heute wegen des Kurses schnell nach Berlin.", en: "I am driving quickly to Berlin today because of the course." },
            ],
          },
        ],
        exercises: [
          { id: "adv-1", prompt: "Es regnet stark, ___ bleibe ich heute zu Hause.", options: ["weil", "deshalb", "obwohl", "dass"], correctIndex: 1, explanation: "'deshalb' keeps the verb in Position 2 (deshalb bleibe ich...)." },
          { id: "adv-2", prompt: "Ich habe viel geübt, ___ bin ich etwas nervös.", options: ["trotzdem", "weil", "deshalb", "obwohl"], correctIndex: 0, explanation: "'trotzdem' expresses contrast while keeping Position-2 inversion." },
        ],
      },
      {
        slug: "time-and-frequency-adverbs",
        title: "Time & Frequency Adverbs (erst, schon, noch, nie)",
        level: "A2",
        summary: "Avoid common Lesen/Hören traps around time words.",
        rules: [
          {
            heading: "1. erst vs. schon",
            body: "'schon' emphasizes earlier/sooner than expected; 'erst' emphasizes later or only up to now.",
            examples: [
              { de: "Der Kurs beginnt erst um 18 Uhr.", en: "The course doesn't start until 6 PM." },
            ],
          },
        ],
        exercises: [
          { id: "adv-3", prompt: "Es ist ___ 22 Uhr, ich muss jetzt schlafen.", options: ["erst", "schon", "nie", "kaum"], correctIndex: 1, explanation: "'schon 22 Uhr' = already 10 PM." },
        ],
      },
    ],
  },
  {
    slug: "cases",
    title: "The Four German Cases",
    levelRange: "A1–B2",
    isFree: true,
    lessonCount: 6,
    exerciseCount: 150,
    description: "Nominative, Accusative, Dative, and Genitive verb-case triggers and N-Deklination.",
    lessons: [
      {
        slug: "dative-verbs",
        title: "Pure Dative Verbs (helfen, danken, gefallen, gehören)",
        level: "A2",
        summary: "Verbs that always demand a Dative object.",
        rules: [
          {
            heading: "1. Essential Dative Verbs",
            body: "Memorize key verbs that take Dative even when English uses a direct object: helfen, danken, gehören, gefallen, passen, schmecken.",
            examples: [{ de: "Das Hemd passt mir perfekt.", en: "The shirt fits me perfectly." }],
          },
        ],
        exercises: [
          { id: "cs-1", prompt: "Können Sie ___ bitte kurz helfen?", options: ["mich", "mir", "ich", "mein"], correctIndex: 1, explanation: "'helfen' always takes Dative: mir." },
          { id: "cs-2", prompt: "Wie gefällt ___ meine neue Wohnung?", options: ["dich", "dir", "du", "dein"], correctIndex: 1, explanation: "'gefallen' takes Dative: dir." },
        ],
      },
      {
        slug: "genitive-case-b2",
        title: "Genitive Prepositions (wegen, trotz, während, aufgrund)",
        level: "B2",
        summary: "Upgrade formal writing & TestDaF style with Genitive.",
        rules: [
          {
            heading: "1. Masculine/Neuter -s / -es",
            body: "Prepositions wegen, trotz, während, aufgrund, anstatt trigger Genitive: der/das → des + -(e)s; die/Plural → der.",
            examples: [{ de: "Wegen des schlechten Wetters bleiben wir drinnen.", en: "Because of the bad weather we stay inside." }],
          },
        ],
        exercises: [
          { id: "cs-3", prompt: "___ des starken Regens fand das Konzert statt.", options: ["Trotz", "Wegen", "Für", "Mit"], correctIndex: 0, explanation: "'Trotz + Genitiv' expresses 'despite'." },
        ],
      },
    ],
  },
  {
    slug: "prepositions",
    title: "Prepositions",
    levelRange: "A1–B2",
    isFree: true,
    lessonCount: 6,
    exerciseCount: 155,
    description: "Accusative, Dative, Two-Way (Wechselpräpositionen), and Genitive prepositions.",
    lessons: [
      {
        slug: "two-way-prepositions",
        title: "Wechselpräpositionen: Wohin? (Akk.) vs. Wo? (Dat.)",
        level: "A2",
        summary: "legen/liegen, stellen/stehen, setzen/sitzen.",
        rules: [
          {
            heading: "1. Direction vs. Location",
            body: "Prepositions an, auf, hinter, in, neben, über, unter, vor, zwischen take Accusative for movement toward a destination (wohin?) and Dative for static location (wo?).",
            examples: [
              { de: "Ich lege das Buch auf den Tisch. (wohin?)", en: "I put the book onto the table." },
              { de: "Das Buch liegt auf dem Tisch. (wo?)", en: "The book is lying on the table." },
            ],
          },
        ],
        exercises: [
          { id: "prep-1", prompt: "Die Tasche steht noch unter ___ Schreibtisch.", options: ["den", "dem", "der", "das"], correctIndex: 1, explanation: "Static location ('wo steht sie?') uses Dative: unter dem Schreibtisch." },
          { id: "prep-2", prompt: "Ich hänge das Bild an ___ Wand.", options: ["der", "die", "dem", "den"], correctIndex: 1, explanation: "Movement/action ('wohin?') uses Accusative: an die Wand." },
        ],
      },
      {
        slug: "accusative-vs-dative-prepositions",
        title: "Fixed Accusative vs. Fixed Dative Prepositions",
        level: "A1",
        summary: "durch/für/gegen/ohne/um vs. aus/bei/mit/nach/seit/von/zu.",
        rules: [
          {
            heading: "1. Never Mix Them",
            body: "durch, für, gegen, ohne, um ALWAYS take Accusative. aus, außer, bei, mit, nach, seit, von, zu ALWAYS take Dative.",
            examples: [
              { de: "Das Geschenk ist für meinen Vater.", en: "The gift is for my father (Accusative)." },
              { de: "Ich komme gerade aus dem Büro.", en: "I'm just coming out of the office (Dative)." },
            ],
          },
        ],
        exercises: [
          { id: "prep-3", prompt: "Ohne ___ Regenschirm wirst du nass!", options: ["ein", "einen", "einem", "einer"], correctIndex: 1, explanation: "'ohne' always takes Accusative: einen Regenschirm." },
        ],
      },
    ],
  },
  {
    slug: "sentence-structure",
    title: "Sentence Structure & Clauses",
    levelRange: "A2–B2",
    isFree: true,
    lessonCount: 5,
    exerciseCount: 125,
    description: "Subordinate clauses (weil, obwohl, dass, wenn), infinitive clauses (um...zu), and passive voice.",
    lessons: [
      {
        slug: "weil-obwohl-dass",
        title: "Subordinate Clauses & Verb-Final Order",
        level: "B1",
        summary: "Master Nebensatz word order and verb-comma-verb rhythm.",
        rules: [
          {
            heading: "1. Conjugated Verb at the End",
            body: "Subordinating conjunctions send the conjugated verb to the end of the clause. If the Nebensatz comes first, the main-clause verb immediately follows the comma.",
            examples: [
              { de: "Obwohl ich wenig Zeit habe, lerne ich täglich.", en: "Although I have little time, I study daily." },
            ],
          },
        ],
        exercises: [
          { id: "ss-1", prompt: "Ich freue mich, ___ du am Samstag Zeit hast.", options: ["weil", "dass", "obwohl", "deshalb"], correctIndex: 1, explanation: "'sich freuen, dass...' introduces a factual content clause." },
          { id: "ss-2", prompt: "Wenn du Hilfe ___, sag mir einfach Bescheid!", options: ["brauchst", "brauchen", "brauche", "gebraucht"], correctIndex: 0, explanation: "In 'Wenn du Hilfe brauchst', the conjugated verb sits at the end." },
        ],
      },
      {
        slug: "um-zu-damit",
        title: "Purpose Clauses: um...zu vs. damit",
        level: "B1",
        summary: "Expressing goals cleanly in B1–B2 Schreiben & Sprechen.",
        rules: [
          {
            heading: "1. Same Subject vs. Different Subjects",
            body: "When both clauses share the same subject, use 'um ... zu + Infinitiv'. When the subjects differ, use 'damit' + conjugated verb at the end.",
            examples: [
              { de: "Ich lerne Deutsch, um in Berlin zu studieren.", en: "I learn German in order to study in Berlin (same subject)." },
              { de: "Ich erkläre es langsam, damit du es verstehst.", en: "I explain it slowly so that you understand (different subjects)." },
            ],
          },
        ],
        exercises: [
          { id: "ss-3", prompt: "Wir sparen Geld, ___ im Sommer nach Österreich zu fahren.", options: ["damit", "um", "weil", "dass"], correctIndex: 1, explanation: "Same subject ('wir') + 'zu fahren' requires 'um'." },
        ],
      },
    ],
  },
  {
    slug: "other-topics",
    title: "Konjunktiv II & Passive Voice",
    levelRange: "B1–B2",
    isFree: true,
    lessonCount: 5,
    exerciseCount: 125,
    description: "Polite requests, hypothetical conditions, Passive voice (Vorgangs- vs. Zustandspassiv), and Partizipialattribute.",
    lessons: [
      {
        slug: "konjunktiv-ii-polite",
        title: "Konjunktiv II for Polite Requests & Wishes",
        level: "B1",
        summary: "würde, hätte, wäre, könnte—essential for B1/B2 Schreiben & Sprechen.",
        rules: [
          {
            heading: "1. Polite Exam Phrasing",
            body: "Replace direct imperatives with 'Könnten Sie...', 'Ich hätte gern...', or 'Es wäre toll, wenn...'",
            examples: [{ de: "Hätten Sie am Dienstag um 14 Uhr Zeit?", en: "Would you happen to have time on Tuesday at 2 PM?" }],
          },
        ],
        exercises: [
          { id: "ot-1", prompt: "Wenn ich fließend Deutsch ___, würde ich sofort eine Bewerbung schreiben.", options: ["spreche", "spräche", "sprach", "gesprochen"], correctIndex: 1, explanation: "Irreal condition uses Konjunktiv II: 'spräche' (or 'sprechen würde')." },
        ],
      },
      {
        slug: "passive-voice-werden",
        title: "Passive Voice (werden + Partizip II)",
        level: "B2",
        summary: "Focus on actions and processes in formal & academic German.",
        rules: [
          {
            heading: "1. Vorgangspassiv",
            body: "Form Present Passive with 'werden + Partizip II', Past Passive with 'wurden + Partizip II', and Modal Passive with 'kann/muss + Partizip II + werden'.",
            examples: [
              { de: "Die Ergebnisse werden morgen veröffentlicht.", en: "The results will be published tomorrow." },
            ],
          },
        ],
        exercises: [
          { id: "ot-2", prompt: "Das Formular muss bis Freitag ___ werden.", options: ["ausfüllen", "ausgefüllt", "ausfüllt", "füllte"], correctIndex: 1, explanation: "Modal passive requires Partizip II: ausgefüllt werden." },
        ],
      },
    ],
  },
];
