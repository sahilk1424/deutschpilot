"use client";

import { useState } from "react";
import { CheckCircle2, GraduationCap } from "lucide-react";

export default function OnlineClassPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [country, setCountry] = useState("");
  const [timezone, setTimezone] = useState("");
  const [level, setLevel] = useState("B1");
  const [exam, setExam] = useState("Goethe");
  const [goals, setGoals] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "online_class",
        payload: { name, email, whatsapp, country, timezone, level, exam, goals },
      }),
    });
    if (res.ok) setSubmitted(true);
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="pp-card rounded-[2rem] p-8 space-y-5">
        <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-700 dark:text-emerald-300 px-3 py-1 font-mono text-xs font-extrabold uppercase">
          OPTIONAL 1:1 COACHING
        </span>
        <h1 className="text-3xl font-extrabold">1:1 Online German Classes</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          All Learn German with AI self-study exams, mock tests, vocabulary decks, grammar drills, and Frau Weber AI sessions are 100% free. Want optional live 1:1 tutor matching on top? Share your goals below.
        </p>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li>✓ Personalized study plan for Goethe, TELC, ÖSD, DTZ, or TestDaF</li>
          <li>✓ Live mock speaking exams with examiner scorecards</li>
          <li>✓ Paired with 100% free full access to Learn German with AI</li>
        </ul>
      </div>

      <div className="pp-card rounded-[2rem] p-8">
        <div className="flex items-center gap-2 mb-5">
          <GraduationCap className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <h2 className="font-display font-bold text-xl">Student Interest Form</h2>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <p className="font-bold text-lg">Inquiry Received!</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              We&apos;ll reach out via email/WhatsApp within 24 hours with available tutor slots.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2" />
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2" />
            <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="WhatsApp Number (optional)" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2" />
            <div className="grid grid-cols-2 gap-3">
              <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="Country" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2" />
              <input value={timezone} onChange={(e) => setTimezone(e.target.value)} placeholder="Preferred Timezone" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2">
                {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => <option key={l}>{l}</option>)}
              </select>
              <select value={exam} onChange={(e) => setExam(e.target.value)} className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2">
                {["Goethe", "TELC", "ÖSD", "DTZ", "TestDaF"].map((ex) => <option key={ex}>{ex}</option>)}
              </select>
            </div>
            <textarea rows={3} value={goals} onChange={(e) => setGoals(e.target.value)} placeholder="Your exam date and learning goals..." className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5" />
            <button type="submit" className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 py-2.5 font-bold">
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
