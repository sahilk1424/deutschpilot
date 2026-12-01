"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";

export default function GrammarHubPage() {
  const [view, setView] = useState<"learn" | "practice">("learn");
  const [levelFilter, setLevelFilter] = useState<"All" | "A1" | "A2" | "B1" | "B2">("All");

  const totalLessons = GRAMMAR_COLLECTIONS.reduce((sum, c) => sum + c.lessons.length, 0);
  const totalExercises = GRAMMAR_COLLECTIONS.reduce(
    (sum, c) => sum + c.lessons.reduce((ls, l) => ls + l.exercises.length, 0),
    0
  );

  const flatLessons = GRAMMAR_COLLECTIONS.flatMap((col) =>
    col.lessons.map((l) => ({ ...l, collectionSlug: col.slug, collectionTitle: col.title, isFree: col.isFree }))
  ).filter((l) => levelFilter === "All" || l.level === levelFilter);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
        <div className="space-y-4">
          <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-extrabold uppercase">
            {GRAMMAR_COLLECTIONS.length} TOPIC COLLECTIONS · {totalLessons} LESSONS · {totalExercises} INTERACTIVE DRILLS
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            German Grammar Hub
          </h1>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Clear visual grammar explanations paired with exam-style gap-fill drills across Cases, Verbs, Prepositions, and Sentence Structure.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-6 space-y-2 text-sm">
          <p className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">Case Shift Example</p>
          <p className="text-xl font-extrabold">
            mit → <span className="text-cyan-700 dark:text-cyan-400">Dativ</span> · der →{" "}
            <span className="text-emerald-700 dark:text-emerald-400">dem</span>
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            „Ich fahre <strong>mit dem</strong> Bus zur Sprachschule.“
          </p>
        </div>
      </div>

      {/* View Toggle + CEFR Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setView("learn")}
            className={`px-5 py-2 rounded-full transition-colors ${
              view === "learn"
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "text-slate-700 dark:text-slate-300"
            }`}
          >
            Learn Grammar (9 Collections)
          </button>
          <button
            type="button"
            onClick={() => setView("practice")}
            className={`px-5 py-2 rounded-full transition-colors ${
              view === "practice"
                ? "bg-emerald-500 text-slate-950 shadow-sm"
                : "text-slate-700 dark:text-slate-300"
            }`}
          >
            Grammar Practice (Lessons)
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs font-bold">
          {(["All", "A1", "A2", "B1", "B2"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3.5 py-1.5 rounded-full transition-colors ${
                levelFilter === lvl
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-300 dark:border-slate-700"
              }`}
            >
              {lvl === "All" ? "All levels" : lvl}
            </button>
          ))}
        </div>
      </div>

      {view === "learn" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GRAMMAR_COLLECTIONS.filter(
            (c) => levelFilter === "All" || c.levelRange.includes(levelFilter)
          ).map((col) => (
            <Link
              key={col.slug}
              href={`/grammar/${col.slug}`}
              className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="font-mono text-emerald-700 dark:text-emerald-400">{col.levelRange}</span>
                  <span className="rounded-full px-3 py-0.5 bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300">
                    Free collection
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl">{col.title}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {col.description}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">
                  {col.lessons.length} Lessons · {col.lessons.reduce((sum, l) => sum + l.exercises.length, 0)} Exercises
                </span>
                <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                  Open <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {flatLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/grammar/${lesson.collectionSlug}/${lesson.slug}`}
              className="pp-card rounded-3xl p-6 flex items-center justify-between gap-4 hover:border-emerald-500/60"
            >
              <div className="space-y-1">
                <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {lesson.level} · {lesson.collectionTitle}
                </span>
                <h3 className="font-display font-bold text-lg">{lesson.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lesson.exercises.length} interactive drills
                </p>
              </div>
              <span className="rounded-full bg-emerald-500 text-slate-950 px-4 py-2 text-xs font-bold shrink-0">
                Start practice
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
