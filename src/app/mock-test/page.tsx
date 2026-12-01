"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, Clock, ShieldCheck, BarChart3, Headphones, PenTool, Mic } from "lucide-react";
import {
  MOCK_LEVELS,
  MOCK_LEVEL_DESC,
  getFilteredMockTests,
  getMockCount,
} from "@/data/mockTests";
import { formatDurationLong } from "@/lib/utils";

function MockTestHubInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawProvider = searchParams.get("provider");
  const provider: "all" | "goethe" | "telc" =
    rawProvider === "goethe" || rawProvider === "telc" ? rawProvider : "all";

  const filteredTests = getFilteredMockTests({ provider });

  function selectProvider(next: "all" | "goethe" | "telc") {
    router.replace(next === "all" ? "/mock-test" : `/mock-test?provider=${next}`, {
      scroll: false,
    });
  }

  const providerHeading =
    provider === "goethe"
      ? "Goethe-Zertifikat Mock Tests (A1–C1)"
      : provider === "telc"
      ? "telc Deutsch Mock Tests (A1–C1)"
      : "Full-Length German Mock Tests (A1–C1)";

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-extrabold uppercase">
            {filteredTests.length} TIMED MOCK {filteredTests.length === 1 ? "EXAM" : "EXAMS"} · 100% FREE
          </span>

          <div className="inline-flex rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs font-bold">
            {(
              [
                { id: "all", label: "All Providers" },
                { id: "goethe", label: "Goethe" },
                { id: "telc", label: "telc" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => selectProvider(tab.id)}
                className={`px-4 py-1.5 rounded-full uppercase transition-colors ${
                  provider === tab.id
                    ? "bg-emerald-500 text-slate-950 shadow-sm"
                    : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          {providerHeading}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
          Simulate{" "}
          {provider === "goethe"
            ? "Goethe-Institut"
            : provider === "telc"
            ? "telc Deutsch"
            : "Goethe and TELC"}{" "}
          exam conditions with a live countdown clock across full multi-part Lesen, Hören, Schreiben, and Sprechen, followed by an instant 100-point diagnostic report.
        </p>
      </div>

      {/* 5 Level Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {MOCK_LEVELS.map((lvl) => {
          const count = getMockCount(lvl, provider);
          const href =
            provider === "all"
              ? `/mock-test/${lvl}`
              : `/mock-test/${lvl}?provider=${provider}`;
          return (
            <Link
              key={lvl}
              href={href}
              className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-display font-extrabold text-emerald-700 dark:text-emerald-400 uppercase">
                    {lvl}
                  </span>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-0.5 text-xs font-bold">
                    {count} {count === 1 ? "Test" : "Tests"}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {provider === "goethe"
                    ? `Goethe-Zertifikat ${lvl.toUpperCase()} full timed simulation`
                    : provider === "telc"
                    ? `telc Deutsch ${lvl.toUpperCase()} full timed simulation`
                    : MOCK_LEVEL_DESC[lvl]}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Open {provider === "all" ? "" : `${provider.toUpperCase()} `}
                {lvl.toUpperCase()} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Filtered Direct Mock Exam Cards */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-2xl">
            {provider === "all"
              ? `All Available Mock Exams (${filteredTests.length})`
              : `${provider.toUpperCase()} Mock Exams Only (${filteredTests.length})`}
          </h2>
          {provider !== "all" && (
            <button
              type="button"
              onClick={() => selectProvider("all")}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Show all providers →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTests.map((test) => (
            <div
              key={test.id}
              className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-emerald-500 text-slate-950 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                      {test.level}
                    </span>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-0.5 text-[11px] font-bold uppercase">
                      {test.provider}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDurationLong(test.totalDurationMinutes * 60)}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg">{test.title}</h3>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                    <BookOpen className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> Lesen ({test.lesenParts.length} Teile · {test.lesenQuestions.length} Qs)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                    <Headphones className="h-3 w-3" /> Hören ({test.hoerenQuestions.length} Qs)
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                    <PenTool className="h-3 w-3" /> Schreiben
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-1">
                    <Mic className="h-3 w-3" /> Sprechen
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Link
                  href={`/mock-test/${test.level}/exam?mockTestId=${test.id}&provider=${test.provider}`}
                  className="flex-1 text-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2 text-xs font-bold transition-colors"
                >
                  Start Exam
                </Link>
                <Link
                  href={`/${test.provider}/${test.level}`}
                  className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:border-emerald-500 transition-colors"
                >
                  Practice
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Clock,
            title: "Realistic timing",
            desc: "Section-by-section timer matches official exam durations so you never run out of time.",
          },
          {
            icon: ShieldCheck,
            title: "Provider-specific structure",
            desc: "Choose between Goethe modular weights and TELC written/oral combined scoring with Sprachbausteine.",
          },
          {
            icon: BarChart3,
            title: "Immediate feedback",
            desc: "View per-skill percentages, pass/fail status, answer review, and next focus diagnostics.",
          },
        ].map((f) => (
          <div key={f.title} className="pp-card rounded-3xl p-6 space-y-2">
            <f.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display font-bold text-lg">{f.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MockTestHubPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading mock tests...</div>}>
      <MockTestHubInner />
    </Suspense>
  );
}
