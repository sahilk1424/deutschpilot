"use client";

import { useState } from "react";
import { X, Flag, CheckCircle2 } from "lucide-react";

export function ReportIssueModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [category, setCategory] = useState("Question / Answer Key");
  const [pageUrl, setPageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "issue_report",
          payload: {
            category,
            pageUrl:
              pageUrl ||
              (typeof window !== "undefined" ? window.location.pathname : ""),
            description,
          },
        }),
      });
      if (!res.ok) throw new Error("Failed to submit report.");
      setDone(true);
      setDescription("");
    } catch {
      setError("Could not send report. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <Flag className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <span>Report an Issue</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              onClose();
            }}
            className="h-8 w-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="text-center py-6 space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <p className="font-semibold">Thank you! Your report has been logged.</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Our content and engineering team reviews every issue.
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                onClose();
              }}
              className="mt-2 rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-sm font-bold"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Issue Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              >
                <option>Question / Answer Key</option>
                <option>Audio / Pronunciation</option>
                <option>AI Tutor (Frau Weber)</option>
                <option>Layout / Bug</option>
                <option>Account / Sync</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Page Path (optional)
              </label>
              <input
                type="text"
                value={pageUrl}
                onChange={(e) => setPageUrl(e.target.value)}
                placeholder="/goethe/b1/lesen"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                Details
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what happened or which question needs review..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
              />
            </div>
            {error && <p className="text-xs text-rose-600">{error}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-sm font-medium border border-slate-200 dark:border-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-sm font-bold disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Submit Report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
