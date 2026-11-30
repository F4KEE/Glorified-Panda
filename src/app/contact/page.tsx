import type { Metadata } from "next";
import { Briefcase, Gamepad2, Mail, Newspaper } from "lucide-react";
import { site } from "@/config/site";
import { breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const metadata: Metadata = pageMetadata({
  title: "Contact Glorified Panda – Players, Press and Business",
  absoluteTitle: true,
  description: "Contact Glorified Panda, the independent game studio behind Skyforge — player questions, press enquiries and business opportunities.",
  path: "/contact",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

const topics = [
  { icon: Gamepad2, title: "Players", body: "Questions about Skyforge, feedback or a problem with the game.", subject: "Skyforge — player question" },
  { icon: Newspaper, title: "Press & creators", body: "Press enquiries, review copies and content creator requests.", subject: "Press enquiry" },
  { icon: Briefcase, title: "Business", body: "Partnerships, publishing and other business opportunities.", subject: "Business enquiry" },
];

export default function ContactPage() {
  const email = site.contactEmail;
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Contact"
        title={
          <>
            Talk to <span className="glow-text">the studio</span>
          </>
        }
        intro={
          email ? (
            <>
              Email us at{" "}
              <a href={`mailto:${email}`} className="text-white underline decoration-neon/60 underline-offset-4 hover:text-cyan">
                {email}
              </a>{" "}
              — or pick a topic below.
            </>
          ) : (
            "Our public contact address will be published here soon."
          )
        }
      />

      <section aria-labelledby="topics-heading" className="relative py-20 sm:py-28">
        <div className="container-x">
          <h2 id="topics-heading" className="sr-only">
            Contact topics
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {topics.map((t, i) => {
              const Icon = t.icon;
              return (
                <Reveal as="li" key={t.title} delay={i * 90}>
                  <div className="neon-panel chamfer flex h-full flex-col p-7 sm:p-8">
                    <span className="inline-flex h-12 w-12 items-center justify-center chamfer-sm bg-gradient-to-br from-violet/35 to-electric/25 text-cyan ring-1 ring-white/10 ring-inset">
                      <Icon aria-hidden className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold tracking-wide text-white uppercase">{t.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{t.body}</p>
                    {email ? (
                      <a
                        href={`mailto:${email}?subject=${encodeURIComponent(t.subject)}`}
                        className="mt-7 inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-white uppercase transition-colors hover:text-cyan"
                      >
                        <Mail aria-hidden className="h-4 w-4" /> Send an email
                      </a>
                    ) : (
                      <p className="mt-7 font-display text-xs tracking-[0.2em] text-dim uppercase">Contact address coming soon</p>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-16">
            <div className="flex flex-col gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white uppercase">Follow Glorified Panda</h2>
                <p className="mt-2 text-sm text-muted">
                  {site.socials.length ? "News, development updates and releases." : "Official social channels will be announced here."}
                </p>
              </div>
              {site.socials.length > 0 && (
                <ul className="flex flex-wrap gap-3">
                  {site.socials.map((s) => (
                    <li key={s.key}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="inline-flex items-center gap-2 chamfer-sm bg-white/[0.04] px-4 py-2.5 text-sm text-muted ring-1 ring-white/10 ring-inset transition hover:text-white hover:ring-neon/60"
                      >
                        <SocialIcon name={s.key} /> {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
