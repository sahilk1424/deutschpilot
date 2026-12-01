"use client";

import { Suspense, useEffect, useState, use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Headphones,
  Mic,
  PenTool,
  Printer,
  Sparkles,
  XCircle,
} from "lucide-react";
import { MOCK_TESTS } from "@/data/mockTests";
import { formatSeconds } from "@/lib/utils";
import { playSuccessFanfare } from "@/lib/sound";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { GermanCharToolbar } from "@/components/shared/GermanCharToolbar";
import {
  GenderCaseText,
  GenderCaseToggle,
  useGenderCaseHighlighter,
} from "@/components/shared/GenderCaseHighlighter";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

function MockExamRunnerInner({ level }: { level: string }) {
  const searchParams = useSearchParams();
  const mockId = searchParams.get("mockTestId");
  const providerParam = searchParams.get("provider");
  const test =
    MOCK_TESTS.find((m) => m.id === mockId) ??
    MOCK_TESTS.find(
      (m) =>
        m.level === level &&
        (!providerParam || m.provider === providerParam)
    ) ??
    MOCK_TESTS.find((m) => m.level === level) ??
    MOCK_TESTS[0];

  const { user } = useAuth();
  const grammarHighlight = useGenderCaseHighlighter(false);
  const [activeTab, setActiveTab] = useState<
    "lesen" | "hoeren" | "schreiben" | "sprechen"
  >("lesen");
  const [activeTeilIdx, setActiveTeilIdx] = useState(0);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [secondsLeft, setSecondsLeft] = useState(test.totalDurationMinutes * 60);
  const [objectiveAnswers, setObjectiveAnswers] = useState<Record<string, number>>({});
  const [writingResponse, setWritingResponse] = useState("");
  const [speakingNotes, setSpeakingNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(true);

  useEffect(() => {
    setActiveTeilIdx(0);
    setSecondsLeft(test.totalDurationMinutes * 60);
  }, [test.id, test.totalDurationMinutes]);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  const activeTeil = test.lesenParts[activeTeilIdx] ?? test.lesenParts[0];
  const activeWordCount = activeTeil
    ? activeTeil.passages
        .flatMap((p) => p.paragraphs)
        .join(" ")
        .trim()
        .split(/\s+/).length
    : 0;

  const fontSizeCls =
    fontSize === "sm"
      ? "text-sm leading-[1.7]"
      : fontSize === "lg"
      ? "text-lg leading-[1.85]"
      : "text-base leading-[1.8]";

  // Compute score
  const lesenCorrect = test.lesenQuestions.filter(
    (q) => objectiveAnswers[q.id] === q.correctIndex
  ).length;
  const lesenScore = Math.round(
    (lesenCorrect / Math.max(1, test.lesenQuestions.length)) * 100
  );

  const hoerenCorrect = test.hoerenQuestions.filter(
    (q) => objectiveAnswers[q.id] === q.correctIndex
  ).length;
  const hoerenScore = Math.round(
    (hoerenCorrect / Math.max(1, test.hoerenQuestions.length)) * 100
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
      { name: "Lesen", score: lesenScore, detail: `${lesenCorrect}/${test.lesenQuestions.length} items` },
      { name: "Hören", score: hoerenScore, detail: `${hoerenCorrect}/${test.hoerenQuestions.length} items` },
      { name: "Schreiben", score: schreibenScore, detail: `${writeWords} words` },
      { name: "Sprechen", score: sprechenScore, detail: `${speakWords} note words` },
    ];
    const sorted = [...skillRows].sort((a, b) => b.score - a.score);
    const allObjective = [...test.lesenQuestions, ...test.hoerenQuestions];

    return (
      <div className="max-w-[1040px] mx-auto px-4 py-10 space-y-8">
        <div className="pp-card rounded-[2rem] p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                MOCK EXAM REPORT · {test.title}
              </span>
              <h1 className="text-3xl font-extrabold mt-1">
                {totalScore} / 100 ·{" "}
                <span
                  className={
                    passed
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-amber-700 dark:text-amber-400"
                  }
                >
                  {passed ? "Passed" : "Needs Review"}
                </span>
              </h1>
            </div>
            <span
              className={`rounded-full px-4 py-1.5 text-sm font-bold border ${
                passed
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-800 dark:text-emerald-300"
                  : "bg-amber-500/15 border-amber-500/35 text-amber-800 dark:text-amber-300"
              }`}
            >
              {passed ? "≥ 60% Threshold Met" : "< 60% Threshold"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {skillRows.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
              >
                <div className="flex justify-between items-center font-bold text-sm">
                  <span>{s.name}</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">
                    {s.score}% <span className="text-xs text-slate-500 font-normal">({s.detail})</span>
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                    style={{ width: `${s.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 px-3.5 py-1.5">
              Strongest: {sorted[0].name} ({sorted[0].score}%)
            </span>
            <span className="rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 px-3.5 py-1.5">
              Next focus: {sorted[sorted.length - 1].name} ({sorted[sorted.length - 1].score}%)
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2.5 text-sm font-bold"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF Scorecard
            </button>
            <Link
              href={`/mock-test/${level}?provider=${test.provider}`}
              className="rounded-full border border-cyan-500/50 bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-500/25 px-6 py-2.5 text-sm font-semibold"
            >
              Back to {test.provider.toUpperCase()} {level.toUpperCase()} Mock Tests
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-slate-300 dark:border-slate-700 px-6 py-2.5 text-sm font-semibold"
            >
              View Dashboard
            </Link>
          </div>
        </div>

        {/* Expandable Lesen & Hören Answer Review */}
        <div className="pp-card rounded-[2rem] p-7 space-y-4">
          <button
            type="button"
            onClick={() => setShowReview((r) => !r)}
            className="w-full flex items-center justify-between font-display font-bold text-xl"
          >
            <span>Lesen &amp; Hören Answer Review ({allObjective.length} Items)</span>
            <ChevronDown
              className={`h-5 w-5 transition-transform ${showReview ? "rotate-180" : ""}`}
            />
          </button>

          {showReview && (
            <div className="space-y-3 pt-2">
              {allObjective.map((q) => {
                const picked = objectiveAnswers[q.id];
                const ok = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-semibold">{q.question}</p>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 text-xs font-bold ${
                          ok
                            ? "text-emerald-700 dark:text-emerald-400"
                            : "text-rose-700 dark:text-rose-400"
                        }`}
                      >
                        {ok ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> Incorrect
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Your answer:{" "}
                      <strong>
                        {picked !== undefined ? q.options[picked] : "Not answered"}
                      </strong>{" "}
                      · Correct:{" "}
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {q.options[q.correctIndex]}
                      </strong>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const totalLesenAnswered = test.lesenQuestions.filter(
    (q) => objectiveAnswers[q.id] !== undefined
  ).length;

  return (
    <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Bar */}
      <div className="pp-card rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/mock-test/${level}?provider=${test.provider}`}
            aria-label={`Back to ${test.provider.toUpperCase()} ${level.toUpperCase()} mock tests`}
            className="h-9 w-9 rounded-full border border-slate-300 dark:border-slate-700 inline-flex items-center justify-center hover:border-emerald-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-base sm:text-lg">
              {test.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Timed 4-Skill Simulation · {test.lesenParts.length} Lesen Teile ({test.lesenQuestions.length} Fragen)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-[#060913] text-slate-900 dark:text-slate-100 px-4 py-1.5 text-sm font-mono font-bold">
            <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            {formatSeconds(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={handleFinishExam}
            className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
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
            {
              id: "lesen",
              label: `1. Lesen (${totalLesenAnswered}/${test.lesenQuestions.length})`,
              icon: BookOpen,
            },
            {
              id: "hoeren",
              label: `2. Hören (${test.hoerenQuestions.filter((q) => objectiveAnswers[q.id] !== undefined).length}/${test.hoerenQuestions.length})`,
              icon: Headphones,
            },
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
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "bg-white dark:bg-[#0D1322] text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-emerald-500/60"
            }`}
          >
            <tab.icon className="h-3.5 w-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Body: SPLIT-PANE LESEN READER */}
      {activeTab === "lesen" && activeTeil && (
        <div className="space-y-5">
          {/* Teil Switcher Strip */}
          <div className="pp-card rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {test.lesenParts.map((part, idx) => {
                const answeredInPart = part.questions.filter(
                  (q) => objectiveAnswers[q.id] !== undefined
                ).length;
                const allAnswered = answeredInPart === part.questions.length;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setActiveTeilIdx(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      idx === activeTeilIdx
                        ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950"
                        : allAnswered
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35"
                        : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <span>{part.teilLabel}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      ({answeredInPart}/{part.questions.length})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-slate-500 dark:text-slate-400">
                ~{activeWordCount} Wörter · Empfehlung: {activeTeil.suggestedMinutes} Min.
              </span>
            </div>
          </div>

          {/* Split-Pane Exam Desk */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
            {/* LEFT: Sticky Scrollable Reading Sheet */}
            <div className="pp-card rounded-3xl p-6 sm:p-7 space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    LESETEXT · {activeTeil.teilLabel}
                  </span>
                  <h2 className="font-display font-bold text-lg sm:text-xl mt-0.5">
                    {activeTeil.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="inline-flex items-center rounded-full border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-[#060913] p-0.5 text-[11px] font-mono font-bold"
                    role="group"
                    aria-label="Reading text size"
                  >
                    {(
                      [
                        { id: "sm", label: "A-" },
                        { id: "base", label: "A" },
                        { id: "lg", label: "A+" },
                      ] as const
                    ).map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setFontSize(sz.id)}
                        className={`px-2.5 py-1 rounded-full transition-colors ${
                          fontSize === sz.id
                            ? "bg-emerald-500 text-slate-950"
                            : "text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl px-4 py-2.5 flex-1">
                  {activeTeil.instruction}
                </p>
              </div>

              <GenderCaseToggle
                enabled={grammarHighlight.enabled}
                onToggle={grammarHighlight.toggle}
              />

              <div className="space-y-5">
                {activeTeil.passages.map((passage, pIdx) => (
                  <article
                    key={`${activeTeil.id}-p-${pIdx}`}
                    className="rounded-2xl bg-slate-50/90 dark:bg-[#060913]/90 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3"
                  >
                    {passage.label && (
                      <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                        {passage.label}
                      </span>
                    )}
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {passage.title}
                    </h3>
                    {passage.subtitle && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {passage.subtitle}
                      </p>
                    )}
                    <div className={`space-y-3.5 text-slate-800 dark:text-slate-200 ${fontSizeCls}`}>
                      {passage.paragraphs.map((para, paraIdx) => (
                        <p key={paraIdx} className="whitespace-pre-line">
                          <GenderCaseText text={para} enabled={grammarHighlight.enabled} />
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* RIGHT: Question List for Active Teil */}
            <div className="space-y-4">
              {activeTeil.questions.map((q) => (
                <div key={q.id} className="pp-card rounded-3xl p-5 sm:p-6 space-y-3.5">
                  <span className="font-mono text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                    {activeTeil.teilLabel} · {q.type.replace("_", " ")}
                  </span>
                  <p className="font-semibold text-sm sm:text-base leading-snug">
                    {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setObjectiveAnswers((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`p-3 rounded-2xl border text-left text-sm font-semibold transition-colors ${
                          objectiveAnswers[q.id] === oi
                            ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                            : "border-slate-200 dark:border-slate-700 hover:border-emerald-500/50"
                        }`}
                      >
                        {String.fromCharCode(65 + oi)}. {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              {/* Prev / Next Teil Controls */}
              <div className="pp-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={activeTeilIdx === 0}
                  onClick={() => setActiveTeilIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Vorheriger Teil
                </button>

                {activeTeilIdx < test.lesenParts.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTeilIdx((i) => Math.min(test.lesenParts.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold"
                  >
                    Weiter zu {test.lesenParts[activeTeilIdx + 1].teilLabel}{" "}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("hoeren")}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-5 py-2 text-xs font-bold"
                  >
                    Weiter zu 2. Hören <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "hoeren" && (
        <div className="space-y-5 max-w-[1000px]">
          {test.hoerenQuestions.map((q, idx) => (
            <div key={q.id} className="pp-card rounded-3xl p-6 space-y-4">
              <span className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">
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
                    className={`p-3 rounded-2xl border text-left text-sm font-semibold transition-colors ${
                      objectiveAnswers[q.id] === oi
                        ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                        : "border-slate-200 dark:border-slate-700 hover:border-emerald-500/50"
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
        <div className="pp-card rounded-3xl p-6 space-y-4 max-w-[1000px]">
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300/70 dark:border-amber-700/50 p-5 space-y-2">
            <h2 className="font-bold text-lg">{test.schreibenTask.title}</h2>
            <p className="text-sm">{test.schreibenTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {test.schreibenTask.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <GermanCharToolbar
            onInsert={(ch) => setWritingResponse((prev) => prev + ch)}
          />
          <textarea
            rows={9}
            value={writingResponse}
            onChange={(e) => setWritingResponse(e.target.value)}
            placeholder="Write your German email/letter here..."
            className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-4 text-sm"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Words written: {writeWords} (target ~{test.schreibenTask.targetWords})
          </p>
        </div>
      )}

      {activeTab === "sprechen" && (
        <div className="pp-card rounded-3xl p-6 space-y-4 max-w-[1000px]">
          <div className="rounded-2xl bg-slate-50 dark:bg-[#060913] border border-slate-200 dark:border-slate-800 p-5 space-y-2">
            <h2 className="font-bold text-lg">{test.sprechenTask.title}</h2>
            <p className="text-sm">{test.sprechenTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {test.sprechenTask.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <textarea
            rows={6}
            value={speakingNotes}
            onChange={(e) => setSpeakingNotes(e.target.value)}
            placeholder="Draft your speaking notes or full oral script here for scoring..."
            className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-4 text-sm"
          />
          <Link
            href="/live-teacher"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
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
