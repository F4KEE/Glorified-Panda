"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-visible)";

/**
 * Reveals [data-reveal] elements as they scroll into view (styles in globals.css).
 *
 * Fail-safe by design:
 * - Content is only hidden once this component is running (it adds html.reveal-ready),
 *   so if JavaScript fails, everything stays visible.
 * - A MutationObserver picks up elements added at any time (client navigation, streaming,
 *   dev hot reload), not just on first load.
 * - Elements already on screen are shown before hiding is switched on (no flash), and a
 *   periodic check reveals anything at or above the viewport that was somehow missed.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const show = (el: Element) => el.classList.add("is-visible");
    const inOrAboveView = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.95;

    if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) {
      document.querySelectorAll(SELECTOR).forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );

    const track = (scope: ParentNode) => {
      const els = scope instanceof Element && scope.matches(SELECTOR) ? [scope] : [];
      els.push(...Array.from(scope.querySelectorAll(SELECTOR)));
      for (const el of els) {
        if (inOrAboveView(el)) show(el);
        else io.observe(el);
      }
    };

    // Show what is already on screen, then enable hiding for the rest.
    track(document);
    root.classList.add("reveal-ready");

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) m.addedNodes.forEach((n) => n instanceof Element && track(n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety net: anything still hidden at or above the viewport gets revealed.
    const sweep = window.setInterval(() => {
      document.querySelectorAll(SELECTOR).forEach((el) => inOrAboveView(el) && show(el));
    }, 1200);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearInterval(sweep);
      // Without the class nothing is hidden, so content stays visible after cleanup.
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
