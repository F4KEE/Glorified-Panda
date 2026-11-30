import type { Metadata } from "next";
import { practices } from "@/config/studio";
import { aboutPageSchema, breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";
import { skyforge } from "@/config/skyforge";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { StudioSection } from "@/components/sections/StudioSection";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "About Glorified Panda – Independent Game Studio",
  absoluteTitle: true,
  description:
    "Glorified Panda is an independent game studio creating immersive PC games, including Skyforge. Our vision, development philosophy and how we build games.",
  path: "/studio",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Studio", path: "/studio" },
];

export default function StudioPage() {
  return (
    <>
      <JsonLd data={graph(aboutPageSchema(), breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Independent game studio"
        title={
          <>
            About <span className="glow-text">Glorified Panda</span>
          </>
        }
        intro="Glorified Panda is an independent game studio focused on creating immersive gaming experiences for PC players — the team behind Skyforge."
      />

      <section aria-labelledby="facts-heading" className="relative pt-16 sm:pt-20">
        <div className="container-x">
          <Reveal>
            <div className="neon-panel chamfer grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_2fr] lg:items-center">
              <div>
                <h2 id="facts-heading" className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                  Studio at a glance
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">Glorified Panda — Independent Game Studio.</p>
              </div>
              <dl className="grid gap-px overflow-hidden bg-white/[0.06] sm:grid-cols-2">
                {[
                  { label: "Studio", value: "Glorified Panda" },
                  { label: "Type", value: "Independent game studio" },
                  { label: "Focus", value: "Immersive PC games" },
                  { label: "Engine", value: "Godot Engine" },
                ].map((f) => (
                  <div key={f.label} className="bg-ink/95 p-5">
                    <dt className="font-display text-[0.62rem] tracking-[0.3em] text-dim uppercase">{f.label}</dt>
                    <dd className="mt-2 font-display text-base font-semibold text-white">{f.value}</dd>
                  </div>
                ))}
                <div className="bg-ink/95 p-5 sm:col-span-2">
                  <dt className="font-display text-[0.62rem] tracking-[0.3em] text-dim uppercase">Games</dt>
                  <dd className="mt-2 text-base text-white">
                    <Link href={skyforge.path} className="font-display font-semibold underline decoration-neon/60 underline-offset-4 hover:text-cyan">
                      Skyforge
                    </Link>{" "}
                    <span className="text-muted">— {skyforge.descriptor.replace(/^An/, "an")}</span>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <StudioSection showCta={false} />

      <section aria-labelledby="practices-heading" className="relative overflow-hidden py-24 sm:py-32">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent" />
        <div className="container-x">
          <SectionHeading
            id="practices-heading"
            eyebrow="How we build"
            title={
              <>
                Crafted, <span className="text-gradient">not assembled</span>
              </>
            }
            intro="A few of the principles behind Skyforge — and every game we make after it."
          />
          <ul className="mt-14 grid gap-px overflow-hidden bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
            {practices.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90} className="group relative bg-void p-8 transition-colors duration-500 hover:bg-panel">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-neon via-electric to-cyan transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-display text-xs font-bold tracking-[0.3em] text-cyan">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-wide text-white uppercase">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
