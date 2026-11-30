import type { Metadata } from "next";
import { breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { GamesPortfolio } from "@/components/sections/GamesPortfolio";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = pageMetadata({
  title: "Games",
  description: "Games by Glorified Panda, the independent game studio. Explore Skyforge, our realistic 3D airline management game for Windows PC, and see what's coming next.",
  path: "/games",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Games", path: "/games" },
];

export default function GamesPage() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Glorified Panda games"
        title={
          <>
            Worlds built <span className="glow-text">to be played</span>
          </>
        }
        intro="Independent PC games from Glorified Panda — starting with Skyforge."
      />
      <GamesPortfolio title="The portfolio" eyebrow="All games" />
      <ContactCta />
    </>
  );
}
