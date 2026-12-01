"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Landmark,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  GENERAL_CIVIC_QUESTIONS,
  GERMAN_STATES,
  getStateQuestions,
  type CivicCategory,
} from "@/data/einbuergerungstest";
import { formatSeconds } from "@/lib/utils";
import { playCorrectChime, playSuccessFanfare, playWrongTone } from "@/lib/sound";

export default function EinbuergerungstestPage() {
  const [mode, setMode] = useState<"practice" | "mock">("practice");
  const [stateSlug, setStateSlug] = useState("berlin");
  const [catFilter, setCatFilter] = useState<"All" | CivicCategory>("All");
  const [showEnglishHint, setShowEnglishHint] = useState(false);

  // Practice state
  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<string, boolean>>({});

  // Timed 33-Q Mock state (60 min)
  const [mockStarted, setMockStarted] = useState(false);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(3600);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  const stateQuestions = useMemo(() => getStateQuestions(stateSlug), [stateSlug]);

  const practiceList = useMemo(() => {
    const combined = [...GENERAL_CIVIC_QUESTIONS, ...stateQuestions];
    if (catFilter === "All") return combined;
    return combined.filter((q) => q.category === catFilter);
  }, [stateQuestions, catFilter]);

  const mockExamQuestions = useMemo(
    () => [...GENERAL_CIVIC_QUESTIONS.slice(0, 30), ...stateQuestions],
    [stateQuestions]
  );

  useEffect(() => {
    if (!mockStarted || mockSubmitted) return;
    const id = setInterval(() => {
      setMockSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [mockStarted, mockSubmitted]);

  const mockScore = useMemo(
    () =>
      mockExamQuestions.filter((q) => mockAnswers[q.id] === q.correctIndex).length,
    [mockExamQuestions, mockAnswers]
  );

  function checkPractice(qId: string, correctIndex: number) {
    const picked = practiceAnswers[qId];
    if (picked === undefined) return;
    setPracticeChecked((prev) => ({ ...prev, [qId]: true }));
    if (picked === correctIndex) playCorrectChime();
    else playWrongTone();
  }

  function submitMock() {
    setMockSubmitted(true);
    if (mockScore >= 17) playSuccessFanfare();
    else playWrongTone();
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="pp-card rounded-[2rem] p-7 md:p-9 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-400 px-3 py-1 font-mono text-xs font-bold uppercase">
              <Landmark className="h-3.5 w-3.5" /> EINBÜRGERUNGSTEST & LEBEN IN DEUTSCHLAND
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold">
              German Citizenship & Integration Civics Trainer
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-500">Bundesland:</label>
            <select
              value={stateSlug}
              onChange={(e) => setStateSlug(e.target.value)}
              className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2 text-xs font-bold"
            >
              {GERMAN_STATES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Shared-element layoutId Mode Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative inline-flex rounded-full bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
            {(
              [
                { id: "practice", label: "Practice by Topic" },
                { id: "mock", label: "33-Question Timed Mock Exam (17/33 Pass)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative px-5 py-2 rounded-full text-xs font-bold transition-colors ${
                  mode === tab.id ? "text-slate-950" : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {mode === tab.id && (
                  <motion.span
                    layoutId="lid-mode-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowEnglishHint((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold border ${
              showEnglishHint
                ? "border-cyan-400 bg-cyan-500/15 text-cyan-400"
                : "border-slate-300 dark:border-slate-700"
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showEnglishHint ? "English Hints: ON" : "Show English Hints"}</span>
          </button>
        </div>
      </div>

      {/* PRACTICE MODE */}
      {mode === "practice" && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {(
              [
                "All",
                "Politik in der Demokratie",
                "Geschichte und Verantwortung",
                "Mensch und Gesellschaft",
                "Bundesland",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-4 py-1.5 rounded-full ${
                  catFilter === cat
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {practiceList.map((q, idx) => {
              const picked = practiceAnswers[q.id];
              const isChecked = practiceChecked[q.id];
              const ok = picked === q.correctIndex;

              return (
                <div key={q.id} className="pp-card rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-400 font-bold">
                      #{idx + 1} · {q.category}
                    </span>
                  </div>
                  <p className="font-display font-bold text-lg">{q.question}</p>
                  {showEnglishHint && (
                    <p className="text-xs italic text-cyan-400">Hint: {q.englishHint}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oi) => {
                      let cls = "border-slate-200 dark:border-slate-700";
                      if (isChecked) {
                        if (oi === q.correctIndex)
                          cls = "border-emerald-500 bg-emerald-500/15 text-emerald-400";
                        else if (picked === oi)
                          cls = "border-rose-500 bg-rose-500/15 text-rose-400";
                      } else if (picked === oi) {
                        cls = "border-cyan-400 bg-cyan-500/15";
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isChecked}
                          onClick={() =>
                            setPracticeAnswers((p) => ({ ...p, [q.id]: oi }))
                          }
                          className={`p-3.5 rounded-2xl border text-left text-sm font-semibold transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={picked === undefined}
                      onClick={() => checkPractice(q.id, q.correctIndex)}
                      className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-400 transition-colors"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 p-4 text-sm space-y-1">
                      <p className="font-bold inline-flex items-center gap-1.5">
                        {ok ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                            <span className="text-emerald-500">Richtig!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 text-rose-500" />
                            <span className="text-rose-500">
                              Falsch — Correct: {q.options[q.correctIndex]}
                            </span>
                          </>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TIMED 33-QUESTION MOCK EXAM */}
      {mode === "mock" && (
        <div className="space-y-6">
          {!mockStarted ? (
            <div className="pp-card rounded-[2rem] p-8 space-y-4">
              <h2 className="font-display font-bold text-2xl">
                Official Format: 33 Questions (30 General + 3 {GERMAN_STATES.find((s) => s.slug === stateSlug)?.name})
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                You have 60 minutes. Scoring at least <strong>17 / 33</strong> passes the Einbürgerungstest.
              </p>
              <button
                type="button"
                onClick={() => {
                  setMockStarted(true);
                  setMockSubmitted(false);
                  setMockAnswers({});
                  setMockSecondsLeft(3600);
                }}
                className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 px-7 py-2.5 text-sm font-bold"
              >
                Start 33-Question Mock Exam →
              </button>
            </div>
          ) : mockSubmitted ? (
            <div className="pp-card rounded-[2rem] p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-400 uppercase">
                    MOCK RESULT
                  </span>
                  <h2 className="text-3xl font-extrabold">
                    {mockScore} / 33 ·{" "}
                    <span className={mockScore >= 17 ? "text-emerald-400" : "text-amber-400"}>
                      {mockScore >= 17 ? "PASSED (≥ 17/33)" : "Keep Practicing (< 17)"}
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMockSubmitted(false);
                    setMockAnswers({});
                    setMockSecondsLeft(3600);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2 text-xs font-bold"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Retake Mock
                </button>
              </div>
              <div className="space-y-3">
                {mockExamQuestions.map((q, i) => {
                  const picked = mockAnswers[q.id];
                  const ok = picked === q.correctIndex;
                  return (
                    <div key={q.id} className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 p-4 text-sm space-y-1 border border-slate-200 dark:border-slate-800">
                      <p className="font-bold">
                        {i + 1}. {q.question}{" "}
                        <span className={ok ? "text-emerald-500" : "text-rose-500"}>
                          ({ok ? "✓" : `✗ Correct: ${q.options[q.correctIndex]}`})
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="pp-card rounded-3xl p-4 flex items-center justify-between sticky top-20 z-30">
                <span className="font-mono text-xs font-bold">
                  Answered: {Object.keys(mockAnswers).length} / {mockExamQuestions.length}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-amber-400">
                    <Clock className="h-4 w-4" /> {formatSeconds(mockSecondsLeft)}
                  </span>
                  <button
                    type="button"
                    onClick={submitMock}
                    className="rounded-full bg-emerald-500 text-slate-950 px-5 py-1.5 text-xs font-bold"
                  >
                    Submit Mock Exam
                  </button>
                </div>
              </div>

              {mockExamQuestions.map((q, i) => (
                <div key={q.id} className="pp-card rounded-3xl p-6 space-y-3">
                  <p className="font-bold text-base">
                    {i + 1}. {q.question}
                  </p>
                  {showEnglishHint && (
                    <p className="text-xs italic text-cyan-400">Hint: {q.englishHint}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setMockAnswers((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`p-3 rounded-2xl border text-left text-sm font-semibold ${
                          mockAnswers[q.id] === oi
                            ? "border-emerald-400 bg-emerald-500/15 text-emerald-400"
                            : "border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
