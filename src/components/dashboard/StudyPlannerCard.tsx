"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarClock, CheckSquare, Flame, Printer, Square } from "lucide-react";

interface StudyPlanState {
  examDate: string;
  targetExam: string;
  targetLevel: string;
  dailyMinutes: number;
  completedTasks: Record<string, boolean>;
  streakDays: number;
  xp: number;
}

const PLAN_STORAGE_KEY = "pp_study_plan_v1";

function defaultDatePlus(days: number): string {
  const d = new Date(Date.now() + days * 86400_000);
  return d.toISOString().slice(0, 10);
}

export function StudyPlannerCard({ showPrint = true }: { showPrint?: boolean }) {
  const [state, setState] = useState<StudyPlanState>({
    examDate: defaultDatePlus(30),
    targetExam: "Goethe",
    targetLevel: "B1",
    dailyMinutes: 45,
    completedTasks: {},
    streakDays: 1,
    xp: 40,
  });

  useEffect(() => {
    const raw = localStorage.getItem(PLAN_STORAGE_KEY);
    if (raw) {
      try {
        setState((prev) => ({ ...prev, ...JSON.parse(raw) }));
      } catch {
        // ignore
      }
    }
  }, []);

  function updateState(patch: Partial<StudyPlanState>) {
    setState((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  const daysRemaining = useMemo(() => {
    const diff = new Date(state.examDate).getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / 86400_000));
  }, [state.examDate]);

  const dailyTasks = useMemo(
    () => [
      {
        id: "task-lesen",
        label: `${state.targetExam} ${state.targetLevel} Lesen · 1 Teil drill`,
        mins: Math.round(state.dailyMinutes * 0.25),
        href: `/${state.targetExam.toLowerCase() === "ösd" ? "osd" : state.targetExam.toLowerCase()}/${state.targetLevel.toLowerCase()}/lesen`,
      },
      {
        id: "task-hoeren",
        label: `${state.targetExam} ${state.targetLevel} Hören · Audio + transcript check`,
        mins: Math.round(state.dailyMinutes * 0.25),
        href: `/${state.targetExam.toLowerCase() === "ösd" ? "osd" : state.targetExam.toLowerCase()}/${state.targetLevel.toLowerCase()}/hoeren`,
      },
      {
        id: "task-srs",
        label: `Vocabulary SRS Review · Due flashcards`,
        mins: Math.round(state.dailyMinutes * 0.25),
        href: "/vocabulary",
      },
      {
        id: "task-grammar",
        label: `Grammar & Speaking Redemittel with Frau Weber`,
        mins: Math.max(10, Math.round(state.dailyMinutes * 0.25)),
        href: "/live-teacher",
      },
    ],
    [state.targetExam, state.targetLevel, state.dailyMinutes]
  );

  function toggleTask(id: string) {
    const wasDone = Boolean(state.completedTasks[id]);
    const nextTasks = { ...state.completedTasks, [id]: !wasDone };
    const nextXp = Math.max(0, state.xp + (wasDone ? -25 : 25));
    updateState({ completedTasks: nextTasks, xp: nextXp });
  }

  const doneCount = dailyTasks.filter((t) => state.completedTasks[t.id]).length;

  // Deterministic 14-day heatmap preview combining completed count
  const heatmapDays = Array.from({ length: 14 }, (_, idx) => {
    if (idx === 13) return doneCount;
    return (idx * 3 + state.streakDays) % 4;
  });

  return (
    <div className="pp-card rounded-[2rem] p-6 md:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-emerald-400">
            <CalendarClock className="h-3.5 w-3.5" /> EXAM COUNTDOWN & STUDY ROADMAP
          </span>
          <h2 className="font-display font-bold text-2xl">
            {daysRemaining} {daysRemaining === 1 ? "Day" : "Days"} Until {state.targetExam}{" "}
            {state.targetLevel}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-400 px-3.5 py-1.5 font-mono text-xs font-bold">
            <Flame className="h-3.5 w-3.5" /> {state.streakDays}d Streak · {state.xp} XP
          </span>
          {showPrint && (
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold hover:border-emerald-400"
            >
              <Printer className="h-3.5 w-3.5" /> Print / PDF Roadmap
            </button>
          )}
        </div>
      </div>

      {/* Config Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs no-print">
        <div>
          <label className="block font-semibold text-slate-500 mb-1">Exam Date</label>
          <input
            type="date"
            value={state.examDate}
            onChange={(e) => updateState({ examDate: e.target.value })}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
          />
        </div>
        <div>
          <label className="block font-semibold text-slate-500 mb-1">Exam Body</label>
          <select
            value={state.targetExam}
            onChange={(e) => updateState({ targetExam: e.target.value })}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
          >
            <option value="Goethe">Goethe</option>
            <option value="TELC">TELC</option>
            <option value="ÖSD">ÖSD</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-500 mb-1">Target Level</label>
          <select
            value={state.targetLevel}
            onChange={(e) => updateState({ targetLevel: e.target.value })}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
          >
            {["A1", "A2", "B1", "B2", "C1"].map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-500 mb-1">Daily Pace</label>
          <select
            value={state.dailyMinutes}
            onChange={(e) => updateState({ dailyMinutes: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
          >
            <option value={30}>30 min / day</option>
            <option value={45}>45 min / day</option>
            <option value={60}>60 min / day</option>
            <option value={90}>90 min / day</option>
          </select>
        </div>
      </div>

      {/* Daily Checklist */}
      <div className="space-y-2.5">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Today&apos;s Personalized Flight Checklist</span>
          <span>
            {doneCount} / {dailyTasks.length} completed
          </span>
        </div>
        {dailyTasks.map((task) => {
          const checked = Boolean(state.completedTasks[task.id]);
          return (
            <div
              key={task.id}
              className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-3 text-sm"
            >
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-3 text-left flex-1"
              >
                {checked ? (
                  <CheckSquare className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <Square className="h-4 w-4 text-slate-400 shrink-0" />
                )}
                <span className={checked ? "line-through text-slate-400" : "font-medium"}>
                  {task.label}
                </span>
              </button>
              <div className="flex items-center gap-3 shrink-0 text-xs">
                <span className="font-mono text-slate-400">{task.mins}m</span>
                <Link href={task.href} className="font-bold text-emerald-500 hover:underline no-print">
                  Open →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* 14-Day Activity Heatmap */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-500">14-Day Study Activity</span>
        <div className="flex items-center gap-1.5">
          {heatmapDays.map((intensity, i) => (
            <span
              key={i}
              title={`Day ${i + 1}: ${intensity} tasks`}
              className={`h-4 w-4 rounded ${
                intensity === 0
                  ? "bg-slate-200 dark:bg-slate-800"
                  : intensity === 1
                  ? "bg-emerald-500/35"
                  : intensity === 2
                  ? "bg-emerald-500/65"
                  : "bg-emerald-400"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
