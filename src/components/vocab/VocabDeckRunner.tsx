"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Eye,
  HelpCircle,
  Layers,
  ListChecks,
  Search,
  Sparkles,
  SpellCheck,
  Volume2,
} from "lucide-react";
import type { VocabDeck, VocabWord } from "@/data/vocabulary";
import { speakGerman } from "@/lib/speech";
import { playCorrectChime, playWrongTone } from "@/lib/sound";
import {
  GenderCaseText,
  GenderCaseToggle,
  useGenderCaseHighlighter,
} from "@/components/shared/GenderCaseHighlighter";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

type StudyMode = "overview" | "review" | "flashcards" | "spelling" | "quiz" | "forms";

export function VocabDeckRunner({
  deck,
  siblingDecks,
  siblingHrefMode = "deck",
  backHref = "/vocabulary",
  backLabel = "Vocabulary Hub",
}: {
  deck: VocabDeck;
  siblingDecks?: VocabDeck[];
  siblingHrefMode?: "deck" | "exam";
  backHref?: string;
  backLabel?: string;
}) {
  const { user } = useAuth();
  const [mode, setMode] = useState<StudyMode>("overview");
  const [search, setSearch] = useState("");
  const [index, setIndex] = useState(0);
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<Record<string, boolean>>({});

  // Flashcards state
  const [direction, setDirection] = useState<"DE->EN" | "EN->DE">("DE->EN");
  const [flipped, setFlipped] = useState(false);

  // Spelling state
  const [spellInput, setSpellInput] = useState("");
  const [spellStatus, setSpellStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [spellHint, setSpellHint] = useState(false);

  // Quiz state
  const [quizPick, setQuizPick] = useState<string | null>(null);
  const [quizChecked, setQuizChecked] = useState(false);

  // Forms state
  const [formsRevealed, setFormsRevealed] = useState(false);

  useEffect(() => {
    const savedRaw = localStorage.getItem(`pp_vocab_${deck.id}`);
    if (savedRaw) {
      try {
        const parsed = JSON.parse(savedRaw);
        setBookmarks(parsed.bookmarks ?? {});
        setMastered(parsed.mastered ?? {});
      } catch {
        // ignore
      }
    }
    if (user) {
      const supabase = createClient();
      supabase
        .from("vocabulary_progress")
        .select("word_id, status, bookmarked")
        .eq("user_id", user.id)
        .eq("deck_id", deck.id)
        .then(({ data }) => {
          if (!data) return;
          const b: Record<string, boolean> = {};
          const m: Record<string, boolean> = {};
          for (const r of data) {
            if (r.bookmarked) b[r.word_id] = true;
            if (r.status === "mastered") m[r.word_id] = true;
          }
          setBookmarks((prev) => ({ ...prev, ...b }));
          setMastered((prev) => ({ ...prev, ...m }));
        });
    }
  }, [deck.id, user]);

  function persistWord(wordId: string, opts: { isMastered?: boolean; isBookmarked?: boolean }) {
    const nextB =
      opts.isBookmarked !== undefined
        ? { ...bookmarks, [wordId]: opts.isBookmarked }
        : bookmarks;
    const nextM =
      opts.isMastered !== undefined
        ? { ...mastered, [wordId]: opts.isMastered }
        : mastered;
    setBookmarks(nextB);
    setMastered(nextM);
    localStorage.setItem(
      `pp_vocab_${deck.id}`,
      JSON.stringify({ bookmarks: nextB, mastered: nextM })
    );

    if (user) {
      const supabase = createClient();
      supabase.from("vocabulary_progress").upsert(
        {
          user_id: user.id,
          word_id: wordId,
          deck_id: deck.id,
          status: nextM[wordId] ? "mastered" : "learning",
          bookmarked: Boolean(nextB[wordId]),
          last_reviewed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,word_id" }
      );
    }
  }

  const words = deck.words;
  const activeWord = words[index % words.length];
  const formsWords = useMemo(
    () => words.filter((w) => w.article || w.plural),
    [words]
  );
  const activeFormWord = formsWords[index % Math.max(1, formsWords.length)] ?? activeWord;

  const filteredOverview = words.filter(
    (w) =>
      w.word.toLowerCase().includes(search.toLowerCase()) ||
      w.english.toLowerCase().includes(search.toLowerCase())
  );

  // Build deterministic 4 options for Quiz mode
  const quizOptions = useMemo(() => {
    const others = words.filter((w) => w.id !== activeWord.id).slice(0, 3);
    const all = [activeWord, ...others];
    // Deterministic rotate by index
    const shift = index % all.length;
    return [...all.slice(shift), ...all.slice(0, shift)];
  }, [words, activeWord, index]);

  function advanceWord() {
    setIndex((i) => (i + 1) % words.length);
    setFlipped(false);
    setSpellInput("");
    setSpellStatus("idle");
    setSpellHint(false);
    setQuizPick(null);
    setQuizChecked(false);
    setFormsRevealed(false);
  }

  function checkSpelling() {
    const clean = spellInput.trim();
    const withoutArticle = activeWord.word;
    const withArticle = activeWord.article
      ? `${activeWord.article} ${activeWord.word}`
      : activeWord.word;

    // Strict capitalization, umlaut, and ß matching
    if (clean === withoutArticle || clean === withArticle) {
      setSpellStatus("correct");
      playCorrectChime();
      persistWord(activeWord.id, { isMastered: true });
    } else {
      setSpellStatus("wrong");
      playWrongTone();
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> {backLabel}
        </Link>
        <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-xs font-bold">
          {Object.values(mastered).filter(Boolean).length} / {words.length} Mastered
        </span>
      </div>

      {/* Sibling Deck / Level Switcher */}
      {siblingDecks && siblingDecks.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mr-1">
            Switch deck:
          </span>
          {siblingDecks.map((sib) => {
            const href =
              siblingHrefMode === "exam"
                ? `/vocabulary/exams/${sib.track}/${sib.level}`
                : `/vocabulary/deck/${sib.id}`;
            const active = sib.id === deck.id;
            return (
              <Link
                key={sib.id}
                href={href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1322] text-slate-700 dark:text-slate-300 hover:border-emerald-500/60"
                }`}
              >
                {siblingHrefMode === "exam"
                  ? `${sib.level.toUpperCase()} (${sib.words.length})`
                  : sib.title}
              </Link>
            );
          })}
        </div>
      )}

      {/* Deck Header + 5 Mode Buttons */}
      <div className="pp-card rounded-[2rem] p-7 space-y-6">
        <div className="space-y-1">
          <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
            {deck.level.toUpperCase()} · {deck.track.toUpperCase()}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold">{deck.title}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{deck.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {(
            [
              { id: "overview", label: "Word List", icon: ListChecks },
              { id: "review", label: "Review", icon: Eye },
              { id: "flashcards", label: "Flashcards", icon: Layers },
              { id: "spelling", label: "Spelling", icon: SpellCheck },
              { id: "quiz", label: "Quiz", icon: HelpCircle },
              { id: "forms", label: "Forms", icon: Sparkles },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setIndex(0);
                setFlipped(false);
                setSpellStatus("idle");
                setQuizChecked(false);
                setFormsRevealed(false);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                mode === m.id
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1322]"
              }`}
            >
              <m.icon className="h-3.5 w-3.5" />
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* MODE: OVERVIEW WORD LIST */}
      {mode === "overview" && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter words in this deck..."
              className="w-full rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] pl-10 pr-4 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredOverview.map((w) => (
              <WordCard
                key={w.id}
                word={w}
                bookmarked={Boolean(bookmarks[w.id])}
                mastered={Boolean(mastered[w.id])}
                onToggleBookmark={() =>
                  persistWord(w.id, { isBookmarked: !bookmarks[w.id] })
                }
              />
            ))}
          </div>
        </div>
      )}

      {/* MODE: REVIEW */}
      {mode === "review" && (
        <div className="pp-card rounded-[2rem] p-7 space-y-6">
          <div className="flex flex-wrap gap-1.5">
            {words.map((w, i) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-8 w-8 rounded-full text-xs font-bold ${
                  i === index
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <WordCard
            word={activeWord}
            bookmarked={Boolean(bookmarks[activeWord.id])}
            mastered={Boolean(mastered[activeWord.id])}
            onToggleBookmark={() =>
              persistWord(activeWord.id, { isBookmarked: !bookmarks[activeWord.id] })
            }
          />

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + words.length) % words.length)}
              className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2 text-xs font-semibold"
            >
              Previous word
            </button>
            <button
              type="button"
              onClick={advanceWord}
              className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
            >
              Next word →
            </button>
          </div>
        </div>
      )}

      {/* MODE: FLASHCARDS */}
      {mode === "flashcards" && (
        <div className="pp-card rounded-[2rem] p-8 max-w-2xl mx-auto space-y-6 text-center">
          <div className="flex items-center justify-between text-xs font-bold">
            <span>
              {(index % words.length) + 1} / {words.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setDirection((d) => (d === "DE->EN" ? "EN->DE" : "DE->EN"));
                setFlipped(false);
              }}
              className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1"
            >
              {direction === "DE->EN" ? "German → English" : "English → German"}
            </button>
          </div>

          <div className="rounded-3xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-8 space-y-3">
            <div className="text-4xl">{activeWord.emoji}</div>
            <p className="text-3xl font-extrabold">
              {direction === "DE->EN"
                ? `${activeWord.article ? `${activeWord.article} ` : ""}${activeWord.word}`
                : activeWord.english}
            </p>
            <p className="text-xs text-slate-500">{activeWord.partOfSpeech} · {activeWord.ipa}</p>

            {flipped && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                <p className="text-lg font-bold text-cyan-700 dark:text-cyan-400">
                  {direction === "DE->EN"
                    ? activeWord.english
                    : `${activeWord.article ? `${activeWord.article} ` : ""}${activeWord.word}`}
                </p>
                <p className="text-slate-600 dark:text-slate-400">{activeWord.germanDef}</p>
                <p className="italic">„{activeWord.exampleDe}“</p>
              </div>
            )}
          </div>

          {!flipped ? (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="rounded-full bg-emerald-500 text-slate-950 px-7 py-2.5 text-sm font-bold"
            >
              Reveal meaning
            </button>
          ) : (
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  persistWord(activeWord.id, { isMastered: false });
                  advanceWord();
                }}
                className="rounded-full border border-amber-500 text-amber-700 dark:text-amber-300 px-5 py-2 text-xs font-bold"
              >
                Practise again
              </button>
              <button
                type="button"
                onClick={() => {
                  persistWord(activeWord.id, { isMastered: true });
                  advanceWord();
                }}
                className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold"
              >
                I knew it ✓
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE: SPELLING */}
      {mode === "spelling" && (
        <div className="pp-card rounded-[2rem] p-8 max-w-2xl mx-auto space-y-5">
          <span className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">
            STRICT SPELLING (CAPITALIZATION, UMLAUTS & ß)
          </span>
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold">{activeWord.english}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{activeWord.germanDef}</p>
          </div>

          {spellHint && (
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Hint: {activeWord.article ? `${activeWord.article} ` : ""}
              {activeWord.word.slice(0, 2)}... ({activeWord.word.length} letters)
            </p>
          )}

          <input
            type="text"
            value={spellInput}
            onChange={(e) => setSpellInput(e.target.value)}
            placeholder="Type the German word (article optional)..."
            className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-3 text-base"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={checkSpelling}
              className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold"
            >
              Check answer
            </button>
            <button
              type="button"
              onClick={() => setSpellHint(true)}
              className="rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold"
            >
              Show a hint
            </button>
          </div>

          {spellStatus !== "idle" && (
            <div className="rounded-2xl p-4 bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 space-y-2 text-sm">
              {spellStatus === "correct" ? (
                <p className="font-bold text-emerald-700 dark:text-emerald-400">That&apos;s right! ✓</p>
              ) : (
                <p className="font-bold text-rose-700 dark:text-rose-400">
                  Expected:{" "}
                  {activeWord.article ? `${activeWord.article} ` : ""}
                  {activeWord.word}
                </p>
              )}
              <button
                type="button"
                onClick={advanceWord}
                className="rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-5 py-1.5 text-xs font-semibold"
              >
                Continue →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE: QUIZ */}
      {mode === "quiz" && (
        <div className="pp-card rounded-[2rem] p-8 max-w-2xl mx-auto space-y-5">
          <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
            VOCABULARY QUIZ · {(index % words.length) + 1}/{words.length}
          </span>
          <h2 className="text-2xl font-extrabold">
            {activeWord.article ? `${activeWord.article} ` : ""}
            {activeWord.word}
          </h2>
          <p className="text-sm italic text-slate-600 dark:text-slate-400">
            IN CONTEXT: „{activeWord.exampleDe}“
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {quizOptions.map((opt, idx) => {
              const isSelected = quizPick === opt.id;
              const isRight = opt.id === activeWord.id;
              let cls = "border-slate-200 dark:border-slate-700";
              if (quizChecked) {
                if (isRight) cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300";
                else if (isSelected) cls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-300";
              } else if (isSelected) {
                cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={quizChecked}
                  onClick={() => setQuizPick(opt.id)}
                  className={`p-3.5 rounded-2xl border text-left text-sm font-semibold ${cls}`}
                >
                  {String.fromCharCode(65 + idx)}. {opt.english}
                </button>
              );
            })}
          </div>

          {!quizChecked ? (
            <button
              type="button"
              disabled={!quizPick}
              onClick={() => {
                setQuizChecked(true);
                if (quizPick === activeWord.id) {
                  playCorrectChime();
                  persistWord(activeWord.id, { isMastered: true });
                } else {
                  playWrongTone();
                }
              }}
              className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold disabled:opacity-40"
            >
              Check answer
            </button>
          ) : (
            <button
              type="button"
              onClick={advanceWord}
              className="rounded-full bg-cyan-400 text-slate-950 px-6 py-2 text-xs font-bold"
            >
              Continue →
            </button>
          )}
        </div>
      )}

      {/* MODE: FORMS (Gender & Plural) */}
      {mode === "forms" && (
        <div className="pp-card rounded-[2rem] p-8 max-w-2xl mx-auto text-center space-y-5">
          <span className="font-mono text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
            GENDER & PLURAL FORMS DRILL
          </span>
          <h2 className="text-3xl font-extrabold">{activeFormWord.word}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{activeFormWord.english}</p>

          {formsRevealed && (
            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 space-y-1 text-sm">
              <p>
                <strong>Article:</strong> {activeFormWord.article ?? "—"}
              </p>
              <p>
                <strong>Plural:</strong> {activeFormWord.plural ?? "—"}
              </p>
            </div>
          )}

          {!formsRevealed ? (
            <button
              type="button"
              onClick={() => setFormsRevealed(true)}
              className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2.5 text-xs font-bold"
            >
              Reveal word forms
            </button>
          ) : (
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={advanceWord}
                className="rounded-full border border-amber-500 text-amber-700 dark:text-amber-300 px-5 py-2 text-xs font-bold"
              >
                Practise again
              </button>
              <button
                type="button"
                onClick={() => {
                  persistWord(activeFormWord.id, { isMastered: true });
                  advanceWord();
                }}
                className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold"
              >
                I knew it ✓
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function WordCard({
  word,
  bookmarked,
  mastered,
  onToggleBookmark,
}: {
  word: VocabWord;
  bookmarked: boolean;
  mastered: boolean;
  onToggleBookmark: () => void;
}) {
  const { enabled, toggle } = useGenderCaseHighlighter(false);
  return (
    <div className="pp-card rounded-3xl p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-11 w-11 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-2xl">
            {word.emoji}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-lg">
                {word.article ? `${word.article} ` : ""}
                {word.word}
              </h3>
              {mastered && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {word.partOfSpeech} · {word.ipa} {word.plural ? `· Pl: ${word.plural}` : ""}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakGerman(`${word.article ?? ""} ${word.word}`)}
            aria-label={`Pronounce ${word.word}`}
            className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center hover:border-emerald-500"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label="Bookmark word"
            className={`h-8 w-8 rounded-full border inline-flex items-center justify-center ${
              bookmarked
                ? "border-amber-400 bg-amber-500/15 text-amber-600 dark:text-amber-300"
                : "border-slate-200 dark:border-slate-700"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{word.english}</p>
      <p className="text-xs text-slate-600 dark:text-slate-400">{word.germanDef}</p>
      <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 p-3 text-xs space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold uppercase text-[10px] text-slate-500 dark:text-slate-400">IN CONTEXT</span>
          <div className="flex items-center gap-2">
            <GenderCaseToggle enabled={enabled} onToggle={toggle} />
            <button
              type="button"
              onClick={() => speakGerman(word.exampleDe)}
              className="text-emerald-700 dark:text-emerald-400 font-semibold inline-flex items-center gap-1"
            >
              <Volume2 className="h-3 w-3" /> Play
            </button>
          </div>
        </div>
        <p className="font-medium">
          <GenderCaseText text={word.exampleDe} enabled={enabled} />
        </p>
        <p className="text-slate-500 dark:text-slate-400">{word.exampleEn}</p>
      </div>
    </div>
  );
}
