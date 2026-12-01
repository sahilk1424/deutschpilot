export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  tags: string[];
  featured?: boolean;
  excerpt: string;
  introCallout: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    proTip?: string;
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
  templates?: { label: string; text: string }[];
  mistakes: { title: string; fix: string }[];
  checklist: string[];
  faqs: { q: string; a: string }[];
  practiceHref: string;
  practiceLabel: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "telc-b1-ultimate-guide",
    title: "TELC Deutsch B1: Complete Exam Blueprint, Timing & Passing Strategy",
    category: "Exam Guides",
    readTime: "8 min read",
    publishedAt: "2026-11-12",
    author: "Learn German with AI Editorial Team",
    tags: ["#TELC", "#B1", "#ExamGuide", "#MockTest"],
    featured: true,
    excerpt:
      "Master all four parts of TELC B1—Leseverstehen, Sprachbausteine, Hörverstehen, Schreiben, and Sprechen—with exact point thresholds and time pacing.",
    introCallout:
      "To pass TELC Deutsch B1, you need at least 60% in the written exam (135/225 points) AND at least 60% in the oral exam (45/75 points). Knowing how points are distributed saves you from wasting time on low-weight tasks.",
    sections: [
      {
        heading: "1. Written & Oral Structure at a Glance",
        paragraphs: [
          "TELC B1 pairs Reading Comprehension and Sprachbausteine into a single 90-minute block before Listening and Writing.",
        ],
        table: {
          headers: ["Section", "Duration", "Max Points", "Pass Threshold"],
          rows: [
            ["Leseverstehen + Sprachbausteine", "90 min", "105 pts", "Combined written ≥ 135/225"],
            ["Hörverstehen (Parts 1–3)", "~30 min", "75 pts", "Combined written ≥ 135/225"],
            ["Schreiben (Email/Letter)", "30 min", "45 pts", "Combined written ≥ 135/225"],
            ["Sprechen (3 Parts, paired)", "~15 min", "75 pts", "Oral ≥ 45/75 (60%)"],
          ],
        },
        proTip:
          "Never spend more than 20 minutes on Sprachbausteine—save at least 70 minutes for the three Leseverstehen sections.",
      },
      {
        heading: "2. High-Yield Strategy for Sprachbausteine & Lesen",
        paragraphs: [
          "In Leseverstehen Teil 2 (detail reading), read the questions first and underline qualifiers like 'nur', 'immer', 'meistens', or 'selten'. TELC distractors frequently flip a positive statement with a single adverb.",
          "In Sprachbausteine Teil 1, check the preposition and case BEFORE looking at the word choices—90% of errors come from overlooking Dative/Accusative prepositions or verb endings.",
        ],
        bullets: [
          "Eliminate impossible genders or verb conjugations immediately.",
          "Transfer answers to the answer sheet after each Teil, not in the final 60 seconds.",
        ],
      },
    ],
    templates: [
      {
        label: "TELC B1 Schreiben — Semi-Formal Opening & Closing",
        text: "Liebe(r) [Name], / Sehr geehrte(r) Frau/Herr [Name],\nvielen Dank für Ihre Nachricht! Ich habe mich sehr gefreut, von Ihnen zu hören.\n...\nIch würde mich sehr über eine schnelle Rückmeldung freuen.\nViele Grüße / Mit freundlichen Grüßen\n[Dein Name]",
      },
    ],
    mistakes: [
      {
        title: "Missing one of the four Leitpunkte in Schreiben",
        fix: "Tick off each bullet on your scratch paper as soon as you write 2 full sentences for it.",
      },
      {
        title: "Speaking in short yes/no turns in Sprechen Teil 3",
        fix: "Always add a reason ('weil...') and return a question ('Was hältst du davon?').",
      },
    ],
    checklist: [
      "Complete 2 full timed TELC B1 mock tests before exam week.",
      "Memorize 12 B1 planning Redemittel phrases for Sprechen Teil 3.",
      "Practice writing an 80–100 word email in under 25 minutes.",
    ],
    faqs: [
      {
        q: "Can I retake only the written or oral part of TELC B1?",
        a: "Yes. If you pass one part (≥60%) and fail the other, you can retake only the failed part within 12 months.",
      },
      {
        q: "Are dictionaries allowed in TELC B1?",
        a: "No, dictionaries and electronic devices are prohibited during the exam.",
      },
    ],
    practiceHref: "/telc/b1",
    practiceLabel: "Practice TELC B1 Sections",
  },
  {
    slug: "goethe-b1-modular-exam-guide",
    title: "Goethe-Zertifikat B1: How the 4 Independent Modules Work",
    category: "Exam Guides",
    readTime: "7 min read",
    publishedAt: "2026-11-08",
    author: "Learn German with AI Editorial Team",
    tags: ["#Goethe", "#B1", "#Modules", "#StudyTips"],
    excerpt:
      "Unlike TELC, Goethe B1 tests Lesen, Hören, Schreiben, and Sprechen as four separate modules. Here is how to prepare for each one.",
    introCallout:
      "Each Goethe-Zertifikat B1 module is scored out of 100 points, and 60 points passes that module independently.",
    sections: [
      {
        heading: "1. Module Breakdown & Timing",
        paragraphs: [
          "You can take all four modules in one day or book individual modules separately if you want to focus on one skill.",
        ],
        table: {
          headers: ["Module", "Duration", "Tasks", "Pass Score"],
          rows: [
            ["Lesen", "65 min", "5 Teile (30 items)", "60 / 100"],
            ["Hören", "40 min", "4 Teile (30 items)", "60 / 100"],
            ["Schreiben", "60 min", "3 tasks (Email, Forum, Apology)", "60 / 100"],
            ["Sprechen", "15 min", "3 parts (Plan, Presentation, Feedback)", "60 / 100"],
          ],
        },
        proTip:
          "In Schreiben, Task 2 (Forum post, ~80 words) and Task 1 (Personal email, ~80 words) carry 40 points each—spend 20–25 minutes on each, and 10 minutes on the short formal apology (Task 3, ~40 words).",
      },
    ],
    mistakes: [
      {
        title: "Using informal 'du' in Schreiben Aufgabe 3",
        fix: "Aufgabe 3 is always formal—use 'Sehr geehrte(r)...', 'Sie', and 'Mit freundlichen Grüßen'.",
      },
    ],
    checklist: [
      "Prepare a flexible 3-minute structure for Sprechen Teil 2 presentation.",
      "Drill Goethe B1 Lesen Teil 1–5 timing at least twice.",
    ],
    faqs: [
      {
        q: "How many times is the audio played in Goethe B1 Hören?",
        a: "Teil 1 and Teil 4 are played twice; Teil 2 and Teil 3 are played only once.",
      },
    ],
    practiceHref: "/goethe/b1",
    practiceLabel: "Practice Goethe B1",
  },
  {
    slug: "dtz-a2-b1-integration-exam-guide",
    title: "DTZ (Deutsch-Test für Zuwanderer): Reaching B1 for Citizenship & Residence",
    category: "Integration & Visa",
    readTime: "6 min read",
    publishedAt: "2026-11-02",
    author: "Learn German with AI Editorial Team",
    tags: ["#DTZ", "#B1", "#Einbürgerung", "#Integration"],
    excerpt:
      "Understand how the scaled A2–B1 DTZ exam awards B1 certification and what examiners look for in the photo description.",
    introCallout:
      "In the DTZ exam, you cannot 'fail' outright into zero—your combined performance places you at Below A2, A2, or B1. Most residence and citizenship paths require B1 overall.",
    sections: [
      {
        heading: "1. How DTZ Awards A2 vs. B1",
        paragraphs: [
          "To receive the B1 certificate on DTZ, you must achieve B1 in Sprechen AND B1 in at least one of the two receptive/written blocks (Hören/Lesen or Schreiben).",
        ],
        proTip:
          "Prioritize Hören/Lesen and Sprechen: passing both at B1 guarantees your overall B1 certificate even if Schreiben lands on A2.",
      },
    ],
    mistakes: [
      {
        title: "Only naming objects in DTZ Sprechen Teil 2",
        fix: "Go beyond 'I see a woman': describe what she is doing, guess why, and share a personal comparison.",
      },
    ],
    checklist: [
      "Practice describing 5 everyday workplace/family photos.",
      "Review formal vs. semi-formal DTZ letter openings.",
    ],
    faqs: [
      {
        q: "Does DTZ count for German citizenship?",
        a: "Yes, a DTZ certificate with overall result B1 satisfies the B1 German language requirement.",
      },
    ],
    practiceHref: "/dtz",
    practiceLabel: "Practice DTZ Sections",
  },
  {
    slug: "speaking-redemittel-b1-b2",
    title: "35 Essential Sprechen Redemittel for Goethe, TELC & ÖSD (B1–B2)",
    category: "Speaking Skills",
    readTime: "6 min read",
    publishedAt: "2026-10-25",
    author: "Frau Weber · Learn German with AI",
    tags: ["#Sprechen", "#Redemittel", "#B1", "#B2"],
    excerpt:
      "Plug-and-play German phrases for opening a presentation, agreeing politely, disagreeing diplomatically, and planning together.",
    introCallout:
      "Examiners score Interaction and Fluency heavily. Having automatic transition phrases frees your working memory for grammar and ideas.",
    sections: [
      {
        heading: "1. Phrases for Joint Planning & Discussion",
        paragraphs: [
          "Use these building blocks in any partner dialogue:",
        ],
        bullets: [
          "Suggesting: 'Wie wäre es, wenn wir…? / Ich hätte folgenden Vorschlag: …'",
          "Agreeing: 'Da stimme ich dir völlig zu. / Das leuchtet mir ein.'",
          "Polite disagreement: 'Das stimmt zwar, aber man sollte bedenken, dass…'",
          "Presenting: 'Zunächst möchte ich auf… eingehen. Anschließend komme ich zu…'",
        ],
      },
    ],
    mistakes: [
      {
        title: "Memorizing a rigid speech word-for-word",
        fix: "Memorize flexible sentence starters (Redemittel), then adapt your examples naturally.",
      },
    ],
    checklist: [
      "Test 5 new Redemittel out loud with Frau Weber in Live AI Teacher.",
    ],
    faqs: [
      {
        q: "Do I lose points if I pause to think?",
        a: "Short natural pauses are fine. Use filler phrases like 'Das ist eine interessante Frage, lassen Sie mich kurz überlegen...' instead of silence.",
      },
    ],
    practiceHref: "/live-teacher",
    practiceLabel: "Practice with Frau Weber",
  },
  {
    slug: "testdaf-paper-tdn4-guide",
    title: "TestDaF Paper-Based Strategy: How to Hit TDN 4 in Every Section",
    category: "University Admission",
    readTime: "7 min read",
    publishedAt: "2026-10-18",
    author: "Learn German with AI Editorial Team",
    tags: ["#TestDaF", "#TDN4", "#C1", "#StudyInGermany"],
    excerpt:
      "Most German universities require TDN 4 across all four skills. Learn the exact structure of Lesen, Hören, Schreiben, and Sprechen.",
    introCallout:
      "TestDaF Paper-Based evaluates academic German from B2 to C1. Scoring TDN 4 in all four sections qualifies you for direct admission at most German universities.",
    sections: [
      {
        heading: "1. Describing Graphics in TestDaF Schreiben",
        paragraphs: [
          "Always state the topic, source, and year of the chart first, highlight only the main trends or extremes (avoid listing every single number), and transition smoothly into the argumentative question.",
        ],
        proTip:
          "Use varied comparison verbs: 'ansteigen', 'zurückgehen', 'stagnieren', 'im Vergleich zu', and 'während'.",
      },
    ],
    mistakes: [
      {
        title: "Spending 35 minutes describing the chart and rushing the argument",
        fix: "Cap the chart summary at 15 minutes and give the argument & home-country link 30 minutes.",
      },
    ],
    checklist: [
      "Learn 10 chart-description verbs and nominalizations.",
      "Time yourself on 7 speaking tasks with strict prep & speaking countdowns.",
    ],
    faqs: [
      {
        q: "Is Digital TestDaF different from Paper-Based?",
        a: "Yes—Digital TestDaF uses shorter integrated tasks across computers, while Paper-Based uses 3 Lesen, 3 Hören, 1 essay, and 7 Sprechen tasks.",
      },
    ],
    practiceHref: "/testdaf",
    practiceLabel: "Explore TestDaF Guide",
  },
  {
    slug: "osd-vs-goethe-comparison",
    title: "ÖSD vs. Goethe-Zertifikat: Which Exam Should You Choose?",
    category: "Study Tips",
    readTime: "5 min read",
    publishedAt: "2026-10-10",
    author: "Learn German with AI Editorial Team",
    tags: ["#ÖSD", "#Goethe", "#Comparison", "#DACH"],
    excerpt:
      "Compare recognition, Austrian/Swiss/German accent exposure, dictionary rules, and modular retakes between ÖSD and Goethe.",
    introCallout:
      "Both ÖSD and Goethe-Zertifikat are internationally recognized for visas, residence permits, and universities across Germany, Austria, and Switzerland.",
    sections: [
      {
        heading: "1. Key Differences You Should Know",
        paragraphs: [
          "At B1 level, Goethe and ÖSD actually share the exact same jointly developed exam format! Differences appear mainly in A1, A2, B2, and C1—plus ÖSD includes standard Austrian and Swiss speakers in Hören.",
        ],
      },
    ],
    mistakes: [
      {
        title: "Only listening to northern German audio before an ÖSD exam",
        fix: "Listen to Austrian/Bavarian/Swiss standard accents so unfamiliar vowels don't surprise you.",
      },
    ],
    checklist: [
      "Try a free interactive sample in both ÖSD and Goethe sections.",
    ],
    faqs: [
      {
        q: "Is ÖSD accepted for German visas and citizenship?",
        a: "Yes, ÖSD certificates at the required CEFR level are widely accepted by German authorities.",
      },
    ],
    practiceHref: "/osd",
    practiceLabel: "Practice ÖSD Exams",
  },
  {
    slug: "goethe-a1-30-day-flight-plan",
    title: "Start Deutsch 1 (A1): Your 30-Day Step-by-Step Flight Plan",
    category: "Study Tips",
    readTime: "6 min read",
    publishedAt: "2026-10-04",
    author: "Learn German with AI Editorial Team",
    tags: ["#Goethe", "#A1", "#Beginners", "#StudyPlan"],
    excerpt:
      "Go from zero German to a confident pass on Goethe or TELC A1 in four structured weekly milestones.",
    introCallout:
      "At A1 level, consistency beats cramming: 30 minutes per day across core nouns with articles, basic verb conjugation, and numbers/time gets you past 60/100 reliably.",
    sections: [
      {
        heading: "1. Four-Week Milestone Breakdown",
        paragraphs: [
          "Focus Week 1 on greetings, numbers, and Nominative/Accusative articles; Week 2 on separable verbs and listening announcements; Week 3 on short 30-word emails; and Week 4 on timed mock tests.",
        ],
        proTip: "Always learn nouns together with der, die, or das—test yourself daily in Article Challenge.",
      },
    ],
    mistakes: [
      { title: "Ignoring formal 'Sie' vs. informal 'du' in A1 Schreiben", fix: "Check who the recipient is in the prompt before writing your greeting." },
    ],
    checklist: ["Complete all A1 vocabulary decks.", "Score 70%+ on two A1 mock tests."],
    faqs: [{ q: "How many words do I need for A1?", a: "Around 650–800 core everyday words." }],
    practiceHref: "/goethe/a1",
    practiceLabel: "Start A1 Practice",
  },
  {
    slug: "german-cases-visual-cheat-sheet",
    title: "Nominative, Accusative, Dative & Genitive: One-Page Case Cheat Sheet",
    category: "Grammar",
    readTime: "7 min read",
    publishedAt: "2026-09-28",
    author: "Frau Weber · Learn German with AI",
    tags: ["#Grammar", "#Cases", "#Dativ", "#Akkusativ"],
    excerpt:
      "Stop guessing article endings with the 3-question check: Who? Whom? And which preposition?",
    introCallout:
      "Only masculine articles change between Nominative (der/ein) and Accusative (den/einen). Once you spot the preposition first, 80% of German case errors vanish.",
    sections: [
      {
        heading: "1. Preposition Triggers First",
        paragraphs: [
          "Check whether a fixed Accusative (für, ohne, durch, gegen, um) or fixed Dative (mit, nach, bei, seit, von, zu, aus) preposition stands directly in front of the noun.",
        ],
        table: {
          headers: ["Case", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Nominative", "der / ein", "die / eine", "das / ein", "die / keine"],
            ["Accusative", "den / einen", "die / eine", "das / ein", "die / keine"],
            ["Dative", "dem / einem", "der / einer", "dem / einem", "den (+n) / keinen (+n)"],
            ["Genitive", "des (+s) / eines", "der / einer", "des (+s) / eines", "der / keiner"],
          ],
        },
      },
    ],
    mistakes: [{ title: "Using 'mit den Bus' instead of 'mit dem Bus'", fix: "Remember 'mit' is always Dative → dem Bus." }],
    checklist: ["Drill Pure Dative Verbs in Grammar Hub."],
    faqs: [{ q: "Do I need Genitive at A2 or B1?", a: "Mainly passively in reading; active Genitive becomes essential at B2 and C1." }],
    practiceHref: "/grammar/cases",
    practiceLabel: "Practice German Cases",
  },
];
