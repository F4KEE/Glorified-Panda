import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { features, isSkyforgeAvailable, skyforge } from "@/config/skyforge";
import { ParallaxArt } from "@/components/effects/ParallaxArt";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { KeyArt } from "@/components/ui/KeyArt";
import { SkyforgeLogo } from "@/components/ui/SkyforgeLogo";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";

/** Homepage game reveal for Skyforge, the studio's flagship title. */
export function FeaturedSkyforge() {
  return (
    <section id="skyforge" aria-labelledby="skyforge-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute top-1/4 -right-40 h-[40rem] w-[40rem] bg-[radial-gradient(closest-side,rgb(59_130_246/0.15),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 -left-40 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,rgb(124_58_237/0.18),transparent)]" />

      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
            Featured game · Latest from the studio
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Art panel */}
          <Reveal from="left" className="lg:col-span-7">
            <Link href={skyforge.path} className="group block" aria-label="Explore Skyforge">
              <div className="neon-panel hud-corners chamfer relative">
                <ParallaxArt className="aspect-[16/10] chamfer">
                  <KeyArt
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                </ParallaxArt>
                <div aria-hidden className="scanlines pointer-events-none absolute inset-0 chamfer opacity-60" />
                <div aria-hidden className="pointer-events-none absolute inset-0 chamfer bg-gradient-to-t from-void/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-5 flex items-center gap-2 font-display text-[0.62rem] tracking-[0.35em] text-white/70 uppercase">
                  <span aria-hidden className="h-1.5 w-1.5 animate-pulse-glow bg-cyan" /> Skyforge // Windows PC
                </div>
                <div className="absolute bottom-4 left-5">
                  <StatusBadge available={isSkyforgeAvailable} />
                </div>
                <span className="absolute right-5 bottom-4 inline-flex items-center gap-1 font-display text-xs tracking-[0.25em] text-white/80 uppercase transition-colors group-hover:text-cyan">
                  Game details <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-5">
            <Reveal from="right">
              <SkyforgeLogo size={88} className="mb-6 animate-float drop-shadow-[0_0_30px_rgb(59_130_246/0.6)]" />
              <h2 id="skyforge-heading" className="font-display text-[clamp(2.75rem,12vw,4.75rem)] leading-none font-bold tracking-[0.08em] uppercase lg:text-[3.6rem] xl:text-[4.5rem]">
                <span className="text-chrome drop-shadow-[0_0_30px_rgb(96_165_250/0.35)]">Skyforge</span>
              </h2>
              <p className="mt-3 font-display text-sm tracking-[0.3em] text-muted uppercase">
                An airline simulator by <span className="text-white">Glorified Panda</span>
              </p>
            </Reveal>

            <Reveal from="right" delay={100}>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Genre and platform">
                {[skyforge.genre, ...skyforge.categories.slice(0, 2), skyforge.platform].map((tag) => (
                  <li key={tag} className="chamfer-sm bg-white/[0.05] px-3 py-1.5 font-display text-[0.65rem] tracking-[0.2em] text-white/80 uppercase ring-1 ring-white/10 ring-inset">
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-lg leading-relaxed text-muted">{skyforge.shortDescription}</p>
            </Reveal>

            <Reveal from="right" delay={180}>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden bg-white/[0.06]">
                {skyforge.stats.map((s) => (
                  <div key={s.label} className="bg-void/90 p-4">
                    <dt className="text-xs leading-snug text-dim">{s.label}</dt>
                    <dd className="mt-1 font-display text-3xl font-bold text-gradient">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal from="right" delay={260} className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <DownloadButton />
              <Link
                href={skyforge.path}
                className="group inline-flex items-center gap-2 px-2 py-3 font-display text-[0.78rem] font-bold tracking-[0.2em] text-white uppercase"
              >
                Explore Skyforge
                <ArrowUpRight aria-hidden className="h-4 w-4 text-cyan transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Key features */}
        <ul className="mt-20 grid gap-px overflow-hidden bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {features.slice(0, 4).map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 90} className="group relative bg-void p-7 transition-colors duration-500 hover:bg-panel">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-neon via-electric to-cyan transition-transform duration-500 group-hover:scale-x-100" />
              <span className="inline-flex h-11 w-11 items-center justify-center chamfer-sm bg-gradient-to-br from-violet/30 to-electric/20 text-cyan ring-1 ring-white/10 ring-inset">
                <FeatureIcon name={f.icon} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold tracking-wide text-white uppercase">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
