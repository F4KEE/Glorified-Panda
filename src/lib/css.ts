import type { CSSProperties } from "react";

/** Sets the --d custom property used by the .hero-in entrance animation. */
export const heroDelay = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;
