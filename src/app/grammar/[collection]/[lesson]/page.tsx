"use client";

import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

export default function GrammarLessonPage({
  params,
}: {
  params: Promise<{ collection: string; lesson: string }>;
}) {
  const { collection, lesson: lessonSlug } = use(params);
  const { user } = useAuth();

  const col =
    GRAMMAR_COLLECTIONS.find((c) => c.slug === collection) ??
    GRAMMAR_COLLECTIONS[0];
  const lesson =
    col.lessons.find((l) => l.slug === lessonSlug) ?? col.lessons[0];

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  async function checkExercise(exId: string, correctIdx: number) {
    setChecked((prev) => ({ ...prev, [exId]: true }));
    if (user) {
      const nextChecked = { ...checked, [exId]: true };
      const correctCount = lesson.exercises.filter(
        (ex) => nextChecked[ex.id] && answers[ex.id] === ex.correctIndex
      ).length;
      const supabase = createClient();
      await supabase.from("grammar_progress").upsert(
        {
          user_id: user.id,
          collection_slug: col.slug,
          lesson_slug: lesson.slug,
          correct_count: correctCount,
          total_count: lesson.exercises.length,
          completed: Object.keys(nextChecked).length === lesson.exercises.length,
        },
        { onConflict: "user_id,lesson_slug" }
      );
    }
  }

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        href={`/grammar/${col.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to {col.title}
      </Link>

      {/* Lesson Rules */}
      <div className="pp-card rounded-[2rem] p-7 md:p-9 space-y-6">
        <div>
          <span className="rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 px-3 py-1 text-xs font-bold">
            {lesson.level} · {col.title}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold mt-2">{lesson.title}</h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">{lesson.summary}</p>
        </div>

        {lesson.rules.map((rule) => (
          <div
            key={rule.heading}
            className="rounded-2xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-5 space-y-3"
          >
            <h2 className="font-display font-bold text-lg">{rule.heading}</h2>
            <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
              {rule.body}
            </p>
            <div className="space-y-1.5 pt-1">
              {rule.examples.map((ex, i) => (
                <div key={i} className="text-sm">
                  <strong className="text-blue-600">{ex.de}</strong> —{" "}
                  <span className="text-slate-500">{ex.en}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Exercises */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-2xl">Interactive Practice</h2>
        {lesson.exercises.map((ex, idx) => {
          const picked = answers[ex.id];
          const isChecked = checked[ex.id];
          const isCorrect = picked === ex.correctIndex;

          return (
            <div key={ex.id} className="pp-card rounded-3xl p-6 space-y-4">
              <p className="font-semibold text-base">
                {idx + 1}. {ex.prompt}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {ex.options.map((opt, oi) => {
                  let cls = "border-slate-200 dark:border-zinc-700";
                  if (isChecked) {
                    if (oi === ex.correctIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-700";
                    else if (picked === oi) cls = "border-rose-500 bg-rose-50 text-rose-700";
                  } else if (picked === oi) {
                    cls = "border-blue-600 bg-blue-50 dark:bg-blue-950/40";
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isChecked}
                      onClick={() => setAnswers((p) => ({ ...p, [ex.id]: oi }))}
                      className={`p-3 rounded-2xl border text-sm font-bold ${cls}`}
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
                  onClick={() => checkExercise(ex.id, ex.correctIndex)}
                  className="rounded-full bg-blue-600 text-white px-5 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  Check
                </button>
              ) : (
                <div className="text-sm rounded-2xl bg-slate-50 dark:bg-zinc-900 p-3.5 space-y-1">
                  <p className="font-bold inline-flex items-center gap-1.5">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        <span className="text-emerald-600">Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-500" />
                        <span className="text-rose-600">
                          Correct answer: {ex.options[ex.correctIndex]}
                        </span>
                      </>
                    )}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-zinc-400">{ex.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
