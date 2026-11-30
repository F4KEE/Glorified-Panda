import { CheckCircle2, Info } from "lucide-react";
import { changelog, installNotes, installSteps, isSkyforgeAvailable, release, systemRequirements } from "@/config/skyforge";
import { formatDate } from "@/lib/format";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { LatestRelease } from "@/components/skyforge/LatestRelease";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SkyforgeLogo } from "@/components/ui/SkyforgeLogo";

const TBC = "To be confirmed";

/** Download hub: release details, the download button, install guide, requirements and dev log. */
export function DownloadSection() {
  const facts = [
    { label: "Status", value: <StatusBadge available={isSkyforgeAvailable} /> },
    { label: "Platform", value: "Windows PC (64-bit)" },
    { label: "Version", value: release.version ? `v${release.version}` : isSkyforgeAvailable ? TBC : "Not yet released" },
    { label: "Download size", value: release.downloadSize ?? TBC },
    { label: "Release date", value: release.releaseDate ? formatDate(release.releaseDate) : "To be announced" },
    { label: "Developer & publisher", value: "Glorified Panda" },
  ];

  const reqRows: Array<{ label: string; min: string | null; rec: string | null }> = [
    { label: "Operating system", min: systemRequirements.minimum.os, rec: systemRequirements.recommended.os },
    { label: "Processor", min: systemRequirements.minimum.processor, rec: systemRequirements.recommended.processor },
    { label: "Memory", min: systemRequirements.minimum.memory, rec: systemRequirements.recommended.memory },
    { label: "Graphics", min: systemRequirements.minimum.graphics, rec: systemRequirements.recommended.graphics },
    { label: "Storage", min: systemRequirements.minimum.storage, rec: systemRequirements.recommended.storage },
  ];

  return (
    <section id="download" aria-labelledby="download-heading" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgb(124_58_237/0.18),transparent)]" />

      <div className="container-x relative">
        <SectionHeading
          id="download-heading"
          eyebrow="Download"
          title={
            <>
              Download <span className="text-gradient">Skyforge</span> for Windows
            </>
          }
          intro={
            isSkyforgeAvailable
              ? "Get the official Windows build of Skyforge, published by Glorified Panda."
              : "Skyforge is in active development. The official Windows build will be published on this page — this is the only official source."
          }
        />

        {/* Release card */}
        <Reveal className="mt-12">
          <div className="neon-panel hud-corners chamfer grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <dl className="grid gap-px overflow-hidden bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="bg-ink/95 p-5">
                  <dt className="font-display text-[0.62rem] tracking-[0.3em] text-dim uppercase">{f.label}</dt>
                  <dd className="mt-2 font-display text-base font-semibold text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-4">
                <SkyforgeLogo size={64} decorative className="drop-shadow-[0_0_22px_rgb(59_130_246/0.55)]" />
                <div>
                  <p className="font-display text-xl font-bold tracking-[0.15em] text-white uppercase">Skyforge</p>
                  <p className="text-xs text-muted">for Windows PC · by Glorified Panda</p>
                </div>
              </div>
              <DownloadButton detailed className="w-full justify-start" />
              <LatestRelease />
              {isSkyforgeAvailable && release.sha256 && (
                <p className="text-xs break-all text-dim">
                  SHA-256: <code className="text-muted">{release.sha256}</code>
                </p>
              )}
              <p className="flex gap-2 text-xs leading-relaxed text-dim">
                <Info aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Only download Skyforge from this official Glorified Panda page.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Installation */}
          <Reveal from="left">
            <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">Installation</h3>
            <ol className="mt-8 space-y-6">
              {installSteps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center chamfer-sm bg-gradient-to-br from-violet/40 to-electric/30 font-display text-sm font-bold text-white ring-1 ring-white/10 ring-inset">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold tracking-wide text-white uppercase">{step.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="mt-8 space-y-3 border-l border-cyan/30 pl-5">
              {installNotes.map((n) => (
                <li key={n} className="text-sm leading-relaxed text-muted">
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* System requirements */}
          <Reveal from="right" id="system-requirements">
            <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">System requirements</h3>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
                <caption className="sr-only">Skyforge system requirements for Windows PC</caption>
                <thead>
                  <tr className="border-b border-white/10 font-display text-[0.65rem] tracking-[0.25em] uppercase">
                    <th scope="col" className="py-3 pr-4 font-semibold text-dim">
                      Component
                    </th>
                    <th scope="col" className="py-3 pr-4 font-semibold text-muted">
                      Minimum
                    </th>
                    <th scope="col" className="py-3 font-semibold text-cyan">
                      Recommended (tested)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {reqRows.map((r) => (
                    <tr key={r.label} className="border-b border-white/[0.06] align-top">
                      <th scope="row" className="py-4 pr-4 font-display text-xs font-semibold tracking-wider text-white uppercase">
                        {r.label}
                      </th>
                      <td className={`py-4 pr-4 ${r.min ? "text-muted" : "text-dim italic"}`}>{r.min ?? TBC}</td>
                      <td className={`py-4 ${r.rec ? "text-white/90" : "text-dim italic"}`}>{r.rec ?? TBC}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-dim">{systemRequirements.note}</p>
          </Reveal>
        </div>

        {/* Changelog / development log */}
        <Reveal className="mt-20" id="changelog">
          <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">Changelog</h3>
          <p className="mt-2 text-sm text-muted">
            {isSkyforgeAvailable ? "Release notes and development history." : "Development history — release notes will appear here with each published build."}
          </p>
        </Reveal>
        <ol className="relative mt-10 space-y-6 border-l border-white/10 pl-8">
          {changelog.map((entry, i) => (
            <Reveal as="li" key={entry.date + entry.title} delay={i * 80} className="relative">
              <span aria-hidden className="absolute top-1.5 -left-[2.3rem] h-3 w-3 rotate-45 bg-gradient-to-br from-neon to-cyan shadow-[0_0_12px_rgb(168_85_247/0.8)]" />
              <div className="flex flex-wrap items-center gap-3">
                <time dateTime={entry.date} className="font-display text-xs font-bold tracking-[0.25em] text-cyan uppercase">
                  {formatDate(entry.date)}
                </time>
                <span className="chamfer-sm bg-white/[0.05] px-2 py-0.5 font-display text-[0.6rem] tracking-[0.2em] text-muted uppercase ring-1 ring-white/10 ring-inset">
                  {entry.tag === "release" ? "Release" : "Development"}
                </span>
              </div>
              <h4 className="mt-2 font-display text-lg font-bold tracking-wide text-white uppercase">{entry.title}</h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {entry.items.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-neon/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
