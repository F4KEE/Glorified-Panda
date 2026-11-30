import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/config/site";
import { isSkyforgeAvailable } from "@/config/skyforge";
import { SocialIcon } from "@/components/ui/SocialIcon";

const columns = [
  {
    title: "Games",
    links: [
      { label: "Skyforge – Airline Simulator", href: "/games/skyforge" },
      { label: isSkyforgeAvailable ? "Download Skyforge" : "Skyforge release", href: "/games/skyforge#download" },
      { label: "Glorified Panda Games", href: "/games" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About Glorified Panda", href: "/studio" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/[0.07] bg-ink">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/80 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(124_58_237/0.15),transparent)]" />

      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:py-20">
        <div>
          <Link href="/" aria-label="Glorified Panda — home" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo.full} alt="Glorified Panda logo" width={640} height={529} loading="lazy" className="h-28 w-auto" />
          </Link>
          <p className="mt-6 font-display text-xs font-bold tracking-[0.25em] text-white uppercase">Glorified Panda — Independent Game Studio</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            We build immersive worlds for PC — starting with{" "}
            <Link href="/games/skyforge" className="text-white underline decoration-neon/50 underline-offset-4 hover:text-cyan">
              Skyforge
            </Link>
            , an airline management and global aviation simulator by Glorified Panda.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {site.socials.length > 0 ? (
              site.socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`Glorified Panda on ${s.label}`}
                  className="inline-flex h-10 w-10 items-center justify-center chamfer-sm bg-white/[0.04] text-muted ring-1 ring-inset ring-white/10 transition hover:text-white hover:ring-neon/60 hover:shadow-[0_0_18px_rgb(168_85_247/0.4)]"
                >
                  <SocialIcon name={s.key} />
                </a>
              ))
            ) : (
              <p className="text-xs tracking-wide text-dim">Official social channels will be announced here.</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-display text-xs font-bold tracking-[0.3em] text-white uppercase">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-cyan">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-display text-xs font-bold tracking-[0.3em] text-white uppercase">Contact</h2>
            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`} className="mt-5 inline-flex items-center gap-2 text-sm break-all text-muted transition-colors hover:text-cyan">
                <Mail aria-hidden className="h-4 w-4 shrink-0" />
                {site.contactEmail}
              </a>
            ) : (
              <p className="mt-5 text-sm text-dim">Our contact address will be published soon.</p>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Glorified Panda. All rights reserved. Skyforge is developed and published by Glorified Panda.</p>
          <p className="font-display tracking-[0.25em] uppercase">We build worlds. You play them.</p>
        </div>
      </div>
    </footer>
  );
}
