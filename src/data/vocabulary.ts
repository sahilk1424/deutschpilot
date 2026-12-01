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
  words: VocabWord[];
}

export const VOCAB_LEVEL_DESCRIPTIONS: Record<
  "a1" | "a2" | "b1" | "b2" | "c1",
  { label: string; desc: string }
> = {
  a1: { label: "A1", desc: "Greetings, family, numbers, food, forms & daily essentials" },
  a2: { label: "A2", desc: "Travel, appointments, health, shopping & housing" },
  b1: { label: "B1", desc: "Work, media, environment, opinions & authorities" },
  b2: { label: "B2", desc: "Career negotiation, society, technology & formal writing" },
  c1: { label: "C1", desc: "Academic discourse, research, policy & seminar argumentation" },
};

export const VOCAB_DECKS: VocabDeck[] = [
  // ===================== A1 (3 decks: general, goethe, telc) =====================
  {
    id: "a1-greetings-politeness",
    title: "A1 Core · Greetings, Introductions & Everyday Nouns",
    subtitle: "Essential everyday expressions and basic nouns for Start Deutsch 1",
    level: "a1",
    track: "general",
    slug: "greetings-and-politeness",
    isFreeSample: true,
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
    words: [
      { id: "ga1-1", deckId: "goethe-a1-personal-info", word: "Geburtsdatum", article: "das", plural: "die Geburtsdaten", ipa: "[ɡəˈbuːɐ̯tsˌdaːtʊm]", partOfSpeech: "Noun", english: "date of birth", germanDef: "Tag, Monat und Jahr, an dem man geboren wurde", exampleDe: "Tragen Sie hier bitte Ihr Geburtsdatum ein.", exampleEn: "Please enter your date of birth here.", emoji: "🎂" },
      { id: "ga1-2", deckId: "goethe-a1-personal-info", word: "Postleitzahl", article: "die", plural: "die Postleitzahlen", ipa: "[ˈpɔstlaɪ̯tˌtsaːl]", partOfSpeech: "Noun", english: "postal code / ZIP", germanDef: "fünfstellige Nummer für eine Stadt oder einen Stadtteil", exampleDe: "Die Postleitzahl von Berlin-Mitte beginnt mit 101.", exampleEn: "The postal code of Berlin-Mitte begins with 101.", emoji: "📮" },
      { id: "ga1-3", deckId: "goethe-a1-personal-info", word: "Beruf", article: "der", plural: "die Berufe", ipa: "[bəˈʁuːf]", partOfSpeech: "Noun", english: "profession / job", germanDef: "die Arbeit, die man gelernt hat und regelmäßig macht", exampleDe: "Was sind Sie von Beruf?", exampleEn: "What is your profession?", emoji: "💼" },
      { id: "ga1-4", deckId: "goethe-a1-personal-info", word: "Unterschrift", article: "die", plural: "die Unterschriften", ipa: "[ˈʊntɐʃʁɪft]", partOfSpeech: "Noun", english: "signature", germanDef: "der eigene Name, mit der Hand geschrieben", exampleDe: "Unten auf dem Blatt fehlt noch Ihre Unterschrift.", exampleEn: "Your signature is still missing at the bottom of the page.", emoji: "✍️" },
      { id: "ga1-5", deckId: "goethe-a1-personal-info", word: "Heimatland", article: "das", plural: "die Heimatländer", ipa: "[ˈhaɪ̯maːtlant]", partOfSpeech: "Noun", english: "home country", germanDef: "das Land, aus dem man kommt", exampleDe: "In meinem Heimatland scheint oft die Sonne.", exampleEn: "In my home country the sun shines often.", emoji: "🌍" },
      { id: "ga1-6", deckId: "goethe-a1-personal-info", word: "Telefonnummer", article: "die", plural: "die Telefonnummern", ipa: "[teleˈfoːnˌnʊmɐ]", partOfSpeech: "Noun", english: "phone number", germanDef: "Ziffern, um jemanden anzurufen", exampleDe: "Kann ich bitte Ihre Telefonnummer notieren?", exampleEn: "May I note down your phone number, please?", emoji: "📞" },
      { id: "ga1-7", deckId: "goethe-a1-personal-info", word: "Familienname", article: "der", plural: "die Familiennamen", ipa: "[faˈmiːli̯ənˌnaːmə]", partOfSpeech: "Noun", english: "surname / last name", germanDef: "der Nachname einer Person oder Familie", exampleDe: "Bitte schreiben Sie Ihren Familiennamen in Blockbuchstaben.", exampleEn: "Please write your surname in block letters.", emoji: "🪪" },
      { id: "ga1-8", deckId: "goethe-a1-personal-info", word: "Wohnort", article: "der", plural: "die Wohnorte", ipa: "[ˈvoːnʔɔʁt]", partOfSpeech: "Noun", english: "place of residence", germanDef: "die Stadt oder das Dorf, wo man wohnt", exampleDe: "Mein aktueller Wohnort ist München.", exampleEn: "My current place of residence is Munich.", emoji: "🏙️" },
      { id: "ga1-9", deckId: "goethe-a1-personal-info", word: "anmelden", ipa: "[ˈanˌmɛldn̩]", partOfSpeech: "Verb", english: "to register", germanDef: "sich offiziell für einen Kurs oder eine Wohnung eintragen", exampleDe: "Ich möchte mich für den Deutschkurs A1 anmelden.", exampleEn: "I would like to register for the A1 German course.", emoji: "📝" },
      { id: "ga1-10", deckId: "goethe-a1-personal-info", word: "ledig", ipa: "[ˈleːdɪç]", partOfSpeech: "Adjective", english: "single (unmarried)", germanDef: "nicht verheiratet", exampleDe: "Im Formular kreuze ich bei Familienstand ledig an.", exampleEn: "On the form I check single under marital status.", emoji: "☑️" },
    ],
  },
  {
    id: "telc-a1-everyday-essentials",
    title: "telc A1 · Food, Shopping & Daily Signs",
    subtitle: "Core concrete vocabulary for telc Deutsch A1 Reading and Listening",
    level: "a1",
    track: "telc",
    slug: "everyday-essentials",
    isFreeSample: true,
    words: [
      { id: "ta1-1", deckId: "telc-a1-everyday-essentials", word: "Bäckerei", article: "die", plural: "die Bäckereien", ipa: "[bɛkəˈʁaɪ̯]", partOfSpeech: "Noun", english: "bakery", germanDef: "Geschäft, in dem Brot und Brötchen verkauft werden", exampleDe: "Die Bäckerei an der Ecke öffnet um 6:30 Uhr.", exampleEn: "The bakery on the corner opens at 6:30 AM.", emoji: "🥐" },
      { id: "ta1-2", deckId: "telc-a1-everyday-essentials", word: "Supermarkt", article: "der", plural: "die Supermärkte", ipa: "[ˈzuːpɐmaʁkt]", partOfSpeech: "Noun", english: "supermarket", germanDef: "großes Geschäft für Lebensmittel und Haushaltswaren", exampleDe: "Nach dem Kurs gehe ich schnell in den Supermarkt.", exampleEn: "After class I quickly go to the supermarket.", emoji: "🛒" },
      { id: "ta1-3", deckId: "telc-a1-everyday-essentials", word: "Rechnung", article: "die", plural: "die Rechnungen", ipa: "[ˈʁɛçnʊŋ]", partOfSpeech: "Noun", english: "bill / invoice", germanDef: "Papier mit dem Preis, den man bezahlen muss", exampleDe: "Entschuldigung, können wir bitte die Rechnung haben?", exampleEn: "Excuse me, could we please have the bill?", emoji: "🧾" },
      { id: "ta1-4", deckId: "telc-a1-everyday-essentials", word: "Bargeld", article: "das", plural: "—", ipa: "[ˈbaːɐ̯ɡɛlt]", partOfSpeech: "Noun", english: "cash", germanDef: "Münzen und Geldscheine zum Bezahlen", exampleDe: "Auf dem Wochenmarkt bezahlt man oft mit Bargeld.", exampleEn: "At the weekly market you often pay with cash.", emoji: "💶" },
      { id: "ta1-5", deckId: "telc-a1-everyday-essentials", word: "Kühlschrank", article: "der", plural: "die Kühlschränke", ipa: "[ˈkyːlʃʁaŋk]", partOfSpeech: "Noun", english: "refrigerator", germanDef: "elektrisches Gerät, das Essen kalt hält", exampleDe: "Milch und Käse stehen im Kühlschrank.", exampleEn: "Milk and cheese are in the fridge.", emoji: "🧊" },
      { id: "ta1-6", deckId: "telc-a1-everyday-essentials", word: "Haltestelle", article: "die", plural: "die Haltestellen", ipa: "[ˈhaltəˌʃtɛlə]", partOfSpeech: "Noun", english: "transit stop", germanDef: "Ort, an dem ein Bus oder eine Straßenbahn hält", exampleDe: "Die nächste Haltestelle heißt Rathausplatz.", exampleEn: "The next stop is called Rathausplatz.", emoji: "🚏" },
      { id: "ta1-7", deckId: "telc-a1-everyday-essentials", word: "Schlüssel", article: "der", plural: "die Schlüssel", ipa: "[ˈʃlʏsl̩]", partOfSpeech: "Noun", english: "key", germanDef: "Metallteil zum Öffnen und Schließen einer Tür", exampleDe: "Wo habe ich bloß meinen Hausschlüssel hingelegt?", exampleEn: "Where on earth did I put my house key?", emoji: "🔑" },
      { id: "ta1-8", deckId: "telc-a1-everyday-essentials", word: "bezahlen", ipa: "[bəˈtsaːlən]", partOfSpeech: "Verb", english: "to pay", germanDef: "Geld für eine Ware oder Leistung geben", exampleDe: "Kann ich hier auch mit Karte bezahlen?", exampleEn: "Can I also pay by card here?", emoji: "💳" },
      { id: "ta1-9", deckId: "telc-a1-everyday-essentials", word: "einkaufen", ipa: "[ˈaɪ̯nˌkaʊ̯fn̩]", partOfSpeech: "Verb", english: "to go shopping", germanDef: "Dinge für den Alltag in Geschäften besorgen", exampleDe: "Am Samstag kaufen wir für die ganze Woche ein.", exampleEn: "On Saturday we shop for the whole week.", emoji: "🛍️" },
      { id: "ta1-10", deckId: "telc-a1-everyday-essentials", word: "geöffnet", ipa: "[ɡəˈʔœfnət]", partOfSpeech: "Adjective", english: "open (store/office)", germanDef: "nicht geschlossen; Kunden können hineingehen", exampleDe: "Das Museum ist sonntags bis 18 Uhr geöffnet.", exampleEn: "The museum is open until 6 PM on Sundays.", emoji: "🟢" },
    ],
  },

  // ===================== A2 (3 decks: general, goethe, telc) =====================
  {
    id: "a2-travel-health",
    title: "A2 Core · Travel, Health & Appointments",
    subtitle: "High-frequency A2 vocabulary for train stations, doctors, and hotels",
    level: "a2",
    track: "general",
    slug: "travel-and-health",
    isFreeSample: true,
    words: [
      { id: "a2-1", deckId: "a2-travel-health", word: "Fahrkarte", article: "die", plural: "die Fahrkarten", ipa: "[ˈfaːɐ̯kaʁtə]", partOfSpeech: "Noun", english: "transit ticket", germanDef: "Ticket für Bus, Straßenbahn oder Zug", exampleDe: "Haben Sie schon eine Fahrkarte gekauft?", exampleEn: "Have you already bought a ticket?", emoji: "🎫" },
      { id: "a2-2", deckId: "a2-travel-health", word: "Verspätung", article: "die", plural: "die Verspätungen", ipa: "[fɛɐ̯ˈʃpɛːtʊŋ]", partOfSpeech: "Noun", english: "delay", germanDef: "wenn ein Zug oder Bus später ankommt als geplant", exampleDe: "Unser Zug hat zehn Minuten Verspätung.", exampleEn: "Our train has a ten-minute delay.", emoji: "⏰" },
      { id: "a2-3", deckId: "a2-travel-health", word: "Apotheke", article: "die", plural: "die Apotheken", ipa: "[apoˈteːkə]", partOfSpeech: "Noun", english: "pharmacy", germanDef: "Geschäft, in dem man Medikamente bekommt", exampleDe: "Die Apotheke hat heute bis 19 Uhr geöffnet.", exampleEn: "The pharmacy is open until 7 PM today.", emoji: "💊" },
      { id: "a2-4", deckId: "a2-travel-health", word: "Reisepass", article: "der", plural: "die Reisepässe", ipa: "[ˈʁaɪ̯zəpas]", partOfSpeech: "Noun", english: "passport", germanDef: "amtliches Dokument für internationale Reisen", exampleDe: "Bitte zeigen Sie Ihren Reisepass am Schalter.", exampleEn: "Please show your passport at the counter.", emoji: "🛂" },
      { id: "a2-5", deckId: "a2-travel-health", word: "umsteigen", ipa: "[ˈʊmʃtaɪ̯ɡn̩]", partOfSpeech: "Verb", english: "to transfer / change trains", germanDef: "von einem Zug oder Bus in einen anderen wechseln", exampleDe: "In Frankfurt müssen wir einmal umsteigen.", exampleEn: "We have to change trains once in Frankfurt.", emoji: "🔄" },
      { id: "a2-6", deckId: "a2-travel-health", word: "gesund", ipa: "[ɡəˈzʊnt]", partOfSpeech: "Adjective", english: "healthy", germanDef: "nicht krank, fit und wohlauf", exampleDe: "Viel Obst und Bewegung halten uns gesund.", exampleEn: "Lots of fruit and exercise keep us healthy.", emoji: "🥗" },
      { id: "a2-7", deckId: "a2-travel-health", word: "Fieber", article: "das", plural: "—", ipa: "[ˈfiːbɐ]", partOfSpeech: "Noun", english: "fever", germanDef: "erhöhte Körpertemperatur bei einer Krankheit", exampleDe: "Seit gestern Abend habe ich leichtes Fieber.", exampleEn: "Since yesterday evening I have had a slight fever.", emoji: "🌡️" },
      { id: "a2-8", deckId: "a2-travel-health", word: "Unterkunft", article: "die", plural: "die Unterkünfte", ipa: "[ˈʊntɐkʊnft]", partOfSpeech: "Noun", english: "accommodation", germanDef: "Ort zum Übernachten auf einer Reise", exampleDe: "Wir haben eine ruhige Unterkunft nahe am See gebucht.", exampleEn: "We booked a quiet accommodation near the lake.", emoji: "🏨" },
      { id: "a2-9", deckId: "a2-travel-health", word: "abfahren", ipa: "[ˈapfaːʁən]", partOfSpeech: "Verb", english: "to depart (by vehicle)", germanDef: "eine Fahrt mit Zug oder Bus beginnen", exampleDe: "Der ICE fährt auf Gleis 7 pünktlich ab.", exampleEn: "The ICE departs on time from platform 7.", emoji: "🚄" },
      { id: "a2-10", deckId: "a2-travel-health", word: "bequem", ipa: "[bəˈkveːm]", partOfSpeech: "Adjective", english: "comfortable", germanDef: "angenehm für den Körper oder einfach nutzbar", exampleDe: "Die Sitze im neuen Zug sind sehr bequem.", exampleEn: "The seats in the new train are very comfortable.", emoji: "🛋️" },
    ],
  },
  {
    id: "goethe-a2-daily-communication",
    title: "Goethe A2 · Freizeit, Medien & Alltag",
    subtitle: "High-frequency vocabulary for Goethe-Zertifikat A2 emails, flyers, and dialogs",
    level: "a2",
    track: "goethe",
    slug: "daily-communication",
    isFreeSample: true,
    words: [
      { id: "ga2-1", deckId: "goethe-a2-daily-communication", word: "Einladung", article: "die", plural: "die Einladungen", ipa: "[ˈaɪ̯nˌlaːdʊŋ]", partOfSpeech: "Noun", english: "invitation", germanDef: "Nachricht, mit der man jemanden zu einer Feier bittet", exampleDe: "Vielen Dank für deine Einladung zur Grillparty.", exampleEn: "Thank you very much for your invitation to the barbecue.", emoji: "✉️" },
      { id: "ga2-2", deckId: "goethe-a2-daily-communication", word: "Ausflug", article: "der", plural: "die Ausflüge", ipa: "[ˈaʊ̯sfluːk]", partOfSpeech: "Noun", english: "day trip / excursion", germanDef: "kleine Reise für ein paar Stunden oder einen Tag", exampleDe: "Am Sonntag machen wir einen Ausflug in die Berge.", exampleEn: "On Sunday we are taking a day trip to the mountains.", emoji: "🥾" },
      { id: "ga2-3", deckId: "goethe-a2-daily-communication", word: "Nachricht", article: "die", plural: "die Nachrichten", ipa: "[ˈnaːxʁɪçt]", partOfSpeech: "Noun", english: "message / news", germanDef: "kurze schriftliche oder mündliche Information", exampleDe: "Ich habe deine Nachricht erst heute Morgen gelesen.", exampleEn: "I only read your message this morning.", emoji: "💬" },
      { id: "ga2-4", deckId: "goethe-a2-daily-communication", word: "Geschenk", article: "das", plural: "die Geschenke", ipa: "[ɡəˈʃɛŋk]", partOfSpeech: "Noun", english: "gift / present", germanDef: "etwas Schönes, das man jemandem schenkt", exampleDe: "Wir suchen noch ein passendes Geschenk für Tobias.", exampleEn: "We are still looking for a suitable gift for Tobias.", emoji: "🎁" },
      { id: "ga2-5", deckId: "goethe-a2-daily-communication", word: "Ausstellung", article: "die", plural: "die Ausstellungen", ipa: "[ˈaʊ̯sˌʃtɛlʊŋ]", partOfSpeech: "Noun", english: "exhibition", germanDef: "Präsentation von Bildern, Fotos oder Objekten im Museum", exampleDe: "Im Stadtmuseum gibt es eine neue Fotoausstellung.", exampleEn: "There is a new photo exhibition in the city museum.", emoji: "🖼️" },
      { id: "ga2-6", deckId: "goethe-a2-daily-communication", word: "Verein", article: "der", plural: "die Vereine", ipa: "[fɛɐ̯ˈʔaɪ̯n]", partOfSpeech: "Noun", english: "club / association", germanDef: "Gruppe von Menschen mit einem gemeinsamen Hobby", exampleDe: "Mein Sohn spielt samstags Fußball im Verein.", exampleEn: "My son plays soccer at the club on Saturdays.", emoji: "⚽" },
      { id: "ga2-7", deckId: "goethe-a2-daily-communication", word: "mitbringen", ipa: "[ˈmɪtˌbʁɪŋən]", partOfSpeech: "Verb", english: "to bring along", germanDef: "etwas von zu Hause zu einem Treffen tragen", exampleDe: "Soll ich einen Kartoffelsalat zur Feier mitbringen?", exampleEn: "Should I bring a potato salad to the party?", emoji: "🥗" },
      { id: "ga2-8", deckId: "goethe-a2-daily-communication", word: "verschieben", ipa: "[fɛɐ̯ˈʃiːbn̩]", partOfSpeech: "Verb", english: "to postpone / reschedule", germanDef: "einen Termin auf einen späteren Zeitpunkt verlegen", exampleDe: "Können wir unser Treffen auf nächsten Freitag verschieben?", exampleEn: "Can we postpone our meeting to next Friday?", emoji: "📆" },
      { id: "ga2-9", deckId: "goethe-a2-daily-communication", word: "pünktlich", ipa: "[ˈpʏŋktlɪç]", partOfSpeech: "Adjective", english: "punctual / on time", germanDef: "genau zur vereinbarten Uhrzeit", exampleDe: "Die Vorlesung beginnt pünktlich um neun Uhr.", exampleEn: "The lecture starts punctually at nine o'clock.", emoji: "⌚" },
      { id: "ga2-10", deckId: "goethe-a2-daily-communication", word: "preiswert", ipa: "[ˈpʁaɪ̯sveːɐ̯t]", partOfSpeech: "Adjective", english: "good value / affordable", germanDef: "nicht teuer im Vergleich zur guten Qualität", exampleDe: "Das Mittagsmenü in der Mensa ist sehr preiswert.", exampleEn: "The lunch menu at the cafeteria is very affordable.", emoji: "🏷️" },
    ],
  },
  {
    id: "telc-a2-services-appointments",
    title: "telc A2 · Termine, Service & Wohnen",
    subtitle: "Practical service, housing, and doctor-appointment terms for telc Deutsch A2",
    level: "a2",
    track: "telc",
    slug: "services-and-appointments",
    isFreeSample: true,
    words: [
      { id: "ta2-1", deckId: "telc-a2-services-appointments", word: "Sprechstunde", article: "die", plural: "die Sprechstunden", ipa: "[ˈʃpʁɛçˌʃtʊndə]", partOfSpeech: "Noun", english: "office / consultation hours", germanDef: "Zeiten, in denen man zum Arzt oder Berater kommen kann", exampleDe: "Die offene Sprechstunde beginnt montags um 8 Uhr.", exampleEn: "Open consultation hours begin Mondays at 8 AM.", emoji: "🩺" },
      { id: "ta2-2", deckId: "telc-a2-services-appointments", word: "Versichertenkarte", article: "die", plural: "die Versichertenkarten", ipa: "[fɛɐ̯ˈzɪçɐtn̩ˌkaʁtə]", partOfSpeech: "Noun", english: "health insurance card", germanDef: "Karte der Krankenkasse für den Arztbesuch", exampleDe: "Vergessen Sie bitte Ihre Versichertenkarte nicht.", exampleEn: "Please do not forget your health insurance card.", emoji: "🪪" },
      { id: "ta2-3", deckId: "telc-a2-services-appointments", word: "Hausmeister", article: "der", plural: "die Hausmeister", ipa: "[ˈhaʊ̯sˌmaɪ̯stɐ]", partOfSpeech: "Noun", english: "building caretaker", germanDef: "Person, die sich um Reparaturen im Haus kümmert", exampleDe: "Die Heizung tropft – ich rufe den Hausmeister an.", exampleEn: "The radiator is dripping — I will call the caretaker.", emoji: "🔧" },
      { id: "ta2-4", deckId: "telc-a2-services-appointments", word: "Rezept", article: "das", plural: "die Rezepte", ipa: "[ʁeˈtsɛpt]", partOfSpeech: "Noun", english: "prescription / recipe", germanDef: "Anweisung vom Arzt für Medizin (oder Kochanleitung)", exampleDe: "Mit diesem Rezept bekommen Sie das Medikament kostenlos.", exampleEn: "With this prescription you receive the medicine for free.", emoji: "📋" },
      { id: "ta2-5", deckId: "telc-a2-services-appointments", word: "Halbpension", article: "die", plural: "—", ipa: "[ˈhalppɛnˌzi̯oːn]", partOfSpeech: "Noun", english: "half board (hotel)", germanDef: "Übernachtung mit Frühstück und einer Hauptmahlzeit", exampleDe: "Im Urlaub haben wir ein Zimmer mit Halbpension gebucht.", exampleEn: "On vacation we booked a room with half board.", emoji: "🍽️" },
      { id: "ta2-6", deckId: "telc-a2-services-appointments", word: "Reinigung", article: "die", plural: "die Reinigungen", ipa: "[ˈʁaɪ̯nɪɡʊŋ]", partOfSpeech: "Noun", english: "dry cleaner's / cleaning", germanDef: "Geschäft oder Service zum Säubern von Kleidung oder Räumen", exampleDe: "Ich hole meinen Mantel heute aus der Reinigung ab.", exampleEn: "I am picking up my coat from the dry cleaner's today.", emoji: "🧥" },
      { id: "ta2-7", deckId: "telc-a2-services-appointments", word: "absagen", ipa: "[ˈapˌzaːɡn̩]", partOfSpeech: "Verb", english: "to cancel (an appointment)", germanDef: "Bescheid sagen, dass ein geplanter Termin nicht stattfindet", exampleDe: "Leider muss ich den Zahnarzttermin heute absagen.", exampleEn: "Unfortunately I have to cancel the dentist appointment today.", emoji: "❌" },
      { id: "ta2-8", deckId: "telc-a2-services-appointments", word: "reparieren", ipa: "[ʁepaˈʁiːʁən]", partOfSpeech: "Verb", english: "to repair / fix", germanDef: "etwas Kaputtes wieder funktionsfähig machen", exampleDe: "Können Sie mein Fahrrad bis morgen reparieren?", exampleEn: "Can you repair my bicycle by tomorrow?", emoji: "🛠️" },
      { id: "ta2-9", deckId: "telc-a2-services-appointments", word: "unterschreiben", ipa: "[ʊntɐˈʃʁaɪ̯bn̩]", partOfSpeech: "Verb", english: "to sign", germanDef: "seinen Namen unter ein Dokument schreiben", exampleDe: "Bitte unterschreiben Sie hier zweimal.", exampleEn: "Please sign twice here.", emoji: "🖋️" },
      { id: "ta2-10", deckId: "telc-a2-services-appointments", word: "erreichbar", ipa: "[ɛɐ̯ˈʁaɪ̯çbaːɐ̯]", partOfSpeech: "Adjective", english: "reachable", germanDef: "telefonisch oder persönlich gut kontaktierbar", exampleDe: "Zwischen 9 und 12 Uhr ist das Büro telefonisch erreichbar.", exampleEn: "Between 9 and 12 the office is reachable by phone.", emoji: "📲" },
    ],
  },

  // ===================== B1 (3 decks: telc, goethe, dtz) =====================
  {
    id: "b1-work-society",
    title: "telc B1 · Work, Housing & Contracts",
    subtitle: "High-frequency B1 nouns & verbs for telc Deutsch B1 and Sprachbausteine",
    level: "b1",
    track: "telc",
    slug: "work-and-housing",
    isFreeSample: true,
    words: [
      { id: "b1-1", deckId: "b1-work-society", word: "Bewerbung", article: "die", plural: "die Bewerbungen", ipa: "[bəˈvɛʁbʊŋ]", partOfSpeech: "Noun", english: "job application", germanDef: "Unterlagen, mit denen man sich auf eine Stelle bewirbt", exampleDe: "Ich habe gestern meine Bewerbung abgeschickt.", exampleEn: "I sent off my job application yesterday.", emoji: "📄" },
      { id: "b1-2", deckId: "b1-work-society", word: "Miete", article: "die", plural: "die Mieten", ipa: "[ˈmiːtə]", partOfSpeech: "Noun", english: "rent", germanDef: "monatliches Geld für eine Wohnung", exampleDe: "Die Miete inklusive Nebenkosten beträgt 850 Euro.", exampleEn: "The rent including utilities is 850 euros.", emoji: "🏢" },
      { id: "b1-3", deckId: "b1-work-society", word: "Vertrag", article: "der", plural: "die Verträge", ipa: "[fɛɐ̯ˈtʁaːk]", partOfSpeech: "Noun", english: "contract", germanDef: "schriftliche Vereinbarung zwischen zwei Parteien", exampleDe: "Lesen Sie den Vertrag vor der Unterschrift genau durch.", exampleEn: "Read the contract carefully before signing.", emoji: "📑" },
      { id: "b1-4", deckId: "b1-work-society", word: "Erfahrung", article: "die", plural: "die Erfahrungen", ipa: "[ɛɐ̯ˈfaːʁʊŋ]", partOfSpeech: "Noun", english: "experience", germanDef: "Wissen, das man durch eigenes Erleben sammelt", exampleDe: "Sie hat bereits drei Jahre Erfahrung im Kundenservice.", exampleEn: "She already has three years of experience in customer service.", emoji: "🌟" },
      { id: "b1-5", deckId: "b1-work-society", word: "vereinbaren", ipa: "[fɛɐ̯ˈʔaɪ̯nbaːʁən]", partOfSpeech: "Verb", english: "to arrange / agree upon", germanDef: "gemeinsam einen Termin oder eine Regel festlegen", exampleDe: "Wir sollten telefonisch einen Termin vereinbaren.", exampleEn: "We should arrange an appointment by phone.", emoji: "📅" },
      { id: "b1-6", deckId: "b1-work-society", word: "zuverlässig", ipa: "[ˈtsuːfɛɐ̯ˌlɛsɪç]", partOfSpeech: "Adjective", english: "reliable", germanDef: "jemand, auf den man sich verlassen kann", exampleDe: "Der neue Zugplan ist deutlich zuverlässiger.", exampleEn: "The new train schedule is noticeably more reliable.", emoji: "⏱️" },
      { id: "b1-7", deckId: "b1-work-society", word: "Kündigung", article: "die", plural: "die Kündigungen", ipa: "[ˈkʏndɪɡʊŋ]", partOfSpeech: "Noun", english: "termination / notice to quit", germanDef: "schriftliche Mitteilung, dass ein Vertrag endet", exampleDe: "Für die Kündigung der Wohnung gilt eine Frist von drei Monaten.", exampleEn: "A three-month notice period applies for ending the lease.", emoji: "📬" },
      { id: "b1-8", deckId: "b1-work-society", word: "Nebenkosten", article: "die", plural: "die Nebenkosten", ipa: "[ˈneːbn̩ˌkɔstn̩]", partOfSpeech: "Noun", english: "utility costs (Pl.)", germanDef: "Kosten für Wasser, Heizung und Müllabfuhr zusätzlich zur Kaltmiete", exampleDe: "Sind Strom und Internet in den Nebenkosten enthalten?", exampleEn: "Are electricity and internet included in the utilities?", emoji: "💡" },
      { id: "b1-9", deckId: "b1-work-society", word: "teilnehmen", ipa: "[ˈtaɪ̯lˌneːmən]", partOfSpeech: "Verb", english: "to participate (+ an + Dat)", germanDef: "bei einer Veranstaltung oder einem Kurs aktiv dabei sein", exampleDe: "Viele Kolleginnen nehmen am Erste-Hilfe-Kurs teil.", exampleEn: "Many colleagues are participating in the first-aid course.", emoji: "🙋" },
      { id: "b1-10", deckId: "b1-work-society", word: "berufstätig", ipa: "[bəˈʁuːfsˌtɛːtɪç]", partOfSpeech: "Adjective", english: "employed / working", germanDef: "regelmäßig einer bezahlten Arbeit nachgehend", exampleDe: "Beide Eltern sind Vollzeit berufstätig.", exampleEn: "Both parents work full time.", emoji: "👔" },
    ],
  },
  {
    id: "goethe-b1-opinions",
    title: "Goethe B1 · Opinions, Media & Environment",
    subtitle: "Essential B1 discussion & forum writing vocabulary for Goethe-Zertifikat B1",
    level: "b1",
    track: "goethe",
    slug: "opinions-and-media",
    isFreeSample: true,
    words: [
      { id: "gb1-1", deckId: "goethe-b1-opinions", word: "Umwelt", article: "die", plural: "—", ipa: "[ˈʊmvɛlt]", partOfSpeech: "Noun", english: "environment", germanDef: "die Natur rund um uns herum", exampleDe: "Wir sollten alle mehr für den Schutz der Umwelt tun.", exampleEn: "We should all do more to protect the environment.", emoji: "🌱" },
      { id: "gb1-2", deckId: "goethe-b1-opinions", word: "Vorteil", article: "der", plural: "die Vorteile", ipa: "[ˈfoːɐ̯taɪ̯l]", partOfSpeech: "Noun", english: "advantage", germanDef: "ein positiver Punkt oder Nutzen", exampleDe: "Ein großer Vorteil ist die flexible Arbeitszeit.", exampleEn: "A big advantage is the flexible working hours.", emoji: "👍" },
      { id: "gb1-3", deckId: "goethe-b1-opinions", word: "Nachteil", article: "der", plural: "die Nachteile", ipa: "[ˈnaːxtaɪ̯l]", partOfSpeech: "Noun", english: "disadvantage", germanDef: "ein negativer Aspekt einer Sache", exampleDe: "Der einzige Nachteil ist der lange Arbeitsweg.", exampleEn: "The only disadvantage is the long commute.", emoji: "👎" },
      { id: "gb1-4", deckId: "goethe-b1-opinions", word: "Meinung", article: "die", plural: "die Meinungen", ipa: "[ˈmaɪ̯nʊŋ]", partOfSpeech: "Noun", english: "opinion", germanDef: "das, was jemand persönlich über ein Thema denkt", exampleDe: "Meiner Meinung nach ist Teamarbeit unverzichtbar.", exampleEn: "In my opinion teamwork is indispensable.", emoji: "💬" },
      { id: "gb1-5", deckId: "goethe-b1-opinions", word: "empfehlen", ipa: "[ɛmˈpfeːlən]", partOfSpeech: "Verb", english: "to recommend", germanDef: "jemandem raten, etwas Gutes auszuprobieren", exampleDe: "Ich kann diesen Podcast allen Lernenden empfehlen.", exampleEn: "I can recommend this podcast to all learners.", emoji: "⭐" },
      { id: "gb1-6", deckId: "goethe-b1-opinions", word: "Gewohnheit", article: "die", plural: "die Gewohnheiten", ipa: "[ɡəˈvoːnhaɪ̯t]", partOfSpeech: "Noun", english: "habit / routine", germanDef: "etwas, das man regelmäßig und fast automatisch tut", exampleDe: "Es fällt schwer, alte Gewohnheiten zu ändern.", exampleEn: "It is hard to change old habits.", emoji: "🔁" },
      { id: "gb1-7", deckId: "goethe-b1-opinions", word: "Ernährung", article: "die", plural: "—", ipa: "[ɛɐ̯ˈnɛːʁʊŋ]", partOfSpeech: "Noun", english: "nutrition / diet", germanDef: "die Art und Weise, wie man sich mit Essen versorgt", exampleDe: "Eine ausgewogene Ernährung stärkt die Konzentration.", exampleEn: "A balanced diet strengthens concentration.", emoji: "🥦" },
      { id: "gb1-8", deckId: "goethe-b1-opinions", word: "beeinflussen", ipa: "[bəˈʔaɪ̯nˌflʊsn̩]", partOfSpeech: "Verb", english: "to influence", germanDef: "Wirkung auf die Entscheidung oder Stimmung von jemandem haben", exampleDe: "Werbung kann unsere Kaufentscheidungen stark beeinflussen.", exampleEn: "Advertising can strongly influence our purchasing decisions.", emoji: "🎯" },
      { id: "gb1-9", deckId: "goethe-b1-opinions", word: "überzeugen", ipa: "[yːbɐˈtsɔɪ̯ɡn̩]", partOfSpeech: "Verb", english: "to convince", germanDef: "mit guten Argumenten erreichen, dass jemand zustimmt", exampleDe: "Seine Argumente haben die Mehrheit im Kurs überzeugt.", exampleEn: "His arguments convinced the majority in the course.", emoji: "💡" },
      { id: "gb1-10", deckId: "goethe-b1-opinions", word: "unverzichtbar", ipa: "[ˈʊnfɛɐ̯ˌtsɪçtbaːɐ̯]", partOfSpeech: "Adjective", english: "indispensable / essential", germanDef: "so wichtig, dass man nicht darauf verzichten kann", exampleDe: "Für Pendler sind pünktliche Züge unverzichtbar.", exampleEn: "Punctual trains are indispensable for commuters.", emoji: "💎" },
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
    words: [
      { id: "dtz-1", deckId: "dtz-everyday-germany", word: "Rathaus", article: "das", plural: "die Rathäuser", ipa: "[ˈʁaːthaʊ̯s]", partOfSpeech: "Noun", english: "city hall", germanDef: "Gebäude der Stadtverwaltung", exampleDe: "Die Anmeldung der Wohnung erfolgt im Rathaus.", exampleEn: "Registering your apartment takes place at city hall.", emoji: "🏛️" },
      { id: "dtz-2", deckId: "dtz-everyday-germany", word: "Bescheinigung", article: "die", plural: "die Bescheinigungen", ipa: "[bəˈʃaɪ̯nɪɡʊŋ]", partOfSpeech: "Noun", english: "official certificate / confirmation", germanDef: "amtliches Papier, das etwas bestätigt", exampleDe: "Bitte legen Sie eine aktuelle Meldebescheinigung bei.", exampleEn: "Please enclose a current registration certificate.", emoji: "📜" },
      { id: "dtz-3", deckId: "dtz-everyday-germany", word: "Elternabend", article: "der", plural: "die Elternabende", ipa: "[ˈɛltɐnˌʔaːbn̩t]", partOfSpeech: "Noun", english: "parent-teacher meeting", germanDef: "Treffen von Eltern und Lehrkräften in der Schule", exampleDe: "Am Donnerstag findet der Elternabend in Klasse 4 statt.", exampleEn: "The parent-teacher evening takes place on Thursday.", emoji: "🏫" },
      { id: "dtz-4", deckId: "dtz-everyday-germany", word: "Nachbarschaft", article: "die", plural: "die Nachbarschaften", ipa: "[ˈnaːxbaːɐ̯ʃaft]", partOfSpeech: "Noun", english: "neighborhood", germanDef: "die Menschen und Häuser in der direkten Umgebung", exampleDe: "In unserer Nachbarschaft hilft man sich gegenseitig.", exampleEn: "People help each other in our neighborhood.", emoji: "🏘️" },
      { id: "dtz-5", deckId: "dtz-everyday-germany", word: "Hausordnung", article: "die", plural: "die Hausordnungen", ipa: "[ˈhaʊ̯sˌʔɔʁdnʊŋ]", partOfSpeech: "Noun", english: "house rules", germanDef: "Regeln für das ruhige Zusammenleben in einem Mietshaus", exampleDe: "Laut Hausordnung gilt ab 22 Uhr Nachtruhe.", exampleEn: "According to the house rules quiet hours apply from 10 PM.", emoji: "📏" },
      { id: "dtz-6", deckId: "dtz-everyday-germany", word: "Mülltrennung", article: "die", plural: "—", ipa: "[ˈmʏlˌtʁɛnʊŋ]", partOfSpeech: "Noun", english: "waste separation / recycling", germanDef: "Sortieren von Papier, Plastik, Bioabfall und Restmüll", exampleDe: "Korrekte Mülltrennung ist im Wohnhaus Pflicht.", exampleEn: "Proper waste separation is mandatory in the apartment building.", emoji: "♻️" },
      { id: "dtz-7", deckId: "dtz-everyday-germany", word: "Ehrenamt", article: "das", plural: "die Ehrenämter", ipa: "[ˈeːʁənˌʔamt]", partOfSpeech: "Noun", english: "voluntary work / civic role", germanDef: "freiwillige Hilfe im Verein oder in der Gemeinde ohne Lohn", exampleDe: "Viele engagieren sich im Ehrenamt für Nachhilfe.", exampleEn: "Many volunteer their time for tutoring.", emoji: "🤝" },
      { id: "dtz-8", deckId: "dtz-everyday-germany", word: "beantragen", ipa: "[bəˈʔantʁaːɡn̩]", partOfSpeech: "Verb", english: "to apply for officially", germanDef: "ein Formular bei einem Amt abgeben, um etwas zu erhalten", exampleDe: "Sie können das Elterngeld auch online beantragen.", exampleEn: "You can also apply for parental allowance online.", emoji: "📑" },
      { id: "dtz-9", deckId: "dtz-everyday-germany", word: "weiterleiten", ipa: "[ˈvaɪ̯tɐˌlaɪ̯tn̩]", partOfSpeech: "Verb", english: "to forward / pass on", germanDef: "eine Nachricht oder ein Paket an jemand anderen schicken", exampleDe: "Ich leite Ihre Beschwerde direkt an die Leitung weiter.", exampleEn: "I will forward your complaint directly to management.", emoji: "➡️" },
      { id: "dtz-10", deckId: "dtz-everyday-germany", word: "zuständig", ipa: "[ˈtsuːʃtɛndɪç]", partOfSpeech: "Adjective", english: "responsible / in charge", germanDef: "offiziell verantwortlich für eine bestimmte Aufgabe", exampleDe: "Welches Amt ist für den Führerschein zuständig?", exampleEn: "Which office is responsible for driver's licenses?", emoji: "🏛️" },
    ],
  },

  // ===================== B2 (3 decks: general, goethe, telc) =====================
  {
    id: "b2-career-negotiation",
    title: "B2 Core · Workplace, Innovation & Negotiations",
    subtitle: "Upper-intermediate German for meetings, complaints, and debates",
    level: "b2",
    track: "general",
    slug: "career-and-negotiation",
    isFreeSample: true,
    words: [
      { id: "b2-1", deckId: "b2-career-negotiation", word: "Kompromiss", article: "der", plural: "die Kompromisse", ipa: "[kɔmpʁoˈmɪs]", partOfSpeech: "Noun", english: "compromise", germanDef: "Lösung, bei der beide Seiten etwas nachgeben", exampleDe: "Nach zwei Stunden fanden wir einen fairen Kompromiss.", exampleEn: "After two hours we found a fair compromise.", emoji: "⚖️" },
      { id: "b2-2", deckId: "b2-career-negotiation", word: "Voraussetzung", article: "die", plural: "die Voraussetzungen", ipa: "[foˈʁaʊ̯sˌzɛtsʊŋ]", partOfSpeech: "Noun", english: "prerequisite / requirement", germanDef: "Bedingung, die vorher erfüllt sein muss", exampleDe: "Gute Deutschkenntnisse sind eine wichtige Voraussetzung.", exampleEn: "Good German skills are an important prerequisite.", emoji: "🔑" },
      { id: "b2-3", deckId: "b2-career-negotiation", word: "verhandeln", ipa: "[fɛɐ̯ˈhandl̩n]", partOfSpeech: "Verb", english: "to negotiate", germanDef: "miteinander sprechen, um eine Einigung zu erzielen", exampleDe: "Die Teams verhandeln über das neue Projektbudget.", exampleEn: "The teams are negotiating the new project budget.", emoji: "🤝" },
      { id: "b2-4", deckId: "b2-career-negotiation", word: "nachhaltig", ipa: "[ˈnaːxhaltɪç]", partOfSpeech: "Adjective", english: "sustainable / lasting", germanDef: "so gestaltet, dass es langfristig positiv wirkt", exampleDe: "Wir brauchen eine nachhaltige Strategie für die Zukunft.", exampleEn: "We need a sustainable strategy for the future.", emoji: "♻️" },
      { id: "b2-5", deckId: "b2-career-negotiation", word: "Verantwortung", article: "die", plural: "—", ipa: "[fɛɐ̯ˈʔantvɔʁtʊŋ]", partOfSpeech: "Noun", english: "responsibility", germanDef: "Pflicht, für eine Aufgabe oder Entscheidung einzustehen", exampleDe: "Sie übernimmt viel Verantwortung im neuen Team.", exampleEn: "She takes on a lot of responsibility in the new team.", emoji: "🧭" },
      { id: "b2-6", deckId: "b2-career-negotiation", word: "Herausforderung", article: "die", plural: "die Herausforderungen", ipa: "[hɛˈʁaʊ̯sfɔʁdəʁʊŋ]", partOfSpeech: "Noun", english: "challenge", germanDef: "schwierige Aufgabe, die besonderen Einsatz erfordert", exampleDe: "Die Digitalisierung stellt Betriebe vor neue Herausforderungen.", exampleEn: "Digitalization presents companies with new challenges.", emoji: "🏔️" },
      { id: "b2-7", deckId: "b2-career-negotiation", word: "Vereinbarung", article: "die", plural: "die Vereinbarungen", ipa: "[fɛɐ̯ˈʔaɪ̯nbaːʁʊŋ]", partOfSpeech: "Noun", english: "agreement / arrangement", germanDef: "gemeinsam getroffene Abmachung zwischen Partnern", exampleDe: "Die neue Betriebsvereinbarung regelt das Homeoffice.", exampleEn: "The new company agreement regulates remote work.", emoji: "📝" },
      { id: "b2-8", deckId: "b2-career-negotiation", word: "umsetzen", ipa: "[ˈʊmˌzɛtsn̩]", partOfSpeech: "Verb", english: "to implement / put into practice", germanDef: "einen Plan oder eine Idee realisieren", exampleDe: "Die Vorschläge lassen sich bis Herbst realistisch umsetzen.", exampleEn: "The proposals can realistically be implemented by autumn.", emoji: "🚀" },
      { id: "b2-9", deckId: "b2-career-negotiation", word: "gewährleisten", ipa: "[ɡəˈvɛːɐ̯ˌlaɪ̯stn̩]", partOfSpeech: "Verb", english: "to guarantee / ensure", germanDef: "sicherstellen, dass etwas zuverlässig funktioniert", exampleDe: "Qualitätskontrollen sollen die Sicherheit jederzeit gewährleisten.", exampleEn: "Quality checks are meant to ensure safety at all times.", emoji: "🛡️" },
      { id: "b2-10", deckId: "b2-career-negotiation", word: "effizient", ipa: "[ɛfiˈtsi̯ɛnt]", partOfSpeech: "Adjective", english: "efficient", germanDef: "mit möglichst wenig Aufwand ein optimales Ergebnis erzielend", exampleDe: "Kurze Stand-ups machen Besprechungen deutlich effizienter.", exampleEn: "Short stand-ups make meetings noticeably more efficient.", emoji: "⚡" },
    ],
  },
  {
    id: "goethe-b2-debates-media",
    title: "Goethe B2 · Gesellschaft, Forum & Argumentation",
    subtitle: "High-precision connectors and discussion nouns for Goethe-Zertifikat B2",
    level: "b2",
    track: "goethe",
    slug: "debates-and-media",
    isFreeSample: true,
    words: [
      { id: "gb2-1", deckId: "goethe-b2-debates-media", word: "Stellungnahme", article: "die", plural: "die Stellungnahmen", ipa: "[ˈʃtɛlʊŋˌnaːmə]", partOfSpeech: "Noun", english: "official statement / opinion piece", germanDef: "begründete Position zu einer Streitfrage", exampleDe: "In meiner Stellungnahme wäge ich Nutzen und Risiken ab.", exampleEn: "In my position statement I weigh benefits and risks.", emoji: "📣" },
      { id: "gb2-2", deckId: "goethe-b2-debates-media", word: "Gleichberechtigung", article: "die", plural: "—", ipa: "[ˈɡlaɪ̯çbəˌʁɛçtɪɡʊŋ]", partOfSpeech: "Noun", english: "equal rights / equality", germanDef: "gleiche Chancen und Rechte für alle Menschen", exampleDe: "Gleichberechtigung am Arbeitsplatz bleibt ein zentrales Ziel.", exampleEn: "Equality in the workplace remains a central goal.", emoji: "⚖️" },
      { id: "gb2-3", deckId: "goethe-b2-debates-media", word: "Lebensqualität", article: "die", plural: "—", ipa: "[ˈleːbn̩skvaliˌtɛːt]", partOfSpeech: "Noun", english: "quality of life", germanDef: "Wohlbefinden in Gesundheit, Freizeit und Wohnumfeld", exampleDe: "Autofreie Innenstädte steigern oft die Lebensqualität.", exampleEn: "Car-free city centers often increase quality of life.", emoji: "🌳" },
      { id: "gb2-4", deckId: "goethe-b2-debates-media", word: "Datenschutz", article: "der", plural: "—", ipa: "[ˈdaːtn̩ˌʃʊts]", partOfSpeech: "Noun", english: "data privacy / protection", germanDef: "Schutz persönlicher Informationen vor Missbrauch", exampleDe: "Beim Online-Unterricht spielt der Datenschutz eine große Rolle.", exampleEn: "Data privacy plays a major role in online teaching.", emoji: "🔒" },
      { id: "gb2-5", deckId: "goethe-b2-debates-media", word: "Alternativen", article: "die", plural: "die Alternativen", ipa: "[altɛʁnaˈtiːvn̩]", partOfSpeech: "Noun", english: "alternatives", germanDef: "andere Möglichkeiten neben der üblichen Lösung", exampleDe: "Welche Alternativen gibt es zum Kurzstreckenflug?", exampleEn: "What alternatives exist to short-haul flights?", emoji: "🔀" },
      { id: "gb2-6", deckId: "goethe-b2-debates-media", word: "abwägen", ipa: "[ˈapˌvɛːɡn̩]", partOfSpeech: "Verb", english: "to weigh up (pros & cons)", germanDef: "Gründe für und gegen etwas sorgfältig vergleichen", exampleDe: "Vor dem Umzug muss man Kosten und Zeitgewinn genau abwägen.", exampleEn: "Before moving one must carefully weigh costs and time saved.", emoji: "⚖️" },
      { id: "gb2-7", deckId: "goethe-b2-debates-media", word: "befürworten", ipa: "[bəˈfyːɐ̯vɔʁtn̩]", partOfSpeech: "Verb", english: "to advocate / support", germanDef: "sich klar für einen Vorschlag oder eine Maßnahme aussprechen", exampleDe: "Die Mehrheit befürwortet den Ausbau der Radwege.", exampleEn: "The majority supports expanding bicycle lanes.", emoji: "🙌" },
      { id: "gb2-8", deckId: "goethe-b2-debates-media", word: "kritisch", ipa: "[ˈkʁiːtɪʃ]", partOfSpeech: "Adjective", english: "critical / analytical", germanDef: "genau prüfend und nicht unbesehen übernehmend", exampleDe: "Wir sollten digitale Quellen immer kritisch hinterfragen.", exampleEn: "We should always question digital sources critically.", emoji: "🧐" },
      { id: "gb2-9", deckId: "goethe-b2-debates-media", word: "umstritten", ipa: "[ʊmˈʃtʁɪtn̩]", partOfSpeech: "Adjective", english: "controversial / disputed", germanDef: "mit sehr unterschiedlichen Meinungen diskutiert", exampleDe: "Die neue Tempolimit-Regelung ist politisch umstritten.", exampleEn: "The new speed limit regulation is politically controversial.", emoji: "💬" },
      { id: "gb2-10", deckId: "goethe-b2-debates-media", word: "langfristig", ipa: "[ˈlaŋfʁɪstɪç]", partOfSpeech: "Adjective", english: "long-term", germanDef: "auf einen langen Zeitraum ausgelegt", exampleDe: "Bildung zahlt sich langfristig für die gesamte Gesellschaft aus.", exampleEn: "Education pays off in the long term for all of society.", emoji: "📈" },
    ],
  },
  {
    id: "telc-b2-workplace-formal",
    title: "telc B2 · Beschwerde, Beruf & Sprachbausteine",
    subtitle: "Formal complaint, administration, and business registers for telc Deutsch B2",
    level: "b2",
    track: "telc",
    slug: "workplace-formal",
    isFreeSample: true,
    words: [
      { id: "tb2-1", deckId: "telc-b2-workplace-formal", word: "Beschwerde", article: "die", plural: "die Beschwerden", ipa: "[bəˈʃveːɐ̯də]", partOfSpeech: "Noun", english: "formal complaint", germanDef: "offizielle Mitteilung über einen Mangel oder Fehler", exampleDe: "Wegen der ausgefallenen Heizung reiche ich eine Beschwerde ein.", exampleEn: "I am submitting a complaint due to the broken heating.", emoji: "📨" },
      { id: "tb2-2", deckId: "telc-b2-workplace-formal", word: "Erstattung", article: "die", plural: "die Erstattungen", ipa: "[ɛɐ̯ˈʃtatʊŋ]", partOfSpeech: "Noun", english: "reimbursement / refund", germanDef: "Rückzahlung von bereits bezahltem Geld", exampleDe: "Ich bitte um eine anteilige Erstattung der Kursgebühren.", exampleEn: "I request a partial refund of the course fees.", emoji: "💸" },
      { id: "tb2-3", deckId: "telc-b2-workplace-formal", word: "Unannehmlichkeit", article: "die", plural: "die Unannehmlichkeiten", ipa: "[ˈʊnʔanˌneːmlɪçkaɪ̯t]", partOfSpeech: "Noun", english: "inconvenience", germanDef: "ärgerliche Störung im geplanten Ablauf", exampleDe: "Wir bitten Sie, die entstandenen Unannehmlichkeiten zu entschuldigen.", exampleEn: "We ask you to excuse the inconvenience caused.", emoji: "🙏" },
      { id: "tb2-4", deckId: "telc-b2-workplace-formal", word: "Frist", article: "die", plural: "die Fristen", ipa: "[fʁɪst]", partOfSpeech: "Noun", english: "deadline / time limit", germanDef: "festgelegter Zeitraum bis zu einem spätesten Datum", exampleDe: "Bitte antworten Sie uns innerhalb einer Frist von zwei Wochen.", exampleEn: "Please reply within a deadline of two weeks.", emoji: "⏳" },
      { id: "tb2-5", deckId: "telc-b2-workplace-formal", word: "Sachverhalt", article: "der", plural: "die Sachverhalte", ipa: "[ˈzaxfɛɐ̯ˌhalt]", partOfSpeech: "Noun", english: "facts of the case / situation", germanDef: "die tatsächlichen Umstände eines Vorgangs", exampleDe: "Bitte schildern Sie den Sachverhalt möglichst präzise.", exampleEn: "Please describe the facts of the situation as precisely as possible.", emoji: "📑" },
      { id: "tb2-6", deckId: "telc-b2-workplace-formal", word: "Abteilung", article: "die", plural: "die Abteilungen", ipa: "[apˈtaɪ̯lʊŋ]", partOfSpeech: "Noun", english: "department", germanDef: "spezialisierter Bereich innerhalb einer Firma oder Behörde", exampleDe: "Unsere Abteilung sucht ab Mai eine Projektleitung.", exampleEn: "Our department is looking for a project lead starting in May.", emoji: "🏢" },
      { id: "tb2-7", deckId: "telc-b2-workplace-formal", word: "beanspruchen", ipa: "[bəˈʔanˌʃpʁʊxn̩]", partOfSpeech: "Verb", english: "to claim / require (time/resources)", germanDef: "etwas für sich fordern oder viel Zeit benötigen", exampleDe: "Die Einarbeitung wird etwa vier Wochen beanspruchen.", exampleEn: "Onboarding will require about four weeks.", emoji: "📊" },
      { id: "tb2-8", deckId: "telc-b2-workplace-formal", word: "reklamieren", ipa: "[ʁeklaˈmiːʁən]", partOfSpeech: "Verb", english: "to complain / report a defect", germanDef: "einen Fehler bei einer gelieferten Ware offiziell melden", exampleDe: "Sie können die beschädigte Lieferung innerhalb von 14 Tagen reklamieren.", exampleEn: "You can report the damaged delivery within 14 days.", emoji: "📦" },
      { id: "tb2-9", deckId: "telc-b2-workplace-formal", word: "angemessen", ipa: "[ˈanɡəˌmɛsn̩]", partOfSpeech: "Adjective", english: "appropriate / reasonable", germanDef: "zu der Situation genau passend und fair", exampleDe: "Wir schlagen eine angemessene Entschädigung vor.", exampleEn: "We propose appropriate compensation.", emoji: "✅" },
      { id: "tb2-10", deckId: "telc-b2-workplace-formal", word: "verbindlich", ipa: "[fɛɐ̯ˈbɪntlɪç]", partOfSpeech: "Adjective", english: "binding / mandatory", germanDef: "rechtlich oder organisatorisch fest geltend", exampleDe: "Die Anmeldung zum Prüfungstermin ist nach Bestätigung verbindlich.", exampleEn: "Registration for the exam date is binding after confirmation.", emoji: "📌" },
    ],
  },

  // ===================== C1 (3 decks: testdaf, goethe, telc) =====================
  {
    id: "c1-academic-discourse",
    title: "C1 & TestDaF · Academic Discourse & Research",
    subtitle: "High-level nominalizations, precision verbs, and essay connectors",
    level: "c1",
    track: "testdaf",
    slug: "academic-discourse",
    isFreeSample: true,
    words: [
      { id: "c1-1", deckId: "c1-academic-discourse", word: "Erkenntnis", article: "die", plural: "die Erkenntnisse", ipa: "[ɛɐ̯ˈkɛntnɪs]", partOfSpeech: "Noun", english: "insight / finding", germanDef: "neues Wissen aus Forschung oder Beobachtung", exampleDe: "Die aktuelle Studie liefert wertvolle Erkenntnisse.", exampleEn: "The current study provides valuable findings.", emoji: "🔬" },
      { id: "c1-2", deckId: "c1-academic-discourse", word: "Zusammenhang", article: "der", plural: "die Zusammenhänge", ipa: "[tsuˈzamənhaŋ]", partOfSpeech: "Noun", english: "context / correlation", germanDef: "Verbindung zwischen mehreren Phänomenen", exampleDe: "Zwischen Bildung und Einkommen besteht ein klarer Zusammenhang.", exampleEn: "There is a clear correlation between education and income.", emoji: "🔗" },
      { id: "c1-3", deckId: "c1-academic-discourse", word: "prägnant", ipa: "[pʁɛˈɡnant]", partOfSpeech: "Adjective", english: "concise & precise", germanDef: "kurz, klar und besonders treffend formuliert", exampleDe: "Er fasste die Thesen äußerst prägnant zusammen.", exampleEn: "He summarized the theses extraordinarily concisely.", emoji: "🎯" },
      { id: "c1-4", deckId: "c1-academic-discourse", word: "widersprechen", ipa: "[viːdɐˈʃpʁɛçn̩]", partOfSpeech: "Verb", english: "to contradict (+ Dativ)", germanDef: "eine andere Meinung äußern oder widerlegen", exampleDe: "Diese Daten widersprechen der früheren Hypothese.", exampleEn: "These data contradict the earlier hypothesis.", emoji: "⚡" },
      { id: "c1-5", deckId: "c1-academic-discourse", word: "Auswirkung", article: "die", plural: "die Auswirkungen", ipa: "[ˈaʊ̯svɪʁkʊŋ]", partOfSpeech: "Noun", english: "impact / consequence", germanDef: "Folge einer Entwicklung auf einen Bereich", exampleDe: "Die Reform hat langfristige Auswirkungen auf den Arbeitsmarkt.", exampleEn: "The reform has long-term impacts on the labor market.", emoji: "🌊" },
      { id: "c1-6", deckId: "c1-academic-discourse", word: "Hypothese", article: "die", plural: "die Hypothesen", ipa: "[hypoˈteːzə]", partOfSpeech: "Noun", english: "hypothesis", germanDef: "wissenschaftliche Annahme, die überprüft werden muss", exampleDe: "Das Experiment bestätigt die ursprüngliche Hypothese nur teilweise.", exampleEn: "The experiment only partially confirms the initial hypothesis.", emoji: "🧪" },
      { id: "c1-7", deckId: "c1-academic-discourse", word: "Kausalität", article: "die", plural: "—", ipa: "[kaʊ̯zaliˈtɛːt]", partOfSpeech: "Noun", english: "causality", germanDef: "Zusammenhang zwischen Ursache und Wirkung", exampleDe: "Eine statistische Korrelation beweist noch keine Kausalität.", exampleEn: "A statistical correlation does not yet prove causality.", emoji: "🔄" },
      { id: "c1-8", deckId: "c1-academic-discourse", word: "differenzieren", ipa: "[dɪfəʁɛnˈtsiːʁən]", partOfSpeech: "Verb", english: "to differentiate / distinguish", germanDef: "feine Unterschiede genau erkennen und darstellen", exampleDe: "Man muss zwischen kurzfristigen Effekten und Trends differenzieren.", exampleEn: "One must differentiate between short-term effects and trends.", emoji: "🔍" },
      { id: "c1-9", deckId: "c1-academic-discourse", word: "belegen", ipa: "[bəˈleːɡn̩]", partOfSpeech: "Verb", english: "to substantiate / prove with evidence", germanDef: "durch Fakten, Quellen oder Zahlen nachweisen", exampleDe: "Langzeitdaten belegen den Anstieg deutlich.", exampleEn: "Long-term data clearly substantiate the increase.", emoji: "📊" },
      { id: "c1-10", deckId: "c1-academic-discourse", word: "empirisch", ipa: "[ɛmˈpiːʁɪʃ]", partOfSpeech: "Adjective", english: "empirical", germanDef: "auf Beobachtungen, Messungen und Experimenten beruhend", exampleDe: "Für diese These fehlen bislang empirische Belege.", exampleEn: "Empirical evidence is lacking for this thesis so far.", emoji: "📐" },
    ],
  },
  {
    id: "goethe-c1-research-policy",
    title: "Goethe C1 · Gesellschaftsanalyse & Fachpresse",
    subtitle: "Editorial nuance, institutional terminology, and nominal style for Goethe C1",
    level: "c1",
    track: "goethe",
    slug: "research-and-policy",
    isFreeSample: true,
    words: [
      { id: "gc1-1", deckId: "goethe-c1-research-policy", word: "Rahmenbedingungen", article: "die", plural: "die Rahmenbedingungen", ipa: "[ˈʁaːmənbəˌdɪŋʊŋən]", partOfSpeech: "Noun", english: "framework conditions", germanDef: "allgemeine wirtschaftliche oder rechtliche Grundlagen", exampleDe: "Verlässliche Rahmenbedingungen fördern Investitionen in Forschung.", exampleEn: "Reliable framework conditions foster investment in research.", emoji: "🏛️" },
      { id: "gc1-2", deckId: "goethe-c1-research-policy", word: "Wandel", article: "der", plural: "—", ipa: "[ˈvandl̩]", partOfSpeech: "Noun", english: "transformation / structural shift", germanDef: "tiefgreifende Veränderung über einen längeren Zeitraum", exampleDe: "Der demografische Wandel verändert Städte und Regionen.", exampleEn: "Demographic transformation changes cities and regions.", emoji: "🔄" },
      { id: "gc1-3", deckId: "goethe-c1-research-policy", word: "Akzeptanz", article: "die", plural: "—", ipa: "[aktsɛpˈtants]", partOfSpeech: "Noun", english: "public acceptance", germanDef: "Bereitschaft in der Bevölkerung, eine Regelung anzunehmen", exampleDe: "Transparenz erhöht die gesellschaftliche Akzeptanz neuer Gesetze.", exampleEn: "Transparency increases public acceptance of new laws.", emoji: "🤝" },
      { id: "gc1-4", deckId: "goethe-c1-research-policy", word: "Spannungsfeld", article: "das", plural: "die Spannungsfelder", ipa: "[ˈʃpanʊŋsˌfɛlt]", partOfSpeech: "Noun", english: "area of tension / conflict", germanDef: "Bereich, in dem gegensätzliche Interessen aufeinandertreffen", exampleDe: "Die Debatte bewegt sich im Spannungsfeld zwischen Freiheit und Schutz.", exampleEn: "The debate moves within the tension between freedom and protection.", emoji: "⚡" },
      { id: "gc1-5", deckId: "goethe-c1-research-policy", word: "Abwägung", article: "die", plural: "die Abwägungen", ipa: "[ˈapˌvɛːɡʊŋ]", partOfSpeech: "Noun", english: "careful balancing / consideration", germanDef: "gründliche Prüfung konkurrierender Argumente", exampleDe: "Nach sorgfältiger Abwägung entschied sich der Rat dagegen.", exampleEn: "After careful balancing the council decided against it.", emoji: "⚖️" },
      { id: "gc1-6", deckId: "goethe-c1-research-policy", word: "hinterfragen", ipa: "[hɪntɐˈfʁaːɡn̩]", partOfSpeech: "Verb", english: "to critically scrutinize", germanDef: "etwas Selbstverständliches auf Wahrheit und Sinn prüfen", exampleDe: "Studierende sollten überlieferte Annahmen stets hinterfragen.", exampleEn: "Students should always scrutinize received assumptions.", emoji: "🧐" },
      { id: "gc1-7", deckId: "goethe-c1-research-policy", word: "entgegenwirken", ipa: "[ɛntˈɡeːɡn̩ˌvɪʁkn̩]", partOfSpeech: "Verb", english: "to counteract (+ Dativ)", germanDef: "Maßnahmen ergreifen, um einer negativen Tendenz zu bremsen", exampleDe: "Frühe Förderung kann Bildungsungleichheit wirksam entgegenwirken.", exampleEn: "Early support can effectively counteract educational inequality.", emoji: "🛡️" },
      { id: "gc1-8", deckId: "goethe-c1-research-policy", word: "hervorheben", ipa: "[hɛɐ̯ˈfoːɐ̯ˌheːbn̩]", partOfSpeech: "Verb", english: "to emphasize / highlight", germanDef: "einen bestimmten Punkt besonders betonen", exampleDe: "Der Bericht hebt die Bedeutung qualifizierter Lehrkräfte hervor.", exampleEn: "The report emphasizes the importance of qualified teachers.", emoji: "✨" },
      { id: "gc1-9", deckId: "goethe-c1-research-policy", word: "ambivalent", ipa: "[ambivaˈlɛnt]", partOfSpeech: "Adjective", english: "ambivalent", germanDef: "zugleich positiv und negativ bewertet; zwiespältig", exampleDe: "Die Befunde zur neuen Arbeitswelt bleiben ambivalent.", exampleEn: "Findings on the new world of work remain ambivalent.", emoji: "🌗" },
      { id: "gc1-10", deckId: "goethe-c1-research-policy", word: "plausibel", ipa: "[plaʊ̯ˈziːbl̩]", partOfSpeech: "Adjective", english: "plausible / convincing", germanDef: "logisch nachvollziehbar und glaubwürdig", exampleDe: "Diese Erklärung erscheint angesichts der Zahlen durchaus plausibel.", exampleEn: "This explanation seems entirely plausible given the figures.", emoji: "✅" },
    ],
  },
  {
    id: "telc-c1-hochschule-seminar",
    title: "telc C1 Hochschule · Wissenschaft & Sprachbausteine",
    subtitle: "University-entry academic vocabulary, cohesion markers, and seminar phrasing",
    level: "c1",
    track: "telc",
    slug: "hochschule-seminar",
    isFreeSample: true,
    words: [
      { id: "tc1-1", deckId: "telc-c1-hochschule-seminar", word: "Schlussfolgerung", article: "die", plural: "die Schlussfolgerungen", ipa: "[ˈʃlʊsˌfɔlɡəʁʊŋ]", partOfSpeech: "Noun", english: "conclusion / inference", germanDef: "logisches Ergebnis am Ende einer Argumentation", exampleDe: "Aus den Tabellen lässt sich eine eindeutige Schlussfolgerung ziehen.", exampleEn: "An unambiguous conclusion can be drawn from the tables.", emoji: "📌" },
      { id: "tc1-2", deckId: "telc-c1-hochschule-seminar", word: "Sachlage", article: "die", plural: "—", ipa: "[ˈzaxˌlaːɡə]", partOfSpeech: "Noun", english: "state of affairs / facts", germanDef: "Gesamtheit der belegbaren Tatsachen zu einem Thema", exampleDe: "Angesichts dieser Sachlage empfiehlt sich eine Neubewertung.", exampleEn: "In light of this state of affairs, a reassessment is advisable.", emoji: "📂" },
      { id: "tc1-3", deckId: "telc-c1-hochschule-seminar", word: "Relevanz", article: "die", plural: "—", ipa: "[ʁeleˈvants]", partOfSpeech: "Noun", english: "relevance / significance", germanDef: "wissenschaftliche oder praktische Bedeutsamkeit", exampleDe: "Die theoretische Relevanz der Arbeit ist unbestritten.", exampleEn: "The theoretical relevance of the paper is undisputed.", emoji: "🎯" },
      { id: "tc1-4", deckId: "telc-c1-hochschule-seminar", word: "Methodik", article: "die", plural: "die Methodiken", ipa: "[meˈtoːdɪk]", partOfSpeech: "Noun", english: "methodology", germanDef: "planmäßiges wissenschaftliches Vorgehen bei einer Untersuchung", exampleDe: "Im zweiten Kapitel erläutert die Autorin ihre Methodik.", exampleEn: "In the second chapter the author explains her methodology.", emoji: "🧭" },
      { id: "tc1-5", deckId: "telc-c1-hochschule-seminar", word: "Kernaussage", article: "die", plural: "die Kernaussagen", ipa: "[ˈkɛʁnˌʔaʊ̯szaːɡə]", partOfSpeech: "Noun", english: "core thesis / main point", germanDef: "der wichtigste Gedanke eines wissenschaftlichen Textes", exampleDe: "Fassen Sie die Kernaussage des Absatzes in einem Satz zusammen.", exampleEn: "Summarize the core statement of the paragraph in one sentence.", emoji: "💎" },
      { id: "tc1-6", deckId: "telc-c1-hochschule-seminar", word: "verifizieren", ipa: "[veʁifiˈtsiːʁən]", partOfSpeech: "Verb", english: "to verify / confirm", germanDef: "die Richtigkeit einer Aussage durch Prüfung nachweisen", exampleDe: "Die Messergebnisse ließen sich in drei Laboren verifizieren.", exampleEn: "The measurement results could be verified in three labs.", emoji: "✔️" },
      { id: "tc1-7", deckId: "telc-c1-hochschule-seminar", word: "einhergehen", ipa: "[aɪ̯nˈheːɐ̯ˌɡeːən]", partOfSpeech: "Verb", english: "to go hand in hand (+ mit)", germanDef: "gleichzeitig als Begleiterscheinung auftreten", exampleDe: "Technischer Fortschritt geht oft mit neuen Berufsbildern einher.", exampleEn: "Technical progress often goes hand in hand with new job profiles.", emoji: "🔗" },
      { id: "tc1-8", deckId: "telc-c1-hochschule-seminar", word: "relativieren", ipa: "[ʁelatiˈviːʁən]", partOfSpeech: "Verb", english: "to put into perspective / qualify", germanDef: "eine absolute Behauptung durch Gegenbeispiele einschränken", exampleDe: "Neuere Untersuchungen relativieren diese pauschale Behauptung.", exampleEn: "More recent studies qualify this sweeping claim.", emoji: "⚖️" },
      { id: "tc1-9", deckId: "telc-c1-hochschule-seminar", word: "kohärent", ipa: "[kohɛˈʁɛnt]", partOfSpeech: "Adjective", english: "coherent / logically consistent", germanDef: "inhaltlich schlüssig und gut verknüpft", exampleDe: "Eine überzeugende Stellungnahme muss argumentativ kohärent sein.", exampleEn: "A convincing statement must be argumentatively coherent.", emoji: "🧩" },
      { id: "tc1-10", deckId: "telc-c1-hochschule-seminar", word: "unerlässlich", ipa: "[ʊnʔɛɐ̯ˈlɛslɪç]", partOfSpeech: "Adjective", english: "essential / indispensable", germanDef: "unbedingt notwendig, um ein Ziel zu erreichen", exampleDe: "Präzises Zitieren ist für wissenschaftliche Hausarbeiten unerlässlich.", exampleEn: "Precise citation is indispensable for academic term papers.", emoji: "🔑" },
    ],
  },
];

export function getVocabLevelStats() {
  return (["a1", "a2", "b1", "b2", "c1"] as const).map((lvl) => {
    const decks = VOCAB_DECKS.filter((d) => d.level === lvl);
    const words = decks.reduce((sum, d) => sum + d.words.length, 0);
    return {
      level: lvl,
      label: VOCAB_LEVEL_DESCRIPTIONS[lvl].label,
      words,
      decks: decks.length,
      desc: VOCAB_LEVEL_DESCRIPTIONS[lvl].desc,
    };
  });
}

export function getVocabTrackStats(track: VocabDeck["track"]) {
  const decks = VOCAB_DECKS.filter((d) => d.track === track);
  const words = decks.reduce((sum, d) => sum + d.words.length, 0);
  const levels = decks.map((d) => d.level.toUpperCase());
  return { words, decks: decks.length, levels };
}

export function getTotalVocabWordCount() {
  return VOCAB_DECKS.reduce((sum, d) => sum + d.words.length, 0);
}
