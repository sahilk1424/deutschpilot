"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function CinematicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(58, Math.max(24, Math.floor((width * height) / 28000)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.1 + Math.random() * 1.6,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    const mouse = { x: width * 0.5, y: height * 0.35, active: false };

    function onResize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let rafId = 0;

    function drawFrame() {
      if (!ctx) return;
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      const nodeRgb = isDark ? "16, 185, 129" : "5, 150, 105";
      const lineRgb = isDark ? "6, 182, 212" : "14, 116, 144";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 180 && dist > 1) {
              p.x += (dx / dist) * 0.14;
              p.y += (dy / dist) * 0.14;
            }
          }

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeRgb}, ${isDark ? p.alpha : p.alpha * 0.45})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 135) {
            const opacity = (1 - d / 135) * (isDark ? 0.18 : 0.09);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Volumetric Aurora Orbs */}
      <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-emerald-500/15 dark:bg-emerald-500/18 blur-[120px] animate-aurora-slow" />
      <div className="absolute top-1/4 -right-40 h-[520px] w-[520px] rounded-full bg-cyan-500/12 dark:bg-cyan-500/16 blur-[130px] animate-aurora-reverse" />
      <div className="absolute -bottom-40 left-1/3 h-[460px] w-[460px] rounded-full bg-amber-400/10 dark:bg-amber-500/12 blur-[130px] animate-aurora-slow" />

      {/* Subtle Film / Aviation Grid */}
      <div className="absolute inset-0 pp-aviation-grid opacity-55 dark:opacity-35" />

      {/* Live 60fps Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
