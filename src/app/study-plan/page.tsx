import { CefrFlightMap } from "@/components/motion/CefrFlightMap";
import { StudyPlannerCard } from "@/components/dashboard/StudyPlannerCard";

export default function StudyPlanPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="pp-card rounded-[2rem] p-8 space-y-2">
        <span className="font-mono text-xs font-bold uppercase text-emerald-400">
          100% FREE PERSONALIZED FLIGHT ROADMAP
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Exam Countdown, Daily Checklist & CEFR Map
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
          Set your upcoming exam date and daily study pace to generate an actionable checklist, track XP and streaks, and print or save a clean PDF study roadmap.
        </p>
      </div>

      <StudyPlannerCard showPrint />
      <CefrFlightMap />
    </div>
  );
}
