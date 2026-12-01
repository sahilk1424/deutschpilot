"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  NotebookPen,
  Printer,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { StudyPlannerCard } from "@/components/dashboard/StudyPlannerCard";

export default function DashboardPage() {
  const { user, profile, refreshProfile } = useAuth();
  const [practiceCount, setPracticeCount] = useState(0);
  const [vocabMastered, setVocabMastered] = useState(0);
  const [grammarDone, setGrammarDone] = useState(0);
  const [mockAttempts, setMockAttempts] = useState<
    { id: string; mock_test_id: string; total_score: number; passed: boolean; created_at: string }[]
  >([]);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();

    supabase
      .from("practice_attempts")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .then(({ count }) => setPracticeCount(count ?? 0));

    supabase
      .from("vocabulary_progress")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "mastered")
      .then(({ count }) => setVocabMastered(count ?? 0));

    supabase
      .from("grammar_progress")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("completed", true)
      .then(({ count }) => setGrammarDone(count ?? 0));

    supabase
      .from("mock_exam_attempts")
      .select("id, mock_test_id, total_score, passed, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5)
      .then(({ data }) => {
        if (data) setMockAttempts(data);
      });
  }, [user]);

  async function updateTarget(field: "target_provider" | "target_level", val: string) {
    if (!user) return;
    const supabase = createClient();
    await supabase.from("profiles").update({ [field]: val }).eq("id", user.id);
    await refreshProfile();
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="pp-card rounded-[2rem] p-8 flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-bold uppercase">
            100% FREE · FULL ACCESS
          </span>
          <h1 className="text-3xl font-extrabold mt-2">
            Willkommen, {profile?.full_name || user?.email || "Learner"}!
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Track your exam readiness, mock results, and daily study targets.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs font-bold">
          <select
            value={profile?.target_provider ?? "goethe"}
            onChange={(e) => updateTarget("target_provider", e.target.value)}
            aria-label="Target exam"
            className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2"
          >
            {["goethe", "telc", "osd", "dtz", "testdaf"].map((p) => (
              <option key={p} value={p}>Target: {p.toUpperCase()}</option>
            ))}
          </select>
          <select
            value={profile?.target_level ?? "b1"}
            onChange={(e) => updateTarget("target_level", e.target.value)}
            aria-label="Target level"
            className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2"
          >
            {["a1", "a2", "b1", "b2", "c1"].map((l) => (
              <option key={l} value={l}>Level: {l.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="pp-card rounded-3xl p-6 space-y-1">
          <BookOpen className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <p className="text-2xl font-extrabold">{practiceCount}</p>
          <p className="text-xs text-slate-500">Practice items completed</p>
        </div>
        <div className="pp-card rounded-3xl p-6 space-y-1">
          <Trophy className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
          <p className="text-2xl font-extrabold">{vocabMastered}</p>
          <p className="text-xs text-slate-500">Vocabulary words mastered</p>
        </div>
        <div className="pp-card rounded-3xl p-6 space-y-1">
          <BarChart3 className="h-6 w-6 text-amber-600 dark:text-amber-400" />
          <p className="text-2xl font-extrabold">{grammarDone}</p>
          <p className="text-xs text-slate-500">Grammar lessons completed</p>
        </div>
        <div className="pp-card rounded-3xl p-6 space-y-1">
          <Sparkles className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <p className="text-2xl font-extrabold">Unlimited</p>
          <p className="text-xs text-slate-500">Frau Weber AI Coaching (Free)</p>
        </div>
      </div>

      {/* Study Planner & Exam Countdown */}
      <StudyPlannerCard showPrint />

      {/* Recent Mock Exams & Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="pp-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-xl">Recent Mock Exams</h2>
            <Link href="/mock-test" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              Take new mock →
            </Link>
          </div>
          {mockAttempts.length === 0 ? (
            <p className="text-sm text-slate-500">
              No mock exams completed yet. Start a timed simulation to see diagnostics here.
            </p>
          ) : (
            <div className="space-y-2.5">
              {mockAttempts.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between text-sm"
                >
                  <span className="font-semibold">{m.mock_test_id}</span>
                  <span className={`font-extrabold ${m.passed ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`}>
                    {m.total_score}/100 · {m.passed ? "Passed" : "Review"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pp-card rounded-3xl p-6 space-y-4">
          <h2 className="font-display font-bold text-xl">Quick Study Shortcuts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold">
            <Link
              href={`/${profile?.target_provider ?? "goethe"}/${profile?.target_level ?? "b1"}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-emerald-500"
            >
              Continue Target Exam Track →
            </Link>
            <Link
              href="/notebook"
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-cyan-500 inline-flex items-center gap-2"
            >
              <NotebookPen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Open My Notebook
            </Link>
            <Link
              href="/live-teacher"
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-emerald-500"
            >
              Live AI Speaking Studio →
            </Link>
            <Link
              href="/vocabulary"
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-emerald-500"
            >
              Daily Vocabulary Goal ({profile?.daily_vocab_goal ?? 10} words) →
            </Link>
            <Link
              href="/study-plan"
              className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-emerald-500"
            >
              Exam Countdown & Study Plan →
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print rounded-2xl border border-slate-200 dark:border-slate-700 p-4 hover:border-cyan-400 inline-flex items-center gap-2 text-left"
            >
              <Printer className="h-4 w-4 text-cyan-600 dark:text-cyan-400" /> Export PDF Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
