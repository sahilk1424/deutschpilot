import { GoogleGenAI } from "@google/genai";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface WritingEvaluationResult {
  mode: "gemini" | "smart-fallback";
  overallScore: number;
  maxScore: number;
  cefrEstimate: string;
  wordCount: number;
  criteria: {
    taskCompletion: { score: number; max: number; note: string };
    coherence: { score: number; max: number; note: string };
    grammar: { score: number; max: number; note: string };
    vocabulary: { score: number; max: number; note: string };
  };
  strengths: string[];
  improvements: string[];
  correctedVersion: string;
  summary: string;
}

function hasGeminiConfig(): boolean {
  return Boolean(
    process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.GOOGLE_GEMINI_BASE_URL
  );
}

function getModel(): string {
  return process.env.GEMINI_MODEL || "gemini-2.5-flash";
}

export async function generateTutorReply(params: {
  message: string;
  history?: ChatTurn[];
  language?: string;
  context?: string;
  level?: string;
}): Promise<{ reply: string; mode: "gemini" | "smart-fallback" }> {
  const {
    message,
    history = [],
    language = "English",
    context = "",
    level = "B1",
  } = params;

  if (hasGeminiConfig()) {
    try {
      const genAI = new GoogleGenAI({});
      const systemInstruction = [
        "You are Frau Weber, an encouraging, crystal-clear German language teacher and certified exam coach (Goethe, TELC, ÖSD, DTZ, TestDaF) at Learn German with AI.",
        `Respond primarily in ${language}, while keeping all German examples, corrections, and Redemittel in natural, accurate German.`,
        `Tailor complexity to CEFR level ${level.toUpperCase()}.`,
        context ? `Current exercise context:\n${context}` : "",
        "Give concise, structured answers with 1–2 concrete example sentences and a quick exam tip when relevant.",
      ]
        .filter(Boolean)
        .join("\n\n");

      const conversationText = [
        ...history.slice(-6).map((t) => `${t.role === "user" ? "Student" : "Frau Weber"}: ${t.content}`),
        `Student: ${message}`,
      ].join("\n");

      const res = await genAI.models.generateContent({
        model: getModel(),
        contents: `${systemInstruction}\n\n${conversationText}`,
      });

      const text = res.text?.trim();
      if (text) {
        return { reply: text, mode: "gemini" };
      }
    } catch (err) {
      console.error("Gemini tutor fallback triggered:", err);
    }
  }

  return {
    reply: buildSmartTutorFallback(message, language, context, level),
    mode: "smart-fallback",
  };
}

