import type { Metadata } from "next";
import { isSkyforgeAvailable } from "@/config/skyforge";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { FeaturedSkyforge } from "@/components/sections/FeaturedSkyforge";
import { GamesPortfolio } from "@/components/sections/GamesPortfolio";
import { StudioSection } from "@/components/sections/StudioSection";
import { Marquee } from "@/components/sections/Marquee";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = pageMetadata({
  title: "Glorified Panda – Independent Game Studio | Creators of Skyforge",
  absoluteTitle: true,
  description: site.description,
  path: "/",
  imageAlt: "Glorified Panda logo",
});

export default function HomePage() {
  return (
    <>
      <Hero skyforgeAvailable={isSkyforgeAvailable} />
      <FeaturedSkyforge />
      <Marquee />
      <GamesPortfolio id="games" />
      <StudioSection id="studio" />
      <ContactCta />
    </>
  );
}
