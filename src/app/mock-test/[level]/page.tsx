"use client";

import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Headphones, Mic, PenTool, Clock } from "lucide-react";
import { MOCK_TESTS } from "@/data/mockTests";
import { formatDurationLong } from "@/lib/utils";

export default function MockLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = use(params);
  const [filter, setFilter] = useState<"all" | "goethe" | "telc">("all");

  const tests = MOCK_TESTS.filter(
    (m) => m.level === level && (filter === "all" || m.provider === filter)
  );

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/mock-test"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> All Mock Levels
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            CEFR {level.toUpperCase()} Mock Exams
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Filter by provider and launch a full timed simulation or practice individual parts.
          </p>
        </div>

        <div className="inline-flex rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs font-bold">
          {(["all", "goethe", "telc"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-1.5 rounded-full uppercase transition-colors ${
                filter === tab
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-700 dark:text-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map((test) => (
          <div
            key={test.id}
            className="pp-card rounded-[2rem] p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500 text-slate-950 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    {test.level}
                  </span>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    {test.provider}
                  </span>
                </div>
                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-bold bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300">
                  Free
                </span>
              </div>

              <h2 className="font-display font-bold text-xl">{test.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {formatDurationLong(test.totalDurationMinutes * 60)} total
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-medium">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                  <BookOpen className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> Lesen ({test.lesenParts.length} Teile · {test.lesenQuestions.length} Qs)
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                  <Headphones className="h-3 w-3" /> Listening
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                  <PenTool className="h-3 w-3" /> Writing
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                  <Mic className="h-3 w-3" /> Speaking
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Link
                href={`/mock-test/${level}/exam?mockTestId=${test.id}`}
                className="flex-1 text-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2.5 text-xs font-bold transition-colors"
              >
                Start Exam
              </Link>
              <Link
                href={`/${test.provider}/${test.level}`}
                className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold hover:border-emerald-500 transition-colors"
              >
                Practice
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
