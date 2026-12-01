import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { VOCAB_DECKS } from "@/data/vocabulary";

const TRACK_LABELS: Record<string, { title: string; badge: string; desc: string }> = {
  goethe: {
    title: "Goethe-Zertifikat Vocabulary (A1–C1)",
    badge: "GOETHE EXAM TRACK",
    desc: "Topic decks tailored exclusively for Goethe Start Deutsch 1, Goethe A2, B1, B2, and C1 modules.",
  },
  telc: {
    title: "telc Deutsch Vocabulary (A1–C1 Hochschule)",
    badge: "TELC EXAM TRACK",
    desc: "Concrete nouns, workplace register, and Sprachbausteine collocations tailored for telc exams.",
  },
  dtz: {
    title: "DTZ Integration Vocabulary (A2–B1)",
    badge: "DTZ EXAM TRACK",
    desc: "Practical civic, school, and housing vocabulary for Deutsch-Test für Zuwanderer.",
  },
  testdaf: {
    title: "TestDaF Academic Vocabulary (B2–C1)",
    badge: "TESTDAF TRACK",
    desc: "Nominalizations, argument markers, and university research vocabulary for TDN 3–5.",
  },
};

export default async function VocabExamTrackPage({
  params,
}: {
  params: Promise<{ provider: string }>;
}) {
  const { provider } = await params;
  const normalized = provider.toLowerCase();
  const trackDecks = VOCAB_DECKS.filter((d) => d.track === normalized);
  const meta = TRACK_LABELS[normalized] ?? {
    title: `${provider.toUpperCase()} Vocabulary`,
    badge: `${provider.toUpperCase()} TRACK`,
    desc: `Interactive vocabulary decks specifically for ${provider.toUpperCase()}.`,
  };
  const totalWords = trackDecks.reduce((sum, d) => sum + d.words.length, 0);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <Link
        href="/vocabulary"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> All Vocabulary Tracks
      </Link>

      <div className="pp-card rounded-[2rem] p-8 space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
          {meta.badge} · {totalWords} WORDS · {trackDecks.length} DECKS · 100% FREE
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">{meta.title}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">{meta.desc}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {trackDecks.map((deck) => (
          <Link
            key={deck.id}
            href={`/vocabulary/exams/${deck.track}/${deck.level}`}
            className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-500 text-slate-950 px-3 py-0.5 font-mono text-xs font-bold uppercase">
                  {deck.track} · {deck.level}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {deck.words.length} interactive cards
                </span>
              </div>
              <h2 className="font-display font-bold text-xl">{deck.title}</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">{deck.subtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <BookOpen className="h-3.5 w-3.5" /> Start {deck.track.toUpperCase()} {deck.level.toUpperCase()} Deck{" "}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
