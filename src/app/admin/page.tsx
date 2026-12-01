"use client";

import { useEffect, useState } from "react";
import { Copy, Download, Plus, Trash2, Upload, Wrench } from "lucide-react";

interface StudioItem {
  id: string;
  kind: "lesen" | "vocabulary";
  level: string;
  titleOrWord: string;
  promptOrEnglish: string;
  answerOrExample: string;
}

const STUDIO_KEY = "pp_content_studio_v1";

export default function ContentStudioPage() {
  const [items, setItems] = useState<StudioItem[]>([]);
  const [kind, setKind] = useState<"lesen" | "vocabulary">("lesen");
  const [level, setLevel] = useState("B1");
  const [titleOrWord, setTitleOrWord] = useState("");
  const [promptOrEnglish, setPromptOrEnglish] = useState("");
  const [answerOrExample, setAnswerOrExample] = useState("");
  const [importJson, setImportJson] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STUDIO_KEY);
    if (raw) {
      try {
        setItems(JSON.parse(raw));
      } catch {
        // ignore
      }
    }
  }, []);

  function saveItems(next: StudioItem[]) {
    setItems(next);
    localStorage.setItem(STUDIO_KEY, JSON.stringify(next));
  }

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    if (!titleOrWord.trim()) return;
    const next: StudioItem = {
      id: `custom-${Date.now()}`,
      kind,
      level,
      titleOrWord: titleOrWord.trim(),
      promptOrEnglish: promptOrEnglish.trim(),
      answerOrExample: answerOrExample.trim(),
    };
    saveItems([next, ...items]);
    setTitleOrWord("");
    setPromptOrEnglish("");
    setAnswerOrExample("");
  }

  function handleImport() {
    try {
      const parsed = JSON.parse(importJson);
      if (Array.isArray(parsed)) {
        saveItems([...parsed, ...items]);
        setImportJson("");
      }
    } catch {
      alert("Please paste a valid JSON array of Content Studio items.");
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learn-german-with-ai-content.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pp-card rounded-[2rem] p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Wrench className="h-8 w-8 text-emerald-400" />
          <div>
            <span className="font-mono text-xs font-bold uppercase text-emerald-400">
              ADMIN / AUTHORING STUDIO
            </span>
            <h1 className="text-3xl font-extrabold">Learn German with AI Content Studio</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(JSON.stringify(items, null, 2));
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-bold"
          >
            <Copy className="h-3.5 w-3.5" /> {copied ? "Copied JSON" : "Copy JSON"}
          </button>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-slate-950 px-5 py-2 text-xs font-bold"
          >
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create Form */}
        <form onSubmit={addItem} className="pp-card rounded-3xl p-6 space-y-4 text-sm">
          <h2 className="font-display font-bold text-xl">Create New Exam / Vocab Item</h2>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as "lesen" | "vocabulary")}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
            >
              <option value="lesen">Lesen Question</option>
              <option value="vocabulary">Vocabulary Card</option>
            </select>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2"
            >
              {["A1", "A2", "B1", "B2", "C1"].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
          <input
            required
            value={titleOrWord}
            onChange={(e) => setTitleOrWord(e.target.value)}
            placeholder={kind === "lesen" ? "Passage title" : "German word (e.g. die Entscheidung)"}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2"
          />
          <textarea
            rows={3}
            required
            value={promptOrEnglish}
            onChange={(e) => setPromptOrEnglish(e.target.value)}
            placeholder={kind === "lesen" ? "German passage & question" : "English meaning & German definition"}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5"
          />
          <input
            required
            value={answerOrExample}
            onChange={(e) => setAnswerOrExample(e.target.value)}
            placeholder={kind === "lesen" ? "Correct answer & explanation" : "Example German sentence"}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-slate-950 px-6 py-2 text-xs font-bold"
          >
            <Plus className="h-4 w-4" /> Add to Draft Bank
          </button>
        </form>

        {/* Batch JSON Import */}
        <div className="pp-card rounded-3xl p-6 space-y-4 text-sm">
          <h2 className="font-display font-bold text-xl">Batch Import JSON</h2>
          <p className="text-xs text-slate-500">
            Paste an exported JSON array to preview or manage multiple questions at once.
          </p>
          <textarea
            rows={6}
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder='[{"id":"1","kind":"vocabulary","level":"B1","titleOrWord":"der Erfolg","promptOrEnglish":"success","answerOrExample":"Viel Erfolg bei der Prüfung!"}]'
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5 font-mono text-xs"
          />
          <button
            type="button"
            onClick={handleImport}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400 text-cyan-400 px-5 py-2 text-xs font-bold"
          >
            <Upload className="h-3.5 w-3.5" /> Import JSON Array
          </button>
        </div>
      </div>

      {/* Saved Studio Items */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-xl">
          Custom Draft Items ({items.length})
        </h2>
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">No custom items created yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <div key={item.id} className="pp-card rounded-3xl p-5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-emerald-400 font-bold uppercase">
                    {item.kind} · {item.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => saveItems(items.filter((x) => x.id !== item.id))}
                    className="text-slate-400 hover:text-rose-500"
                    aria-label="Delete draft item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="font-bold">{item.titleOrWord}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{item.promptOrEnglish}</p>
                <p className="text-xs text-cyan-400">{item.answerOrExample}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
