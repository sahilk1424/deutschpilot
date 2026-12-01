import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";

export default async function GrammarCollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const col =
    GRAMMAR_COLLECTIONS.find((c) => c.slug === collection) ??
    GRAMMAR_COLLECTIONS[0];

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        href="/grammar"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> All Grammar Collections
      </Link>

      <div className="pp-card rounded-[2rem] p-8 space-y-3">
        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-bold">
          {col.levelRange} · 100% Free
        </span>
        <h1 className="text-3xl font-extrabold">{col.title}</h1>
        <p className="text-slate-600 dark:text-slate-400">{col.description}</p>
      </div>

      <div className="space-y-4">
        {col.lessons.map((lesson) => (
          <div
            key={lesson.slug}
            className="pp-card rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <BookOpen className="h-3.5 w-3.5" />
                <span>CEFR {lesson.level}</span>
              </div>
              <h2 className="font-display font-bold text-xl">{lesson.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">{lesson.summary}</p>
            </div>
            <Link
              href={`/grammar/${col.slug}/${lesson.slug}`}
              className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold transition-colors"
            >
              Read lesson & practice
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
