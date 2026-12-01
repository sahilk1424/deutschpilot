# DeutschPilot

**100% Free German Exam Flight Deck** — structured practice for **Goethe, TELC, ÖSD, DTZ, TestDaF**, and **Einbürgerungstest (Leben in Deutschland)** from **A1 to C1**, powered by Next.js, Supabase, Tailwind CSS, Framer Motion, and Frau Weber AI.

> Created by **Sahil** · Contact: [practicegerman24@gmail.com](mailto:practicegerman24@gmail.com)

---

## Features (100% Free Forever · Zero Paywalls)

- **5 Official Exam Tracks (A1–C1):** Lesen, Hören (adjustable `0.75×–1.5×` speed + transcripts), Schreiben (`ä ö ü ß` toolbar + AI rubric scoring), and Sprechen (`Redemittel` + sample dialogues).
- **Einbürgerungstest / Leben in Deutschland (`/einbuergerungstest`):** Practice by category or take a 60-minute **33-question mock exam** (`17/33` pass check) across all **16 German Bundesländer**.
- **Timed Mock Exams (`/mock-test`):** 10 full 4-skill simulations (Goethe & TELC A1–C1) with 100-point diagnostic reports & printable PDF scorecards.
- **Free German Level Test (`/german-level-test`):** 25-question A1–C1 placement assessment with per-band and per-skill breakdowns.
- **Vocabulary & Spaced Repetition (`/vocabulary`):** 15 decks (152 words) with **SRS Due Today**, 5 study modes (Review, Flashcards, Strict Spelling, Quiz, Forms), and 4 interactive games (`/vocabulary/games`).
- **Grammar Hub (`/grammar`):** 9 topic collections (18 lessons, interactive exercises) + live **der/die/das & Case Color-Highlighter** toggle in reading & vocab cards.
- **Live AI Teacher (`/live-teacher`) & Global Coach Drawer:** Multilingual Frau Weber tutor powered by Google Gemini (with built-in smart fallback when no API key is configured).
- **Study Plan & Content Studio:** Exam-date countdown, 14-day streak heatmap, printable PDF roadmap (`/study-plan`), `Ctrl+K` Command Palette, UI sound chimes, and Content Studio (`/admin`).

---

## Tech Stack

- **Frontend:** Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Framer Motion, Lucide Icons
- **Backend & Auth:** Supabase (`@supabase/ssr`, Row-Level Security, PostgreSQL migrations in `supabase/migrations/`)
- **AI:** `@google/genai` (compatible with Gemini API keys and Netlify AI Gateway)
- **Hosting:** Netlify (`netlify.toml`)

---

## Local Development

```bash
git clone <your-github-repo-url>
cd deutschpilot
npm install
cp .env.example .env.local
# Fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Open `http://localhost:3000`.

---

## Free Public Hosting on Netlify

1. Push this repository to GitHub.
2. Connect the GitHub repo to your Netlify site (`next build` / `.next` configured in `netlify.toml`).
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in Netlify Environment Variables (plus optional `GEMINI_API_KEY`).

---

## License

MIT License — Copyright (c) 2026 Sahil.
