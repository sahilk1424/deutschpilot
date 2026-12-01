"use client";

import { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";

export default function FeedbackWizardPage() {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(5);
  const [targetExam, setTargetExam] = useState("Goethe B1");
  const [favoriteFeature, setFavoriteFeature] = useState("Mock Tests");
  const [improvement, setImprovement] = useState("");
  const [recommend, setRecommend] = useState("Yes, definitely");
  const [done, setDone] = useState(false);

  async function finishSurvey() {
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "feedback",
        payload: { rating, targetExam, favoriteFeature, improvement, recommend },
      }),
    });
    if (res.ok) setDone(true);
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center pp-card rounded-[2rem] my-10 p-8 space-y-3">
        <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
        <h1 className="text-2xl font-extrabold">Vielen Dank for your feedback!</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Your input helps us improve Learn German with AI and Frau Weber every week.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <div className="pp-card rounded-[2rem] p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Step {step} of 5</span>
            <span>{step * 20}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all" style={{ width: `${step * 20}%` }} />
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <h1 className="text-xl font-extrabold">How would you rate Learn German with AI overall?</h1>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`p-3 rounded-2xl border ${
                    rating >= n ? "border-amber-400 bg-amber-500/15 text-amber-500" : "border-slate-200 dark:border-slate-700"
                  }`}
                >
                  <Star className="h-6 w-6 fill-current" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold">Which exam are you preparing for?</h2>
            {["Goethe A1–B2", "Goethe B1", "TELC B1", "DTZ A2–B1", "TestDaF"].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setTargetExam(ex)}
                className={`w-full text-left p-3 rounded-2xl border text-sm font-semibold ${
                  targetExam === ex
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {ex}
              </button>
            ))}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold">Which tool helps you the most?</h2>
            {["Mock Tests", "Section Drills (Lesen/Hören)", "Frau Weber AI Teacher", "Vocabulary & Games", "Grammar Hub"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFavoriteFeature(f)}
                className={`w-full text-left p-3 rounded-2xl border text-sm font-semibold ${
                  favoriteFeature === f
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold">What should we add or improve next?</h2>
            <textarea
              rows={4}
              value={improvement}
              onChange={(e) => setImprovement(e.target.value)}
              placeholder="Tell us what would make your study even faster..."
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5 text-sm"
            />
          </div>
        )}

        {step === 5 && (
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold">Would you recommend Learn German with AI to a friend?</h2>
            {["Yes, definitely", "Probably yes", "Not sure yet"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRecommend(r)}
                className={`w-full text-left p-3 rounded-2xl border text-sm font-semibold ${
                  recommend === r
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"
                    : "border-slate-200 dark:border-slate-700"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        )}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => s - 1)}
            className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2 text-xs font-semibold disabled:opacity-40"
          >
            Back
          </button>
          {step < 5 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold"
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              onClick={finishSurvey}
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-6 py-2 text-xs font-bold"
            >
              Submit Feedback
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
