import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2 sm:gap-2.5 group shrink-0">
      <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/15 to-amber-400/20 border border-emerald-400/35 shadow-[0_0_20px_-6px_rgba(16,185,129,0.7)] group-hover:scale-105 transition-transform">
        <svg viewBox="0 0 36 36" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" aria-hidden="true">
          {/* Outer Aviation Compass Ring */}
          <circle
            cx="18"
            cy="18"
            r="14"
            stroke="url(#ppCompassRing)"
            strokeWidth="2"
            strokeDasharray="6 3"
          />
          {/* Rising Flight Chevron / Wing */}
          <path
            d="M18 7L26.5 25L18 20.5L9.5 25L18 7Z"
            fill="url(#ppWingGrad)"
          />
          {/* Precision Center Node */}
          <circle cx="18" cy="17.5" r="2.2" fill="#060913" stroke="#F59E0B" strokeWidth="1.5" />
          <defs>
            <linearGradient id="ppCompassRing" x1="4" y1="4" x2="32" y2="32">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
            <linearGradient id="ppWingGrad" x1="9" y1="7" x2="26" y2="25">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
          Learn German{" "}
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 dark:from-emerald-400 dark:via-cyan-400 dark:to-amber-400 bg-clip-text text-transparent">
            with AI
          </span>
        </span>
      )}
    </Link>
  );
}
