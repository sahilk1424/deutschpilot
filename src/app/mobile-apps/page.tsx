import Link from "next/link";
import { Smartphone, Star } from "lucide-react";

const APPS = [
  { name: "PrüfungsPilot · Goethe & TELC A1", rating: "4.9", desc: "Start Deutsch 1 vocabulary, Hören audio, and Lesen drills offline." },
  { name: "PrüfungsPilot · Goethe A2", rating: "4.8", desc: "Everyday dialogues, Perfekt grammar flashcards, and timed reading." },
  { name: "PrüfungsPilot · TELC B1", rating: "4.9", desc: "Sprachbausteine, Schreiben templates, and speaking partner cues." },
  { name: "PrüfungsPilot · TELC B2", rating: "4.8", desc: "Professional German, formal letters, and B2 audio speed trainer." },
  { name: "Einbürgerungstest & Leben in Deutschland", rating: "4.9", desc: "300 BAMF citizenship questions plus federal state-specific drills." },
];

export default function MobileAppsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
          ANDROID & iOS COMPANION APPS
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">
          PrüfungsPilot Mobile Apps
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Practice on your commute with dedicated iOS & Android companions synchronized with your PrüfungsPilot account.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {APPS.map((app) => (
          <div key={app.name} className="pp-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <Smartphone className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                <Star className="h-3.5 w-3.5 fill-current" /> {app.rating}
              </span>
            </div>
            <h2 className="font-display font-bold text-lg">{app.name}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">{app.desc}</p>
            <div className="flex gap-2 pt-1">
              <Link href="/goethe/a1" className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-1.5 text-xs font-bold">
                Try Web Version
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
