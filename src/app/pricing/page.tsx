import Link from "next/link";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { MOCK_TESTS } from "@/data/mockTests";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";
import { VOCAB_DECKS, getTotalVocabWordCount } from "@/data/vocabulary";

const totalGrammarLessons = GRAMMAR_COLLECTIONS.reduce((s, c) => s + c.lessons.length, 0);
const totalGrammarExercises = GRAMMAR_COLLECTIONS.reduce(
  (s, c) => s + c.lessons.reduce((ls, l) => ls + l.exercises.length, 0),
  0
);

const INCLUDED = [
  "All 5 German Exam Tracks: Goethe, TELC, ÖSD, DTZ & TestDaF (A1–C1)",
  `${MOCK_TESTS.length} Full-Length Timed Mock Exams (Goethe & TELC A1–C1) with 100-point reports`,
  "Interactive Lesen, Hören, Schreiben & Sprechen Teil drills & free samples",
  "Frau Weber AI Coach, Writing Evaluation & Live Speaking Studio",
  `All ${GRAMMAR_COLLECTIONS.length} Grammar Collections (${totalGrammarLessons} lessons, ${totalGrammarExercises} interactive drills)`,
  `CEFR & Exam Vocabulary Hub (${VOCAB_DECKS.length} decks, ${getTotalVocabWordCount()} interactive cards + 4 games)`,
  "Free 25-question German Level Test & 33-question Einbürgerungstest mock",
  "Personal Study Notebook, bookmarks & cloud progress sync",
];

export default function PricingPage() {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="pp-card rounded-[2rem] border-2 border-emerald-500/60 p-8 md:p-12 shadow-xl space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-extrabold uppercase">
              <Sparkles className="h-3.5 w-3.5" /> 100% Free Forever
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Learn German with AI Is Completely Free
            </h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl">
              No subscriptions, no paywalls, and no credit card required. Every exam track, timed mock exam, grammar drill, vocabulary deck, and Frau Weber AI session is unlocked for every learner.
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-5xl font-extrabold text-emerald-700 dark:text-emerald-400">€0</p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">forever · full access</p>
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-sm text-slate-700 dark:text-slate-200">
          {INCLUDED.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/goethe"
            className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-7 py-3 text-sm font-bold"
          >
            Start Practicing Now
          </Link>
          <Link
            href="/mock-test"
            className="rounded-full border border-slate-300 dark:border-slate-700 px-7 py-3 text-sm font-semibold hover:border-emerald-500"
          >
            Open Mock Tests
          </Link>
          <Link
            href="/auth/signup"
            className="rounded-full border border-slate-300 dark:border-slate-700 px-7 py-3 text-sm font-semibold hover:border-emerald-500"
          >
            Create Free Account to Sync
          </Link>
        </div>
      </div>

      <div className="pp-card rounded-[2rem] p-7 space-y-3">
        <h2 className="font-display font-bold text-xl">Frequently Asked Questions</h2>
        {[
          {
            q: "Is everything really free without a credit card?",
            a: "Yes. Every practice section, mock test, vocabulary deck, grammar collection, and AI coaching tool on Learn German with AI is 100% free.",
          },
          {
            q: "Why create an account?",
            a: "Creating a free account lets you save your mock exam diagnostics, vocabulary mastery, grammar completions, and personal Study Notebook across devices.",
          },
        ].map((f, i) => (
          <details key={i} className="border-t border-slate-200 dark:border-slate-800 pt-3">
            <summary className="cursor-pointer font-semibold text-sm flex justify-between">
              <span>{f.q}</span>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </summary>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
