import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, BarChart3 } from "lucide-react";
import { MOCK_LEVEL_COUNTS } from "@/data/mockTests";

export default function MockTestHubPage() {
  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3.5 py-1 font-mono text-xs font-extrabold uppercase">
          135+ TIMED MOCK EXAMS · 100% FREE
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Full-Length German Mock Tests (A1–C1)
        </h1>
        <p className="text-slate-600 dark:text-slate-300 max-w-3xl">
          Simulate Goethe and TELC exam conditions with a live countdown clock across full multi-part Lesen, Hören, Schreiben, and Sprechen, followed by an instant 100-point diagnostic report.
        </p>
      </div>

      {/* 5 Level Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {Object.entries(MOCK_LEVEL_COUNTS).map(([lvl, info]) => (
          <Link
            key={lvl}
            href={`/mock-test/${lvl}`}
            className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-emerald-500/50 transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-display font-extrabold text-emerald-700 dark:text-emerald-400 uppercase">
                  {lvl}
                </span>
                <span className="rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-3 py-0.5 text-xs font-bold">
                  {info.total} Tests
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {info.desc}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Open {lvl.toUpperCase()} Tests <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>

      {/* 3 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Clock,
            title: "Realistic timing",
            desc: "Section-by-section timer matches official exam durations so you never run out of time.",
          },
          {
            icon: ShieldCheck,
            title: "Provider-specific structure",
            desc: "Choose between Goethe modular weights and TELC written/oral combined scoring with Sprachbausteine.",
          },
          {
            icon: BarChart3,
            title: "Immediate feedback",
            desc: "View per-skill percentages, pass/fail status, answer review, and next focus diagnostics.",
          },
        ].map((f) => (
          <div key={f.title} className="pp-card rounded-3xl p-6 space-y-2">
            <f.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="font-display font-bold text-lg">{f.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
