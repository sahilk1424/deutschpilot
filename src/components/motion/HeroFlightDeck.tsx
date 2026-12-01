"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Compass, Mic, ShieldCheck, Sparkles } from "lucide-react";

const SKILL_TELEMETRY = [
  { label: "Lesen", pct: 92, color: "from-emerald-400 to-cyan-400" },
  { label: "Hören", pct: 88, color: "from-cyan-400 to-sky-400" },
  { label: "Schreiben", pct: 86, color: "from-amber-400 to-emerald-400" },
  { label: "Sprechen", pct: 90, color: "from-emerald-400 to-teal-300" },
];

const BAND_CYCLE = ["A1", "A2", "B1", "B2", "C1"] as const;

export function HeroFlightDeck() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [activeBandIdx, setActiveBandIdx] = useState(2);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveBandIdx((i) => (i + 1) % BAND_CYCLE.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
    });
  }

  return (
    <div className="relative perspective-[1200px]">
      {/* Floating Top-Left Badge */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute -top-3 left-4 z-20 items-center gap-2 rounded-full border border-emerald-500/40 dark:border-emerald-400/40 bg-white/95 dark:bg-slate-950/90 text-emerald-700 dark:text-emerald-300 px-3.5 py-1.5 text-xs font-mono font-bold shadow-xl backdrop-blur-md"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span>100% FREE FOREVER</span>
      </motion.div>

      {/* Floating Bottom-Right AI Badge */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex absolute -bottom-3 right-4 z-20 items-center gap-2 rounded-full border border-amber-500/40 dark:border-amber-400/40 bg-white/95 dark:bg-slate-950/90 text-amber-700 dark:text-amber-300 px-3.5 py-1.5 text-xs font-mono font-bold shadow-xl backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        <span>FRAU WEBER AI READY</span>
      </motion.div>

      <motion.div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative rounded-[2.2rem] border border-emerald-500/30 dark:border-emerald-500/25 bg-white/95 dark:bg-[#0B1221]/92 text-slate-900 dark:text-slate-100 p-6 md:p-8 shadow-[0_28px_70px_-30px_rgba(15,23,42,0.22)] dark:shadow-[0_32px_90px_-30px_rgba(16,185,129,0.45)] overflow-hidden backdrop-blur-xl"
      >
        {/* Dynamic Specular Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(16,185,129,0.16), transparent 60%)`,
          }}
        />

        {/* Top Cockpit Telemetry Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-xl bg-emerald-500/15 border border-emerald-500/35 dark:border-emerald-400/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
              <Compass className="h-4 w-4 animate-spin" style={{ animationDuration: "14s" }} />
            </span>
            <div>
              <p className="font-mono text-[11px] font-bold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase">
                FLIGHT TELEMETRY HUD
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Goethe · TELC · ÖSD · DTZ · TestDaF</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 dark:border-emerald-400/30 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
            <span>LIVE</span>
          </span>
        </div>

        {/* Center Orbital Radar + CEFR Altitude Ladder */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[0.95fr_1.05fr] gap-6 py-6 items-center">
          {/* Dual Orbital SVG Radar */}
          <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 180 180" className="h-full w-full">
              <circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="rgba(16,185,129,0.28)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <motion.circle
                cx="90"
                cy="90"
                r="62"
                fill="none"
                stroke="url(#pilotHudGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="390"
                initial={{ strokeDashoffset: 390 }}
                animate={{ strokeDashoffset: 68 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id="pilotHudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="55%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
                ALTITUDE
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                {BAND_CYCLE[activeBandIdx]}
              </span>
              <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                89 / 100 READY
              </span>
            </div>
          </div>

          {/* Skill Readiness Bars */}
          <div className="space-y-3">
            <div className="flex justify-between gap-1 pb-1">
              {BAND_CYCLE.map((b, i) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setActiveBandIdx(i)}
                  className={`flex-1 rounded-lg py-1 font-mono text-xs font-bold transition-all ${
                    i === activeBandIdx
                      ? "bg-emerald-500 text-slate-950 shadow-[0_0_16px_rgba(16,185,129,0.5)]"
                      : "bg-slate-100 text-slate-600 hover:text-slate-950 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            {SKILL_TELEMETRY.map((skill, idx) => (
              <div key={skill.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-800 dark:text-slate-200">{skill.label}</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">{skill.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.pct}%` }}
                    transition={{
                      duration: 1.0,
                      delay: 0.2 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Audio Waveform Telemetry */}
        <div className="relative z-10 rounded-2xl bg-slate-50/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="h-7 w-7 rounded-full bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 flex items-center justify-center">
              <Mic className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Voice & Hören Synthesis</p>
              <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">de-DE · 0.75×–1.5× speed</p>
            </div>
          </div>

          <div className="flex items-end gap-1 h-6">
            {[10, 18, 12, 22, 15, 20, 9, 17, 13].map((h, i) => (
              <motion.span
                key={i}
                animate={{ height: [6, h, 8] }}
                transition={{
                  duration: 1.1 + (i % 3) * 0.25,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: i * 0.08,
                }}
                className="w-1 rounded-full bg-gradient-to-t from-emerald-500 to-cyan-400 dark:to-cyan-300"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
