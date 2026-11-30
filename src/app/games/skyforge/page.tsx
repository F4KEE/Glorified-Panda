import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { features, isSkyforgeAvailable, progressionStages, screenshotSrc, skyforge } from "@/config/skyforge";
import { breadcrumbSchema, graph, pageMetadata, skyforgeSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroBackdrop } from "@/components/effects/HeroBackdrop";
import { TiltCard } from "@/components/effects/TiltCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaLink } from "@/components/ui/CtaLink";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { KeyArt } from "@/components/ui/KeyArt";
import { SkyforgeLogo } from "@/components/ui/SkyforgeLogo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { heroDelay } from "@/lib/css";
import { DownloadSection } from "@/components/skyforge/DownloadSection";
import { Faq } from "@/components/skyforge/Faq";
import { ScreenshotGallery } from "@/components/skyforge/ScreenshotGallery";

export const metadata: Metadata = pageMetadata({
  title: skyforge.seo.title,
  absoluteTitle: true,
  description: skyforge.seo.description,
  path: skyforge.path,
  image: skyforge.seo.ogImage,
  imageAlt: "Skyforge key art — a PC game by Glorified Panda",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Games", path: "/games" },
  { name: "Skyforge", path: skyforge.path },
];

const progressionShot = skyforge.screenshots.find((s) => s.id === "progression")!;
const gallery = skyforge.screenshots.filter((s) => s.id !== "progression");

export default function SkyforgePage() {
  const glance = [
    { label: "Developer", value: skyforge.developer },
    { label: "Publisher", value: skyforge.publisher },
    { label: "Platform", value: skyforge.platform },
    { label: "Genre", value: skyforge.genre },
    { label: "Categories", value: skyforge.categories.join(", ") },
    { label: "Players", value: skyforge.playMode },
    { label: "Engine", value: skyforge.engine },
    { label: "Status", value: isSkyforgeAvailable ? "Available now" : "In development" },
  ];

  return (
    <>
      <JsonLd data={graph(skyforgeSchema(), breadcrumbSchema(crumbs))} />

      {/* ── Hero ── */}
      <section aria-labelledby="skyforge-title" className="relative isolate flex min-h-[92svh] items-end overflow-hidden pt-[72px]">
        <HeroBackdrop>
          <KeyArt priority className="h-full w-full object-cover object-[60%_center]" />
        </HeroBackdrop>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-void via-void/75 to-void/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-transparent to-void/40" />
        <div aria-hidden className="scanlines absolute inset-0 -z-10 opacity-40" />

        <div className="container-x relative pt-16 pb-16 sm:pb-24">
          <div className="hero-in" style={heroDelay(0)}>
            <Breadcrumbs items={crumbs} />
          </div>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={heroDelay(80)}>
            <StatusBadge available={isSkyforgeAvailable} />
            <span className="font-display text-[0.68rem] tracking-[0.3em] text-white/70 uppercase">
              {skyforge.platform} · {skyforge.genre}
            </span>
          </div>
          <div className="hero-in mt-8" style={heroDelay(120)}>
            <SkyforgeLogo size={112} priority className="drop-shadow-[0_0_36px_rgb(59_130_246/0.65)] sm:!h-[136px] sm:!w-[136px]" />
          </div>
          <h1 id="skyforge-title" className="hero-in mt-6" style={heroDelay(160)}>
            <span className="block font-display text-[clamp(2.9rem,13vw,10rem)] leading-[0.9] font-bold tracking-[0.1em] uppercase">
              <span className="text-chrome drop-shadow-[0_0_40px_rgb(96_165_250/0.45)]">Skyforge</span>
            </span>
            <span className="sr-only"> — </span>
            <span className="mt-4 block max-w-3xl font-display text-base leading-snug font-semibold tracking-[0.22em] text-white/85 uppercase sm:text-lg">
              An airline management &amp; global aviation simulator by <span className="text-gradient">Glorified Panda</span>
            </span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-muted" style={heroDelay(260)}>
            {skyforge.shortDescription}
          </p>
          <div className="hero-in mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" style={heroDelay(360)}>
            <DownloadButton detailed />
            <CtaLink href="#features" variant="secondary">
              Explore features
            </CtaLink>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" aria-labelledby="about-heading" className="relative py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <SectionHeading
              id="about-heading"
              eyebrow="About the game"
              title={
                <>
                  {skyforge.tagline.split(".")[0]}. <span className="text-gradient">{skyforge.tagline.split(".")[1]?.trim()}.</span>
                </>
              }
            />
            <div className="mt-8 space-y-5">
              {skyforge.longDescription.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="text-lg leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal from="right">
            <aside aria-labelledby="glance-heading" className="neon-panel chamfer p-7 sm:p-8 lg:sticky lg:top-28">
              <h2 id="glance-heading" className="font-display text-sm font-bold tracking-[0.3em] text-cyan uppercase">
                At a glance
              </h2>
              <dl className="mt-6 divide-y divide-white/[0.06]">
                {glance.map((g) => (
                  <div key={g.label} className="flex justify-between gap-6 py-3.5">
                    <dt className="text-sm text-dim">{g.label}</dt>
                    <dd className="text-right text-sm font-medium text-white">{g.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" aria-labelledby="features-heading" className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,#000_10%,transparent_70%)]" />
        <div className="container-x relative">
          <SectionHeading
            id="features-heading"
            eyebrow="Key features"
            title="Built for people who love aviation and strategy"
            intro="Every feature below is in the game today."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 4) * 80}>
                <TiltCard max={6} className="h-full">
                  <div className="chamfer h-full bg-panel/80 p-7 ring-1 ring-white/[0.07] ring-inset transition-colors duration-500 group-hover:bg-panel-2 group-hover:ring-neon/40">
                    <span className="inline-flex h-12 w-12 items-center justify-center chamfer-sm bg-gradient-to-br from-violet/35 to-electric/25 text-cyan ring-1 ring-white/10 ring-inset transition-shadow duration-500 group-hover:shadow-[0_0_24px_rgb(168_85_247/0.5)]">
                      <FeatureIcon name={f.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-lg font-bold tracking-wide text-white uppercase">{f.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{f.body}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </ul>

          {/* Screenshots */}
          <div id="screenshots" className="mt-24">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow flex items-center gap-3">
                  <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
                  Screenshots
                </p>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">See Skyforge in action</h3>
              </div>
              <p className="text-sm text-dim">In-game captures · click to enlarge</p>
            </Reveal>
            <Reveal className="mt-10" delay={80}>
              <ScreenshotGallery shots={gallery} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Progression ── */}
      <section aria-labelledby="progression-heading" className="relative overflow-hidden py-24 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal from="left" className="relative order-2 lg:order-1">
            <div aria-hidden className="absolute -inset-6 bg-[radial-gradient(closest-side,rgb(124_58_237/0.22),transparent)]" />
            <figure className="relative">
              <div className="neon-panel hud-corners chamfer overflow-hidden">
                {/* Pre-optimised responsive WebP (scripts/prepare-images.mjs) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screenshotSrc(progressionShot.id, 1600)}
                  srcSet={`${screenshotSrc(progressionShot.id, 800)} 800w, ${screenshotSrc(progressionShot.id, 1600)} 1600w`}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={progressionShot.alt}
                  width={progressionShot.width}
                  height={progressionShot.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full"
                />
              </div>
              <figcaption className="mt-4 text-sm text-dim">{progressionShot.caption}</figcaption>
            </figure>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              id="progression-heading"
              eyebrow="Progression"
              title={
                <>
                  From first route to <span className="glow-text">global empire</span>
                </>
              }
              intro="Your airline climbs 25 levels through six stages. Levels only open things up — nothing you already fly is ever taken away."
            />
            <ol className="mt-10 space-y-3">
              {progressionStages.map((s, i) => (
                <Reveal as="li" key={s.code} delay={i * 70} from="right">
                  <div className="group flex items-start gap-5 chamfer-sm bg-white/[0.02] p-4 ring-1 ring-white/[0.06] ring-inset transition-all duration-300 hover:bg-white/[0.05] hover:ring-cyan/40">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center chamfer-sm bg-gradient-to-br from-violet/40 to-electric/30 font-display text-base font-bold text-white">
                      {s.code}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold tracking-wide text-white uppercase">
                        {s.name} <span className="ml-2 text-xs font-semibold tracking-[0.2em] text-cyan">{s.levels}</span>
                      </p>
                      <p className="mt-1 text-sm text-muted">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <DownloadSection />
      <Faq />

      {/* ── More from the studio ── */}
      <section aria-labelledby="more-heading" className="relative pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 border-t border-white/[0.08] pt-12 sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow">More from Glorified Panda</p>
                <h2 id="more-heading" className="mt-3 font-display text-3xl font-bold text-white uppercase">
                  Meet the studio behind Skyforge
                </h2>
              </div>
              <div className="flex flex-wrap gap-4">
                <CtaLink href="/studio" variant="secondary">
                  The studio
                </CtaLink>
                <Link href="/games" className="group inline-flex items-center gap-2 px-2 py-3 font-display text-[0.78rem] font-bold tracking-[0.2em] text-white uppercase">
                  All games <ArrowRight aria-hidden className="h-4 w-4 text-cyan transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