function buildSmartTutorFallback(
  message: string,
  language: string,
  context: string,
  level: string
): string {
  const lower = message.toLowerCase();
  const isGerman = language.toLowerCase().startsWith("de");

  if (
    lower.includes("dative") ||
    lower.includes("dativ") ||
    lower.includes("mit ") ||
    lower.includes("dem ")
  ) {
    return isGerman
      ? `**Frau Webers Erklärung (Dativ · Niveau ${level.toUpperCase()}):**\n\nNach festen Präpositionen wie **mit, nach, bei, seit, von, zu, aus** steht im Deutschen immer der **Dativ**:\n• *der* → **dem** (z. B. *Ich fahre **mit dem Bus**.*)\n• *die* → **der** (z. B. *Ich spreche **mit der Lehrerin**.*)\n• *das* → **dem** (z. B. *Wir bleiben **bei dem Kind**.*)\n• *Plural* → **den + -n** (z. B. *Ich lerne **mit den Freunden**.*)\n\n**Prüfungstipp:** Prüfen Sie zuerst die Präposition und erst danach das Geschlecht des Nomens.`
      : `**Frau Weber's Tip (Dative Case · ${level.toUpperCase()}):**\n\nPrepositions like **mit, nach, bei, seit, von, zu, aus** *always* trigger the **Dative** case:\n• *der* → **dem** (*Ich fahre **mit dem Bus**.* — I go by bus.)\n• *die* → **der** (*Ich spreche **mit der Lehrerin**.*)\n• *das* → **dem** (*Wir bleiben **bei dem Hotel**.*)\n• *Plural* → **den + -n** (*mit **den Freunden***)\n\n**Exam tip:** Spot the preposition first—before checking the noun's gender—to avoid picking *den* (accusative) by mistake.`;
  }

  if (
    lower.includes("weil") ||
    lower.includes("obwohl") ||
    lower.includes("nebensatz") ||
    lower.includes("word order") ||
    lower.includes("satzbau")
  ) {
    return isGerman
      ? `**Frau Webers Satzbau-Tipp (${level.toUpperCase()}):**\n\nSubjunktionen wie **weil, obwohl, dass, wenn** schicken das konjugierte Verb ganz ans **Ende** des Nebensatzes:\n• *Ich lerne Deutsch, **weil** ich in Berlin arbeiten **möchte**.*\n• ***Obwohl** es heute regnet, **gehe** ich spazieren.*\n\nBei **deshalb / trotzdem** (Hauptsatz-Konnektoren) bleibt das Verb auf **Position 2** (Inversion): *Es regnet, **deshalb bleibe** ich zu Hause.*`
      : `**Frau Weber's Word Order Tip (${level.toUpperCase()}):**\n\nSubordinating conjunctions (**weil, obwohl, dass, wenn**) send the conjugated verb to the **very end** of the clause:\n• *Ich lerne Deutsch, **weil** ich in Berlin arbeiten **möchte**.*\n• ***Obwohl** es regnet, **gehe** ich spazieren.* (verb-comma-verb!)\n\nBy contrast, **deshalb** and **trotzdem** keep the verb in **Position 2**: *Es regnet, **deshalb bleibe** ich zu Hause.*`;
  }

  if (
    lower.includes("schreiben") ||
    lower.includes("email") ||
    lower.includes("brief") ||
    lower.includes("writing")
  ) {
    return isGerman
      ? `**Frau Webers Schreib-Checkliste (${level.toUpperCase()}):**\n1. **Passende Anrede:** *Sehr geehrte Damen und Herren,* (formell) oder *Liebe(r) ...,* (informell).\n2. **Alle Leitpunkte abhaken:** Schreiben Sie zu jedem Punkt mindestens 1–2 klare Sätze.\n3. **Verknüpfungswörter nutzen:** *erstens, außerdem, deshalb, weil, leider* bringen Pluspunkte.\n4. **Schlussformel:** *Mit freundlichen Grüßen* (formell) bzw. *Viele Grüße* (halbformell/informell).`
      : `**Frau Weber's Writing Checklist (${level.toUpperCase()}):**\n1. **Match the register:** *Sehr geehrte(r)...* + *Sie* (formal) vs. *Liebe(r)...* + *du* (informal).\n2. **Cover every bullet point:** Dedicate 1–2 sentences to each required Leitpunkt—omitting one costs heavy points.\n3. **Use B1/B2 connectors:** *außerdem, deshalb, weil, obwohl, meiner Meinung nach* boost Coherence scores.\n4. **Polite closing:** *Mit freundlichen Grüßen* (formal) or *Viele Grüße* (informal).`;
  }

  const contextNote = context
    ? `\n\n📌 *Context noted:* ${context.slice(0, 140)}${context.length > 140 ? "..." : ""}`
    : "";

  return isGerman
    ? `**Frau Weber (Learn German with AI KI-Trainerin · ${level.toUpperCase()}):**\n\nGute Frage zu *„${message.slice(0, 100)}“*! Achten Sie bei ${level.toUpperCase()}-Aufgaben besonders auf drei Dinge:\n1. **Schlüsselwörter im Kontext markieren** (nicht nur einzelne Wörter übersetzen).\n2. **Verbposition & Kasus prüfen** (*Dativ* nach *mit/bei/zu*, *Verb am Ende* nach *weil/dass/obwohl*).\n3. **Redemittel aktiv einsetzen** (z. B. *Meiner Meinung nach..., Könnten wir vielleicht...?*).${contextNote}\n\n*(Hinweis: Demo-Antwort aktiv — setzen Sie \`GEMINI_API_KEY\` für volle generative KI-Dialoge.)*`
    : `**Frau Weber (Learn German with AI Coach · ${level.toUpperCase()}):**\n\nGreat question about *"${message.slice(0, 100)}"*! For ${level.toUpperCase()} exam tasks, focus on three reliable habits:\n1. **Read for meaning, not isolated words** — distractors often repeat a word from the prompt while changing the meaning (e.g. *nicht mehr* vs. *noch*).\n2. **Check verb position & case** — *mit/bei/zu/nach* take Dative; *weil/obwohl/dass* push the conjugated verb to the end.\n3. **Upgrade with exam connectors** — try *Meiner Meinung nach…*, *Deshalb schlage ich vor…*, or *Einerseits…, andererseits…*.${contextNote}\n\n*(Running in built-in Smart Coach mode — add \`GEMINI_API_KEY\` in environment settings to enable live Gemini responses.)*`;
}

