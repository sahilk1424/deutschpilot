import Link from "next/link";
import { Users, ShieldCheck } from "lucide-react";

const GROUPS = [
  { level: "A1", title: "A1 Beginners Sprachpartner Group", focus: "Basic introductions, daily phrases & Start Deutsch 1" },
  { level: "A2", title: "A2 Everyday German Group", focus: "Shopping, appointments, Perfekt tense & short emails" },
  { level: "B1", title: "B1 Exam & Integration Group", focus: "Goethe/TELC B1 partner planning & Redemittel exchange" },
  { level: "B2", title: "B2 Career & Fluency Group", focus: "Workplace German, formal debates & complaint roleplays" },
  { level: "C1", title: "C1 Hochschule & Academic Group", focus: "TestDaF / C1 discussions, essays & presentation feedback" },
  { level: "DTZ", title: "DTZ Integration & Einbürgerung Group", focus: "Photo descriptions & practical everyday life in Germany" },
];

export default function CommunityPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="pp-card rounded-[2rem] p-8 md:p-10 space-y-3">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-bold uppercase">
          FREE SPRACHPARTNER COMMUNITY
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Moderated Study & Speaking Partner Groups
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
          Connect with verified learners at your exact CEFR level for daily German voice notes, Sprechen Teil 3 partner rehearsals, and accountability.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GROUPS.map((g) => (
          <div key={g.level} className="pp-card rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-500 text-slate-950 px-3 py-0.5 font-mono text-xs font-bold">
                  {g.level}
                </span>
                <Users className="h-4 w-4 text-slate-400" />
              </div>
              <h2 className="font-display font-bold text-lg">{g.title}</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">{g.focus}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/live-teacher"
                className="flex-1 text-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-2 text-xs font-bold transition-colors"
              >
                Practice Live Speaking
              </Link>
              <Link
                href="/auth/signup"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/50 text-emerald-700 dark:text-emerald-400 px-3.5 py-2 text-xs font-bold hover:bg-emerald-500/15 transition-colors"
              >
                <ShieldCheck className="h-3.5 w-3.5" /> Join
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
