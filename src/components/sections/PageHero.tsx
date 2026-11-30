import type { ReactNode } from "react";
import { ParticleField } from "@/components/effects/ParticleField";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { heroDelay } from "@/lib/css";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Array<{ name: string; path: string }>;
  children?: ReactNode;
};

/** Cinematic header used by inner pages (one h1 per page). */
export function PageHero({ eyebrow, title, intro, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden pt-[72px]">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgb(91_33_182/0.35),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgb(37_99_235/0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <ParticleField density={0.5} />
      </div>
      <div className="container-x pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="hero-in" style={heroDelay(0)}>
          <Breadcrumbs items={crumbs} />
        </div>
        <p className="hero-in eyebrow mt-10 flex items-center gap-3" style={heroDelay(80)}>
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
          {eyebrow}
        </p>
        <h1 className="hero-in mt-5 max-w-4xl font-display text-5xl leading-[0.95] font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl" style={heroDelay(160)}>
          {title}
        </h1>
        {intro && (
          <div className="hero-in mt-7 max-w-2xl text-lg leading-relaxed text-muted" style={heroDelay(260)}>
            {intro}
          </div>
        )}
        {children && (
          <div className="hero-in mt-10" style={heroDelay(360)}>
            {children}
          </div>
        )}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
