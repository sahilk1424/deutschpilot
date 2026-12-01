"use client";

import { Suspense, useEffect, useState, use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Mic,
  PenTool,
  Printer,
  Sparkles,
} from "lucide-react";
import { MOCK_TESTS } from "@/data/mockTests";
import { formatSeconds } from "@/lib/utils";
import { playSuccessFanfare } from "@/lib/sound";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { GermanCharToolbar } from "@/components/shared/GermanCharToolbar";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

function MockExamRunnerInner({ level }: { level: string }) {
  const searchParams = useSearchParams();
  const mockId = searchParams.get("mockTestId");
  const test =
    MOCK_TESTS.find((m) => m.id === mockId) ??
    MOCK_TESTS.find((m) => m.level === level) ??
    MOCK_TESTS[0];

  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<
    "lesen" | "hoeren" | "schreiben" | "sprechen"
  >("lesen");
  const [secondsLeft, setSecondsLeft] = useState(test.totalDurationMinutes * 60);
  const [objectiveAnswers, setObjectiveAnswers] = useState<Record<string, number>>({});
  const [writingResponse, setWritingResponse] = useState("");
  const [speakingNotes, setSpeakingNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  // Compute score
  const lesenCorrect = test.lesenQuestions.filter(
    (q) => objectiveAnswers[q.id] === q.correctIndex
  ).length;
  const lesenScore = Math.round(
    (lesenCorrect / test.lesenQuestions.length) * 100
  );

  const hoerenCorrect = test.hoerenQuestions.filter(
    (q) => objectiveAnswers[q.id] === q.correctIndex
  ).length;
  const hoerenScore = Math.round(
    (hoerenCorrect / test.hoerenQuestions.length) * 100
  );

  const writeWords = writingResponse.trim()
    ? writingResponse.trim().split(/\s+/).length
    : 0;
  const schreibenScore = Math.min(
    100,
    Math.round((writeWords / Math.max(20, test.schreibenTask.targetWords)) * 85) +
      (/[äöüß]/.test(writingResponse) ? 15 : 0)
  );

  const speakWords = speakingNotes.trim()
    ? speakingNotes.trim().split(/\s+/).length
    : 0;
  const sprechenScore = Math.min(100, Math.round((speakWords / 25) * 100));

  const totalScore = Math.round(
    (lesenScore + hoerenScore + schreibenScore + sprechenScore) / 4
  );
  const passed = totalScore >= 60;

  async function handleFinishExam() {
    setSubmitted(true);
    playSuccessFanfare();
    if (user) {
      const supabase = createClient();
      await supabase.from("mock_exam_attempts").insert({
        user_id: user.id,
        mock_test_id: test.id,
        provider: test.provider,
        level: test.level,
        status: "completed",
        total_score: totalScore,
        passed,
        lesen_score: lesenScore,
        hoeren_score: hoerenScore,
        schreiben_score: schreibenScore,
        sprechen_score: sprechenScore,
        duration_seconds: test.totalDurationMinutes * 60 - secondsLeft,
        answers: { objectiveAnswers, writeWords, speakWords },
        completed_at: new Date().toISOString(),
      });
    }
  }

  if (submitted) {
    const skillRows = [
      { name: "Lesen", score: lesenScore },
      { name: "Hören", score: hoerenScore },
      { name: "Schreiben", score: schreibenScore },
      { name: "Sprechen", score: sprechenScore },
    ];
    const sorted = [...skillRows].sort((a, b) => b.score - a.score);

    return (
      <div className="max-w-[960px] mx-auto px-4 py-10 space-y-8">
        <div className="pp-card rounded-[2rem] p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase text-blue-600">
                MOCK EXAM REPORT · {test.title}
              </span>
              <h1 className="text-3xl font-extrabold mt-1">
                {totalScore} / 100 ·{" "}
                <span className={passed ? "text-emerald-600" : "text-amber-600"}>
                  {passed ? "Passed" : "Needs Review"}
                </span>
              </h1>
            </div>
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                passed
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {passed ? "≥ 60% Threshold Met" : "< 60% Threshold"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillRows.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 space-y-2"
              >
                <div className="flex justify-between font-bold text-sm">
                  <span>{s.name}</span>
                  <span>{s.score}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${s.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <span className="rounded-full bg-emerald-50 text-emerald-700 px-3.5 py-1.5">
              Strongest: {sorted[0].name} ({sorted[0].score}%)
            </span>
            <span className="rounded-full bg-amber-50 text-amber-700 px-3.5 py-1.5">
              Next focus: {sorted[sorted.length - 1].name} ({sorted[sorted.length - 1].score}%)
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-slate-950 px-6 py-2.5 text-sm font-bold"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF Scorecard
            </button>
            <Link
              href={`/mock-test/${level}`}
              className="rounded-full bg-blue-600 text-white px-6 py-2.5 text-sm font-semibold"
            >
              Back to {level.toUpperCase()} Mock Tests
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-slate-300 dark:border-zinc-700 px-6 py-2.5 text-sm font-semibold"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar */}
      <div className="pp-card rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/mock-test/${level}`}
            className="h-9 w-9 rounded-full border border-slate-200 dark:border-zinc-700 inline-flex items-center justify-center"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-base sm:text-lg">
              {test.title}
            </h1>
            <p className="text-xs text-slate-500">Timed 4-Skill Simulation</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-zinc-800 text-white px-4 py-1.5 text-sm font-mono font-bold">
            <Clock className="h-4 w-4 text-amber-400" />
            {formatSeconds(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={handleFinishExam}
            className="rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <CheckCircle2 className="h-4 w-4" />
            Submit Exam
          </button>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "lesen", label: "1. Lesen", icon: BookOpen },
            { id: "hoeren", label: "2. Hören", icon: Headphones },
            { id: "schreiben", label: "3. Schreiben", icon: PenTool },
            { id: "sprechen", label: "4. Sprechen", icon: Mic },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-colors ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800"
            }`}
          >
            <tab.icon className="h-3.5 w-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Body */}
      {activeTab === "lesen" && (
        <div className="space-y-5">
          {test.lesenQuestions.map((q, idx) => (
            <div key={q.id} className="pp-card rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-blue-600">
                Lesen Item {idx + 1}
              </span>
              {q.passage && (
                <div className="rounded-2xl bg-slate-50 dark:bg-zinc-900 p-4 text-sm border border-slate-200 dark:border-zinc-800">
                  <p className="font-bold text-xs uppercase text-slate-500 mb-1">
                    {q.passageTitle}
                  </p>
                  <p>{q.passage}</p>
                </div>
              )}
              <p className="font-semibold">{q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oi) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setObjectiveAnswers((prev) => ({ ...prev, [q.id]: oi }))
                    }
                    className={`p-3 rounded-2xl border text-left text-sm font-semibold ${
                      objectiveAnswers[q.id] === oi
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40"
                        : "border-slate-200 dark:border-zinc-700"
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

      {activeTab === "hoeren" && (
        <div className="space-y-5">
          {test.hoerenQuestions.map((q, idx) => (
            <div key={q.id} className="pp-card rounded-3xl p-6 space-y-4">
              <span className="text-xs font-bold text-blue-600">
                Hören Track {idx + 1}
              </span>
              {q.audioScript && (
                <AudioPlayer script={q.audioScript} title={`Mock Audio ${idx + 1}`} />
              )}
              <p className="font-semibold">{q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oi) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      setObjectiveAnswers((prev) => ({ ...prev, [q.id]: oi }))
                    }
                    className={`p-3 rounded-2xl border text-left text-sm font-semibold ${
                      objectiveAnswers[q.id] === oi
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40"
                        : "border-slate-200 dark:border-zinc-700"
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

      {activeTab === "schreiben" && (
        <div className="pp-card rounded-3xl p-6 space-y-4">
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 p-4 space-y-2">
            <h2 className="font-bold">{test.schreibenTask.title}</h2>
            <p className="text-sm">{test.schreibenTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm">
              {test.schreibenTask.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <GermanCharToolbar
            onInsert={(ch) => setWritingResponse((prev) => prev + ch)}
          />
          <textarea
            rows={8}
            value={writingResponse}
            onChange={(e) => setWritingResponse(e.target.value)}
            placeholder="Write your German email/letter here..."
            className="w-full rounded-2xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4 text-sm"
          />
          <p className="text-xs text-slate-500">
            Words written: {writeWords} (target ~{test.schreibenTask.targetWords})
          </p>
        </div>
      )}

      {activeTab === "sprechen" && (
        <div className="pp-card rounded-3xl p-6 space-y-4">
          <div className="rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-4 space-y-2">
            <h2 className="font-bold">{test.sprechenTask.title}</h2>
            <p className="text-sm">{test.sprechenTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm">
              {test.sprechenTask.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <textarea
            rows={5}
            value={speakingNotes}
            onChange={(e) => setSpeakingNotes(e.target.value)}
            placeholder="Draft your speaking notes or full oral script here for scoring..."
            className="w-full rounded-2xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-4 text-sm"
          />
          <Link
            href="/live-teacher"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
          >
            <Sparkles className="h-3.5 w-3.5" /> Or rehearse aloud in Live AI Teacher →
          </Link>
        </div>
      )}
    </div>
  );
}

export default function MockExamRunnerPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = use(params);
  return (
    <Suspense fallback={<div className="p-10 text-center">Preparing Your Mock Test...</div>}>
      <MockExamRunnerInner level={level} />
    </Suspense>
  );
}
