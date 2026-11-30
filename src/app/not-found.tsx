import type { Metadata } from "next";
import { CtaLink } from "@/components/ui/CtaLink";
import { ParticleField } from "@/components/effects/ParticleField";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden pt-[72px]">
      <div aria-hidden className="absolute inset-0 -z-10">
        <ParticleField density={0.6} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(91_33_182/0.3),transparent_60%)]" />
      </div>
      <div className="container-x text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/glorified-panda-mark.webp" alt="" width={320} height={219} className="mx-auto w-28 animate-float opacity-90" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-4 font-display text-5xl font-bold text-white uppercase sm:text-7xl">
          Lost in <span className="glow-text">another world</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted">This page doesn’t exist — or it hasn’t been built yet.</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <CtaLink href="/">Back to home</CtaLink>
          <CtaLink href="/games/skyforge" variant="secondary">
            Discover Skyforge
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
