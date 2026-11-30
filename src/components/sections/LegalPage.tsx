import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";

/** Readable long-form layout for legal pages. */
export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ name: "Home", path: "/" }, { name: title, path }]} eyebrow="Legal" title={title} intro={`Last updated: ${updated}`} />
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <article className="max-w-3xl space-y-6 text-[0.98rem] leading-relaxed text-muted [&_a]:text-white [&_a]:underline [&_a]:decoration-neon/60 [&_a]:underline-offset-4 hover:[&_a]:text-cyan [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-wide [&_h2]:text-white [&_h2]:uppercase [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </article>
        </div>
      </section>
    </>
  );
}
