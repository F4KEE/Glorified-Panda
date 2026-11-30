"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; z: number; vx: number; vy: number; r: number; hue: number; tw: number };

const HUES = [270, 225, 190]; // neon purple, electric blue, cyan

/**
 * Lightweight canvas particle field with depth, gentle drift, mouse parallax and faint
 * links between nearby particles. Pauses when off-screen or the tab is hidden, caps the
 * device pixel ratio, scales the particle count to the area, and renders a single still
 * frame for reduced-motion users.
 */
export function ParticleField({ className = "", density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let visible = true;
    // Start only after the page has loaded, so the animation never competes with loading.
    let ready = false;
    let readyTimer = 0;

    const seed = () => {
      const count = Math.round(Math.min(140, Math.max(40, (w * h) / 11000)) * density);
      particles = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          vx: (Math.random() - 0.5) * 0.12,
          vy: -0.05 - Math.random() * 0.22 * (0.4 + z),
          r: 0.5 + z * 1.6,
          hue: HUES[Math.floor(Math.random() * HUES.length)],
          tw: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;

      // Links between close particles in the near layer.
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.z < 0.55) continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (b.z < 0.55) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120) {
            const alpha = (1 - Math.sqrt(d2) / 120) * 0.16;
            ctx.strokeStyle = `hsla(255, 90%, 70%, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x + tx * a.z * 24, a.y + ty * a.z * 24);
            ctx.lineTo(b.x + tx * b.z * 24, b.y + ty * b.z * 24);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = h + 10;
            p.x = Math.random() * w;
          }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0018 + p.tw);
        const px = p.x + tx * p.z * 24;
        const py = p.y + ty * p.z * 24;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 95%, ${65 + p.z * 15}%, ${(0.25 + p.z * 0.6) * twinkle})`;
        ctx.shadowColor = `hsla(${p.hue}, 100%, 65%, 0.9)`;
        ctx.shadowBlur = p.z > 0.7 ? 8 : 0;
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!ready || reduced || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    const begin = () => {
      readyTimer = window.setTimeout(() => {
        ready = true;
        start();
      }, 900);
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    return () => {
      stop();
      window.clearTimeout(readyTimer);
      window.removeEventListener("load", begin);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none h-full w-full ${className}`} />;
}
