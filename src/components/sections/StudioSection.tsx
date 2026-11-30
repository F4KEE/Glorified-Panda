import { pillars } from "@/config/studio";
import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";

type Props = { id?: string; headingAs?: "h1" | "h2"; showCta?: boolean };

/** "Small team. Big worlds." — the studio's vision, philosophy, quality and ambitions. */
export function StudioSection({ id, headingAs: H = "h2", showCta = true }: Props) {
  return (
    <section id={id} aria-labelledby="studio-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(124_58_237/0.15),transparent)]" />

      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
                The studio
              </p>
              <H id="studio-heading" className="mt-5 font-display text-5xl leading-[0.95] font-bold tracking-tight text-white uppercase sm:text-6xl xl:text-7xl">
                Small team.
                <br />
                <span className="glow-text">Big worlds.</span>
              </H>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-muted">
                Glorified Panda is an independent game development company focused on creating immersive gaming experiences. We are playful about the
                name — and completely serious about the games.
              </p>
            </Reveal>
            <Reveal delay={200} className="relative mt-10 hidden max-w-xs lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/glorified-panda-mark.webp"
                alt=""
                width={320}
                height={219}
                loading="lazy"
                className="w-40 animate-float opacity-90 drop-shadow-[0_0_40px_rgb(168_85_247/0.5)]"
              />
            </Reveal>
            {showCta && (
              <Reveal delay={260} className="mt-10">
                <CtaLink href="/studio" variant="secondary">
                  More about the studio
                </CtaLink>
              </Reveal>
            )}
          </div>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.no}
              delay={i * 100}
              className={`group neon-panel chamfer relative overflow-hidden p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8 ${i % 2 === 1 ? "sm:mt-12" : ""}`}
            >
              <span aria-hidden className="pointer-events-none absolute -top-6 -right-2 font-display text-[7rem] leading-none font-bold text-white/[0.035] transition-colors duration-500 group-hover:text-neon/10">
                {p.no}
              </span>
              <span className="font-display text-xs font-bold tracking-[0.3em] text-cyan">{p.no}</span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-wide text-white uppercase">{p.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
              <span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-neon to-cyan transition-all duration-700 group-hover:w-full" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
