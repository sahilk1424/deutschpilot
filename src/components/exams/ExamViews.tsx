"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  Headphones,
  Mic,
  PenTool,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  PROVIDERS,
  getSkillSection,
  getSkillStats,
  type ProviderSlug,
  type SkillSlug,
  type TeilDefinition,
} from "@/data/exams";
import { BLOG_POSTS } from "@/data/blog";
import { useAuth, useChatDrawer } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { GermanCharToolbar } from "@/components/shared/GermanCharToolbar";
import {
  GenderCaseText,
  GenderCaseToggle,
  useGenderCaseHighlighter,
} from "@/components/shared/GenderCaseHighlighter";
import { playCorrectChime, playWrongTone } from "@/lib/sound";
import type { WritingEvaluationResult } from "@/lib/ai";

const SKILL_CARDS: {
  slug: SkillSlug;
  label: string;
  english: string;
  icon: typeof BookOpen;
}[] = [
  { slug: "hoeren", label: "Hören", english: "Listening", icon: Headphones },
  { slug: "lesen", label: "Lesen", english: "Reading", icon: BookOpen },
  { slug: "schreiben", label: "Schreiben", english: "Writing", icon: PenTool },
  { slug: "sprechen", label: "Sprechen", english: "Speaking", icon: Mic },
];

