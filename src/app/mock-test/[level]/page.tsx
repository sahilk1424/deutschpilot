"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, BookOpen, Headphones, Mic, PenTool, Clock } from "lucide-react";
import { getFilteredMockTests } from "@/data/mockTests";
import { formatDurationLong } from "@/lib/utils";

function MockLevelInner({ level }: { level: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawProvider = searchParams.get("provider");
  const filter: "all" | "goethe" | "telc" =
    rawProvider === "goethe" || rawProvider === "telc" ? rawProvider : "all";

  const tests = getFilteredMockTests({ level, provider: filter });

  function setFilter(next: "all" | "goethe" | "telc") {
    router.replace(
      next === "all" ? `/mock-test/${level}` : `/mock-test/${level}?provider=${next}`,
      { scroll: false }
    );
  }

  const backHref =
    filter === "all" ? "/mock-test" : `/mock-test?provider=${filter}`;
  const backLabel =
    filter === "goethe"
      ? "All Goethe Mock Levels"
      : filter === "telc"
      ? "All telc Mock Levels"
      : "All Mock Levels";

  const heading =
    filter === "goethe"
      ? `Goethe-Zertifikat ${level.toUpperCase()} Mock Exams`
      : filter === "telc"
      ? `telc Deutsch ${level.toUpperCase()} Mock Exams`
      : `CEFR ${level.toUpperCase()} Mock Exams`;

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> {backLabel}
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">{heading}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Showing {tests.length} {tests.length === 1 ? "exam" : "exams"} · Filter by provider and launch a full timed simulation or practice individual parts.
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
                  <Headphones className="h-3 w-3" /> Listening ({test.hoerenQuestions.length} Qs)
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
                href={`/mock-test/${level}/exam?mockTestId=${test.id}&provider=${test.provider}`}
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

export default function MockLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = use(params);
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading mock level...</div>}>
      <MockLevelInner level={level} />
    </Suspense>
  );
}
