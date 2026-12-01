"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Support");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        payload: { name, email, subject, message, attachments: files },
      }),
    });
    if (res.ok) setSent(true);
  }

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pp-card rounded-[2rem] p-8 space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
          <Mail className="h-4 w-4" />{" "}
          <a href="mailto:practicegerman24@gmail.com" className="hover:underline">
            practicegerman24@gmail.com
          </a>
        </span>
        <h1 className="text-3xl font-extrabold">Contact Learn German with AI</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Created by Sahil. Questions about exam tracks, feedback, or technical issues? Email{" "}
          <a href="mailto:practicegerman24@gmail.com" className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline">
            practicegerman24@gmail.com
          </a>{" "}
          or send a message directly below.
        </p>
      </div>

      <div className="pp-card rounded-[2rem] p-8">
        {sent ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <p className="font-bold text-lg">Message sent!</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">We usually reply within 1 business day.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2.5" />
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2.5" />
            </div>
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2.5">
              <option>General Support</option>
              <option>Exam Content Question</option>
              <option>Account & Progress Sync</option>
              <option>Partnerships</option>
            </select>
            <div>
              <textarea
                required
                rows={5}
                maxLength={5000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5"
              />
              <p className="text-[11px] text-slate-400 text-right">{message.length} / 5000</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Optional screenshots (up to 5 images)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const list = Array.from(e.target.files ?? [])
                    .slice(0, 5)
                    .map((f) => f.name);
                  setFiles(list);
                }}
                className="text-xs"
              />
            </div>
            <button type="submit" className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 px-7 py-2.5 font-bold">
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
