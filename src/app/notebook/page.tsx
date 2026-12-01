"use client";

import { useEffect, useState } from "react";
import { NotebookPen, Plus, Search, Trash2 } from "lucide-react";
import { useAuth } from "@/components/providers/AppProviders";
import { createClient } from "@/lib/supabase/client";

interface NoteEntry {
  id: string;
  title: string;
  content: string;
  category: "note" | "vocabulary" | "grammar" | "ai_explanation" | "writing";
  tags: string[];
  updated_at: string;
}

export default function NotebookPage() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<NoteEntry[]>([]);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<NoteEntry["category"]>("note");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    const supabase = createClient();
    supabase
      .from("notebook_entries")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false })
      .then(({ data }) => {
        if (data) setNotes(data as NoteEntry[]);
      });
  }, [user]);

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !title.trim()) return;
    setSaving(true);
    const supabase = createClient();
    const { data } = await supabase
      .from("notebook_entries")
      .insert({
        user_id: user.id,
        title: title.trim(),
        content: content.trim(),
        category,
        tags: [],
      })
      .select("*")
      .single();
    setSaving(false);
    if (data) {
      setNotes((prev) => [data as NoteEntry, ...prev]);
      setTitle("");
      setContent("");
    }
  }

  async function deleteNote(id: string) {
    const supabase = createClient();
    await supabase.from("notebook_entries").delete().eq("id", id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  const visible = notes.filter((n) => {
    const matchText =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === "all" || n.category === catFilter;
    return matchText && matchCat;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pp-card rounded-[2rem] p-8 flex items-center gap-4">
        <NotebookPen className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
        <div>
          <h1 className="text-3xl font-extrabold">My Study Notebook</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Save grammar rules, Redemittel, writing drafts, and Frau Weber explanations.
          </p>
        </div>
      </div>

      {/* Add Note Form */}
      <form onSubmit={addNote} className="pp-card rounded-3xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title (e.g. Dativ Präpositionen)"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2 text-sm"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as NoteEntry["category"])}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3 py-2 text-sm"
          >
            <option value="note">General Note</option>
            <option value="vocabulary">Vocabulary</option>
            <option value="grammar">Grammar</option>
            <option value="writing">Writing Draft</option>
            <option value="ai_explanation">AI Explanation</option>
          </select>
        </div>
        <textarea
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note, example sentences, or Redemittel..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] p-3.5 text-sm"
        />
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2 text-xs font-bold"
        >
          <Plus className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Note"}</span>
        </button>
      </form>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] pl-10 pr-4 py-1.5 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-bold">
          {["all", "note", "vocabulary", "grammar", "writing", "ai_explanation"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCatFilter(c)}
              className={`px-3 py-1 rounded-full capitalize ${
                catFilter === c
                  ? "bg-emerald-500 text-slate-950"
                  : "border border-slate-300 dark:border-slate-700"
              }`}
            >
              {c.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.length === 0 ? (
          <p className="text-sm text-slate-500">No notebook entries match your filter yet.</p>
        ) : (
          visible.map((n) => (
            <div key={n.id} className="pp-card rounded-3xl p-5 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    {n.category.replace("_", " ")}
                  </span>
                  <h2 className="font-display font-bold text-lg">{n.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => deleteNote(n.id)}
                  aria-label="Delete note"
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">
                {n.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
