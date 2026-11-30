"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ParticleField } from "@/components/effects/ParticleField";
import { CtaLink } from "@/components/ui/CtaLink";
import { SkyforgeLogo } from "@/components/ui/SkyforgeLogo";
import { heroDelay } from "@/lib/css";

const d = heroDelay;

export function Hero({ skyforgeAvailable }: { skyforgeAvailable: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[72px]">
      {/* ── Background layers ── */}
      <motion.div aria-hidden style={{ y: bgY }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(76_29_149/0.35),transparent_60%)]" />
        <div className="grid-floor" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-void via-void/40 to-transparent" />
      </motion.div>

      <motion.div aria-hidden style={{ y: blobY }} className="absolute inset-0 -z-10">
        <div className="absolute top-[8%] -left-[10%] h-[34rem] w-[34rem] animate-float rounded-full bg-violet/30 blur-[120px]" />
        <div
          className="absolute top-[30%] -right-[8%] h-[30rem] w-[30rem] animate-float rounded-full bg-electric/25 blur-[120px]"
          style={{ animationDelay: "-3s" }}
        />
        <div className="absolute bottom-[18%] left-[38%] h-64 w-64 animate-pulse-glow rounded-full bg-cyan/15 blur-[100px]" />
        {/* Light beams */}
        <div className="absolute -top-1/3 left-[18%] h-[140%] w-px rotate-[18deg] bg-gradient-to-b from-transparent via-neon/40 to-transparent" />
        <div className="absolute -top-1/3 right-[22%] h-[140%] w-px -rotate-[14deg] bg-gradient-to-b from-transparent via-cyan/30 to-transparent" />
      </motion.div>

      <div aria-hidden className="absolute inset-0 -z-10">
        <ParticleField />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-noise opacity-[0.035] mix-blend-overlay" />

      {/* ── Content ── */}
      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="container-x relative py-20">
        <p className="hero-in eyebrow flex items-center gap-3" style={d(0)}>
          <span aria-hidden className="inline-block h-2 w-2 animate-pulse-glow bg-cyan shadow-[0_0_12px_#22d3ee]" />
          Glorified Panda · Independent game studio
        </p>

        <h1 id="hero-heading" className="mt-7 font-display leading-[0.92] font-bold tracking-tight text-white uppercase">
          <span className="hero-in block text-[clamp(2.9rem,9vw,8.2rem)]" style={d(120)}>
            We build <span className="glow-text">worlds.</span>
          </span>
          <span className="hero-in block text-[clamp(2.9rem,9vw,8.2rem)] text-white/90" style={d(260)}>
            You play them.
          </span>
        </h1>

        <p className="hero-in mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={d(420)}>
          Independent game development. Unforgettable experiences.
        </p>

        <div className="hero-in mt-10 flex flex-col gap-4 sm:flex-row" style={d(560)}>
          <CtaLink href="#games">Explore our games</CtaLink>
          <CtaLink href="#studio" variant="secondary">
            Discover our studio
          </CtaLink>
        </div>
      </motion.div>

      {/* ── Latest game tag ── */}
      <Link
        href="/games/skyforge"
        className="hero-in group glass neon-panel chamfer absolute right-4 bottom-8 hidden w-[19rem] items-center gap-4 p-3 pr-5 transition-transform duration-500 hover:-translate-y-1 md:flex lg:right-10"
        style={d(760)}
        aria-label="Skyforge — our latest game"
      >
        <SkyforgeLogo size={64} decorative className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
        <span className="flex flex-col">
          <span className="eyebrow !text-[0.6rem] !tracking-[0.28em]">Latest game</span>
          <span className="mt-1 font-display text-lg font-bold tracking-[0.2em] text-white">SKYFORGE</span>
          <span className="text-xs text-muted">Windows PC · {skyforgeAvailable ? "Available now" : "In development"}</span>
        </span>
      </Link>

      <a
        href="#skyforge"
        className="hero-in absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-dim transition-colors hover:text-white md:left-10 md:translate-x-0 lg:left-10"
        style={d(900)}
        aria-label="Scroll to the featured game"
      >
        <span className="font-display text-[0.62rem] tracking-[0.4em] uppercase">Scroll</span>
        <ChevronDown aria-hidden className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
