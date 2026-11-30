import type { Metadata } from "next";
import { practices } from "@/config/studio";
import { breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { StudioSection } from "@/components/sections/StudioSection";
import { ContactCta } from "@/components/sections/ContactCta";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "Studio",
  description:
    "Meet Glorified Panda, an independent game development studio creating immersive PC games. Our vision, our development philosophy and how we built Skyforge.",
  path: "/studio",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Studio", path: "/studio" },
];

export default function StudioPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="About Glorified Panda"
        title={
          <>
            An independent <span className="glow-text">gaming studio</span>
          </>
        }
        intro="Glorified Panda is an independent game development company focused on creating immersive gaming experiences for PC players."
      />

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
