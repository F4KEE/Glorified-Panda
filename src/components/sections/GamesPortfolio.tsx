import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { isSkyforgeAvailable, skyforge } from "@/config/skyforge";
import { TiltCard } from "@/components/effects/TiltCard";
import { KeyArt } from "@/components/ui/KeyArt";
import { SkyforgeLogo } from "@/components/ui/SkyforgeLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";

type Props = {
  /** id for in-page navigation (homepage) */
  id?: string;
  headingAs?: "h1" | "h2";
  title?: string;
  eyebrow?: string;
};

/** Game portfolio: Skyforge plus an honest "upcoming projects" slot (no invented titles). */
export function GamesPortfolio({ id, headingAs = "h2", title = "Our games", eyebrow = "Portfolio" }: Props) {
  return (
    <section id={id} aria-labelledby="games-heading" className="relative py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="games-heading"
            as={headingAs}
            eyebrow={eyebrow}
            title={title}
            intro="Every Glorified Panda game is a world built to be explored, mastered and replayed. Here is what we have made — and what is coming next."
          />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Skyforge */}
          <Reveal className="lg:col-span-2">
            <TiltCard max={4}>
              <Link href={skyforge.path} className="neon-panel chamfer block overflow-hidden" aria-label="Skyforge — view game">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <KeyArt className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" sizes="(min-width: 1024px) 60vw, 100vw" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
                  <div className="absolute top-5 left-5">
                    <StatusBadge available={isSkyforgeAvailable} />
                  </div>
                </div>
                <div className="relative -mt-32 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
                  <div>
                    <SkyforgeLogo size={72} decorative className="mb-4 drop-shadow-[0_0_24px_rgb(59_130_246/0.6)] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105" />
                    <p className="font-display text-[0.65rem] tracking-[0.3em] text-cyan uppercase">
                      {skyforge.platform} · {skyforge.genre}
                    </p>
                    <h3 className="mt-2 font-display text-4xl font-bold tracking-[0.12em] text-white uppercase sm:text-5xl">Skyforge</h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{skyforge.tagline} Build an airline from a single route into a global aviation empire.</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 font-display text-xs font-bold tracking-[0.25em] text-white uppercase transition-colors group-hover:text-cyan">
                    View game <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>

          {/* Upcoming */}
          <Reveal delay={120}>
            <TiltCard max={5} className="h-full">
              <div className="chamfer relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden bg-panel p-6 ring-1 ring-white/[0.08] ring-inset sm:p-8">
                <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
                <div aria-hidden className="absolute -top-20 -right-20 h-64 w-64 bg-[radial-gradient(closest-side,rgb(124_58_237/0.38),transparent)]" />
                <div aria-hidden className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-[9rem] leading-none font-bold text-white/[0.03] select-none">??</span>
                </div>
                <div className="relative">
                  <span className="inline-flex items-center gap-2 chamfer-sm bg-neon/10 px-3 py-1.5 font-display text-[0.65rem] font-bold tracking-[0.25em] text-neon uppercase ring-1 ring-neon/35 ring-inset">
                    <span aria-hidden className="h-1.5 w-1.5 animate-pulse-glow bg-neon" /> Coming soon
                  </span>
                </div>
                <div className="relative">
                  <Lock aria-hidden className="h-7 w-7 text-dim transition-colors duration-500 group-hover:text-neon" />
                  <h3 className="mt-4 font-display text-3xl font-bold tracking-wide text-white uppercase">Upcoming projects</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Future Glorified Panda games will be revealed here first. Nothing to announce yet — but the forge is never cold.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