export function ProviderLandingView({ provider }: { provider: ProviderSlug }) {
  const meta = PROVIDERS[provider];
  const [testdafTab, setTestdafTab] = useState<"paper" | "digital">("paper");

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb */}
      <nav className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100 font-semibold">{meta.name}</span>
      </nav>

      {/* Hero */}
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-emerald-500 text-slate-950 px-3.5 py-1 font-mono text-xs font-extrabold">
            {meta.shortName}
          </span>
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-1 text-xs font-semibold">
            {meta.questionCountBadge}
          </span>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-bold">
            100% FREE
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          {meta.name} Exam Preparation
        </h1>
        <p className="text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {meta.overviewSummary}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">{meta.officialNote}</p>
          {(provider === "goethe" || provider === "telc") && (
            <Link
              href={`/mock-test?provider=${provider}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold transition-colors"
            >
              <span>Timed {meta.shortName} Mock Exams</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* DTZ goes straight to 4 skills */}
      {provider === "dtz" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_CARDS.map((s) => {
              const st = getSkillStats("dtz", "a2-b1", s.slug);
              return (
                <Link
                  key={s.slug}
                  href={`/dtz/${s.slug}`}
                  className="pp-card rounded-3xl p-6 space-y-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <s.icon className="h-7 w-7 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {st.parts} Teile · {st.items} {s.slug === "schreiben" || s.slug === "sprechen" ? "Tasks" : "Qs"}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl">{s.label}</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{s.english}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Start Practice <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pp-card rounded-3xl p-7 space-y-3">
            <h2 className="font-display font-bold text-xl">DTZ Exam Structure (A2–B1)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4">
                <p className="font-bold">Written Exam</p>
                <p className="text-slate-600 dark:text-slate-400">100 Minutes (Hören, Lesen, Schreiben)</p>
              </div>
              <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4">
                <p className="font-bold">Oral Exam</p>
                <p className="text-slate-600 dark:text-slate-400">16 Minutes (3 Parts incl. Photo)</p>
              </div>
              <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4">
                <p className="font-bold">Scaled Scoring</p>
                <p className="text-slate-600 dark:text-slate-400">B1: 75–100 pts · A2: 35–74.5 pts</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TestDaF Paper vs Digital switcher */}
      {provider === "testdaf" && (
        <div className="space-y-8">
          <div className="inline-flex rounded-full bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setTestdafTab("paper")}
              className={`px-5 py-2 rounded-full transition-colors ${
                testdafTab === "paper" ? "bg-emerald-500 text-slate-950 shadow-sm" : "text-slate-700 dark:text-slate-300"
              }`}
            >
              Paper-Based TestDaF
            </button>
            <button
              type="button"
              onClick={() => setTestdafTab("digital")}
              className={`px-5 py-2 rounded-full transition-colors ${
                testdafTab === "digital" ? "bg-emerald-500 text-slate-950 shadow-sm" : "text-slate-700 dark:text-slate-300"
              }`}
            >
              Digital TestDaF
            </button>
          </div>

          {testdafTab === "paper" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {(
                [
                  { slug: "lesen", label: "Leseverstehen" },
                  { slug: "hoeren", label: "Hörverstehen" },
                  { slug: "schreiben", label: "Schriftlicher Ausdruck" },
                  { slug: "sprechen", label: "Mündlicher Ausdruck" },
                ] as const
              ).map((s) => {
                const st = getSkillStats("testdaf", "paper", s.slug);
                return (
                  <Link
                    key={s.slug}
                    href={`/testdaf/paper/${s.slug}`}
                    className="pp-card rounded-3xl p-6 space-y-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
                  >
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 px-3 py-1 rounded-full">
                      {st.parts} Teile · {st.items} {s.slug === "schreiben" || s.slug === "sprechen" ? "Tasks" : "Items"}
                    </span>
                    <h2 className="font-display font-bold text-xl">{s.label}</h2>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      Start Practice <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { label: "Digital Lesen", tasks: "7 tasks" },
                { label: "Digital Hören", tasks: "7 tasks" },
                { label: "Digital Schreiben", tasks: "2 tasks" },
                { label: "Digital Sprechen", tasks: "7 tasks" },
              ].map((d) => (
                <div key={d.label} className="pp-card rounded-3xl p-6 opacity-80 space-y-3">
                  <span className="inline-block rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 px-3 py-0.5 text-xs font-bold">
                    Coming Soon
                  </span>
                  <h2 className="font-display font-bold text-xl">{d.label}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{d.tasks}</p>
                </div>
              ))}
            </div>
          )}

          <div className="pp-card rounded-3xl p-7 space-y-3">
            <h2 className="font-display font-bold text-xl">TDN 3 / 4 / 5 Grading Scale</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              TDN 3 (~B2.1) qualifies for conditional admission; TDN 4 (~B2.2–C1.1) satisfies direct university entry across almost all German degree programs; TDN 5 (~C1.2) reflects superior academic mastery.
            </p>
          </div>
        </div>
      )}

      {/* Goethe / TELC / ÖSD Level Grid */}
      {provider !== "dtz" && provider !== "testdaf" && (
        <div className="space-y-6">
          <h2 className="font-display font-bold text-2xl">Select Your Level</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {meta.levels.map((lvl) =>
              lvl.comingSoon ? (
                <div
                  key={lvl.slug}
                  className="pp-card rounded-3xl p-6 opacity-75 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                      {lvl.cefrGroup}
                    </span>
                    <span className="rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-800 dark:text-amber-300 px-3 py-0.5 text-xs font-bold">
                      Coming Soon
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl">{lvl.label}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{lvl.summary}</p>
                </div>
              ) : (
                <Link
                  key={lvl.slug}
                  href={`/${provider}/${lvl.slug}`}
                  className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        {lvl.cefrGroup}
                      </span>
                      <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-0.5 text-xs font-bold">
                        {lvl.questionCount} Qs
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl">{lvl.label}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{lvl.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Open {lvl.slug.toUpperCase()} Skills <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              )
            )}
          </div>
        </div>
      )}

      {/* Related Blog Guides */}
      <div className="space-y-4">
        <h2 className="font-display font-bold text-2xl">Exam Guides & Strategy</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="pp-card rounded-3xl p-5 space-y-2 hover:border-emerald-500/60 transition-colors"
            >
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">{post.category}</span>
              <h3 className="font-display font-bold text-base">{post.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{post.readTime}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LevelOverviewView({
  provider,
  level,
}: {
  provider: ProviderSlug;
  level: string;
}) {
  const meta = PROVIDERS[provider];
  const lvlMeta = meta.levels.find((l) => l.slug === level) ?? meta.levels[0];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <nav className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
        <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</Link>
        <span>/</span>
        <Link href={`/${provider}`} className="hover:text-emerald-600 dark:hover:text-emerald-400">{meta.shortName}</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-100 font-semibold">{level.toUpperCase()}</span>
      </nav>

      <div className="pp-card rounded-[2rem] p-8 space-y-4">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
          {meta.shortName} · {level.toUpperCase()}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">{lvlMeta.label}</h1>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl">{lvlMeta.summary}</p>
          {(provider === "goethe" || provider === "telc") && (
            <Link
              href={`/mock-test/${level}?provider=${provider}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold transition-colors"
            >
              <span>Timed {meta.shortName} {level.toUpperCase()} Mock</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* 4 Skill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SKILL_CARDS.map((s) => {
          const st = getSkillStats(provider, level, s.slug);
          return (
            <Link
              key={s.slug}
              href={`/${provider}/${level}/${s.slug}`}
              className="pp-card rounded-3xl p-6 space-y-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <s.icon className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {st.parts} Teile · {st.items} {s.slug === "schreiben" || s.slug === "sprechen" ? "Tasks" : "Qs"}
                </span>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl">{s.label}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{s.english}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Start Practice <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Exam Structure Card */}
      <div className="pp-card rounded-3xl p-7 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div>
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Receptive & Written</p>
          <p className="font-bold text-lg mt-1">{lvlMeta.writtenMinutes} Minutes</p>
          <p className="text-slate-600 dark:text-slate-400">Lesen, Hören & Schreiben</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Productive Oral</p>
          <p className="font-bold text-lg mt-1">{lvlMeta.oralMinutes} Minutes</p>
          <p className="text-slate-600 dark:text-slate-400">Sprechen (paired or individual)</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Pass Criterion</p>
          <p className="font-bold text-lg mt-1">{lvlMeta.passRule}</p>
          <a href={`/${provider}/${level}/lesen#${provider}-${level}-lesen-beispiel`} className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline mt-1 inline-block">
            Try free interactive sample →
          </a>
        </div>
      </div>
    </div>
  );
}

export function SkillSectionView({
  provider,
  level,
  skill,
  basePath,
}: {
  provider: ProviderSlug;
  level: string;
  skill: SkillSlug;
  basePath: string; // e.g., "/goethe/b1" or "/dtz" or "/testdaf/paper"
}) {
  const section = getSkillSection(provider, level, skill);
  const { user } = useAuth();
  const [teilStats, setTeilStats] = useState<
    Record<string, { correct: number; wrong: number }>
  >({});

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    supabase
      .from("practice_attempts")
      .select("teil, is_correct")
      .eq("user_id", user.id)
      .eq("provider", provider)
      .eq("level", level)
      .eq("skill", skill)
      .then(({ data }) => {
        if (!data) return;
        const next: Record<string, { correct: number; wrong: number }> = {};
        for (const row of data) {
          if (!next[row.teil]) next[row.teil] = { correct: 0, wrong: 0 };
          if (row.is_correct) next[row.teil].correct += 1;
          else next[row.teil].wrong += 1;
        }
        setTeilStats(next);
      });
  }, [user, provider, level, skill]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header + Sections quick switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <nav className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">Home</Link>
            <span>/</span>
            <Link href={`/${provider}`} className="hover:text-emerald-600 dark:hover:text-emerald-400">
              {PROVIDERS[provider].shortName}
            </Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">
              {level.toUpperCase()} {section.label}
            </span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            {PROVIDERS[provider].shortName} {level.toUpperCase()} · {section.label}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mr-1">
            Sections:
          </span>
          {(["lesen", "hoeren", "schreiben", "sprechen"] as SkillSlug[]).map((sk) => (
            <Link
              key={sk}
              href={`${basePath}/${sk}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-colors ${
                sk === skill
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-300 dark:border-slate-700 hover:border-emerald-500/50"
              }`}
            >
              {sk === "hoeren" ? "Hören" : sk}
            </Link>
          ))}
        </div>
      </div>

      {/* 2-Column About the Section + Select a Teil */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
        <div className="pp-card rounded-[2rem] p-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center">
              <Compass className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl">About the Section</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{section.englishLabel}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {section.summary}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-4 py-1.5 text-xs font-bold">
            <Clock className="h-3.5 w-3.5" />
            <span>Total duration: ~{section.totalDurationMinutes} min</span>
          </div>

          <ul className="space-y-3 pt-2">
            {section.parts.map((part) => (
              <li
                key={part.slug}
                className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 p-4 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <p className="font-bold text-sm">{part.title}</p>
                <div className="flex flex-wrap gap-1.5">
                  {part.taskTypes.map((tt) => (
                    <span
                      key={tt}
                      className="rounded-full bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 text-[11px] font-medium"
                    >
                      {tt}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Select a Teil */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-xl">Select a Teil to begin</h2>
          {section.parts.map((part) => {
            const st = teilStats[part.slug] ?? { correct: 0, wrong: 0 };
            const attempted = st.correct + st.wrong;
            const accuracy = attempted > 0 ? Math.round((st.correct / attempted) * 100) : 0;
            const completion = Math.min(100, Math.round((attempted / Math.max(1, part.questionCount)) * 100));

            return (
              <div key={part.slug} className="pp-card rounded-3xl p-6 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg">{part.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{part.subtitle}</p>
                  </div>
                  <Link
                    href={`${basePath}/${skill}/${part.slug}`}
                    className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold shrink-0 transition-colors"
                  >
                    Start
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {st.correct} Correct
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    {st.wrong} Wrong
                  </span>
                  <span>⚡ {accuracy}% Accuracy</span>
                  <span>{part.questionCount} Questions</span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <span>Completion</span>
                    <span>{completion}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Free Sample Section (No Sign-Up Needed) */}
      <FreeBeispielBlock
        anchorId={section.beispielAnchor}
        provider={provider}
        level={level}
        skill={skill}
        firstTeil={section.parts[0]}
      />

      {/* FAQs */}
      <div className="pp-card rounded-[2rem] p-7 space-y-4">
        <h2 className="font-display font-bold text-xl">Frequently Asked Questions</h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {section.faqs.map((faq, idx) => (
            <details key={idx} className="py-3 group">
              <summary className="cursor-pointer font-semibold text-sm flex items-center justify-between">
                <span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-400 mr-2">0{idx + 1}</span>
                  {faq.q}
                </span>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </summary>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 pl-6">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

function FreeBeispielBlock({
  anchorId,
  provider,
  level,
  skill,
  firstTeil,
}: {
  anchorId: string;
  provider: ProviderSlug;
  level: string;
  skill: SkillSlug;
  firstTeil: TeilDefinition;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [draftText, setDraftText] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);

  return (
    <section
      id={anchorId}
      className="pp-card rounded-[2rem] p-7 md:p-9 space-y-6 border-2 border-emerald-500/35"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-bold">
            FREE SAMPLE · NO SIGN-UP NEEDED
          </span>
          <h2 className="font-display font-bold text-2xl mt-2">
            Try the free {skill.toUpperCase()} sample with answers
          </h2>
        </div>
      </div>

      {/* Lesen or Hören */}
      {(skill === "lesen" || skill === "hoeren") && firstTeil.objectiveQuestions?.[0] && (
        <div className="space-y-4">
          {firstTeil.objectiveQuestions[0].passage && (
            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 text-sm leading-relaxed whitespace-pre-line">
              <p className="font-mono font-bold text-xs uppercase text-emerald-700 dark:text-emerald-400 mb-1.5">
                {firstTeil.objectiveQuestions[0].passageTitle}
              </p>
              <p>{firstTeil.objectiveQuestions[0].passage}</p>
            </div>
          )}

          {firstTeil.objectiveQuestions[0].audioScript && (
            <div className="space-y-3">
              <AudioPlayer
                script={firstTeil.objectiveQuestions[0].audioScript}
                title={`${PROVIDERS[provider].shortName} ${level.toUpperCase()} Hören Sample`}
              />
              <button
                type="button"
                onClick={() => setShowTranscript((s) => !s)}
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{showTranscript ? "Hide transcript" : "Show transcript"}</span>
              </button>
              {showTranscript && (
                <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 p-4 text-sm space-y-1 border border-slate-200 dark:border-slate-800">
                  {firstTeil.objectiveQuestions[0].audioScript.map((line, i) => (
                    <p key={i}>
                      <strong>{line.speaker}:</strong> {line.line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

          <p className="font-semibold text-base">
            {firstTeil.objectiveQuestions[0].question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {firstTeil.objectiveQuestions[0].options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelected(idx)}
                className={`p-3.5 rounded-2xl border text-left text-sm font-semibold transition-colors ${
                  selected === idx
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {String.fromCharCode(97 + idx)}) {opt}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2 text-xs font-bold transition-colors"
          >
            {revealed ? "Hide answer and explanation" : "Show answer and explanation"}
          </button>

          {revealed && (
            <div className="rounded-2xl bg-emerald-500/12 border border-emerald-500/35 p-4 text-sm space-y-1">
              <p className="font-bold text-emerald-800 dark:text-emerald-300">
                Answer: {firstTeil.objectiveQuestions[0].options[firstTeil.objectiveQuestions[0].correctIndex]}
              </p>
              <p>{firstTeil.objectiveQuestions[0].explanation}</p>
            </div>
          )}
        </div>
      )}

      {/* Schreiben */}
      {skill === "schreiben" && firstTeil.writingTask && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-5 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              SCHREIBAUFGABE
            </span>
            <h3 className="font-bold text-lg">{firstTeil.writingTask.title}</h3>
            <p className="text-sm">{firstTeil.writingTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {firstTeil.writingTask.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              Target: circa {firstTeil.writingTask.targetWords} Wörter
            </p>
          </div>

          <div className="space-y-3">
            <GermanCharToolbar onInsert={(ch) => setDraftText((t) => t + ch)} />
            <textarea
              rows={7}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Write your German response here..."
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-4 text-sm"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                For self-practice. Your text is not saved or graded here.
              </span>
              <button
                type="button"
                onClick={() => setShowModel((m) => !m)}
                className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
              >
                {showModel ? "Hide model answer" : "Show model answer"}
              </button>
            </div>
            {showModel && (
              <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-2 whitespace-pre-line">
                <p className="font-bold text-emerald-700 dark:text-emerald-300">Musterlösung:</p>
                <p>{firstTeil.writingTask.modelAnswer}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong>Warum passt die Antwort?</strong> {firstTeil.writingTask.whyItFits}
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  <strong>Typische Falle:</strong> {firstTeil.writingTask.typicalTrap}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sprechen */}
      {skill === "sprechen" && firstTeil.speakingTask && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 space-y-2">
            <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">SPRECHAUFGABE</span>
            <h3 className="font-bold text-lg">{firstTeil.speakingTask.title}</h3>
            <p className="text-sm">{firstTeil.speakingTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1 pt-1">
              {firstTeil.speakingTask.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setShowDialogue((d) => !d)}
            className="rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
          >
            {showDialogue ? "Hide sample dialogue and tips" : "Show sample dialogue and tips"}
          </button>
          {showDialogue && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-3 text-sm">
              {firstTeil.speakingTask.sampleDialogue.map((turn, idx) => (
                <p key={idx}>
                  <strong>{turn.speaker}:</strong> {turn.line}
                </p>
              ))}
              <p className="text-xs text-slate-700 dark:text-slate-300 pt-2">
                <strong>Warum funktioniert der Dialog?</strong> {firstTeil.speakingTask.whyItWorks}
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-300">
                <strong>Typische Falle:</strong> {firstTeil.speakingTask.typicalTrap}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function TeilRunnerView({
  provider,
  level,
  skill,
  teilSlug,
  basePath,
}: {
  provider: ProviderSlug;
  level: string;
  skill: SkillSlug;
  teilSlug: string;
  basePath: string;
}) {
  const section = getSkillSection(provider, level, skill);
  const normSlug = teilSlug.replace(/-/g, "");
  const teil =
    section.parts.find((p) => p.slug.replace(/-/g, "") === normSlug) ??
    section.parts[0];
  const { user } = useAuth();
  const { openChat } = useChatDrawer();
  const grammarHighlight = useGenderCaseHighlighter(false);

  // Objective state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [transcriptOpen, setTranscriptOpen] = useState<Record<string, boolean>>({});

  // Writing state
  const [writingText, setWritingText] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<WritingEvaluationResult | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState(false);

  async function checkObjectiveQuestion(qId: string, correctIdx: number) {
    const picked = answers[qId];
    if (picked === undefined) return;
    setChecked((prev) => ({ ...prev, [qId]: true }));
    if (picked === correctIdx) playCorrectChime();
    else playWrongTone();

    if (user) {
      const supabase = createClient();
      await supabase.from("practice_attempts").insert({
        user_id: user.id,
        provider,
        level,
        skill,
        teil: teil.slug,
        question_id: qId,
        selected_answer: String(picked),
        is_correct: picked === correctIdx,
        score: picked === correctIdx ? 100 : 0,
      });
    }
  }

  async function evaluateWriting() {
    if (!teil.writingTask || !writingText.trim()) return;
    setEvaluating(true);
    try {
      const res = await fetch("/api/ai/evaluate-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: writingText,
          prompt: `${teil.writingTask.scenario}\nBullets: ${teil.writingTask.bullets.join("; ")}`,
          level,
          provider,
          targetWords: teil.writingTask.targetWords,
          teil: teil.slug,
        }),
      });
      const data = await res.json();
      if (res.ok) setEvalResult(data);
    } finally {
      setEvaluating(false);
    }
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`${basePath}/${skill}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {section.label} Sections
        </Link>
        <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-1 font-mono text-xs font-bold uppercase">
          {PROVIDERS[provider].shortName} · {level.toUpperCase()} · {teil.slug.toUpperCase()}
        </span>
      </div>

      <div className="pp-card rounded-[2rem] p-7 space-y-2">
        <h1 className="font-display font-extrabold text-2xl md:text-3xl">
          {teil.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{teil.subtitle}</p>
      </div>

      {/* Objective Questions */}
      {teil.objectiveQuestions && (
        <div className="space-y-6">
          {teil.objectiveQuestions.map((q, idx) => {
            const picked = answers[q.id];
            const isChecked = checked[q.id];
            const isCorrect = picked === q.correctIndex;

            return (
              <div key={q.id} className="pp-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    Question {idx + 1} · {q.type.replace("_", " ")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      openChat(
                        `Explain this ${level.toUpperCase()} question: "${q.question}"`,
                        `${PROVIDERS[provider].shortName} ${level.toUpperCase()} ${skill}`
                      )
                    }
                    className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Ask Frau Weber
                  </button>
                </div>

                {q.passage && (
                  <div className="space-y-2.5">
                    <GenderCaseToggle
                      enabled={grammarHighlight.enabled}
                      onToggle={grammarHighlight.toggle}
                    />
                    <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 text-sm sm:text-base whitespace-pre-line leading-relaxed">
                      {q.passageTitle && (
                        <p className="font-mono font-bold text-xs uppercase text-cyan-700 dark:text-cyan-400 mb-2">
                          {q.passageTitle}
                        </p>
                      )}
                      <GenderCaseText text={q.passage} enabled={grammarHighlight.enabled} />
                    </div>
                  </div>
                )}

                {q.audioScript && (
                  <div className="space-y-2">
                    <AudioPlayer script={q.audioScript} title={`Audio ${idx + 1}`} />
                    <button
                      type="button"
                      onClick={() =>
                        setTranscriptOpen((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      {transcriptOpen[q.id] ? "Hide transcript" : "Show transcript"}
                    </button>
                    {transcriptOpen[q.id] && (
                      <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1">
                        {q.audioScript.map((line, li) => (
                          <p key={li}>
                            <strong>{line.speaker}:</strong> {line.line}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <p className="font-semibold text-base">{q.question}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, oi) => {
                    let cls = "border-slate-200 dark:border-slate-700 hover:border-emerald-500/50";
                    if (isChecked) {
                      if (oi === q.correctIndex) {
                        cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300";
                      } else if (picked === oi) {
                        cls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-300";
                      }
                    } else if (picked === oi) {
                      cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isChecked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: oi }))
                        }
                        className={`p-3.5 rounded-2xl border text-left text-sm font-semibold transition-colors ${cls}`}
                      >
                        {String.fromCharCode(65 + oi)}. {opt}
                      </button>
                    );
                  })}
                </div>

                {!isChecked ? (
                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => checkObjectiveQuestion(q.id, q.correctIndex)}
                    className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold disabled:bg-slate-200 disabled:text-slate-500 dark:disabled:bg-slate-800 dark:disabled:text-slate-400 transition-colors"
                  >
                    Check Answer
                  </button>
                ) : (
                  <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1.5">
                    <p className="font-bold inline-flex items-center gap-1.5">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span className="text-emerald-700 dark:text-emerald-400">Correct!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-500" />
                          <span className="text-rose-700 dark:text-rose-400">
                            Incorrect — Correct option: {String.fromCharCode(65 + q.correctIndex)}
                          </span>
                        </>
                      )}
                    </p>
                    <p className="text-slate-600 dark:text-slate-300">{q.explanation}</p>
                    {q.trapNote && (
                      <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                        Exam trap: {q.trapNote}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setChecked((prev) => ({ ...prev, [q.id]: false }));
                        setAnswers((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        });
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400 pt-1"
                    >
                      <RotateCcw className="h-3 w-3" /> Retry question
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Writing Runner */}
      {teil.writingTask && (
        <div className="pp-card rounded-3xl p-7 space-y-5">
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-5 space-y-2">
            <h2 className="font-bold text-lg">{teil.writingTask.title}</h2>
            <p className="text-sm">{teil.writingTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1">
              {teil.writingTask.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="text-xs font-bold text-amber-800 dark:text-amber-300">
              Target: ~{teil.writingTask.targetWords} words · Register: {teil.writingTask.register}
            </p>
          </div>

          <GermanCharToolbar onInsert={(ch) => setWritingText((t) => t + ch)} />

          <textarea
            rows={9}
            value={writingText}
            onChange={(e) => setWritingText(e.target.value)}
            placeholder="Write your full German response here..."
            className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-4 text-sm"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Word count: {writingText.trim() ? writingText.trim().split(/\s+/).length : 0}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowModelAnswer((s) => !s)}
                className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2 text-xs font-semibold"
              >
                {showModelAnswer ? "Hide Model Answer" : "Show Model Answer"}
              </button>
              <button
                type="button"
                disabled={evaluating || writingText.trim().length < 5}
                onClick={evaluateWriting}
                className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{evaluating ? "Evaluating..." : "Evaluate with Frau Weber"}</span>
              </button>
            </div>
          </div>

          {evalResult && (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/35 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-lg">
                  Frau Weber Rubric Score: {evalResult.overallScore} / {evalResult.maxScore}
                </h3>
                <span className="rounded-full bg-emerald-500 text-slate-950 px-3 py-0.5 text-xs font-bold">
                  Est. Level: {evalResult.cefrEstimate}
                </span>
              </div>
              <p className="text-sm">{evalResult.summary}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                {Object.entries(evalResult.criteria).map(([key, c]) => (
                  <div key={key} className="rounded-xl bg-white dark:bg-[#060913] p-3 border border-slate-200 dark:border-slate-800">
                    <p className="font-bold capitalize">{key}</p>
                    <p className="font-mono text-emerald-700 dark:text-emerald-400 font-extrabold text-base">
                      {c.score}/{c.max}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">{c.note}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">Strengths</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {evalResult.strengths.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-amber-700 dark:text-amber-300 mb-1">Next Improvements</p>
                  <ul className="list-disc pl-4 space-y-1">
                    {evalResult.improvements.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {showModelAnswer && (
            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 text-sm space-y-2 whitespace-pre-line">
              <p className="font-bold text-emerald-700 dark:text-emerald-400">Musterlösung:</p>
              <p>{teil.writingTask.modelAnswer}</p>
            </div>
          )}
        </div>
      )}

      {/* Speaking Runner */}
      {teil.speakingTask && (
        <div className="pp-card rounded-3xl p-7 space-y-5">
          <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-5 space-y-2">
            <h2 className="font-bold text-lg">{teil.speakingTask.title}</h2>
            <p className="text-sm">{teil.speakingTask.scenario}</p>
            <ul className="list-disc pl-5 text-sm space-y-1 pt-1">
              {teil.speakingTask.prompts.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">Useful Redemittel</p>
            <div className="flex flex-wrap gap-2">
              {teil.speakingTask.redemittel.map((r) => (
                <span key={r} className="rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 px-3 py-1 text-xs font-medium">
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-2 text-sm">
            <p className="font-bold text-emerald-700 dark:text-emerald-400">Sample Dialogue</p>
            {teil.speakingTask.sampleDialogue.map((d, i) => (
              <p key={i}>
                <strong>{d.speaker}:</strong> {d.line}
              </p>
            ))}
          </div>

          <Link
            href="/live-teacher"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-6 py-2.5 text-sm font-bold transition-colors"
          >
            <Mic className="h-4 w-4" />
            <span>Practice Live with Frau Weber</span>
          </Link>
        </div>
      )}
    </div>
  );
}
