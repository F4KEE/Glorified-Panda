import { CtaLink } from "@/components/ui/CtaLink";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call to action that leads to the contact page. */
export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-heading" className="relative py-24 sm:py-28">
      <div className="container-x">
        <Reveal from="scale">
          <div className="neon-panel hud-corners chamfer relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
            <div aria-hidden className="absolute -bottom-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(124_58_237/0.38),transparent)]" />
            <div className="relative">
              <p className="eyebrow">Get in touch</p>
              <h2 id="contact-cta-heading" className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight font-bold text-white uppercase sm:text-5xl">
                Players, press and partners — <span className="text-gradient">we’d love to hear from you.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-muted">Questions about Skyforge, press enquiries or business opportunities: start here.</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <CtaLink href="/contact">Contact the studio</CtaLink>
                <CtaLink href="/games/skyforge" variant="secondary">
                  Discover Skyforge
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
