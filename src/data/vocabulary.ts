export interface VocabWord {
  id: string;
  deckId: string;
  word: string;
  article?: "der" | "die" | "das";
  plural?: string;
  ipa: string;
  partOfSpeech: "Noun" | "Verb" | "Adjective" | "Phrase";
  english: string;
  germanDef: string;
  exampleDe: string;
  exampleEn: string;
  emoji: string;
}

export interface VocabDeck {
  id: string;
  title: string;
  subtitle: string;
  level: "a1" | "a2" | "b1" | "b2" | "c1";
  track: "general" | "goethe" | "telc" | "dtz" | "testdaf";
  slug: string;
  isFreeSample: boolean;
  totalCatalogWords: number;
  words: VocabWord[];
}

export const VOCAB_LEVEL_STATS = [
  { level: "a1", label: "A1", words: 897, lessons: 44, desc: "Greetings, family, numbers, food & daily routines" },
  { level: "a2", label: "A2", words: 1443, lessons: 57, desc: "Travel, appointments, health, shopping & housing" },
  { level: "b1", label: "B1", words: 1515, lessons: 58, desc: "Work, media, environment, opinions & relationships" },
  { level: "b2", label: "B2", words: 672, lessons: 27, desc: "Career negotiation, society, technology & formal writing" },
  { level: "c1", label: "C1", words: 362, lessons: 18, desc: "Academic discourse, research, policy & nuanced idioms" },
] as const;