export async function evaluateWritingResponse(params: {
  text: string;
  prompt: string;
  level: string;
  provider: string;
  targetWords?: number;
}): Promise<WritingEvaluationResult> {
  const { text, prompt, level, provider, targetWords = 80 } = params;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;

  if (hasGeminiConfig() && trimmed.length >= 10) {
    try {
      const genAI = new GoogleGenAI({});
      const evaluationPrompt = `You are a certified ${provider.toUpperCase()} CEFR ${level.toUpperCase()} German writing examiner (Frau Weber).
Evaluate the student's response strictly against the task prompt.
Task Prompt: ${prompt}
Target Word Count: ~${targetWords} words
Student Text (${words} words):
"""
${trimmed}
"""

Return ONLY valid JSON matching this exact shape (no markdown fences):
{
  "overallScore": number (0-25),
  "cefrEstimate": string (e.g. "B1"),
  "criteria": {
    "taskCompletion": { "score": number (0-7), "max": 7, "note": string },
    "coherence": { "score": number (0-6), "max": 6, "note": string },
    "grammar": { "score": number (0-6), "max": 6, "note": string },
    "vocabulary": { "score": number (0-6), "max": 6, "note": string }
  },
  "strengths": [string, string],
  "improvements": [string, string],
  "correctedVersion": string,
  "summary": string
}`;

      const res = await genAI.models.generateContent({
        model: getModel(),
        contents: evaluationPrompt,
      });

      const raw = res.text?.trim() ?? "";
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          mode: "gemini",
          overallScore: Number(parsed.overallScore ?? 18),
          maxScore: 25,
          cefrEstimate: String(parsed.cefrEstimate ?? level.toUpperCase()),
          wordCount: words,
          criteria: parsed.criteria,
          strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
          improvements: Array.isArray(parsed.improvements)
            ? parsed.improvements
            : [],
          correctedVersion: String(parsed.correctedVersion ?? trimmed),
          summary: String(parsed.summary ?? "Evaluation complete."),
        };
      }
    } catch (err) {
      console.error("Gemini writing eval fallback triggered:", err);
    }
  }

  // Deterministic rule-based CEFR writing analyzer fallback
  const lower = trimmed.toLowerCase();
  const hasGreeting =
    /^(hallo|liebe|lieber|sehr geehrte|guten tag)/i.test(trimmed);
  const hasClosing =
    /(viele grüße|liebe grüße|mit freundlichen grüßen|bis bald|herzliche grüße)/i.test(
      lower
    );
  const connectors = [
    "weil",
    "obwohl",
    "deshalb",
    "außerdem",
    "trotzdem",
    "dass",
    "wenn",
    "aber",
    "denn",
    "und",
  ].filter((c) => new RegExp(`\\b${c}\\b`, "i").test(lower));
  const hasUmlauts = /[äöüßÄÖÜ]/.test(trimmed);
  const lengthRatio = Math.min(1, words / Math.max(25, targetWords));

  const taskScore = Math.min(
    7,
    Math.round(lengthRatio * 5) + (hasGreeting ? 1 : 0) + (hasClosing ? 1 : 0)
  );
  const coherenceScore = Math.min(
    6,
    2 + Math.min(3, connectors.length) + (hasGreeting && hasClosing ? 1 : 0)
  );
  const grammarScore = Math.min(
    6,
    2 + (words >= 20 ? 2 : 1) + (hasUmlauts ? 1 : 0) + (connectors.length >= 2 ? 1 : 0)
  );
  const vocabScore = Math.min(
    6,
    2 + Math.round(lengthRatio * 3) + (connectors.length >= 1 ? 1 : 0)
  );

  const total = taskScore + coherenceScore + grammarScore + vocabScore;

  const strengths: string[] = [];
  if (hasGreeting && hasClosing) {
    strengths.push("Clear email/letter opening and closing matching German exam conventions.");
  }
  if (connectors.length > 0) {
    strengths.push(
      `Good use of linking words (${connectors.slice(0, 4).join(", ")}) to connect ideas.`
    );
  }
  if (words >= targetWords * 0.8) {
    strengths.push(`Appropriate response length (${words} words vs. ~${targetWords} target).`);
  }
  if (strengths.length === 0) {
    strengths.push("You have made a clear start addressing the situation.");
  }

  const improvements: string[] = [];
  if (!hasGreeting) {
    improvements.push("Add an appropriate German greeting at the start (e.g. 'Liebe Anna,' or 'Sehr geehrte Damen und Herren,').");
  }
  if (!hasClosing) {
    improvements.push("Include a natural closing phrase before your name (e.g. 'Viele Grüße' or 'Mit freundlichen Grüßen').");
  }
  if (words < targetWords * 0.75) {
    improvements.push(`Expand your response toward ~${targetWords} words so every bullet point is fully explained.`);
  }
  if (connectors.length < 2) {
    improvements.push("Add complex connectors like 'weil', 'deshalb', or 'außerdem' to reach a higher CEFR band.");
  }
  if (!hasUmlauts && words > 15) {
    improvements.push("Check spelling of German umlauts (ä, ö, ü) and ß using the character bar above.");
  }

  return {
    mode: "smart-fallback",
    overallScore: total,
    maxScore: 25,
    cefrEstimate: total >= 20 ? level.toUpperCase() : words >= 30 ? level.toUpperCase() : "A1–A2",
    wordCount: words,
    criteria: {
      taskCompletion: {
        score: taskScore,
        max: 7,
        note:
          words >= targetWords * 0.75
            ? "Covers the communicative goal well."
            : "Needs more detail on each prompt bullet.",
      },
      coherence: {
        score: coherenceScore,
        max: 6,
        note:
          connectors.length >= 2
            ? `Uses ${connectors.length} connectors effectively.`
            : "Add more transitions between sentences.",
      },
      grammar: {
        score: grammarScore,
        max: 6,
        note: "Check verb-second order in main clauses and verb-final order after 'weil/dass'.",
      },
      vocabulary: {
        score: vocabScore,
        max: 6,
        note: "Solid foundational vocabulary; vary adjectives and verbs where possible.",
      },
    },
    strengths,
    improvements,
    correctedVersion: trimmed,
    summary: `Smart Rubric Check: ${total}/25 (${words} words). Configure GEMINI_API_KEY for full line-by-line AI rewriting and grammar annotation.`,
  };
}

