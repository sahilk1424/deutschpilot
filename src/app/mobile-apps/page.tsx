import Link from "next/link";
import { Smartphone } from "lucide-react";

const APPS = [
  {
    name: "Learn German with AI · Goethe A1",
    tag: "Web + Mobile Ready",
    desc: "Start Deutsch 1 vocabulary, Hören audio, and Lesen drills ready in your browser.",
    href: "/goethe/a1",
    cta: "Open Goethe A1",
  },
  {
    name: "Learn German with AI · Goethe A2",
    tag: "Web + Mobile Ready",
    desc: "Everyday dialogues, Perfekt grammar flashcards, and timed reading.",
    href: "/goethe/a2",
    cta: "Open Goethe A2",
  },
  {
    name: "Learn German with AI · TELC B1",
    tag: "Web + Mobile Ready",
    desc: "Sprachbausteine, Schreiben templates, and speaking partner cues.",
    href: "/telc/b1",
    cta: "Open TELC B1",
  },
  {
    name: "Learn German with AI · TELC B2",
    tag: "Web + Mobile Ready",
    desc: "Professional German, formal letters, and B2 audio speed trainer.",
    href: "/telc/b2",
    cta: "Open TELC B2",
  },
  {
    name: "Einbürgerungstest & Leben in Deutschland",
    tag: "16 Bundesländer",
    desc: "33-question timed citizenship mock exams across all 16 federal states with explanations.",
    href: "/einbuergerungstest",
    cta: "Open Citizenship Trainer",
  },
];

export default function MobileAppsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
          MOBILE-READY PRACTICE TRACKS
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Learn German with AI Mobile &amp; Companion Access
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Every exam track works directly in your mobile browser on iOS and Android—no app-store download required, with progress saved to your Learn German with AI account.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {APPS.map((app) => (
          <div key={app.name} className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Smartphone className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 font-mono text-[11px] font-bold">
                  {app.tag}
                </span>
              </div>
              <h2 className="font-display font-bold text-lg">{app.name}</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">{app.desc}</p>
            </div>
            <div className="flex gap-2 pt-1">
              <Link
                href={app.href}
                className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-1.5 text-xs font-bold transition-colors"
              >
                {app.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
