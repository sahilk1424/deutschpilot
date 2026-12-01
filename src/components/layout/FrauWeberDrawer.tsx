"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bot,
  Send,
  X,
  BookmarkPlus,
  Check,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useAuth, useChatDrawer } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { speakGerman } from "@/lib/speech";

interface DrawerMsg {
  role: "user" | "assistant";
  content: string;
}

const TUTOR_LANGUAGES = [
  "English",
  "Deutsch",
  "Español",
  "Português",
  "Türkçe",
  "العربية",
];

function renderFormattedText(text: string) {
  // Clean lightweight bold/italic parser so **bold** and *italic* never render raw asterisks
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function FrauWeberDrawer() {
  const pathname = usePathname();
  const { isOpen, initialPrompt, contextLabel, openChat, closeChat } =
    useChatDrawer();
  const { user } = useAuth();
  const hideFab = pathname.startsWith("/live-teacher");

  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("B1");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedIdx, setSavedIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<DrawerMsg[]>([
    {
      role: "assistant",
      content:
        "Hallo! I'm **Frau Weber**, your AI German exam coach. Ask me about grammar (e.g. *Dativ vs. Akkusativ*), Redemittel, or any reading/listening trap!",
    },
  ]);

  useEffect(() => {
    if (isOpen && initialPrompt) {
      setInput(initialPrompt);
    }
  }, [isOpen, initialPrompt]);

  async function sendMessage(textToSend?: string) {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const nextHistory: DrawerMsg[] = [
      ...messages,
      { role: "user", content: query },
    ];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: nextHistory.slice(-6),
          language,
          context: contextLabel,
          level,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Entschuldigung, I could not generate a response right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network error — please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function saveToNotebook(content: string, index: number) {
    if (!user) return;
    const supabase = createClient();
    const { error } = await supabase.from("notebook_entries").insert({
      user_id: user.id,
      title: `Frau Weber Tip (${level})`,
      content,
      category: "ai_explanation",
      tags: [level, "frau-weber"],
    });
    if (!error) {
      setSavedIdx(index);
      setTimeout(() => setSavedIdx(null), 2000);
    }
  }

  return (
    <>
      {!isOpen && !hideFab && (
        <button
          type="button"
          onClick={() => openChat()}
          aria-label="Open German Teacher Chat"
          className="fixed bottom-5 left-5 z-40 group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-teal-500 text-slate-950 pl-3 pr-5 py-2.5 shadow-[0_16px_40px_-10px_rgba(16,185,129,0.75)] hover:scale-105 transition-transform"
        >
          <span className="h-8 w-8 rounded-full bg-slate-950/15 flex items-center justify-center">
            <Bot className="h-5 w-5" />
          </span>
          <span className="text-sm font-bold hidden sm:inline">
            Ask Frau Weber
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[560px] max-h-[82vh] flex flex-col rounded-3xl border border-emerald-500/30 bg-white dark:bg-[#0B1221] shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display font-bold text-sm leading-tight">
                  Frau Weber · AI Coach
                </p>
                <p className="text-[11px] text-emerald-100">
                  {contextLabel ? `Context: ${contextLabel}` : "Multilingual Exam Tutor"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close German Teacher Chat"
              className="h-8 w-8 rounded-full hover:bg-white/20 inline-flex items-center justify-center"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1322] flex items-center justify-between gap-2 text-xs">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label="Tutor explanation language"
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#060913] px-2 py-1 text-xs font-medium"
            >
              {TUTOR_LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1">
              {["A1", "A2", "B1", "B2", "C1"].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold ${
                    level === lvl
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line leading-relaxed ${
                    m.role === "user"
                      ? "bg-emerald-500 text-slate-950 font-medium rounded-br-sm"
                      : "bg-slate-100 dark:bg-[#131C31] text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-200 dark:border-slate-800"
                  }`}
                >
                  {renderFormattedText(m.content)}
                </div>
                {m.role === "assistant" && idx > 0 && (
                  <div className="flex items-center gap-2 mt-1 px-1">
                    <button
                      type="button"
                      onClick={() => speakGerman(m.content.replace(/\*/g, ""))}
                      className="text-[11px] text-slate-500 hover:text-emerald-500 inline-flex items-center gap-1"
                    >
                      <Volume2 className="h-3 w-3" />
                      <span>Listen</span>
                    </button>
                    {user && (
                      <button
                        type="button"
                        onClick={() => saveToNotebook(m.content, idx)}
                        className="text-[11px] text-slate-500 hover:text-emerald-500 inline-flex items-center gap-1"
                      >
                        {savedIdx === idx ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="h-3 w-3" />
                            <span>Save to Notebook</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-slate-500 italic">
                Frau Weber is typing...
              </div>
            )}
          </div>

          <div className="px-3 py-2 flex flex-wrap gap-1.5 border-t border-slate-100 dark:border-slate-800">
            {[
              "Explain mit dem Bus (Dative)",
              "Word order after weil / obwohl",
              "B1 Schreiben checklist",
            ].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                className="shrink-0 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 text-[11px] font-medium hover:bg-emerald-500/20"
              >
                {chip}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Frau Weber a German question..."
              className="flex-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="h-9 w-9 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 inline-flex items-center justify-center disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