export async function generateLiveTeacherTurn(params: {
  userMessage: string;
  history: ChatTurn[];
  level: string;
  exam: string;
  focus: string;
  part: string;
  starterPrompt: string;
}): Promise<{
  teacherReply: string;
  gentleCorrection: string;
  suggestedPhrase: string;
  mode: "gemini" | "smart-fallback";
}> {
  const { userMessage, history, level, exam, focus, part, starterPrompt } =
    params;

  if (hasGeminiConfig()) {
    try {
      const genAI = new GoogleGenAI({});
      const prompt = `You are Frau Weber, a warm live German speaking examiner and tutor.
Session config: CEFR ${level.toUpperCase()}, Exam ${exam.toUpperCase()}, Focus: ${focus}, Part: ${part}.
Topic starter: ${starterPrompt}

History:
${history.slice(-6).map((m) => `${m.role === "user" ? "Student" : "Frau Weber"}: ${m.content}`).join("\n")}
Student just said: "${userMessage}"

Respond in natural spoken German suited to ${level.toUpperCase()} (2–4 sentences, ending with a follow-up question to keep the dialogue flowing).
Return ONLY valid JSON:
{
  "teacherReply": string (in German),
  "gentleCorrection": string (brief English/German grammar or phrasing tip based on student input, or "Sehr gut gesagt!" if clean),
  "suggestedPhrase": string (1 useful German Redemittel for their next turn)
}`;
      const res = await genAI.models.generateContent({
        model: getModel(),
        contents: prompt,
      });
      const raw = res.text?.trim() ?? "";
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          teacherReply: String(parsed.teacherReply),
          gentleCorrection: String(parsed.gentleCorrection || ""),
          suggestedPhrase: String(parsed.suggestedPhrase || ""),
          mode: "gemini",
        };
      }
    } catch (err) {
      console.error("Gemini live teacher fallback triggered:", err);
    }
  }

  const turnIdx = history.filter((m) => m.role === "user").length;
  const followUps = [
    "Das klingt sehr interessant! Wie bereiten Sie sich im Alltag am liebsten darauf vor, und wann hätten Sie diese Woche Zeit?",
    "Verstehe, das ist ein guter Punkt. Könnten Sie mir dazu noch ein konkretes Beispiel nennen?",
    "Ausgezeichnet! Und was meinen Sie: Welche Vor- oder Nachteile hat diese Lösung für beide Seiten?",
    "Prima argumentiert! Lassen Sie uns zum nächsten Punkt kommen: Wie würden Sie das konkret organisieren?",
  ];

  const hasVerbCue = userMessage.trim().split(/\s+/).length >= 4;

  return {
    teacherReply: followUps[turnIdx % followUps.length],
    gentleCorrection: hasVerbCue
      ? "Guter Satzbau! Achten Sie bei längeren Sätzen auf die Verbklammer und den richtigen Artikel."
      : "Versuchen Sie, in ganzen Sätzen mit Konnektoren (z. B. 'weil' oder 'deshalb') zu antworten.",
    suggestedPhrase:
      level.toLowerCase() === "a1"
        ? "Ich möchte gern…, weil es praktisch ist."
        : "Meiner Meinung nach wäre es sinnvoll, wenn wir…",
    mode: "smart-fallback",
  };
}
