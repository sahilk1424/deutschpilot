"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import {
  LEVEL_TEST_QUESTIONS,
  evaluateLevelTest,
} from "@/data/levelTest";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

export default function GermanLevelTestPage() {
  const { user } = useAuth();
  const [started, setStarted] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const q = LEVEL_TEST_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(
    ((currentIdx + 1) / LEVEL_TEST_QUESTIONS.length) * 100
  );

  async function finishTest() {
    const result = evaluateLevelTest(answers);
    setSubmitted(true);

    try {
      const supabase = createClient();
      await supabase.from("level_test_results").insert({
        user_id: user?.id ?? null,
        estimated_band: result.estimatedBand,
        total_correct: result.totalCorrect,
        total_questions: result.totalQuestions,
        level_breakdown: result.levelBreakdown,
        skill_breakdown: result.skillBreakdown,
      });
    } catch {
      // Non-blocking telemetry
    }
  }

  function resetTest() {
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setShowReview(false);
    setStarted(true);
  }

  if (!started) {
    return (
      <div className="max-w-[960px] mx-auto px-4 py-12 pb-28 space-y-8">
        <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-5">
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-bold uppercase">
            FREE · NO SIGN-UP REQUIRED · 25 QUESTIONS
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Free German Level Test (A1–C1)
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Pinpoint your CEFR band across Grammar, Vocabulary, and Reading with 5 calibrated items per level (A1 through C1). Instant score breakdown and full answer explanations at the end.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-8 h-12 text-sm font-bold shadow-lg hover:opacity-95 transition-opacity"
          >
            Begin question one →
          </button>
        </div>

        <div className="pp-card rounded-[2rem] p-7 space-y-3">
          <h2 className="font-display font-bold text-xl">How Scoring Works</h2>
          {[
            {
              q: "How is my CEFR level calculated?",
              a: "We combine band-consistency (at least 3/5 within each level band) with cumulative accuracy across all 25 questions.",
            },
            {
              q: "Is there a countdown timer?",
              a: "No—take your time to read each German passage carefully. Most learners finish in 10–15 minutes.",
            },
          ].map((f, i) => (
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

  if (submitted) {
    const res = evaluateLevelTest(answers);
    return (
      <div className="max-w-[960px] mx-auto px-4 py-10 space-y-8">
        {/* Result Hero */}
        <div className="rounded-[2rem] bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 text-slate-950 p-8 md:p-10 shadow-xl space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/40 px-3 py-1 rounded-full">
            ESTIMATED CEFR BAND
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold">
            {res.estimatedBand}
          </h1>
          <p className="text-slate-900 font-medium text-base">
            {res.totalCorrect} of {res.totalQuestions} correct · {res.percentage}% accuracy
          </p>
        </div>

        {/* Breakdown by Level & Skill */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pp-card rounded-3xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg">Your result by level</h2>
            {res.levels.map((lvl) => {
              const b = res.levelBreakdown[lvl];
              return (
                <div key={lvl} className="flex items-center justify-between text-sm">
                  <span className="font-bold">{lvl}</span>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {b.correct} / {b.total}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pp-card rounded-3xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg">Results by skill</h2>
            {(["GRAMMAR", "VOCABULARY", "READING"] as const).map((sk) => {
              const b = res.skillBreakdown[sk];
              return (
                <div key={sk} className="flex items-center justify-between text-sm">
                  <span className="font-semibold">{sk}</span>
                  <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                    {b.correct} / {b.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommendation */}
        <div className="pp-card rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-lg">Our recommendation</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Start structured section training or test yourself on a full mock paper for{" "}
              <strong>{res.estimatedBand}</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={res.recommendedProviderPath}
              className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
            >
              Open Recommended Exam Track
            </Link>
            <Link
              href={res.recommendedMockPath}
              className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2 text-xs font-semibold"
            >
              Try Mock Test
            </Link>
            <button
              type="button"
              onClick={resetTest}
              className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold inline-flex items-center gap-1"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Repeat test
            </button>
          </div>
        </div>

        {/* Expandable Review */}
        <div className="pp-card rounded-3xl p-6 space-y-4">
          <button
            type="button"
            onClick={() => setShowReview((r) => !r)}
            className="w-full flex items-center justify-between font-display font-bold text-lg"
          >
            <span>View answers and explanations (all 25 questions)</span>
            <ChevronDown className={`h-5 w-5 transition-transform ${showReview ? "rotate-180" : ""}`} />
          </button>

          {showReview && (
            <div className="space-y-4 pt-2">
              {LEVEL_TEST_QUESTIONS.map((item) => {
                const picked = answers[item.id];
                const ok = picked === item.correctIndex;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>
                        Q{item.number} · {item.level} · {item.skill}
                      </span>
                      <span className={ok ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                        {ok ? "✓ Correct" : "✗ Incorrect"}
                      </span>
                    </div>
                    <p className="font-semibold">{item.prompt}</p>
                    <p className="text-xs">
                      Your answer:{" "}
                      <strong>{picked !== undefined ? item.options[picked] : "Skipped"}</strong>{" "}
                      · Correct: <strong className="text-emerald-700 dark:text-emerald-400">{item.options[item.correctIndex]}</strong>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const currentPick = answers[q.id];

  return (
    <div className="max-w-[880px] mx-auto px-4 py-10 pb-28 space-y-6">
      {/* Progress Header */}
      <div className="pp-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>
            Question {q.number} of {LEVEL_TEST_QUESTIONS.length}
          </span>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-0.5 font-mono text-xs font-bold">
            {progressPct}%
          </span>
        </div>

        {/* 25-segment progress bar */}
        <div className="grid grid-cols-25 gap-1">
          {LEVEL_TEST_QUESTIONS.map((item, idx) => (
            <div
              key={item.id}
              className={`h-2 rounded-full ${
                idx === currentIdx
                  ? "bg-cyan-400"
                  : answers[item.id] !== undefined
                  ? "bg-emerald-500"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            {q.skill} · {q.level}
          </span>
          <span>{answeredCount} of 25 answered</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="pp-card rounded-[2rem] p-7 md:p-9 space-y-5">
        {q.passage && (
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-1.5 text-sm">
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              READ THIS TEXT · {q.passageTitle}
            </span>
            <p className="leading-relaxed">{q.passage}</p>
          </div>
        )}

        <h2 className="font-display font-bold text-xl">{q.prompt}</h2>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl border text-left text-sm font-semibold transition-colors ${
                currentPick === idx
                  ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                  : "border-slate-200 dark:border-slate-700 hover:border-emerald-500/50"
              }`}
            >
              <span className="h-7 w-7 rounded-full border border-current flex items-center justify-center text-xs font-bold shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-start gap-3 pt-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-xs font-semibold disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>

          {currentIdx < LEVEL_TEST_QUESTIONS.length - 1 ? (
            <button
              type="button"
              disabled={currentPick === undefined}
              onClick={() => setCurrentIdx((i) => i + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2.5 text-xs font-bold disabled:opacity-40"
            >
              Next question <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={currentPick === undefined}
              onClick={finishTest}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-6 py-2.5 text-xs font-bold disabled:opacity-40"
            >
              <CheckCircle2 className="h-4 w-4" /> View result
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
