"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Flame, RotateCcw } from "lucide-react";
import { VOCAB_DECKS } from "@/data/vocabulary";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

type GameType = "word-match" | "word-scramble" | "article-challenge" | "sentence-order";

export default function VocabularyGamesPage() {
  const { user } = useAuth();
  const [game, setGame] = useState<GameType>("word-match");
  const [deckId, setDeckId] = useState(VOCAB_DECKS[0].id);
  const deck = VOCAB_DECKS.find((d) => d.id === deckId) ?? VOCAB_DECKS[0];

  // Shared score feedback
  async function recordScore(gameType: GameType, score: number, bestStreak = 0) {
    if (!user) return;
    const supabase = createClient();
    await supabase.from("vocabulary_game_scores").insert({
      user_id: user.id,
      game_type: gameType,
      level: deck.level,
      topic_id: deck.id,
      score,
      best_streak: bestStreak,
      duration_seconds: 30,
    });
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/vocabulary"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Vocabulary Hub
        </Link>

        <select
          value={deckId}
          onChange={(e) => setDeckId(e.target.value)}
          aria-label="Select vocabulary topic"
          className="rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-1.5 text-xs font-semibold"
        >
          {VOCAB_DECKS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.level.toUpperCase()} · {d.title}
            </option>
          ))}
        </select>
      </div>

      {/* Game Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "word-match", label: "Word Match" },
            { id: "word-scramble", label: "Word Scramble" },
            { id: "article-challenge", label: "Article Challenge (1/2/3)" },
            { id: "sentence-order", label: "Sentence Order" },
          ] as const
        ).map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGame(g.id)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
              game === g.id
                ? "bg-emerald-500 text-slate-950"
                : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1322]"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {game === "word-match" && (
        <WordMatchGame words={deck.words.slice(0, 6)} onComplete={(s) => recordScore("word-match", s)} />
      )}
      {game === "word-scramble" && (
        <WordScrambleGame words={deck.words} onScore={(s) => recordScore("word-scramble", s)} />
      )}
      {game === "article-challenge" && (
        <ArticleChallengeGame
          words={deck.words.filter((w) => w.article)}
          onScore={(s, streak) => recordScore("article-challenge", s, streak)}
        />
      )}
      {game === "sentence-order" && (
        <SentenceOrderGame words={deck.words} onScore={(s) => recordScore("sentence-order", s)} />
      )}
    </div>
  );
}

function WordMatchGame({
  words,
  onComplete,
}: {
  words: typeof VOCAB_DECKS[number]["words"];
  onComplete: (score: number) => void;
}) {
  const [pickedDe, setPickedDe] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const rightColumn = useMemo(
    () => [...words].sort((a, b) => a.english.localeCompare(b.english)),
    [words]
  );

  function pickEnglish(id: string) {
    if (!pickedDe || matched.includes(id)) return;
    if (pickedDe === id) {
      const next = [...matched, id];
      setMatched(next);
      setPickedDe(null);
      if (next.length === words.length) {
        onComplete(Math.max(10, 100 - mistakes * 10));
      }
    } else {
      setMistakes((m) => m + 1);
      setPickedDe(null);
    }
  }

  return (
    <div className="pp-card rounded-[2rem] p-7 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold text-xl">Word Match (6 Pairs)</h2>
        <span className="text-xs font-bold text-slate-500">
          Matched: {matched.length}/{words.length} · Mistakes: {mistakes}
        </span>
      </div>

      {matched.length === words.length ? (
        <div className="text-center py-6 space-y-3">
          <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
          <p className="font-bold text-lg">All pairs matched!</p>
          <button
            type="button"
            onClick={() => {
              setMatched([]);
              setMistakes(0);
            }}
            className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold inline-flex items-center gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Play Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2.5">
            {words.map((w) => {
              const isDone = matched.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => setPickedDe(w.id)}
                  className={`w-full p-3.5 rounded-2xl border text-left text-sm font-bold transition-colors ${
                    isDone
                      ? "opacity-40 bg-emerald-500/15 border-emerald-500"
                      : pickedDe === w.id
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {w.article ? `${w.article} ` : ""}
                  {w.word}
                </button>
              );
            })}
          </div>
          <div className="space-y-2.5">
            {rightColumn.map((w) => {
              const isDone = matched.includes(w.id);
              return (
                <button
                  key={w.id}
                  type="button"
                  disabled={isDone}
                  onClick={() => pickEnglish(w.id)}
                  className={`w-full p-3.5 rounded-2xl border text-left text-sm font-semibold transition-colors ${
                    isDone
                      ? "opacity-40 bg-emerald-500/15 border-emerald-500"
                      : "border-slate-200 dark:border-slate-700 hover:border-emerald-500"
                  }`}
                >
                  {w.english}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function WordScrambleGame({
  words,
  onScore,
}: {
  words: typeof VOCAB_DECKS[number]["words"];
  onScore: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const current = words[idx % words.length];
  const letters = useMemo(
    () => current.word.split("").sort((a, b) => a.localeCompare(b)),
    [current]
  );
  const [usedIdx, setUsedIdx] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string>("");

  const built = usedIdx.map((i) => letters[i]).join("");

  function checkWord() {
    if (built.toLowerCase() === current.word.toLowerCase()) {
      setFeedback("✓ Correct!");
      onScore(20);
    } else {
      setFeedback(`Not quite — try again or tap Show.`);
    }
  }

  return (
    <div className="pp-card rounded-[2rem] p-7 space-y-5 max-w-2xl">
      <h2 className="font-display font-bold text-xl">Word Scramble</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Meaning: <strong className="text-slate-900 dark:text-slate-100">{current.english}</strong>
      </p>

      <div className="min-h-12 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 px-4 py-3 text-xl font-extrabold tracking-widest">
        {built || <span className="text-slate-400 text-sm font-normal">Tap letters below...</span>}
      </div>

      <div className="flex flex-wrap gap-2">
        {letters.map((ch, i) => (
          <button
            key={`${ch}-${i}`}
            type="button"
            disabled={usedIdx.includes(i)}
            onClick={() => setUsedIdx((u) => [...u, i])}
            className="h-10 min-w-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] font-bold disabled:opacity-30"
          >
            {ch}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setUsedIdx([])} className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold">
          Clear
        </button>
        <button
          type="button"
          onClick={() => {
            const firstPos = letters.findIndex((c) => c === current.word[0]);
            if (firstPos >= 0) setUsedIdx([firstPos]);
          }}
          className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold"
        >
          First-letter hint
        </button>
        <button type="button" onClick={checkWord} className="rounded-full bg-emerald-500 text-slate-950 px-5 py-1.5 text-xs font-bold">
          Check
        </button>
        <button
          type="button"
          onClick={() => setFeedback(`Answer: ${current.word}`)}
          className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold"
        >
          Show
        </button>
        <button
          type="button"
          onClick={() => {
            setIdx((i) => (i + 1) % words.length);
            setUsedIdx([]);
            setFeedback("");
          }}
          className="rounded-full bg-cyan-400 text-slate-950 px-5 py-1.5 text-xs font-bold"
        >
          Next →
        </button>
      </div>
      {feedback && <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{feedback}</p>}
    </div>
  );
}

function ArticleChallengeGame({
  words,
  onScore,
}: {
  words: typeof VOCAB_DECKS[number]["words"];
  onScore: (score: number, streak: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastFeedback, setLastFeedback] = useState<string>("");

  const current = words[idx % Math.max(1, words.length)];

  function choose(art: "der" | "die" | "das") {
    if (!current) return;
    if (current.article === art) {
      const nextScore = score + 10;
      const nextStreak = streak + 1;
      setScore(nextScore);
      setStreak(nextStreak);
      setLastFeedback(`✓ ${art} ${current.word}`);
      onScore(nextScore, nextStreak);
    } else {
      setStreak(0);
      setLastFeedback(`✗ It is ${current.article} ${current.word}`);
    }
    setIdx((i) => (i + 1) % words.length);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "1") choose("der");
      if (e.key === "2") choose("die");
      if (e.key === "3") choose("das");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!current) return null;

  return (
    <div className="pp-card rounded-[2rem] p-8 max-w-xl mx-auto text-center space-y-6">
      <div className="flex justify-between text-xs font-bold">
        <span>Score: {score}</span>
        <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
          <Flame className="h-4 w-4" /> Streak: {streak}
        </span>
      </div>

      <div className="space-y-1">
        <div className="text-4xl">{current.emoji}</div>
        <h2 className="text-3xl font-extrabold">{current.word}</h2>
        <p className="text-sm text-slate-500">{current.english}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {(["der", "die", "das"] as const).map((art, i) => (
          <button
            key={art}
            type="button"
            onClick={() => choose(art)}
            className="py-3 rounded-2xl border border-slate-300 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/15 font-extrabold text-base"
          >
            {art} <span className="text-xs font-normal text-slate-400">({i + 1})</span>
          </button>
        ))}
      </div>

      {lastFeedback && <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{lastFeedback}</p>}
    </div>
  );
}

function SentenceOrderGame({
  words,
  onScore,
}: {
  words: typeof VOCAB_DECKS[number]["words"];
  onScore: (score: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const current = words[idx % words.length];
  const tokens = useMemo(() => current.exampleDe.split(" "), [current]);
  const shuffled = useMemo(
    () => [...tokens].sort((a, b) => a.localeCompare(b)),
    [tokens]
  );
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [status, setStatus] = useState("");

  const built = pickedIndices.map((i) => shuffled[i]).join(" ");

  return (
    <div className="pp-card rounded-[2rem] p-7 space-y-5 max-w-2xl">
      <h2 className="font-display font-bold text-xl">Sentence Order</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        English: <strong>{current.exampleEn}</strong>
      </p>

      <div className="min-h-14 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-4 text-sm font-semibold">
        {built || <span className="text-slate-400">Tap German word chips below...</span>}
      </div>

      <div className="flex flex-wrap gap-2">
        {shuffled.map((tok, i) => (
          <button
            key={`${tok}-${i}`}
            type="button"
            disabled={pickedIndices.includes(i)}
            onClick={() => setPickedIndices((p) => [...p, i])}
            className="px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] text-xs font-semibold disabled:opacity-30"
          >
            {tok}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setPickedIndices([])} className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold">
          Clear
        </button>
        <button
          type="button"
          onClick={() => {
            if (built === current.exampleDe) {
              setStatus("✓ Exact sentence!");
              onScore(25);
            } else {
              setStatus("Not quite — check verb position!");
            }
          }}
          className="rounded-full bg-emerald-500 text-slate-950 px-5 py-1.5 text-xs font-bold"
        >
          Check
        </button>
        <button
          type="button"
          onClick={() => setStatus(`Target: ${current.exampleDe}`)}
          className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold"
        >
          Show
        </button>
        <button
          type="button"
          onClick={() => {
            setIdx((i) => (i + 1) % words.length);
            setPickedIndices([]);
            setStatus("");
          }}
          className="rounded-full bg-cyan-400 text-slate-950 px-5 py-1.5 text-xs font-bold"
        >
          Next →
        </button>
      </div>
      {status && <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{status}</p>}
    </div>
  );
}
