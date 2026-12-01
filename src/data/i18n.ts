export type Locale = "en" | "de";

export interface UIStrings {
  promo: {
    badge: string;
    text: string;
    cta: string;
    pause: string;
    resume: string;
  };
  nav: {
    home: string;
    mockTests: string;
    pricing: string;
    examPrep: string;
    contact: string;
    dashboard: string;
    tools: string;
    more: string;
    vocabulary: string;
    notebook: string;
    levelTest: string;
    liveTeacher: string;
    community: string;
    grammar: string;
    blog: string;
    mobileApps: string;
    onlineClass: string;
    signIn: string;
    signOut: string;
  };
  hero: {
    pill: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustLine: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  sections: {
    chooseExamTitle: string;
    chooseExamSubtitle: string;
    startPractice: string;
    moreWaysTitle: string;
    moreWaysSubtitle: string;
    workflowEyebrow: string;
    workflowTitle: string;
    dailyTitle: string;
    dailySubtitle: string;
    pausePreview: string;
    resumePreview: string;
    highlightsTitle: string;
    pricingTitle: string;
    pricingSubtitle: string;
    blogTitle: string;
    blogSubtitle: string;
    viewAllGuides: string;
  };
  footer: {
    tagline: string;
    disclaimer: string;
    reportIssue: string;
    shareFeedback: string;
    impressum: string;
    privacy: string;
    terms: string;
  };
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  en: {
    promo: {
      badge: "100% FREE",
      text: "All Goethe, TELC, ÖSD, DTZ & TestDaF drills, mock exams, and Frau Weber AI are 100% free forever",
      cta: "Take Free Level Test",
      pause: "Pause banner scroll",
      resume: "Resume banner scroll",
    },
    nav: {
      home: "Home",
      mockTests: "Mock Tests",
      pricing: "Pricing",
      examPrep: "Exam Preparation",
      contact: "Contact",
      dashboard: "Dashboard",
      tools: "Tools",
      more: "More",
      vocabulary: "Vocabulary",
      notebook: "My Notebook",
      levelTest: "German Level Test",
      liveTeacher: "Live AI Teacher",
      community: "Community",
      grammar: "Grammar",
      blog: "Blog",
      mobileApps: "Mobile Apps",
      onlineClass: "Online Class",
      signIn: "Sign In",
      signOut: "Sign Out",
    },
    hero: {
      pill: "PRACTICE SMARTER. PASS WITH CONFIDENCE",
      title: "Prepare for Your German Exams",
      subtitle:
        "Structured exam drills for Goethe, TELC, ÖSD, DTZ, and TestDaF—paired with timed mock exams, illustrated vocabulary decks, and instant AI feedback from Frau Weber.",
      ctaPrimary: "Get Started Free",
      ctaSecondary: "View Mock Tests",
      trustLine: "All 5 official CEFR exam formats from A1 to C1 · 100% free",
      card1Title: "Practice Questions for Levels A1–C1",
      card1Desc:
        "Targeted Lesen, Hören, Schreiben, and Sprechen exercises modeled on official exam formats.",
      card2Title: "AI Writing Evaluation",
      card2Desc:
        "Receive CEFR-aligned rubric scoring, grammar notes, and Redemittel tips from Frau Weber.",
      card3Title: "Exam Success",
      card3Desc:
        "Track accuracy by Teil, build daily streaks, and simulate real exam timing before test day.",
    },
    sections: {
      chooseExamTitle: "Choose Your German Exam",
      chooseExamSubtitle:
        "Pick your official exam body and level to jump straight into section-by-section training.",
      startPractice: "Start Practice",
      moreWaysTitle: "More Ways to Prepare",
      moreWaysSubtitle:
        "Strengthen your fundamentals every day with placement checks, mock exams, grammar, and vocabulary.",
      workflowEyebrow: "A SMARTER WAY TO PREPARE",
      workflowTitle: "Everything you need from A1 basics to C1 exam mastery",
      dailyTitle: "Build your German, a little every day",
      dailySubtitle:
        "Try interactive grammar, flashcards, and word games right here—no account needed.",
      pausePreview: "Pause preview",
      resumePreview: "Resume preview",
      highlightsTitle: "Designed for real exam day performance",
      pricingTitle: "100% Free Forever",
      pricingSubtitle:
        "Every exam track, timed mock test, grammar collection, vocabulary deck, and Frau Weber AI session is completely free with no subscriptions.",
      blogTitle: "Latest from the Blog",
      blogSubtitle:
        "Actionable exam blueprints, Redemittel checklists, and study strategies.",
      viewAllGuides: "View all guides",
    },
    footer: {
      tagline:
        "Learn German with AI helps international learners prepare effectively for Goethe, TELC, ÖSD, DTZ, and TestDaF exams with realistic practice and AI coaching.",
      disclaimer:
        "Independent preparation platform. Not affiliated with or endorsed by Goethe-Institut, telc gGmbH, ÖSD, TestDaF-Institut, or BAMF.",
      reportIssue: "Report an Issue",
      shareFeedback: "Share Feedback",
      impressum: "Legal Notice",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },
  de: {
    promo: {
      badge: "100% KOSTENLOS",
      text: "Alle Goethe-, TELC-, ÖSD-, DTZ- & TestDaF-Übungen, Modelltests und Frau Weber KI sind komplett kostenlos",
      cta: "Einstufungstest starten",
      pause: "Laufband pausieren",
      resume: "Laufband fortsetzen",
    },
    nav: {
      home: "Startseite",
      mockTests: "Modelltests",
      pricing: "Preise",
      examPrep: "Prüfungsvorbereitung",
      contact: "Kontakt",
      dashboard: "Dashboard",
      tools: "Lern-Tools",
      more: "Mehr",
      vocabulary: "Wortschatz",
      notebook: "Mein Notizbuch",
      levelTest: "Einstufungstest",
      liveTeacher: "Live-KI-Lehrerin",
      community: "Lern-Community",
      grammar: "Grammatik",
      blog: "Ratgeber & Blog",
      mobileApps: "Mobile Apps",
      onlineClass: "Einzelunterricht",
      signIn: "Anmelden",
      signOut: "Abmelden",
    },
    hero: {
      pill: "GEZIELT ÜBEN. SICHER BESTEHEN",
      title: "Bereite dich optimal auf deine Deutschprüfung vor",
      subtitle:
        "Strukturierte Übungen für Goethe, TELC, ÖSD, DTZ und TestDaF – mit realistischen Modelltests, illustriertem Wortschatz und direktem KI-Feedback von Frau Weber.",
      ctaPrimary: "Kostenlos starten",
      ctaSecondary: "Modelltests ansehen",
      trustLine: "Alle 5 offiziellen GER-Prüfungsformate von A1 bis C1 · 100% kostenlos",
      card1Title: "Übungsaufgaben für Niveau A1–C1",
      card1Desc:
        "Gezielte Aufgaben für Lesen, Hören, Schreiben und Sprechen nach offiziellem Prüfungsformat.",
      card2Title: "KI-Schreibbewertung",
      card2Desc:
        "Erhalte eine GER-gerechte Bewertung, Grammatikhinweise und Redemittel von Frau Weber.",
      card3Title: "Prüfungserfolg",
      card3Desc:
        "Verfolge deine Genauigkeit pro Teil und trainiere unter echten Zeitbedingungen.",
    },
    sections: {
      chooseExamTitle: "Wähle deine Deutschprüfung",
      chooseExamSubtitle:
        "Wähle Prüfungsanbieter und Niveau für dein gezieltes Teil-für-Teil-Training.",
      startPractice: "Training starten",
      moreWaysTitle: "Weitere Lernwege",
      moreWaysSubtitle:
        "Festige täglich deine Grundlagen mit Einstufungstest, Modelltests, Grammatik und Wortschatz.",
      workflowEyebrow: "INTELLIGENT VORBEREITEN",
      workflowTitle: "Alles, was du von A1 bis C1 zum Bestehen brauchst",
      dailyTitle: "Verbessere dein Deutsch – jeden Tag ein Stück",
      dailySubtitle:
        "Teste interaktive Grammatik, Lernkarten und Wortspiele direkt hier ohne Anmeldung.",
      pausePreview: "Vorschau pausieren",
      resumePreview: "Vorschau fortsetzen",
      highlightsTitle: "Entwickelt für echte Prüfungssituationen",
      pricingTitle: "100% Kostenlos – für immer",
      pricingSubtitle:
        "Alle Prüfungsmodule, Modelltests, Grammatik-Lektionen, Wortschatz-Decks und Frau Weber KI sind dauerhaft kostenlos.",
      blogTitle: "Aktuelles aus dem Blog",
      blogSubtitle:
        "Praxisnahe Prüfungsleitfäden, Redemittel-Listen und Lernstrategien.",
      viewAllGuides: "Alle Leitfäden ansehen",
    },
    footer: {
      tagline:
        "Learn German with AI unterstützt Lernende weltweit bei der Vorbereitung auf Goethe-, TELC-, ÖSD-, DTZ- und TestDaF-Prüfungen mit realistischen Aufgaben und KI-Coaching.",
      disclaimer:
        "Unabhängige Lernplattform. Keine offizielle Verbindung zu Goethe-Institut, telc gGmbH, ÖSD, TestDaF-Institut oder BAMF.",
      reportIssue: "Problem melden",
      shareFeedback: "Feedback geben",
      impressum: "Impressum",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
    },
  },
};
