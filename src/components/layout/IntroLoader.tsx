"use client";

import { useEffect, useState } from "react";

const WORD = "GLORIFIED PANDA";

/**
 * Cinematic brand intro: the Glorified Panda mark glows in, the name types out and a
 * loading line fills before the overlay wipes away. Animation is pure CSS (see .intro in
 * globals.css) so it starts with the first paint and exits even if JavaScript is slow.
 * Plays once per browser session and never with reduced motion (handled by the boot script).
 */
export function IntroLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const skipped = document.documentElement.classList.contains("intro-skip");
    const t = window.setTimeout(() => setDone(true), skipped ? 0 : 3400);
    return () => window.clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__glow" />
      <div className="relative flex flex-col items-center text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="intro__mark" src="/images/brand/glorified-panda-mark.webp" alt="" width={320} height={219} decoding="async" />
        <div className="intro__word">
          {WORD.split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${520 + i * 45}ms` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
        <div className="intro__bar" />
        <div className="intro__tag">Independent game studio</div>
      </div>
    </div>
  );
}
