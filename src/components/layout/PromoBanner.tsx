"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play, Sparkles } from "lucide-react";
import { useLocale } from "@/components/providers/AppProviders";
import { UI_STRINGS } from "@/data/i18n";

export function PromoBanner() {
  const [paused, setPaused] = useState(false);
  const { locale } = useLocale();
  const t = UI_STRINGS[locale].promo;

  return (
    <div className="relative bg-[#080E1C] text-slate-100 border-b border-emerald-500/20 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3 text-xs">
        <div className="flex-1 overflow-hidden">
          <Link
            href="/german-level-test"
            className="flex items-center gap-6 whitespace-nowrap w-max hover:text-emerald-300 transition-colors"
          >
            <div
              className={`flex items-center gap-8 ${
                paused ? "animate-pp-marquee animate-pp-marquee-paused" : "animate-pp-marquee"
              }`}
            >
              {[0, 1, 2, 3].map((idx) => (
                <span key={idx} className="inline-flex items-center gap-2.5 font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3" />
                    {t.badge}
                  </span>
                  <span>{t.text}</span>
                  <span className="underline text-amber-300 font-semibold">
                    {t.cta} →
                  </span>
                </span>
              ))}
            </div>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t.resume : t.pause}
          title={paused ? t.resume : t.pause}
          className="shrink-0 inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 hover:border-emerald-400/50 transition-colors"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
        </button>
      </div>
    </div>
  );
}
