"use client";

import { useState } from "react";
import { Palette } from "lucide-react";

const DATIVE_PREPS = new Set(["mit", "nach", "bei", "seit", "von", "zu", "aus", "gegenüber"]);
const MASC_TOKENS = new Set(["der", "den", "dem", "einen", "einem"]);
const FEM_TOKENS = new Set(["die", "eine", "einer"]);
const NEUT_TOKENS = new Set(["das"]);

export function GenderCaseText({
  text,
  enabled,
}: {
  text: string;
  enabled: boolean;
}) {
  if (!enabled) {
    return <>{text}</>;
  }

  const tokens = text.split(/(\s+)/);
  return (
    <>
      {tokens.map((tok, i) => {
        const clean = tok.replace(/[.,!?;:„“"'()]/g, "").toLowerCase();
        if (!clean) return <span key={i}>{tok}</span>;

        if (DATIVE_PREPS.has(clean)) {
          return (
            <span
              key={i}
              title="Dative preposition"
              className="underline decoration-amber-400 decoration-2 underline-offset-2 font-semibold text-amber-500 dark:text-amber-300"
            >
              {tok}
            </span>
          );
        }
        if (MASC_TOKENS.has(clean)) {
          return (
            <span
              key={i}
              title="Masculine / Accusative / Dative article"
              className="rounded px-1 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-semibold"
            >
              {tok}
            </span>
          );
        }
        if (FEM_TOKENS.has(clean)) {
          return (
            <span
              key={i}
              title="Feminine / Plural article"
              className="rounded px-1 bg-rose-500/15 text-rose-700 dark:text-rose-300 font-semibold"
            >
              {tok}
            </span>
          );
        }
        if (NEUT_TOKENS.has(clean)) {
          return (
            <span
              key={i}
              title="Neuter article"
              className="rounded px-1 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold"
            >
              {tok}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
    </>
  );
}

export function GenderCaseToggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onToggle}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold border transition-colors ${
          enabled
            ? "bg-emerald-500/15 border-emerald-400 text-emerald-500"
            : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400/50"
        }`}
      >
        <Palette className="h-3.5 w-3.5" />
        <span>{enabled ? "Grammar Colors: ON" : "Highlight der/die/das & Cases"}</span>
      </button>
      {enabled && (
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="rounded px-1.5 py-0.5 bg-cyan-500/15 text-cyan-400">der/den/dem</span>
          <span className="rounded px-1.5 py-0.5 bg-rose-500/15 text-rose-400">die</span>
          <span className="rounded px-1.5 py-0.5 bg-emerald-500/15 text-emerald-400">das</span>
          <span className="underline decoration-amber-400 text-amber-400">Dativ prep</span>
        </div>
      )}
    </div>
  );
}

export function useGenderCaseHighlighter(defaultOn = false) {
  const [enabled, setEnabled] = useState(defaultOn);
  return { enabled, toggle: () => setEnabled((v) => !v) };
}
