"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/config/site";

type Props = { skyforgeAvailable: boolean };

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ skyforgeAvailable }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((prev) => {
      const value = typeof next === "function" ? next(prev === pathname) : next;
      return value ? pathname : null;
    });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; Esc closes it.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const cta = (
    <Link
      href="/games/skyforge#download"
      onClick={() => setOpenOn(null)}
      className="group btn-shimmer relative inline-flex items-center gap-2.5 overflow-hidden chamfer-sm bg-gradient-to-r from-violet via-neon to-electric px-4 py-2.5 font-display text-[0.7rem] font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_20px_rgb(168_85_247/0.45)] transition-shadow duration-300 hover:shadow-[0_0_36px_rgb(168_85_247/0.8)]"
    >
      <Download aria-hidden className="relative h-4 w-4" />
      <span className="relative">Download Skyforge</span>
      {!skyforgeAvailable && <span className="relative bg-black/35 px-1.5 py-0.5 text-[0.58rem] tracking-[0.14em] text-cyan">Soon</span>}
    </Link>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-white/[0.07] bg-void/85 shadow-[0_10px_40px_rgb(0_0_0/0.5)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-black/50 to-transparent"
        }`}
      >
        <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label="Glorified Panda — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/glorified-panda-mark.webp"
              alt="Glorified Panda logo"
              width={46}
              height={31}
              className="h-8 w-auto drop-shadow-[0_0_10px_rgb(168_85_247/0.45)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
            />
            <span className="font-display text-[0.95rem] leading-none font-bold tracking-[0.22em] text-white uppercase">
              Glorified <span className="text-gradient">Panda</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-4 py-2 font-display text-[0.78rem] font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${
                      active ? "text-white" : "text-muted hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-gradient-to-r from-neon via-electric to-cyan shadow-[0_0_12px_rgb(168_85_247/0.9)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">{cta}</div>

          <button
            type="button"
            className="relative -mr-2 inline-flex h-11 w-11 items-center justify-center text-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-void/97 backdrop-blur-xl lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <ul className="container-x relative flex flex-col gap-1 pt-8">
              {navigation.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenOn(null)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between border-b border-white/[0.06] py-5 font-display text-3xl font-bold tracking-wider uppercase ${
                        active ? "text-white" : "text-muted"
                      }`}
                    >
                      {item.label}
                      <span className={`font-display text-xs tracking-[0.3em] ${active ? "text-cyan" : "text-dim"}`}>0{i + 1}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <motion.div
              className="container-x relative mt-10 pb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {cta}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
