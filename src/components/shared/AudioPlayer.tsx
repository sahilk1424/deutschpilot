"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { speakGerman, stopGermanSpeech } from "@/lib/speech";
import { formatSeconds } from "@/lib/utils";

export function AudioPlayer({
  script,
  title = "Audio Track",
}: {
  script: { speaker: string; line: string }[];
  title?: string;
}) {
  const fullText = script.map((s) => `${s.speaker}: ${s.line}`).join(" ");
  const estimatedDuration = Math.max(
    8,
    Math.round(fullText.split(/\s+/).length / 2.2)
  );

  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.25 | 1.5>(1);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      stopGermanSpeech();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function stopPlayback() {
    stopGermanSpeech();
    if (timerRef.current) clearInterval(timerRef.current);
    setPlaying(false);
  }

  function startPlayback(rateOverride?: 0.75 | 1 | 1.25 | 1.5) {
    const activeRate = rateOverride ?? speed;
    if (timerRef.current) clearInterval(timerRef.current);
    setElapsed(0);
    setPlaying(true);

    if (!muted) {
      speakGerman(
        script.map((s) => s.line).join(" ... "),
        {
          rate: activeRate,
          onEnd: () => {
            setPlaying(false);
            if (timerRef.current) clearInterval(timerRef.current);
            setElapsed(estimatedDuration);
          },
        }
      );
    }

    timerRef.current = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= estimatedDuration) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPlaying(false);
          return estimatedDuration;
        }
        return prev + 1;
      });
    }, Math.round(1000 / activeRate));
  }

  function togglePlay() {
    if (playing) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/90 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="h-10 w-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white inline-flex items-center justify-center shadow-md transition-colors"
            aria-label={playing ? "Pause audio" : "Play audio"}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </button>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {title}
            </p>
            <p className="text-xs text-slate-500">
              {formatSeconds(elapsed)} / {formatSeconds(estimatedDuration)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">
            Speed
          </span>
          {([0.75, 1, 1.25, 1.5] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setSpeed(r);
                if (playing) startPlayback(r);
              }}
              className={`px-2 py-1 rounded-full text-xs font-semibold transition-colors ${
                speed === r
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300"
              }`}
            >
              {r}×
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const nextMuted = !muted;
              setMuted(nextMuted);
              if (nextMuted) stopGermanSpeech();
            }}
            aria-label={muted ? "Unmute" : "Mute"}
            className="ml-1 h-8 w-8 rounded-full border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 inline-flex items-center justify-center text-slate-600 dark:text-zinc-300"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scrubber bar */}
      <input
        type="range"
        min={0}
        max={estimatedDuration}
        value={elapsed}
        onChange={(e) => setElapsed(Number(e.target.value))}
        aria-label="Audio progress"
        className="w-full accent-blue-600 cursor-pointer h-1.5"
      />
    </div>
  );
}
