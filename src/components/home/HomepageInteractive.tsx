"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Headphones,
  Mic,
  PenTool,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { useChatDrawer, useLocale } from "@/components/providers/AppProviders";
import { UI_STRINGS } from "@/data/i18n";
import { speakGerman } from "@/lib/speech";
import { BLOG_POSTS } from "@/data/blog";
import { MOCK_TESTS } from "@/data/mockTests";
import { VOCAB_DECKS, getTotalVocabWordCount } from "@/data/vocabulary";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";
import { HeroFlightDeck } from "@/components/motion/HeroFlightDeck";
import { CefrFlightMap } from "@/components/motion/CefrFlightMap";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import {
  AnimatedCounter,
  KineticHeading,
  MagneticButton,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

const PROVIDERS_LIST = [
  {
    slug: "goethe",
    name: "GOETHE",
    badge: "5 Levels · 4 Skills",
    cefr: "A1 – C1",
    desc: "Modular certificates recognized globally for visas, career, and university.",
    glow: "rgba(16, 185, 129, 0.2)",
    pill: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35",
  },
  {
    slug: "telc",
    name: "TELC",
    badge: "5 Levels · 4 Skills",
    cefr: "A1 – C1",
    desc: "Combined written & oral exams featuring Sprachbausteine drills.",
    glow: "rgba(6, 182, 212, 0.2)",
    pill: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/35",
  },
  {
    slug: "osd",
    name: "ÖSD",
    badge: "A1–B1 · 4 Skills",
    cefr: "A1 – B1",
    desc: "Pluricentric DACH audio & reading prep with free no-login samples.",
    glow: "rgba(245, 158, 11, 0.18)",
    pill: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35",
  },
  {
    slug: "dtz",
    name: "DTZ",
    badge: "Scaled A2–B1",
    cefr: "A2 – B1",
    desc: "Integration course scaled exam for citizenship & permanent residency.",
    glow: "rgba(52, 211, 153, 0.18)",
    pill: "bg-teal-500/15 text-teal-800 dark:text-teal-300 border-teal-500/35",
  },
  {
    slug: "testdaf",
    name: "TestDaF",
    badge: "Paper B2–C1",
    cefr: "B2 – C1",
    desc: "Academic TDN 3–5 preparation for German university admission.",
    glow: "rgba(14, 165, 233, 0.18)",
    pill: "bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/35",
  },
];

export function HomepageClient() {
  const { locale } = useLocale();
  const { openChat } = useChatDrawer();
  const t = UI_STRINGS[locale];
  const totalVocabWords = getTotalVocabWordCount();

  const [pickedProvider, setPickedProvider] = useState("telc");
  const [pickedLevel, setPickedLevel] = useState("b1");

  const [miniTab, setMiniTab] = useState<"lesen" | "hoeren" | "schreiben" | "sprechen">("lesen");
  const [miniAnswer, setMiniAnswer] = useState<"A" | "B" | null>(null);

  const [tutorFollowup, setTutorFollowup] = useState("");

  const [roleplayMode, setRoleplayMode] = useState<"exam" | "everyday">("exam");
  const [roleplayChip, setRoleplayChip] = useState<"goethe-a1" | "telc-b1" | "dtz">("telc-b1");

  const [grammarPick, setGrammarPick] = useState<string | null>(null);
  const [flashDir, setFlashDir] = useState<"DE->EN" | "EN->DE">("DE->EN");
  const [flashFlipped, setFlashFlipped] = useState(false);

  const pickerHref =
    pickedProvider === "dtz"
      ? "/dtz"
      : pickedProvider === "testdaf"
      ? "/testdaf"
      : `/${pickedProvider}/${pickedLevel}`;

  const pickerLabel =
    pickedProvider === "dtz"
      ? "Launch DTZ A2–B1 Track"
      : pickedProvider === "testdaf"
      ? "Launch TestDaF B2–C1 Track"
      : `Launch ${pickedProvider.toUpperCase()} ${pickedLevel.toUpperCase()} Track`;

  const roleplayTopicMap =
    roleplayMode === "exam"
      ? {
          "goethe-a1": {
            id: "goethe-a1-vorstellung",
            prompt: "Wie heißen Sie, woher kommen Sie und was machen Sie beruflich?",
            reply: "Ich heiße Mateo, komme aus Kolumbien und arbeite als Ingenieur in Köln.",
          },
          "telc-b1": {
            id: "telc-b1-gemeinsam-planen",
            prompt: "Wann wollen wir unsere Kurs-Abschiedsparty feiern und wer bringt was mit?",
            reply: "Ich schlage vor, wir treffen uns am Samstagabend und ich backe einen Kuchen.",
          },
          dtz: {
            id: "dtz-bildbeschreibung",
            prompt: "Was sehen Sie auf dem Foto und wie kaufen Sie selbst am liebsten ein?",
            reply: "Im Vordergrund kauft eine Familie frisches Obst auf dem Wochenmarkt ein.",
          },
        }
      : {
          "goethe-a1": {
            id: "goethe-a1-vorstellung",
            prompt: "Guten Tag! Was möchten Sie bestellen – einen Kaffee oder ein Brötchen?",
            reply: "Ich hätte gern einen Cappuccino und ein Käsebrötchen zum Mitnehmen, bitte.",
          },
          "telc-b1": {
            id: "telc-b1-gemeinsam-planen",
            prompt: "Ich habe seit gestern Fieber. Wann kann ich heute in die Sprechstunde kommen?",
            reply: "Kommen Sie bitte um 15:30 Uhr mit Ihrer Versichertenkarte vorbei.",
          },
          dtz: {
            id: "dtz-bildbeschreibung",
            prompt: "Wie hoch sind die Nebenkosten für die Zweizimmerwohnung im Monat?",
            reply: "Die Warmmiete beträgt 890 Euro inklusive Heizung und Wasser.",
          },
        };

  return (
    <div className="space-y-24 pb-16">
      {/* 1. CINEMATIC FLIGHT-DECK HERO */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-bold tracking-wider text-emerald-600 dark:text-emerald-300 uppercase"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t.hero.pill} · 100% FREE</span>
            </motion.div>

            <KineticHeading
              text={t.hero.title}
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] tracking-tight text-slate-900 dark:text-white"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <MagneticButton>
                <a
                  href="#provider-selection"
                  className="relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 text-slate-950 h-12 px-8 text-sm font-bold shadow-[0_18px_40px_-12px_rgba(16,185,129,0.75)] hover:opacity-95 transition-opacity"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/mock-test"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-[#0D1322]/90 text-slate-900 dark:text-slate-100 hover:border-emerald-500/60 h-12 px-7 text-sm font-semibold transition-colors"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Telemetry Counter Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4"
            >
              {[
                { label: "Exam Tracks", value: 5 },
                { label: "Full Mock Exams", value: MOCK_TESTS.length },
                { label: "Vocab Cards", value: totalVocabWords },
                { label: "Forever Cost", value: 0, prefix: "€" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-[#0D1322]/70 px-4 py-3 backdrop-blur-md"
                >
                  <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                    />
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <HeroFlightDeck />
        </div>
      </section>

      {/* 2. EXAM RADAR BAND */}
      <section
        id="provider-selection"
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
      >
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              OFFICIAL FORMAT SIMULATORS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              {t.sections.chooseExamTitle}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              {t.sections.chooseExamSubtitle}
            </p>
          </div>
          <Link
            href="/german-level-test"
            className="self-start rounded-full border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 px-5 py-2 text-xs font-bold hover:bg-emerald-500/20 transition-colors"
          >
            Not sure of your level? Take Free 25-Q Check →
          </Link>
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {PROVIDERS_LIST.map((p) => (
            <StaggerItem key={p.slug}>
              <SpotlightCard glowColor={p.glow} className="h-full" contentClassName="p-6">
                <Link href={`/${p.slug}`} className="flex flex-col justify-between gap-5 h-full group">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full border font-mono text-xs font-bold ${p.pill}`}>
                        {p.name}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        {p.cefr}
                      </span>
                    </div>
                    <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                      {p.badge}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-400 group-hover:gap-2.5 transition-all">
                    <span>{t.sections.startPractice}</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 3. ASYMMETRIC INTERACTIVE BENTO STUDIO */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="text-center max-w-2xl mx-auto space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
            {t.sections.workflowEyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.sections.workflowTitle}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tile A: Flight Path Configurator */}
          <SpotlightCard className="lg:col-span-5" contentClassName="p-7 space-y-5">
            <span className="inline-block font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 rounded-full">
              01 · FLIGHT PATH CONFIGURATOR
            </span>
            <h3 className="font-display font-bold text-xl">
              Lock your exam body & CEFR altitude
            </h3>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {["goethe", "telc", "osd", "dtz", "testdaf"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPickedProvider(p)}
                    className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase transition-all ${
                      pickedProvider === p
                        ? "bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.45)]"
                        : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              {pickedProvider !== "dtz" && pickedProvider !== "testdaf" && (
                <div className="flex flex-wrap gap-2">
                  {["a1", "a2", "b1", "b2", "c1"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setPickedLevel(lvl)}
                      className={`px-3.5 py-1 rounded-full font-mono text-xs font-bold uppercase transition-colors ${
                        pickedLevel === lvl
                          ? "bg-amber-400 text-slate-950"
                          : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Link
              href={pickerHref}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-6 h-10 text-sm font-bold"
            >
              <span>{pickerLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </SpotlightCard>

          {/* Tile B: Instant Mini-Lab */}
          <SpotlightCard glowColor="rgba(6, 182, 212, 0.18)" className="lg:col-span-7" contentClassName="p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-500/15 border border-cyan-500/35 px-3 py-1 rounded-full">
                02 · INSTANT SKILL MINI-LAB
              </span>
              <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-full">
                {(
                  [
                    { id: "lesen", label: "Lesen", icon: BookOpen },
                    { id: "hoeren", label: "Hören", icon: Headphones },
                    { id: "schreiben", label: "Schreiben", icon: PenTool },
                    { id: "sprechen", label: "Sprechen", icon: Mic },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMiniTab(tab.id)}
                    className={`relative inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      miniTab === tab.id
                        ? "text-slate-950"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {miniTab === tab.id && (
                      <motion.span
                        layoutId="home-minilab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-cyan-400"
                      />
                    )}
                    <tab.icon className="relative z-10 h-3 w-3" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {miniTab === "lesen" && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 p-3.5 text-sm border border-slate-200 dark:border-slate-800">
                  „Hallo Tim, heute komme ich erst um 19 Uhr nach Hause. Das Abendessen steht schon im Kühlschrank.“
                </div>
                <p className="text-sm font-semibold">
                  Aussage: Tim muss heute Abend selbst kochen.
                </p>
                <div className="flex gap-2">
                  {(["A", "B"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMiniAnswer(opt)}
                      className={`flex-1 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                        miniAnswer === opt
                          ? opt === "B"
                            ? "bg-emerald-500/15 border-emerald-400 text-emerald-500"
                            : "bg-rose-500/15 border-rose-400 text-rose-500"
                          : "border-slate-200 dark:border-slate-700 hover:border-cyan-400/50"
                      }`}
                    >
                      {opt === "A" ? "A · Richtig" : "B · Falsch"}
                    </button>
                  ))}
                </div>
                {miniAnswer && (
                  <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs space-y-2">
                    <p className="font-bold text-emerald-500">
                      {miniAnswer === "B" ? "✓ Correct!" : "✗ Correct answer is B (Falsch)."}
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <strong>Frau Weber:</strong> Dinner is already prepared in the fridge (<em>„steht schon im Kühlschrank“</em>).
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setMiniAnswer(null)}
                        className="inline-flex items-center gap-1 font-semibold hover:underline"
                      >
                        <RotateCcw className="h-3 w-3" /> Try again
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openChat(
                            "Why is 'Das Abendessen steht schon im Kühlschrank' Falsch for 'Tim muss kochen'?",
                            "TELC A1 Lesen"
                          )
                        }
                        className="font-semibold text-cyan-400 hover:underline"
                      >
                        Ask Frau Weber →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {miniTab === "hoeren" && (
              <div className="space-y-3 text-sm">
                <p className="text-slate-600 dark:text-slate-400">
                  Play natural German announcements at 0.75×–1.5× speed with toggleable transcripts.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(
                      "Achtung am Gleis vier: Der Regionalexpress nach München fährt heute fünf Minuten später ab."
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 text-slate-950 px-5 py-2 text-xs font-bold"
                >
                  <Volume2 className="h-4 w-4" /> Play Sample Announcement
                </button>
                <div>
                  <Link href="/osd/b1/hoeren#osd-b1-hoeren-beispiel" className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                    Open full Hören sample →
                  </Link>
                </div>
              </div>
            )}

            {miniTab === "schreiben" && (
              <div className="space-y-3 text-sm">
                <p className="text-slate-600 dark:text-slate-400">
                  Draft emails with an instant German character toolbar (ä ö ü ß), model answers, and Frau Weber AI rubric scoring.
                </p>
                <Link href="/osd/b1/schreiben#osd-b1-schreiben-beispiel" className="inline-flex items-center gap-1 rounded-full bg-cyan-400 text-slate-950 px-5 py-2 text-xs font-bold">
                  Try Schreiben Sample →
                </Link>
              </div>
            )}

            {miniTab === "sprechen" && (
              <div className="space-y-3 text-sm">
                <p className="text-slate-600 dark:text-slate-400">
                  Practice partner planning & presentations with Redemittel lists and sample A/B dialogues.
                </p>
                <Link href="/osd/b1/sprechen#osd-b1-sprechen-beispiel" className="inline-flex items-center gap-1 rounded-full bg-cyan-400 text-slate-950 px-5 py-2 text-xs font-bold">
                  Try Sprechen Sample →
                </Link>
              </div>
            )}
          </SpotlightCard>

          {/* Tile C: Frau Weber AI Console */}
          <SpotlightCard glowColor="rgba(245, 158, 11, 0.16)" className="lg:col-span-4" contentClassName="p-7 space-y-4">
            <span className="inline-block font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/35 px-3 py-1 rounded-full">
              03 · FRAU WEBER AI CONSOLE
            </span>
            <h3 className="font-display font-bold text-xl">
              Instant explanations in 6 languages
            </h3>
            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 border border-slate-200 dark:border-slate-800 p-4 text-sm space-y-1.5">
              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                Why &ldquo;mit dem Bus&rdquo; instead of &ldquo;mit den Bus&rdquo;?
              </p>
              <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                <strong>mit</strong> always triggers Dative, shifting masculine <em>der Bus</em> to <strong>dem Bus</strong>.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const q = tutorFollowup.trim();
                if (!q) return;
                openChat(q, "Homepage Question");
                setTutorFollowup("");
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={tutorFollowup}
                onChange={(e) => setTutorFollowup(e.target.value)}
                placeholder="Ask a follow-up..."
                className="flex-1 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-4 py-2 text-xs"
              />
              <button
                type="submit"
                className="rounded-full bg-amber-400 text-slate-950 px-4 text-xs font-bold"
              >
                Ask Live AI
              </button>
            </form>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Submits directly to the live Frau Weber AI Tutor drawer.
            </p>
          </SpotlightCard>

          {/* Tile D: Live Voice Studio */}
          <SpotlightCard className="lg:col-span-4" contentClassName="p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 rounded-full">
                04 · VOICE ROLEPLAY
              </span>
              <div className="flex rounded-full bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setRoleplayMode("exam")}
                  className={`px-2.5 py-1 rounded-full ${
                    roleplayMode === "exam" ? "bg-emerald-500 text-slate-950" : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  Exam
                </button>
                <button
                  type="button"
                  onClick={() => setRoleplayMode("everyday")}
                  className={`px-2.5 py-1 rounded-full ${
                    roleplayMode === "everyday" ? "bg-emerald-500 text-slate-950" : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  Daily
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "goethe-a1", label: roleplayMode === "exam" ? "Goethe A1" : "Café" },
                  { id: "telc-b1", label: roleplayMode === "exam" ? "TELC B1" : "Arzttermin" },
                  { id: "dtz", label: roleplayMode === "exam" ? "DTZ" : "Wohnung" },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setRoleplayChip(c.id)}
                  className={`px-3 py-1 rounded-full font-mono text-[11px] font-bold ${
                    roleplayChip === c.id
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-1.5">
              <p className="font-bold">„{roleplayTopicMap[roleplayChip].prompt}“</p>
              <p className="text-emerald-700 dark:text-emerald-400">Reply: „{roleplayTopicMap[roleplayChip].reply}“</p>
            </div>
            <Link
              href={`/live-teacher?topicId=${roleplayTopicMap[roleplayChip].id}`}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 text-slate-950 px-5 h-9 text-xs font-bold"
            >
              <Mic className="h-3.5 w-3.5" /> Open Speaking Studio
            </Link>
          </SpotlightCard>

          {/* Tile E: Mock Telemetry Preview */}
          <SpotlightCard glowColor="rgba(6, 182, 212, 0.2)" className="lg:col-span-4" contentClassName="p-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-500/15 border border-cyan-500/35 px-3 py-1 rounded-full">
                05 · MOCK TELEMETRY
              </span>
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">84 / 100 PASSED</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              {[
                { label: "Lesen", pct: 88 },
                { label: "Hören", pct: 82 },
                { label: "Schreiben", pct: 79 },
                { label: "Sprechen", pct: 87 },
              ].map((s) => (
                <div key={s.label} className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span>{s.label}</span>
                    <span className="font-mono text-cyan-700 dark:text-cyan-400">{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <Link
                href="/mock-test"
                className="flex-1 text-center rounded-full bg-cyan-400 text-slate-950 py-2 text-xs font-bold"
              >
                {MOCK_TESTS.length} Full Mock Exams
              </Link>
              <Link
                href="/dashboard"
                className="flex-1 text-center rounded-full border border-slate-300 dark:border-slate-700 py-2 text-xs font-semibold"
              >
                Dashboard
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 4. DAILY MOMENTUM STUDIO */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">{t.sections.dailyTitle}</h2>
            <p className="text-slate-600 dark:text-slate-400">{t.sections.dailySubtitle}</p>
          </div>
          <Link
            href="/vocabulary"
            className="self-start inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 px-4 py-1.5 text-xs font-bold hover:bg-emerald-500/20 transition-colors"
          >
            <span>Open Daily Deck Hub →</span>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SpotlightCard contentClassName="p-6 space-y-4">
            <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
              Grammar Drill
            </span>
            <h3 className="font-display font-bold text-lg">
              Ich fahre jeden Morgen mit ___ Bus.
            </h3>
            <div className="flex gap-2">
              {["der", "den", "dem"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setGrammarPick(opt)}
                  className={`flex-1 py-2 rounded-xl border text-sm font-bold transition-colors ${
                    grammarPick === opt
                      ? opt === "dem"
                        ? "bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-400"
                        : "bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-400"
                      : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {grammarPick && (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {grammarPick === "dem"
                  ? "✓ Correct! 'mit' + masculine noun takes Dative → dem Bus."
                  : "✗ Try 'dem' — 'mit' always requires Dative."}
              </p>
            )}
            <Link href="/grammar" className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              Explore all 9 grammar collections →
            </Link>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(6, 182, 212, 0.18)" contentClassName="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400">
                3D Flashcard
              </span>
              <button
                type="button"
                onClick={() => {
                  setFlashDir((d) => (d === "DE->EN" ? "EN->DE" : "DE->EN"));
                  setFlashFlipped(false);
                }}
                className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] font-bold"
              >
                {flashDir}
              </button>
            </div>
            <motion.div
              animate={{ rotateX: flashFlipped ? 360 : 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl bg-slate-50 dark:bg-[#060913]/80 border border-slate-200 dark:border-slate-800 p-5 text-center space-y-2"
            >
              <p className="text-2xl font-extrabold">
                {flashDir === "DE->EN" ? "der Garten" : "the garden"}
              </p>
              {flashFlipped && (
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {flashDir === "DE->EN"
                    ? "the garden · Plural: die Gärten"
                    : "der Garten · Plural: die Gärten"}
                </p>
              )}
            </motion.div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFlashFlipped((r) => !r)}
                className="flex-1 rounded-full bg-cyan-400 text-slate-950 py-2 text-xs font-bold"
              >
                {flashFlipped ? "Hide meaning" : "Reveal meaning"}
              </button>
              <button
                type="button"
                onClick={() => speakGerman("der Garten")}
                className="h-9 w-9 rounded-full border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center"
                aria-label="Pronounce der Garten"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(245, 158, 11, 0.16)" contentClassName="p-6 space-y-4">
            <span className="font-mono text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
              Vocabulary Games
            </span>
            <h3 className="font-display font-bold text-lg">
              Reinforce articles & sentence order
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {[
                "Word Match",
                "Word Scramble",
                "Article Challenge",
                "Sentence Order",
              ].map((g) => (
                <Link
                  key={g}
                  href="/vocabulary/games"
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2.5 hover:border-amber-500 transition-colors"
                >
                  <Gamepad2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{g}</span>
                </Link>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 4B. CEFR FLIGHT MAP & CITIZENSHIP QUICK LAUNCH */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Reveal>
          <CefrFlightMap />
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SpotlightCard
            glowColor="rgba(245, 158, 11, 0.16)"
            contentClassName="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400">
                CITIZENSHIP · 16 BUNDESLÄNDER
              </span>
              <h3 className="font-display font-bold text-xl">
                Einbürgerungstest / Leben in Deutschland
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Practice by topic or launch a 33-question timed mock (17/33 pass check).
              </p>
            </div>
            <Link
              href="/einbuergerungstest"
              className="shrink-0 self-start sm:self-center rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-2.5 text-xs font-bold transition-colors"
            >
              Start Civics Trainer →
            </Link>
          </SpotlightCard>

          <SpotlightCard
            glowColor="rgba(16, 185, 129, 0.16)"
            contentClassName="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                EXAM COUNTDOWN & SRS
              </span>
              <h3 className="font-display font-bold text-xl">
                Personalized Daily Study Roadmap
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Pick your exam date, track XP & streaks, and export a printable PDF plan.
              </p>
            </div>
            <Link
              href="/study-plan"
              className="shrink-0 self-start sm:self-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 text-xs font-bold transition-colors"
            >
              Build Study Plan →
            </Link>
          </SpotlightCard>
        </div>
      </section>

      {/* 5. 100% FREE MANIFESTO */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.2rem] border border-emerald-500/35 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 text-slate-900 dark:from-[#0B1424] dark:via-[#08101E] dark:to-[#0B1726] dark:text-white p-8 md:p-12 shadow-xl dark:shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-800 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-bold uppercase">
                  <Sparkles className="h-3.5 w-3.5" /> 100% FREE FOREVER · €0
                </span>
                <h2 className="text-3xl md:text-4xl font-bold">{t.sections.pricingTitle}</h2>
                <p className="text-slate-600 dark:text-slate-300 max-w-2xl">{t.sections.pricingSubtitle}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-800 dark:text-slate-200 pt-1">
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> All 5 official exam bodies (A1–C1)</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {MOCK_TESTS.length} full timed mock exams (A1–C1)</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Unlimited Frau Weber AI &amp; Voice</span>
                  <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {GRAMMAR_COLLECTIONS.length} grammar collections &amp; {VOCAB_DECKS.length} vocab decks ({totalVocabWords} words)</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <MagneticButton>
                  <Link
                    href="/goethe"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-8 py-3.5 text-sm font-bold shadow-lg"
                  >
                    Start Practicing Now →
                  </Link>
                </MagneticButton>
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 px-7 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500 dark:hover:border-emerald-400"
                >
                  Create Free Account to Sync Progress
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. EDITORIAL GUIDES */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t.sections.blogTitle}</h2>
              <p className="text-slate-600 dark:text-slate-400">{t.sections.blogSubtitle}</p>
            </div>
            <Link href="/blog" className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              {t.sections.viewAllGuides} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <SpotlightCard key={post.slug} className="h-full" contentClassName="p-6">
                <Link href={`/blog/${post.slug}`} className="flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold">{post.category}</span>
                      <span className="text-slate-500 dark:text-slate-400">{post.readTime}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg leading-snug">{post.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-700 dark:text-cyan-400">Read guide →</span>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