export const VOCAB_DECKS: VocabDeck[] = [
  {
    id: "a1-greetings-politeness",
    title: "A1 Core · Greetings, Introductions & Everyday Nouns",
    subtitle: "Essential everyday expressions and basic nouns for Start Deutsch 1",
    level: "a1",
    track: "general",
    slug: "greetings-and-politeness",
    isFreeSample: true,
    totalCatalogWords: 20,
    words: [
      { id: "w-1", deckId: "a1-greetings-politeness", word: "Begrüßung", article: "die", plural: "die Begrüßungen", ipa: "[bəˈɡʁyːsʊŋ]", partOfSpeech: "Noun", english: "greeting", germanDef: "freundliche Worte, wenn man jemanden trifft", exampleDe: "Eine höfliche Begrüßung macht einen guten Eindruck.", exampleEn: "A polite greeting makes a good impression.", emoji: "👋" },
      { id: "w-2", deckId: "a1-greetings-politeness", word: "Name", article: "der", plural: "die Namen", ipa: "[ˈnaːmə]", partOfSpeech: "Noun", english: "name", germanDef: "das Wort, mit dem eine Person gerufen wird", exampleDe: "Mein Name ist Sofia und ich komme aus Italien.", exampleEn: "My name is Sofia and I come from Italy.", emoji: "🪪" },
      { id: "w-3", deckId: "a1-greetings-politeness", word: "Freund", article: "der", plural: "die Freunde", ipa: "[fʁɔɪ̯nt]", partOfSpeech: "Noun", english: "friend (male)", germanDef: "eine Person, die man sehr mag und gut kennt", exampleDe: "Mein Freund lernt auch Deutsch in Berlin.", exampleEn: "My friend is also learning German in Berlin.", emoji: "🤝" },
      { id: "w-4", deckId: "a1-greetings-politeness", word: "Sprache", article: "die", plural: "die Sprachen", ipa: "[ˈʃpʁaːxə]", partOfSpeech: "Noun", english: "language", germanDef: "System von Wörtern zum Sprechen und Schreiben", exampleDe: "Welche Sprachen sprechen Sie zu Hause?", exampleEn: "Which languages do you speak at home?", emoji: "🗣️" },
      { id: "w-5", deckId: "a1-greetings-politeness", word: "Garten", article: "der", plural: "die Gärten", ipa: "[ˈɡaʁtn̩]", partOfSpeech: "Noun", english: "garden", germanDef: "ein Stück Land mit Blumen oder Bäumen am Haus", exampleDe: "Im Sommer trinken wir Kaffee im Garten.", exampleEn: "In summer we drink coffee in the garden.", emoji: "🌿" },
      { id: "w-6", deckId: "a1-greetings-politeness", word: "Adresse", article: "die", plural: "die Adressen", ipa: "[aˈdʁɛsə]", partOfSpeech: "Noun", english: "address", germanDef: "Straße, Hausnummer und Stadt, wo jemand wohnt", exampleDe: "Bitte schreiben Sie Ihre Adresse auf das Formular.", exampleEn: "Please write your address on the form.", emoji: "🏠" },
      { id: "w-7", deckId: "a1-greetings-politeness", word: "Buch", article: "das", plural: "die Bücher", ipa: "[buːx]", partOfSpeech: "Noun", english: "book", germanDef: "viele Seiten mit Text zum Lesen", exampleDe: "Ich lese jeden Abend ein deutsches Buch.", exampleEn: "I read a German book every evening.", emoji: "📖" },
      { id: "w-8", deckId: "a1-greetings-politeness", word: "vorstellen", ipa: "[ˈfoːɐ̯ʃtɛlən]", partOfSpeech: "Verb", english: "to introduce", germanDef: "seinen Namen sagen, wenn man neue Leute trifft", exampleDe: "Darf ich mich kurz vorstellen?", exampleEn: "May I briefly introduce myself?", emoji: "✨" },
      { id: "w-9", deckId: "a1-greetings-politeness", word: "buchstabieren", ipa: "[buːxʃtaˈbiːʁən]", partOfSpeech: "Verb", english: "to spell", germanDef: "ein Wort Buchstabe für Buchstabe sagen", exampleDe: "Könnten Sie Ihren Nachnamen bitte buchstabieren?", exampleEn: "Could you please spell your last name?", emoji: "🔤" },
      { id: "w-10", deckId: "a1-greetings-politeness", word: "höflich", ipa: "[ˈhøːflɪç]", partOfSpeech: "Adjective", english: "polite", germanDef: "freundlich und respektvoll im Umgang mit anderen", exampleDe: "Er antwortet immer sehr höflich.", exampleEn: "He always replies very politely.", emoji: "🙂" },
      { id: "w-11", deckId: "a1-greetings-politeness", word: "Bahnhof", article: "der", plural: "die Bahnhöfe", ipa: "[ˈbaːnhoːf]", partOfSpeech: "Noun", english: "train station", germanDef: "Ort, an dem Züge ankommen und abfahren", exampleDe: "Der Zug fährt pünktlich am Bahnhof ab.", exampleEn: "The train departs punctually from the station.", emoji: "🚆" },
      { id: "w-12", deckId: "a1-greetings-politeness", word: "Wasser", article: "das", plural: "—", ipa: "[ˈvasɐ]", partOfSpeech: "Noun", english: "water", germanDef: "klares Getränk ohne Geschmack", exampleDe: "Ich möchte bitte ein Glas Wasser.", exampleEn: "I would like a glass of water, please.", emoji: "💧" },
    ],
  },
  {
    id: "goethe-a1-personal-info",
    title: "Goethe A1 · Personal Information & Forms",
    subtitle: "Key vocabulary for Goethe Start Deutsch 1 Teil 1 & Sprechen",
    level: "a1",
    track: "goethe",
    slug: "personal-information",
    isFreeSample: true,
    totalCatalogWords: 23,
    words: [
      { id: "ga1-1", deckId: "goethe-a1-personal-info", word: "Geburtsdatum", article: "das", plural: "die Geburtsdaten", ipa: "[ɡəˈbuːɐ̯tsˌdaːtʊm]", partOfSpeech: "Noun", english: "date of birth", germanDef: "Tag, Monat und Jahr, an dem man geboren wurde", exampleDe: "Tragen Sie hier bitte Ihr Geburtsdatum ein.", exampleEn: "Please enter your date of birth here.", emoji: "🎂" },
      { id: "ga1-2", deckId: "goethe-a1-personal-info", word: "Postleitzahl", article: "die", plural: "die Postleitzahlen", ipa: "[ˈpɔstlaɪ̯tˌtsaːl]", partOfSpeech: "Noun", english: "postal code / ZIP", germanDef: "fünfstellige Nummer für eine Stadt oder einen Stadtteil", exampleDe: "Die Postleitzahl von Berlin-Mitte beginnt mit 101.", exampleEn: "The postal code of Berlin-Mitte begins with 101.", emoji: "📮" },
      { id: "ga1-3", deckId: "goethe-a1-personal-info", word: "Beruf", article: "der", plural: "die Berufe", ipa: "[bəˈʁuːf]", partOfSpeech: "Noun", english: "profession / job", germanDef: "die Arbeit, die man gelernt hat und regelmäßig macht", exampleDe: "Was sind Sie von Beruf?", exampleEn: "What is your profession?", emoji: "💼" },
      { id: "ga1-4", deckId: "goethe-a1-personal-info", word: "Unterschrift", article: "die", plural: "die Unterschriften", ipa: "[ˈʊntɐʃʁɪft]", partOfSpeech: "Noun", english: "signature", germanDef: "der eigene Name, mit der Hand geschrieben", exampleDe: "Unten auf dem Blatt fehlt noch Ihre Unterschrift.", exampleEn: "Your signature is still missing at the bottom of the page.", emoji: "✍️" },
      { id: "ga1-5", deckId: "goethe-a1-personal-info", word: "Heimatland", article: "das", plural: "die Heimatländer", ipa: "[ˈhaɪ̯maːtlant]", partOfSpeech: "Noun", english: "home country", germanDef: "das Land, aus dem man kommt", exampleDe: "In meinem Heimatland scheint oft die Sonne.", exampleEn: "In my home country the sun shines often.", emoji: "🌍" },
      { id: "ga1-6", deckId: "goethe-a1-personal-info", word: "Telefonnummer", article: "die", plural: "die Telefonnummern", ipa: "[teleˈfoːnˌnʊmɐ]", partOfSpeech: "Noun", english: "phone number", germanDef: "Ziffern, um jemanden anzurufen", exampleDe: "Kann ich bitte Ihre Telefonnummer notieren?", exampleEn: "May I note down your phone number, please?", emoji: "📞" },
    ],
  },
  {
    id: "a2-travel-health",
    title: "A2 Core · Travel, Health & Appointments",
    subtitle: "High-frequency A2 vocabulary for train stations, doctors, and hotels",
    level: "a2",
    track: "general",
    slug: "travel-and-health",
    isFreeSample: true,
    totalCatalogWords: 32,
    words: [
      { id: "a2-1", deckId: "a2-travel-health", word: "Fahrkarte", article: "die", plural: "die Fahrkarten", ipa: "[ˈfaːɐ̯kaʁtə]", partOfSpeech: "Noun", english: "transit ticket", germanDef: "Ticket für Bus, Straßenbahn oder Zug", exampleDe: "Haben Sie schon eine Fahrkarte gekauft?", exampleEn: "Have you already bought a ticket?", emoji: "🎫" },
      { id: "a2-2", deckId: "a2-travel-health", word: "Verspätung", article: "die", plural: "die Verspätungen", ipa: "[fɛɐ̯ˈʃpɛːtʊŋ]", partOfSpeech: "Noun", english: "delay", germanDef: "wenn ein Zug oder Bus später ankommt als geplant", exampleDe: "Unser Zug hat zehn Minuten Verspätung.", exampleEn: "Our train has a ten-minute delay.", emoji: "⏰" },
      { id: "a2-3", deckId: "a2-travel-health", word: "Apotheke", article: "die", plural: "die Apotheken", ipa: "[apoˈteːkə]", partOfSpeech: "Noun", english: "pharmacy", germanDef: "Geschäft, in dem man Medikamente bekommt", exampleDe: "Die Apotheke hat heute bis 19 Uhr geöffnet.", exampleEn: "The pharmacy is open until 7 PM today.", emoji: "💊" },
      { id: "a2-4", deckId: "a2-travel-health", word: "Reisepass", article: "der", plural: "die Reisepässe", ipa: "[ˈʁaɪ̯zəpas]", partOfSpeech: "Noun", english: "passport", germanDef: "amtliches Dokument für internationale Reisen", exampleDe: "Bitte zeigen Sie Ihren Reisepass am Schalter.", exampleEn: "Please show your passport at the counter.", emoji: "🛂" },
      { id: "a2-5", deckId: "a2-travel-health", word: "umsteigen", ipa: "[ˈʊmʃtaɪ̯ɡn̩]", partOfSpeech: "Verb", english: "to transfer / change trains", germanDef: "von einem Zug oder Bus in einen anderen wechseln", exampleDe: "In Frankfurt müssen wir einmal umsteigen.", exampleEn: "We have to change trains once in Frankfurt.", emoji: "🔄" },
      { id: "a2-6", deckId: "a2-travel-health", word: "gesund", ipa: "[ɡəˈzʊnt]", partOfSpeech: "Adjective", english: "healthy", germanDef: "nicht krank, fit und wohlauf", exampleDe: "Viel Obst und Bewegung halten uns gesund.", exampleEn: "Lots of fruit and exercise keep us healthy.", emoji: "🥗" },
    ],
  },
  {
    id: "b1-work-society",
    title: "B1 Core · Work, Housing & Everyday Arguments",
    subtitle: "High-frequency B1 nouns & verbs for Goethe, TELC, and DTZ",
    level: "b1",
    track: "telc",
    slug: "work-and-housing",
    isFreeSample: true,
    totalCatalogWords: 45,
    words: [
      { id: "b1-1", deckId: "b1-work-society", word: "Bewerbung", article: "die", plural: "die Bewerbungen", ipa: "[bəˈvɛʁbʊŋ]", partOfSpeech: "Noun", english: "job application", germanDef: "Unterlagen, mit denen man sich auf eine Stelle bewirbt", exampleDe: "Ich habe gestern meine Bewerbung abgeschickt.", exampleEn: "I sent off my job application yesterday.", emoji: "📄" },
      { id: "b1-2", deckId: "b1-work-society", word: "Miete", article: "die", plural: "die Mieten", ipa: "[ˈmiːtə]", partOfSpeech: "Noun", english: "rent", germanDef: "monatliches Geld für eine Wohnung", exampleDe: "Die Miete inklusive Nebenkosten beträgt 850 Euro.", exampleEn: "The rent including utilities is 850 euros.", emoji: "🏢" },
      { id: "b1-3", deckId: "b1-work-society", word: "Vertrag", article: "der", plural: "die Verträge", ipa: "[fɛɐ̯ˈtʁaːk]", partOfSpeech: "Noun", english: "contract", germanDef: "schriftliche Vereinbarung zwischen zwei Parteien", exampleDe: "Lesen Sie den Vertrag vor der Unterschrift genau durch.", exampleEn: "Read the contract carefully before signing.", emoji: "📑" },
      { id: "b1-4", deckId: "b1-work-society", word: "Erfahrung", article: "die", plural: "die Erfahrungen", ipa: "[ɛɐ̯ˈfaːʁʊŋ]", partOfSpeech: "Noun", english: "experience", germanDef: "Wissen, das man durch eigenes Erleben sammelt", exampleDe: "Sie hat bereits drei Jahre Erfahrung im Kundenservice.", exampleEn: "She already has three years of experience in customer service.", emoji: "🌟" },
      { id: "b1-5", deckId: "b1-work-society", word: "vereinbaren", ipa: "[fɛɐ̯ˈʔaɪ̯nbaːʁən]", partOfSpeech: "Verb", english: "to arrange / agree upon", germanDef: "gemeinsam einen Termin oder eine Regel festlegen", exampleDe: "Wir sollten telefonisch einen Termin vereinbaren.", exampleEn: "We should arrange an appointment by phone.", emoji: "📅" },
      { id: "b1-6", deckId: "b1-work-society", word: "zuverlässig", ipa: "[ˈtsuːfɛɐ̯ˌlɛsɪç]", partOfSpeech: "Adjective", english: "reliable", germanDef: "jemand, auf den man sich verlassen kann", exampleDe: "Der neue Zugplan ist deutlich zuverlässiger.", exampleEn: "The new train schedule is noticeably more reliable.", emoji: "⏱️" },
    ],
  },
  {
    id: "goethe-b1-opinions",
    title: "Goethe B1 · Opinions, Media & Environment",
    subtitle: "Essential B1 discussion & forum writing vocabulary",
    level: "b1",
    track: "goethe",
    slug: "opinions-and-media",
    isFreeSample: true,
    totalCatalogWords: 38,
    words: [
      { id: "gb1-1", deckId: "goethe-b1-opinions", word: "Umwelt", article: "die", plural: "—", ipa: "[ˈʊmvɛlt]", partOfSpeech: "Noun", english: "environment", germanDef: "die Natur rund um uns herum", exampleDe: "Wir sollten alle mehr für den Schutz der Umwelt tun.", exampleEn: "We should all do more to protect the environment.", emoji: "🌱" },
      { id: "gb1-2", deckId: "goethe-b1-opinions", word: "Vorteil", article: "der", plural: "die Vorteile", ipa: "[ˈfoːɐ̯taɪ̯l]", partOfSpeech: "Noun", english: "advantage", germanDef: "ein positiver Punkt oder Nutzen", exampleDe: "Ein großer Vorteil ist die flexible Arbeitszeit.", exampleEn: "A big advantage is the flexible working hours.", emoji: "👍" },
      { id: "gb1-3", deckId: "goethe-b1-opinions", word: "Nachteil", article: "der", plural: "die Nachteile", ipa: "[ˈnaːxtaɪ̯l]", partOfSpeech: "Noun", english: "disadvantage", germanDef: "ein negativer Aspekt einer Sache", exampleDe: "Der einzige Nachteil ist der lange Arbeitsweg.", exampleEn: "The only disadvantage is the long commute.", emoji: "👎" },
      { id: "gb1-4", deckId: "goethe-b1-opinions", word: "Meinung", article: "die", plural: "die Meinungen", ipa: "[ˈmaɪ̯nʊŋ]", partOfSpeech: "Noun", english: "opinion", germanDef: "das, was jemand persönlich über ein Thema denkt", exampleDe: "Meiner Meinung nach ist Teamarbeit unverzichtbar.", exampleEn: "In my opinion teamwork is indispensable.", emoji: "💬" },
      { id: "gb1-5", deckId: "goethe-b1-opinions", word: "empfehlen", ipa: "[ɛmˈpfeːlən]", partOfSpeech: "Verb", english: "to recommend", germanDef: "jemandem raten, etwas Gutes auszuprobieren", exampleDe: "Ich kann diesen Podcast allen Lernenden empfehlen.", exampleEn: "I can recommend this podcast to all learners.", emoji: "⭐" },
    ],
  },
  {
    id: "dtz-everyday-germany",
    title: "DTZ A2–B1 · Authorities, School & Neighborhood",
    subtitle: "Practical civic and daily-life vocabulary for DTZ Integration exams",
    level: "b1",
    track: "dtz",
    slug: "everyday-germany",
    isFreeSample: true,
    totalCatalogWords: 34,
    words: [
      { id: "dtz-1", deckId: "dtz-everyday-germany", word: "Rathaus", article: "das", plural: "die Rathäuser", ipa: "[ˈʁaːthaʊ̯s]", partOfSpeech: "Noun", english: "city hall", germanDef: "Gebäude der Stadtverwaltung", exampleDe: "Die Anmeldung der Wohnung erfolgt im Rathaus.", exampleEn: "Registering your apartment takes place at city hall.", emoji: "🏛️" },
      { id: "dtz-2", deckId: "dtz-everyday-germany", word: "Bescheinigung", article: "die", plural: "die Bescheinigungen", ipa: "[bəˈʃaɪ̯nɪɡʊŋ]", partOfSpeech: "Noun", english: "official certificate / confirmation", germanDef: "amtliches Papier, das etwas bestätigt", exampleDe: "Bitte legen Sie eine aktuelle Meldebescheinigung bei.", exampleEn: "Please enclose a current registration certificate.", emoji: "📜" },
      { id: "dtz-3", deckId: "dtz-everyday-germany", word: "Elternabend", article: "der", plural: "die Elternabende", ipa: "[ˈɛltɐnˌʔaːbn̩t]", partOfSpeech: "Noun", english: "parent-teacher meeting", germanDef: "Treffen von Eltern und Lehrkräften in der Schule", exampleDe: "Am Donnerstag findet der Elternabend in Klasse 4 statt.", exampleEn: "The parent-teacher evening takes place on Thursday.", emoji: "🏫" },
      { id: "dtz-4", deckId: "dtz-everyday-germany", word: "Nachbarschaft", article: "die", plural: "die Nachbarschaften", ipa: "[ˈnaːxbaːɐ̯ʃaft]", partOfSpeech: "Noun", english: "neighborhood", germanDef: "die Menschen und Häuser in der direkten Umgebung", exampleDe: "In unserer Nachbarschaft hilft man sich gegenseitig.", exampleEn: "People help each other in our neighborhood.", emoji: "🏘️" },
    ],
  },
  {
    id: "b2-career-negotiation",
    title: "B2 Core · Workplace, Innovation & Negotiations",
    subtitle: "Upper-intermediate German for meetings, complaints, and debates",
    level: "b2",
    track: "general",
    slug: "career-and-negotiation",
    isFreeSample: true,
    totalCatalogWords: 40,
    words: [
      { id: "b2-1", deckId: "b2-career-negotiation", word: "Kompromiss", article: "der", plural: "die Kompromisse", ipa: "[kɔmpʁoˈmɪs]", partOfSpeech: "Noun", english: "compromise", germanDef: "Lösung, bei der beide Seiten etwas nachgeben", exampleDe: "Nach zwei Stunden fanden wir einen fairen Kompromiss.", exampleEn: "After two hours we found a fair compromise.", emoji: "⚖️" },
      { id: "b2-2", deckId: "b2-career-negotiation", word: "Voraussetzung", article: "die", plural: "die Voraussetzungen", ipa: "[foˈʁaʊ̯sˌzɛtsʊŋ]", partOfSpeech: "Noun", english: "prerequisite / requirement", germanDef: "Bedingung, die vorher erfüllt sein muss", exampleDe: "Gute Deutschkenntnisse sind eine wichtige Voraussetzung.", exampleEn: "Good German skills are an important prerequisite.", emoji: "🔑" },
      { id: "b2-3", deckId: "b2-career-negotiation", word: "verhandeln", ipa: "[fɛɐ̯ˈhandl̩n]", partOfSpeech: "Verb", english: "to negotiate", germanDef: "miteinander sprechen, um eine Einigung zu erzielen", exampleDe: "Die Teams verhandeln über das neue Projektbudget.", exampleEn: "The teams are negotiating the new project budget.", emoji: "🤝" },
      { id: "b2-4", deckId: "b2-career-negotiation", word: "nachhaltig", ipa: "[ˈnaːxhaltɪç]", partOfSpeech: "Adjective", english: "sustainable / lasting", germanDef: "so gestaltet, dass es langfristig positiv wirkt", exampleDe: "Wir brauchen eine nachhaltige Strategie für die Zukunft.", exampleEn: "We need a sustainable strategy for the future.", emoji: "♻️" },
      { id: "b2-5", deckId: "b2-career-negotiation", word: "Verantwortung", article: "die", plural: "—", ipa: "[fɛɐ̯ˈʔantvɔʁtʊŋ]", partOfSpeech: "Noun", english: "responsibility", germanDef: "Pflicht, für eine Aufgabe oder Entscheidung einzustehen", exampleDe: "Sie übernimmt viel Verantwortung im neuen Team.", exampleEn: "She takes on a lot of responsibility in the new team.", emoji: "🧭" },
    ],
  },
  {
    id: "c1-academic-discourse",
    title: "C1 & TestDaF · Academic Discourse & Research",
    subtitle: "High-level nominalizations, precision verbs, and essay connectors",
    level: "c1",
    track: "testdaf",
    slug: "academic-discourse",
    isFreeSample: true,
    totalCatalogWords: 36,
    words: [
      { id: "c1-1", deckId: "c1-academic-discourse", word: "Erkenntnis", article: "die", plural: "die Erkenntnisse", ipa: "[ɛɐ̯ˈkɛntnɪs]", partOfSpeech: "Noun", english: "insight / finding", germanDef: "neues Wissen aus Forschung oder Beobachtung", exampleDe: "Die aktuelle Studie liefert wertvolle Erkenntnisse.", exampleEn: "The current study provides valuable findings.", emoji: "🔬" },
      { id: "c1-2", deckId: "c1-academic-discourse", word: "Zusammenhang", article: "der", plural: "die Zusammenhänge", ipa: "[tsuˈzamənhaŋ]", partOfSpeech: "Noun", english: "context / correlation", germanDef: "Verbindung zwischen mehreren Phänomenen", exampleDe: "Zwischen Bildung und Einkommen besteht ein klarer Zusammenhang.", exampleEn: "There is a clear correlation between education and income.", emoji: "🔗" },
      { id: "c1-3", deckId: "c1-academic-discourse", word: "prägnant", ipa: "[pʁɛˈɡnant]", partOfSpeech: "Adjective", english: "concise & precise", germanDef: "kurz, klar und besonders treffend formuliert", exampleDe: "Er fasste die Thesen äußerst prägnant zusammen.", exampleEn: "He summarized the theses extraordinarily concisely.", emoji: "🎯" },
      { id: "c1-4", deckId: "c1-academic-discourse", word: "widersprechen", ipa: "[viːdɐˈʃpʁɛçn̩]", partOfSpeech: "Verb", english: "to contradict (+ Dativ)", germanDef: "eine andere Meinung äußern oder widerlegen", exampleDe: "Diese Daten widersprechen der früheren Hypothese.", exampleEn: "These data contradict the earlier hypothesis.", emoji: "⚡" },
      { id: "c1-5", deckId: "c1-academic-discourse", word: "Auswirkung", article: "die", plural: "die Auswirkungen", ipa: "[ˈaʊ̯svɪʁkʊŋ]", partOfSpeech: "Noun", english: "impact / consequence", germanDef: "Folge einer Entwicklung auf einen Bereich", exampleDe: "Die Reform hat langfristige Auswirkungen auf den Arbeitsmarkt.", exampleEn: "The reform has long-term impacts on the labor market.", emoji: "🌊" },
    ],
  },
];
