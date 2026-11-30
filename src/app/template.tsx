"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

/** True after the first page has mounted: only client-side navigations animate in. */
let hasNavigated = false;

/**
 * Cinematic page transition. The first, server-rendered page is shown immediately (no
 * hidden content in the HTML for crawlers or slow devices); later navigations fade and
 * rise in while a neon scan line sweeps across the top of the screen.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      {animate && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-neon via-electric to-cyan shadow-[0_0_16px_rgb(168_85_247/0.9)]"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ scaleX: { duration: 0.6, ease: [0.76, 0, 0.24, 1] }, opacity: { duration: 0.4, delay: 0.55 } }}
        />
      )}
      <motion.div
        initial={animate ? { opacity: 0, y: 18 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
