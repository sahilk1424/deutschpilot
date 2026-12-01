"use client";

export interface SrsWordState {
  wordId: string;
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: number; // epoch ms
  lastReviewedAt: number;
}

const SRS_KEY = "pp_srs_v1";

export function loadSrsMap(): Record<string, SrsWordState> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(SRS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, SrsWordState>) : {};
  } catch {
    return {};
  }
}

function saveSrsMap(map: Record<string, SrsWordState>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SRS_KEY, JSON.stringify(map));
}

export function rateSrsWord(
  wordId: string,
  rating: "again" | "good" | "easy"
): SrsWordState {
  const map = loadSrsMap();
  const prev = map[wordId] ?? {
    wordId,
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    dueAt: Date.now(),
    lastReviewedAt: Date.now(),
  };

  let intervalDays = 1;
  let ease = prev.ease;
  let reps = prev.reps;

  if (rating === "again") {
    intervalDays = 1;
    reps = 0;
    ease = Math.max(1.3, prev.ease - 0.2);
  } else if (rating === "good") {
    reps += 1;
    if (reps === 1) intervalDays = 1;
    else if (reps === 2) intervalDays = 3;
    else if (reps === 3) intervalDays = 7;
    else intervalDays = Math.min(45, Math.round(prev.intervalDays * ease));
  } else {
    reps += 1;
    ease = Math.min(3.0, prev.ease + 0.15);
    if (reps === 1) intervalDays = 3;
    else if (reps === 2) intervalDays = 7;
    else if (reps === 3) intervalDays = 21;
    else intervalDays = Math.min(60, Math.round(prev.intervalDays * ease * 1.2));
  }

  const now = Date.now();
  const next: SrsWordState = {
    wordId,
    intervalDays,
    ease,
    reps,
    lastReviewedAt: now,
    dueAt: now + intervalDays * 86400_000,
  };

  map[wordId] = next;
  saveSrsMap(map);
  return next;
}

export function getDueWordIds(allWordIds: string[]): string[] {
  const map = loadSrsMap();
  const now = Date.now();
  return allWordIds.filter((id) => {
    const st = map[id];
    if (!st) return true; // unseen words are due now
    return st.dueAt <= now;
  });
}

export function getSrsStats(allWordIds: string[]) {
  const map = loadSrsMap();
  const now = Date.now();
  let due = 0;
  let mastered = 0;
  for (const id of allWordIds) {
    const st = map[id];
    if (!st || st.dueAt <= now) due += 1;
    if (st && st.intervalDays >= 7) mastered += 1;
  }
  return {
    total: allWordIds.length,
    due,
    mastered,
    reviewed: Object.keys(map).length,
  };
}
