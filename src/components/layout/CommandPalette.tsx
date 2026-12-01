"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Compass,
  FileText,
  Gamepad2,
  Landmark,
  Mic,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { useChatDrawer, useCommandPalette } from "@/components/providers/AppProviders";
import { VOCAB_DECKS } from "@/data/vocabulary";
import { GRAMMAR_COLLECTIONS } from "@/data/grammar";
import { BLOG_POSTS } from "@/data/blog";

interface PaletteItem {
  id: string;
  title: string;
  category: string;
  href?: string;
  action?: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen } = useCommandPalette();
  const { openChat } = useChatDrawer();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      } else if (e.key === "Escape" && commandOpen) {
        setCommandOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, setCommandOpen]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const core: PaletteItem[] = [
      { id: "c-goethe", title: "Goethe-Zertifikat Prep (A1–C1)", category: "Exam", href: "/goethe" },
      { id: "c-telc", title: "telc Deutsch Prep (A1–C1)", category: "Exam", href: "/telc" },
      { id: "c-osd", title: "ÖSD Zertifikat Prep (A1–B1)", category: "Exam", href: "/osd" },
      { id: "c-dtz", title: "DTZ Scaled A2–B1 Integration Exam", category: "Exam", href: "/dtz" },
      { id: "c-testdaf", title: "TestDaF Academic Exam (B2–C1)", category: "Exam", href: "/testdaf" },
      { id: "c-lid", title: "Einbürgerungstest / Leben in Deutschland (33-Q Mock)", category: "Citizenship", href: "/einbuergerungstest" },
      { id: "c-mock", title: "Timed Full Mock Tests (A1–C1)", category: "Exam", href: "/mock-test" },
      { id: "c-level", title: "Free 25-Q German Level Test", category: "Assessment", href: "/german-level-test" },
      { id: "c-plan", title: "Exam-Date Countdown & Study Roadmap", category: "Planner", href: "/study-plan" },
      { id: "c-live", title: "Live AI Speaking Studio (Frau Weber)", category: "AI Studio", href: "/live-teacher" },
      { id: "c-games", title: "Vocabulary Games (Match, Scramble, Articles, Order)", category: "Games", href: "/vocabulary/games" },
      { id: "c-admin", title: "Content Studio (Import / Export Questions)", category: "Studio", href: "/admin" },
      {
        id: "c-chat",
        title: "Ask Frau Weber AI Coach",
        category: "AI Coach",
        action: () => openChat(),
      },
    ];

    const decks: PaletteItem[] = VOCAB_DECKS.map((d) => ({
      id: `v-${d.id}`,
      title: `Vocabulary: ${d.title}`,
      category: "Vocabulary",
      href: `/vocabulary/deck/${d.id}`,
    }));

    const grammar: PaletteItem[] = GRAMMAR_COLLECTIONS.map((g) => ({
      id: `g-${g.slug}`,
      title: `Grammar: ${g.title} (${g.levelRange})`,
      category: "Grammar",
      href: `/grammar/${g.slug}`,
    }));

    const blogs: PaletteItem[] = BLOG_POSTS.map((b) => ({
      id: `b-${b.slug}`,
      title: `Guide: ${b.title}`,
      category: "Guide",
      href: `/blog/${b.slug}`,
    }));

    return [...core, ...decks, ...grammar, ...blogs];
  }, [openChat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, commandOpen]);

  if (!commandOpen) return null;

  function runItem(item: PaletteItem) {
    setCommandOpen(false);
    setQuery("");
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  }

  function iconFor(cat: string) {
    switch (cat) {
      case "Exam":
        return <Compass className="h-4 w-4 text-emerald-400" />;
      case "Citizenship":
        return <Landmark className="h-4 w-4 text-amber-400" />;
      case "AI Studio":
      case "AI Coach":
        return <Sparkles className="h-4 w-4 text-cyan-400" />;
      case "Games":
        return <Gamepad2 className="h-4 w-4 text-amber-400" />;
      case "Planner":
        return <CalendarClock className="h-4 w-4 text-emerald-400" />;
      case "Studio":
        return <Wrench className="h-4 w-4 text-cyan-400" />;
      case "Guide":
        return <FileText className="h-4 w-4 text-slate-400" />;
      case "Grammar":
        return <Mic className="h-4 w-4 text-emerald-400" />;
      default:
        return <BookOpen className="h-4 w-4 text-cyan-400" />;
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 backdrop-blur-sm p-4 pt-20"
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-emerald-500/30 bg-white dark:bg-[#0B1221] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="h-4 w-4 text-emerald-500 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filtered[selectedIdx]) {
                e.preventDefault();
                runItem(filtered[selectedIdx]);
              }
            }}
            placeholder="Jump to exam, Einbürgerungstest, grammar, vocab deck, or study plan..."
            className="flex-1 bg-transparent text-sm focus:outline-none text-slate-900 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label="Close command palette"
            className="h-7 w-7 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-500">
              No matching routes found. Try &ldquo;Goethe&rdquo;, &ldquo;B1&rdquo;, &ldquo;Dativ&rdquo;, or &ldquo;Einbürgerungstest&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => runItem(item)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left text-sm transition-colors ${
                  idx === selectedIdx
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-semibold"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800/70"
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  {iconFor(item.category)}
                  <span className="truncate">{item.title}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0 font-mono text-[10px] uppercase text-slate-400">
                  <span>{item.category}</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>↑↓ navigate · ↵ open · Esc close</span>
          <span>Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
