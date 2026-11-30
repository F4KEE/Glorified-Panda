import { Plus } from "lucide-react";
import { faqs } from "@/config/skyforge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Native <details> accordion: accessible, works without JavaScript, fully crawlable. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative py-24 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading id="faq-heading" eyebrow="FAQ" title="Skyforge questions" intro="Quick answers about Skyforge by Glorified Panda." />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group chamfer-sm bg-panel/80 ring-1 ring-white/[0.08] ring-inset transition-colors open:bg-panel-2 open:ring-neon/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 font-display text-base font-semibold tracking-wide text-white sm:p-6 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus aria-hidden className="h-5 w-5 shrink-0 text-cyan transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="px-5 pb-6 text-sm leading-relaxed text-muted sm:px-6">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
