"use client";

import { GERMAN_SPECIAL_CHARS } from "@/lib/utils";

export function GermanCharToolbar({
  onInsert,
}: {
  onInsert: (char: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-xs font-semibold text-slate-500 mr-1">
        German characters:
      </span>
      {GERMAN_SPECIAL_CHARS.map((ch) => (
        <button
          key={ch}
          type="button"
          onClick={() => onInsert(ch)}
          className="h-8 min-w-8 px-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-zinc-800 text-sm font-semibold text-slate-800 dark:text-zinc-100 transition-colors"
        >
          {ch}
        </button>
      ))}
    </div>
  );
}
