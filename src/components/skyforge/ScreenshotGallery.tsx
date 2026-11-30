"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { screenshotSrc, type Screenshot } from "@/config/skyforge";

/**
 * Screenshot grid with a full-screen viewer (arrow keys to browse, Esc to close).
 * Images are lazy-loaded responsive WebP; the grid is server-rendered and crawlable.
 */
export function ScreenshotGallery({ shots }: { shots: Screenshot[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index === null ? null : shots[index];

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {shots.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group neon-panel chamfer relative block aspect-video w-full overflow-hidden text-left"
              aria-label={`View screenshot: ${s.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshotSrc(s.id, 800)}
                srcSet={`${screenshotSrc(s.id, 800)} 800w, ${screenshotSrc(s.id, 1600)} 1600w`}
                sizes="(min-width: 640px) 50vw, 100vw"
                alt={s.alt}
                width={s.width}
                height={s.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/95 via-void/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="flex items-center gap-2 font-display text-sm font-bold tracking-[0.15em] text-white uppercase">
                  {s.title}
                  <Expand aria-hidden className="h-3.5 w-3.5 text-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted sm:text-sm">{s.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Screenshot ${index + 1} of ${shots.length}: ${current.title}`}
            className="fixed inset-0 z-[90] flex flex-col bg-void/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-8">
              <p className="font-display text-xs tracking-[0.3em] text-muted uppercase">
                {index + 1} / {shots.length} · {current.title}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-cyan"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={screenshotSrc(current.id, 1600)}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="max-h-full max-w-full object-contain shadow-[0_0_80px_rgb(124_58_237/0.25)]"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className="absolute left-1 inline-flex h-12 w-12 items-center justify-center chamfer-sm bg-white/[0.06] text-white ring-1 ring-white/15 transition hover:ring-cyan/60 sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className="absolute right-1 inline-flex h-12 w-12 items-center justify-center chamfer-sm bg-white/[0.06] text-white ring-1 ring-white/15 transition hover:ring-cyan/60 sm:right-5"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <p className="mx-auto max-w-2xl px-6 py-5 text-center text-sm text-muted" onClick={(e) => e.stopPropagation()}>
              {current.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
