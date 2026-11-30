"use client";

import { useEffect, useRef } from "react";

/** Approximate coordinates (lat, lon) of major world cities used for decorative routes. */
const CITIES: Array<[number, number]> = [
  [19.1, 72.9], [25.3, 55.4], [51.5, -0.5], [40.6, -73.8], [33.9, -118.4], [1.4, 104.0], [35.6, 139.8], [-33.9, 151.2],
  [48.9, 2.5], [50.0, 8.6], [-23.4, -46.5], [28.6, 77.1], [22.3, 113.9], [41.0, 28.8], [-26.1, 28.2], [43.7, -79.6],
  [37.5, 126.4], [52.3, 4.8], [25.8, -80.3], [30.1, 31.4], [13.7, 100.7], [-37.7, 144.8], [55.4, 37.9], [19.4, -99.1],
];
const ROUTES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [5, 6], [6, 7], [0, 11], [11, 1], [8, 3], [9, 12], [12, 5], [1, 14], [10, 3], [2, 13],
  [13, 1], [15, 2], [16, 4], [17, 18], [19, 9], [20, 5], [21, 5], [22, 9], [23, 4], [0, 5], [1, 7], [12, 6],
];

type Vec = [number, number, number];

const toVec = (lat: number, lon: number): Vec => {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

/** Great-circle interpolation lifted above the surface, for arcing routes. */
function arcPoint(a: Vec, b: Vec, t: number): Vec {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  const s = Math.sin(omega) || 1;
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  const lift = 1 + Math.sin(Math.PI * t) * 0.12 * omega;
  return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
}

/**
 * Decorative rotating globe of dots with glowing flight routes and moving aircraft lights,
 * drawn on a 2D canvas. It is an illustration for the website, not an in-game screenshot.
 */
export function NetworkGlobe({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const N = 900;
    const dots: Vec[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      dots.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    const cities = CITIES.map(([la, lo]) => toVec(la, lo));
    const routes = ROUTES.map(([a, b], i) => ({ a: cities[a], b: cities[b], offset: (i * 0.137) % 1, speed: 0.00006 + (i % 5) * 0.000012 }));

    let size = 0;
    let cw = 0;
    let ch = 0;
    let raf = 0;
    let visible = true;
    const tilt = -0.32;
    const cosT = Math.cos(tilt);
    const sinT = Math.sin(tilt);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cw = rect.width;
      ch = rect.height;
      size = Math.min(cw, ch);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      const cx = cw / 2;
      const cy = ch / 2;
      const R = size * 0.4;
      const rot = t * 0.00008 + 1.2;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const project = (v: Vec): [number, number, number] => {
        const x = v[0] * cosR + v[2] * sinR;
        const z0 = -v[0] * sinR + v[2] * cosR;
        const y = v[1] * cosT - z0 * sinT;
        const z = v[1] * sinT + z0 * cosT;
        return [cx + x * R, cy - y * R, z];
      };

      ctx.clearRect(0, 0, cw, ch);

      // Atmosphere glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.35);
      g.addColorStop(0, "rgba(59,130,246,0.10)");
      g.addColorStop(0.7, "rgba(124,58,237,0.08)");
      g.addColorStop(1, "rgba(7,7,9,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Rim
      ctx.strokeStyle = "rgba(96,165,250,0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Surface dots
      for (const d of dots) {
        const [x, y, z] = project(d);
        if (z < -0.05) continue;
        ctx.fillStyle = `rgba(167,139,250,${0.12 + z * 0.5})`;
        ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }

      // Routes and aircraft lights
      for (const r of routes) {
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 28; i++) {
          const [x, y, z] = project(arcPoint(r.a, r.b, i / 28));
          if (z < 0) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(34,211,238,0.28)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const p = (r.offset + t * r.speed) % 1;
        const [px, py, pz] = project(arcPoint(r.a, r.b, p));
        if (pz > 0) {
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.shadowColor = "#a855f7";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Cities
      for (const c of cities) {
        const [x, y, z] = project(c);
        if (z < 0) continue;
        ctx.fillStyle = `rgba(34,211,238,${0.5 + z * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />;
}
