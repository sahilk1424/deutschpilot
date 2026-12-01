"use client";

function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("pp_sound") !== "off";
}

function playTone(
  freqs: number[],
  duration = 0.12,
  type: OscillatorType = "sine",
  gainPeak = 0.08
) {
  if (!isSoundEnabled() || typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + idx * 0.08 + duration
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + duration + 0.02);
    });
  } catch {
    // Audio playback blocked or unavailable
  }
}

export function playCorrectChime() {
  playTone([523.25, 659.25], 0.14, "sine", 0.07);
}

export function playWrongTone() {
  playTone([240, 196], 0.16, "triangle", 0.06);
}

export function playSuccessFanfare() {
  playTone([523.25, 659.25, 783.99, 1046.5], 0.18, "sine", 0.08);
}
