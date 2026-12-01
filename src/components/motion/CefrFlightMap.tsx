"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

const ALTITUDES = [
  {
    level: "A1",
    slug: "a1",
    title: "Foundation Takeoff",
    vocab: "CEFR target: ~650 words",
    hours: "~80–120 hrs",
    canDo: "Introduce yourself, read signs/notices, fill forms, and write short messages.",
    examHref: "/goethe/a1",
    mockHref: "/mock-test/a1?provider=goethe",
    vocabHref: "/vocabulary/a1",
  },
  {
    level: "A2",
    slug: "a2",
    title: "Routine Flight",
    vocab: "CEFR target: ~1,300 words",
    hours: "~180–220 hrs",
    canDo: "Handle appointments, travel delays, Perfekt stories, and everyday service dialogs.",
    examHref: "/goethe/a2",
    mockHref: "/mock-test/a2?provider=goethe",
    vocabHref: "/vocabulary/a2",
  },
  {
    level: "B1",
    slug: "b1",
    title: "Citizenship & Work Cruise",
    vocab: "CEFR target: ~2,400 words",
    hours: "~350–450 hrs",
    canDo: "Pass Goethe/TELC/DTZ B1 for residence, citizenship, and independent daily life.",
    examHref: "/goethe/b1",
    mockHref: "/mock-test/b1?provider=goethe",
    vocabHref: "/vocabulary/b1",
  },
  {
    level: "B2",
    slug: "b2",
    title: "Professional Altitude",
    vocab: "CEFR target: ~4,000 words",
    hours: "~600–750 hrs",
    canDo: "Debate complex topics, write formal complaints, and work fluently in German teams.",
    examHref: "/goethe/b2",
    mockHref: "/mock-test/b2?provider=goethe",
    vocabHref: "/vocabulary/b2",
  },
  {
    level: "C1",
    slug: "c1",
    title: "University Stratosphere",
    vocab: "CEFR target: ~6,000 words",
    hours: "~850–1,000 hrs",
    canDo: "Master TestDaF TDN 4–5, Hochschule lectures, nuanced idioms, and academic essays.",
    examHref: "/goethe/c1",
    mockHref: "/mock-test/c1?provider=goethe",
    vocabHref: "/vocabulary/c1",
  },
] as const;

export function CefrFlightMap() {
  const [selected, setSelected] = useState(2); // B1 default
  const active = ALTITUDES[selected];

  return (
    <div className="pp-card rounded-[2.2rem] p-7 md:p-9 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
            <Compass className="h-3.5 w-3.5" /> INTERACTIVE CEFR FLIGHT PATH
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Chart Your Journey from A1 to C1
          </h2>
        </div>
        <span className="rounded-full border border-amber-500/35 dark:border-amber-400/30 bg-amber-500/12 text-amber-800 dark:text-amber-300 px-3.5 py-1 font-mono text-xs font-bold">
          ALTITUDE: {active.level} · {active.vocab}
        </span>
      </div>

      {/* Connected Flight Nodes */}
      <div className="relative pt-2 pb-4">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-10 right-10 top-6 z-0 h-1 rounded-full bg-slate-200 dark:bg-slate-800"
        >
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500"
            animate={{ width: `${(selected / (ALTITUDES.length - 1)) * 100}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-5 gap-2">
          {ALTITUDES.map((item, idx) => {
            const isSelected = idx === selected;
            const isReached = idx <= selected;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setSelected(idx)}
                className="flex flex-col items-center gap-2 group"
              >
                <motion.span
                  animate={{ scale: isSelected ? 1.1 : 1 }}
                  className={`relative z-10 h-12 w-12 rounded-2xl font-mono text-sm font-extrabold flex items-center justify-center border transition-all ${
                    isSelected
                      ? "bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 border-transparent shadow-[0_0_24px_rgba(16,185,129,0.5)]"
                      : isReached
                      ? "bg-emerald-50 dark:bg-[#092420] text-emerald-700 dark:text-emerald-300 border-emerald-500/50"
                      : "bg-white dark:bg-[#0D1322] text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700"
                  }`}
                >
                  {item.level}
                </motion.span>
                <span className="hidden md:block text-[11px] font-semibold text-slate-600 dark:text-slate-400 text-center">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Details */}
      <div className="rounded-3xl bg-slate-50 dark:bg-[#060913]/85 border border-slate-200 dark:border-slate-800 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{active.level} MILESTONE</span>
            <span className="text-slate-400">·</span>
            <span className="text-cyan-700 dark:text-cyan-400 font-semibold">{active.hours}</span>
            <span className="text-slate-400">·</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">{active.vocab}</span>
          </div>
          <h3 className="font-display font-bold text-xl">{active.title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{active.canDo}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            href={active.examHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 text-xs font-bold"
          >
            <span>Goethe {active.level}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={active.mockHref}
            className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-xs font-semibold hover:border-emerald-500 dark:hover:border-cyan-400"
          >
            Goethe {active.level} Mock Tests
          </Link>
          <Link
            href={active.vocabHref}
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold hover:border-amber-500"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" /> {active.level} Vocab
          </Link>
        </div>
      </div>
    </div>
  );
}
