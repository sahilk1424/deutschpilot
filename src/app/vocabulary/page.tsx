"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Gamepad2, Bookmark, ListPlus, Sparkles, BrainCircuit, Volume2, Trash2 } from "lucide-react";
import {
  VOCAB_DECKS,
  getVocabLevelStats,
  getVocabTrackStats,
  getTotalVocabWordCount,
  type VocabDeck,
} from "@/data/vocabulary";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { getDueWordIds, getSrsStats, rateSrsWord } from "@/lib/srs";
import { speakGerman } from "@/lib/speech";
import { playCorrectChime } from "@/lib/sound";

export default function VocabularyHubPage() {
  const { user, profile, refreshProfile } = useAuth();
  const [dailyGoal, setDailyGoal] = useState(10);
  const [tab, setTab] = useState<"overview" | "srs" | "lists" | "bookmarks">("overview");
  const [levelFilter, setLevelFilter] = useState<"all" | VocabDeck["level"]>("all");
  const [trackFilter, setTrackFilter] = useState<"all" | VocabDeck["track"]>("all");
  const [customLists, setCustomLists] = useState<{ id: string; name: string; word_ids: string[] }[]>([]);
  const [newListName, setNewListName] = useState("");
  const [srsTick, setSrsTick] = useState(0);
  const [srsFlipped, setSrsFlipped] = useState(false);
  const [bookmarkedMap, setBookmarkedMap] = useState<Record<string, boolean>>({});

  const levelStats = useMemo(() => getVocabLevelStats(), []);
  const goetheStats = useMemo(() => getVocabTrackStats("goethe"), []);
  const telcStats = useMemo(() => getVocabTrackStats("telc"), []);
  const totalWords = useMemo(() => getTotalVocabWordCount(), []);

  const allWords = useMemo(() => VOCAB_DECKS.flatMap((d) => d.words), []);
  const allWordIds = useMemo(() => allWords.map((w) => w.id), [allWords]);
  const dueIds = useMemo(() => {
    void srsTick;
    return getDueWordIds(allWordIds);
  }, [allWordIds, srsTick]);
  const srsStats = useMemo(() => {
    void srsTick;
    return getSrsStats(allWordIds);
  }, [allWordIds, srsTick]);
  const dueWord = allWords.find((w) => w.id === dueIds[0]);

  const filteredDecks = useMemo(
    () =>
      VOCAB_DECKS.filter(
        (d) =>
          (levelFilter === "all" || d.level === levelFilter) &&
          (trackFilter === "all" || d.track === trackFilter)
      ),
    [levelFilter, trackFilter]
  );

  const bookmarkedWords = useMemo(
    () => allWords.filter((w) => bookmarkedMap[w.id]),
    [allWords, bookmarkedMap]
  );

  useEffect(() => {
    const merged: Record<string, boolean> = {};
    for (const deck of VOCAB_DECKS) {
      try {
        const raw = localStorage.getItem(`pp_vocab_${deck.id}`);
        if (!raw) continue;
        const parsed = JSON.parse(raw) as { bookmarks?: Record<string, boolean> };
        if (parsed.bookmarks) {
          for (const [id, val] of Object.entries(parsed.bookmarks)) {
            if (val) merged[id] = true;
          }
        }
      } catch {
        // ignore invalid localStorage entry
      }
    }
    setBookmarkedMap(merged);
  }, [tab]);

  function removeBookmark(wordId: string, deckId: string) {
    setBookmarkedMap((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    try {
      const raw = localStorage.getItem(`pp_vocab_${deckId}`);
      const parsed = raw ? (JSON.parse(raw) as { bookmarks?: Record<string, boolean>; mastered?: Record<string, boolean> }) : {};
      const nextBookmarks = { ...(parsed.bookmarks ?? {}), [wordId]: false };
      localStorage.setItem(
        `pp_vocab_${deckId}`,
        JSON.stringify({ bookmarks: nextBookmarks, mastered: parsed.mastered ?? {} })
      );
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    if (profile?.daily_vocab_goal) {
      setDailyGoal(profile.daily_vocab_goal);
    }
  }, [profile]);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    supabase
      .from("custom_word_lists")
      .select("id, name, word_ids")
      .eq("user_id", user.id)
      .then(({ data }) => {
        if (data) setCustomLists(data);
      });
  }, [user]);

  async function updateGoal(goal: number) {
    setDailyGoal(goal);
    localStorage.setItem("pp_vocab_goal", String(goal));
    if (user) {
      const supabase = createClient();
      await supabase
        .from("profiles")
        .update({ daily_vocab_goal: goal })
        .eq("id", user.id);
      await refreshProfile();
    }
  }

  async function createWordList(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !newListName.trim()) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("custom_word_lists")
      .insert({ user_id: user.id, name: newListName.trim(), word_ids: [] })
      .select("id, name, word_ids")
      .single();
    if (data) {
      setCustomLists((prev) => [data, ...prev]);
      setNewListName("");
    }
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Sub-Navigation & Daily Goal */}
      <div className="pp-card rounded-[2rem] p-7 md:p-9 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
              {totalWords} INTERACTIVE WORDS · {VOCAB_DECKS.length} DECKS · 100% FREE
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-2">
              CEFR &amp; Exam Vocabulary Hub
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="text-slate-500 dark:text-slate-400">Daily goal:</span>
            {[3, 5, 10, 15].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => updateGoal(g)}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  dailyGoal === g
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-300 dark:border-slate-700"
                }`}
              >
                {g} words
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("overview")}
            className={`px-4 py-2 rounded-full text-xs font-bold ${
              tab === "overview"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                : "border border-slate-300 dark:border-slate-700"
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("srs");
              setSrsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold ${
              tab === "srs"
                ? "bg-emerald-500 text-slate-950"
                : "border border-emerald-500/40 text-emerald-700 dark:text-emerald-400"
            }`}
          >
            <BrainCircuit className="h-3.5 w-3.5" /> SRS Due Today ({dueIds.length})
          </button>
          <Link
            href="/vocabulary/games"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border border-slate-300 dark:border-slate-700 hover:border-amber-500"
          >
            <Gamepad2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" /> Games (4)
          </Link>
          <button
            type="button"
            onClick={() => setTab("lists")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold ${
              tab === "lists"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                : "border border-slate-300 dark:border-slate-700"
            }`}
          >
            <ListPlus className="h-3.5 w-3.5" /> My word lists
          </button>
          <button
            type="button"
            onClick={() => setTab("bookmarks")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold ${
              tab === "bookmarks"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                : "border border-slate-300 dark:border-slate-700"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Bookmarks ({bookmarkedWords.length})
          </button>
        </div>

        {!user && (
          <p className="text-xs text-slate-600 dark:text-slate-300 bg-emerald-500/10 border border-emerald-500/30 px-4 py-2.5 rounded-2xl">
            Guest progress is saved locally in your browser.{" "}
            <Link href="/auth/signin" className="font-bold text-emerald-700 dark:text-emerald-400 underline">
              Sign in
            </Link>{" "}
            to sync your mastered words and custom lists across devices.
          </p>
        )}
      </div>

      {tab === "overview" && (
        <div className="space-y-10">
          {/* CEFR A1-C1 Cards */}
          <section className="space-y-4">
            <h2 className="font-display font-bold text-2xl">CEFR Levels (A1–C1)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {levelStats.map((lvl) => (
                <Link
                  key={lvl.level}
                  href={`/vocabulary/${lvl.level}`}
                  className="pp-card rounded-3xl p-5 space-y-2 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-display text-xl font-extrabold text-emerald-700 dark:text-emerald-400">
                      {lvl.label}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {lvl.words} words
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{lvl.desc}</p>
                  <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {lvl.decks} interactive {lvl.decks === 1 ? "deck" : "decks"}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Exam Vocabulary Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/vocabulary/exams/goethe"
              className="pp-card rounded-3xl p-6 flex items-center justify-between hover:border-emerald-500/60 transition-colors"
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  Exam Track · Goethe Only
                </span>
                <h3 className="font-display font-bold text-xl">Goethe-Zertifikat Vocabulary</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {goetheStats.words} words · {goetheStats.decks} decks (A1–C1)
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </Link>
            <Link
              href="/vocabulary/exams/telc"
              className="pp-card rounded-3xl p-6 flex items-center justify-between hover:border-cyan-500/60 transition-colors"
            >
              <div>
                <span className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">
                  Exam Track · telc Only
                </span>
                <h3 className="font-display font-bold text-xl">telc Deutsch Vocabulary</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {telcStats.words} words · {telcStats.decks} decks (A1–C1)
                </p>
              </div>
              <Sparkles className="h-8 w-8 text-cyan-600 dark:text-cyan-400" />
            </Link>
          </section>

          {/* All Interactive Decks with Level & Track Filters */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display font-bold text-2xl">
                Interactive Vocabulary Decks ({filteredDecks.length} Decks · 5 Study Modes)
              </h2>

              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                {(["all", "a1", "a2", "b1", "b2", "c1"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-3 py-1 rounded-full uppercase transition-colors ${
                      levelFilter === lvl
                        ? "bg-emerald-500 text-slate-950"
                        : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {lvl === "all" ? "All Levels" : lvl}
                  </button>
                ))}
                <span className="text-slate-400">|</span>
                {(["all", "goethe", "telc", "dtz", "testdaf", "general"] as const).map((tr) => (
                  <button
                    key={tr}
                    type="button"
                    onClick={() => setTrackFilter(tr)}
                    className={`px-3 py-1 rounded-full uppercase transition-colors ${
                      trackFilter === tr
                        ? "bg-cyan-400 text-slate-950"
                        : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tr === "all" ? "All Tracks" : tr}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredDecks.map((deck) => (
                <Link
                  key={deck.id}
                  href={`/vocabulary/deck/${deck.id}`}
                  className="pp-card rounded-3xl p-6 space-y-3 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-0.5 text-[11px] font-bold">
                      {deck.words.length} interactive cards · Free
                    </span>
                    <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase">
                      {deck.track} · {deck.level}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{deck.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{deck.subtitle}</p>
                  <span className="inline-block text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Open Review, Flashcards, Spelling, Quiz &amp; Forms →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "srs" && (
        <div className="pp-card rounded-[2rem] p-8 max-w-2xl mx-auto space-y-6 text-center">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">SPACED REPETITION (SRS)</span>
            <span className="text-slate-500">
              Due: {dueIds.length} · Mastered (≥7d): {srsStats.mastered}/{srsStats.total}
            </span>
          </div>

          {!dueWord ? (
            <div className="py-8 space-y-2">
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">All caught up for today! 🎉</p>
              <p className="text-sm text-slate-500">
                Your scheduled words will reappear automatically when their review interval expires.
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-3xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
                <div className="text-4xl">{dueWord.emoji}</div>
                <p className="text-3xl font-extrabold">
                  {dueWord.article ? `${dueWord.article} ` : ""}
                  {dueWord.word}
                </p>
                <div className="flex justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakGerman(`${dueWord.article ?? ""} ${dueWord.word}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Pronounce
                  </button>
                </div>
                {srsFlipped && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-sm">
                    <p className="text-lg font-bold text-cyan-700 dark:text-cyan-400">{dueWord.english}</p>
                    <p className="text-slate-500 dark:text-slate-400">{dueWord.germanDef}</p>
                    <p className="italic">„{dueWord.exampleDe}“</p>
                  </div>
                )}
              </div>

              {!srsFlipped ? (
                <button
                  type="button"
                  onClick={() => setSrsFlipped(true)}
                  className="rounded-full bg-emerald-500 text-slate-950 px-7 py-2.5 text-xs font-bold"
                >
                  Reveal Answer
                </button>
              ) : (
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      rateSrsWord(dueWord.id, "again");
                      setSrsFlipped(false);
                      setSrsTick((t) => t + 1);
                    }}
                    className="rounded-full border border-rose-500 text-rose-700 dark:text-rose-400 px-5 py-2 text-xs font-bold"
                  >
                    Again (1d)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      rateSrsWord(dueWord.id, "good");
                      playCorrectChime();
                      setSrsFlipped(false);
                      setSrsTick((t) => t + 1);
                    }}
                    className="rounded-full bg-cyan-400 text-slate-950 px-5 py-2 text-xs font-bold"
                  >
                    Good (3d)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      rateSrsWord(dueWord.id, "easy");
                      playCorrectChime();
                      setSrsFlipped(false);
                      setSrsTick((t) => t + 1);
                    }}
                    className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
                  >
                    Easy (7d)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {tab === "lists" && (
        <div className="pp-card rounded-3xl p-7 space-y-5 max-w-2xl">
          <h2 className="font-display font-bold text-xl">My Custom Word Lists</h2>
          {!user ? (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Please <Link href="/auth/signin" className="text-emerald-700 dark:text-emerald-400 font-semibold underline">sign in</Link> to create and sync custom word lists.
            </p>
          ) : (
            <>
              <form onSubmit={createWordList} className="flex gap-2">
                <input
                  type="text"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder="New word list name (e.g. B1 Sprechen Redemittel)"
                  className="flex-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
                >
                  Create List
                </button>
              </form>
              <div className="space-y-2">
                {customLists.length === 0 ? (
                  <p className="text-xs text-slate-500">No custom lists created yet.</p>
                ) : (
                  customLists.map((l) => (
                    <div key={l.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex justify-between text-sm">
                      <span className="font-semibold">{l.name}</span>
                      <span className="text-xs text-slate-500">{l.word_ids.length} words</span>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      )}

      {tab === "bookmarks" && (
        <div className="pp-card rounded-3xl p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-bold text-xl">
              Bookmarked Words ({bookmarkedWords.length})
            </h2>
            <Link
              href="/vocabulary/deck/a1-greetings-politeness"
              className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-1.5 text-xs font-semibold hover:border-emerald-500"
            >
              Browse A1 Sample Deck
            </Link>
          </div>

          {bookmarkedWords.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No bookmarked words yet. Tap the bookmark icon on any word card inside a lesson deck to pin difficult words here for rapid review.
              </p>
              <Link
                href="/vocabulary/deck/a1-greetings-politeness"
                className="inline-block rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
              >
                Open Sample Deck
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bookmarkedWords.map((w) => (
                <div
                  key={w.id}
                  className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-base">
                        <span className="mr-1.5">{w.emoji}</span>
                        {w.article ? `${w.article} ` : ""}
                        {w.word}
                      </p>
                      <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                        {w.english} · <span className="font-mono text-slate-500">{w.ipa}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakGerman(`${w.article ?? ""} ${w.word}`)}
                        aria-label={`Pronounce ${w.word}`}
                        className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center hover:border-emerald-500"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeBookmark(w.id, w.deckId)}
                        aria-label={`Remove bookmark for ${w.word}`}
                        className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center hover:border-rose-500 text-slate-500 hover:text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic">„{w.exampleDe}“</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
