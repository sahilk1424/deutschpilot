"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Bot,
  ChevronDown,
  Mic,
  MicOff,
  Search,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  LIVE_TEACHER_FAQS,
  LIVE_TEACHER_TOPICS,
  type LiveTeacherTopic,
} from "@/data/liveTeacher";
import { formatSeconds } from "@/lib/utils";
import { speakGerman, stopGermanSpeech } from "@/lib/speech";

interface TranscriptTurn {
  role: "user" | "assistant";
  content: string;
  correction?: string;
  suggestion?: string;
}

function LiveTeacherInner() {
  const searchParams = useSearchParams();
  const topicIdParam = searchParams.get("topicId");

  const [tab, setTab] = useState<"studio" | "library">("studio");
  const [level, setLevel] = useState("B1");
  const [exam, setExam] = useState("Goethe");
  const [focus, setFocus] = useState("Speaking exam simulation");
  const [part, setPart] = useState("Teil 1 · Vorstellung");
  const [activeTopic, setActiveTopic] = useState<LiveTeacherTopic>(
    LIVE_TEACHER_TOPICS.find((t) => t.id === topicIdParam) ??
      LIVE_TEACHER_TOPICS[1]
  );

  // Studio session state
  const [sessionActive, setSessionActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const maxSeconds = 300; // 05:00
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [listeningMic, setListeningMic] = useState(false);
  const [sending, setSending] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [transcript, setTranscript] = useState<TranscriptTurn[]>([
    {
      role: "assistant",
      content: activeTopic.starterPrompt,
    },
  ]);

  // Learning Library filters
  const [searchQuery, setSearchQuery] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [libLevelFilter, setLibLevelFilter] = useState("All");
  const [libExamFilter, setLibExamFilter] = useState("All");

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (topicIdParam) {
      const found = LIVE_TEACHER_TOPICS.find((t) => t.id === topicIdParam);
      if (found) {
        selectTopic(found);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicIdParam]);

  useEffect(() => {
    if (!sessionActive) return;
    timerRef.current = setInterval(() => {
      setElapsed((s) => {
        if (s + 1 >= maxSeconds) {
          setSessionActive(false);
          return maxSeconds;
        }
        return s + 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [sessionActive]);

  function selectTopic(topic: LiveTeacherTopic) {
    setActiveTopic(topic);
    setLevel(topic.level);
    setExam(topic.exam);
    setPart(topic.partLabel);
    setTranscript([{ role: "assistant", content: topic.starterPrompt }]);
    setTab("studio");
    setElapsed(0);
    setSessionActive(true);
    if (ttsEnabled) speakGerman(topic.starterPrompt);
  }

  function startSession() {
    setElapsed(0);
    setSessionActive(true);
    if (ttsEnabled) speakGerman(activeTopic.starterPrompt);
  }

  function stopSession() {
    setSessionActive(false);
    setListeningMic(false);
    stopGermanSpeech();
  }

  async function sendTurn(message: string) {
    const clean = message.trim();
    if (!clean || sending) return;
    if (!sessionActive) setSessionActive(true);

    const nextHistory: TranscriptTurn[] = [
      ...transcript,
      { role: "user", content: clean },
    ];
    setTranscript(nextHistory);
    setTextInput("");
    setSending(true);

    try {
      const res = await fetch("/api/ai/live-teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: clean,
          history: nextHistory.map((t) => ({ role: t.role, content: t.content })),
          level,
          exam,
          focus,
          part,
          starterPrompt: activeTopic.starterPrompt,
          topicId: activeTopic.id,
        }),
      });
      const data = await res.json();
      const reply = data.teacherReply || "Sehr gut! Erzählen Sie bitte noch etwas mehr dazu.";
      setTranscript((prev) => [
        ...prev,
        {
          role: "assistant",
          content: reply,
          correction: data.gentleCorrection,
          suggestion: data.suggestedPhrase,
        },
      ]);
      if (ttsEnabled) speakGerman(reply);
    } finally {
      setSending(false);
    }
  }

  function toggleVoiceMic() {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };

    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      alert("Browser speech recognition is unavailable here—please type your German reply in the input box below.");
      return;
    }

    const recognition = new SR();
    recognition.lang = "de-DE";
    recognition.interimResults = false;
    setListeningMic(true);
    recognition.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript ?? "";
      if (spoken) sendTurn(spoken);
    };
    recognition.onerror = () => setListeningMic(false);
    recognition.onend = () => setListeningMic(false);
    recognition.start();
  }

  const filteredTopics = LIVE_TEACHER_TOPICS.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = catFilter === "All" || t.category === catFilter;
    const matchLvl = libLevelFilter === "All" || t.level === libLevelFilter;
    const matchExam = libExamFilter === "All" || t.exam === libExamFilter;
    return matchSearch && matchCat && matchLvl && matchExam;
  });

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Banner */}
      <div className="pp-card rounded-[2rem] p-7 md:p-9 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 flex items-center justify-center shadow-lg">
            <Bot className="h-8 w-8" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-extrabold">
                Live AI Teacher · Frau Weber
              </h1>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 font-mono text-[10px] font-extrabold">
                100% FREE
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Interactive German speaking practice, real-time corrections & exam roleplays.
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setTab("studio")}
            className={`px-5 py-2 rounded-full transition-colors ${
              tab === "studio"
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "text-slate-700 dark:text-slate-300"
            }`}
          >
            Live Speaking Practice
          </button>
          <button
            type="button"
            onClick={() => setTab("library")}
            className={`px-5 py-2 rounded-full transition-colors ${
              tab === "library"
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "text-slate-700 dark:text-slate-300"
            }`}
          >
            Learning Library ({LIVE_TEACHER_TOPICS.length} Topics)
          </button>
        </div>
      </div>

      {tab === "studio" ? (
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr_1fr] gap-6 items-start">
          {/* Left: Set up your lesson */}
          <div className="pp-card rounded-3xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg">Set up your lesson</h2>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                German level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              >
                {["A1", "A2", "B1", "B2", "C1"].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Target exam
              </label>
              <select
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              >
                {["Goethe", "TELC", "ÖSD", "DTZ"].map((ex) => (
                  <option key={ex} value={ex}>{ex}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Lesson focus
              </label>
              <select
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              >
                <option>Speaking exam simulation</option>
                <option>Everyday role-play</option>
                <option>Conversational grammar</option>
                <option>Vocabulary practice</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Target Redemittel
              </label>
              <div className="flex flex-col gap-1.5">
                {activeTopic.targetPhrases.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setTextInput(p)}
                    className="w-full text-left rounded-xl bg-emerald-500/12 border border-emerald-500/25 text-emerald-800 dark:text-emerald-300 px-3 py-1.5 text-xs font-medium leading-snug whitespace-normal break-words hover:bg-emerald-500/20 transition-colors"
                  >
                    + {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center: Interactive Speaking Stage */}
          <div className="pp-card rounded-3xl p-7 text-center space-y-5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span
                className={`rounded-full px-3 py-1 ${
                  sessionActive
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {sessionActive ? "● Session Live" : "Ready for your lesson"}
              </span>
              <span className="font-mono">
                {formatSeconds(elapsed)} / {formatSeconds(maxSeconds)}
              </span>
            </div>

            {/* Avatar & Visualizer */}
            <div className="py-4 flex flex-col items-center gap-4">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 flex items-center justify-center shadow-xl">
                <Sparkles className="h-10 w-10" />
              </div>
              <div className="flex items-end justify-center gap-1 h-7">
                {[14, 24, 18, 28, 20, 12, 22].map((h, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full bg-emerald-500 transition-all ${
                      sessionActive || sending ? "animate-pulse" : "opacity-40"
                    }`}
                    style={{ height: `${sessionActive ? h : 6}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm text-left">
              <p className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">
                {activeTopic.title}
              </p>
              <p>„{activeTopic.starterPrompt}“</p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {!sessionActive ? (
                <button
                  type="button"
                  onClick={startSession}
                  className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2.5 text-xs font-bold transition-colors"
                >
                  Start Live Session
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopSession}
                  className="rounded-full bg-rose-600 text-white px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Square className="h-3.5 w-3.5" /> End Session
                </button>
              )}

              <button
                type="button"
                onClick={toggleVoiceMic}
                className={`rounded-full px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5 border ${
                  listeningMic
                    ? "bg-emerald-500 text-slate-950 border-emerald-500"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                {listeningMic ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                <span>{listeningMic ? "Listening..." : "Speak German"}</span>
              </button>

              <button
                type="button"
                onClick={() => setTtsEnabled((v) => !v)}
                aria-label="Toggle voice output"
                className="h-10 w-10 rounded-full border border-slate-300 dark:border-slate-700 inline-flex items-center justify-center"
              >
                {ttsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendTurn(textInput);
              }}
              className="flex gap-2 pt-2"
            >
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Or type your German response..."
                className="flex-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2 text-sm"
              />
              <button
                type="submit"
                aria-label="Send German reply"
                disabled={sending || !textInput.trim()}
                className="h-10 w-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 inline-flex items-center justify-center disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Right: Live Transcript */}
          <div className="pp-card rounded-3xl p-6 space-y-4 h-[520px] flex flex-col">
            <h2 className="font-display font-bold text-lg">
              Live transcript (You + teacher)
            </h2>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {transcript.map((turn, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-3.5 text-sm space-y-1.5 ${
                    turn.role === "user"
                      ? "bg-emerald-500 text-slate-950 font-medium ml-6"
                      : "bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 mr-4"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase opacity-75">
                    {turn.role === "user" ? "You" : "Frau Weber"}
                  </p>
                  <p>{turn.content}</p>
                  {turn.correction && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 rounded-lg px-2.5 py-1">
                      Tip: {turn.correction}
                    </p>
                  )}
                  {turn.suggestion && (
                    <p className="text-xs text-cyan-700 dark:text-cyan-300">
                      Try next: <em>{turn.suggestion}</em>
                    </p>
                  )}
                </div>
              ))}
              {sending && (
                <p className="text-xs text-slate-500 italic">Frau Weber is responding...</p>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* LEARNING LIBRARY TAB */
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search speaking topics..."
                className="w-full rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] pl-10 pr-4 py-2 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {["All", "Exam Practice", "Role-play", "Vocabulary", "Grammar"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`px-3.5 py-1.5 rounded-full ${
                    catFilter === c
                      ? "bg-emerald-500 text-slate-950"
                      : "border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {c}
                </button>
              ))}
              <select
                value={libLevelFilter}
                onChange={(e) => setLibLevelFilter(e.target.value)}
                className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-1.5"
              >
                <option value="All">All Levels</option>
                {["A1", "A2", "B1", "B2", "C1"].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
              <select
                value={libExamFilter}
                onChange={(e) => setLibExamFilter(e.target.value)}
                className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-1.5"
              >
                <option value="All">All Exams</option>
                {["Goethe", "TELC", "ÖSD", "DTZ"].map((ex) => (
                  <option key={ex} value={ex}>{ex}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => (
              <div key={topic.id} className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5">
                      {topic.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {topic.exam} · {topic.level}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{topic.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{topic.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => selectTopic(topic)}
                  className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2 text-xs font-bold"
                >
                  Practice with Frau Weber →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAQs */}
      <div className="pp-card rounded-[2rem] p-7 space-y-3">
        <h2 className="font-display font-bold text-xl">Live AI Teacher FAQs</h2>
        {LIVE_TEACHER_FAQS.map((f, i) => (
          <details key={i} className="border-t border-slate-200 dark:border-slate-800 pt-3">
            <summary className="cursor-pointer font-semibold text-sm flex justify-between">
              <span>{f.q}</span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </summary>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function LiveTeacherPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading Live AI Teacher...</div>}>
      <LiveTeacherInner />
    </Suspense>
  );
}
