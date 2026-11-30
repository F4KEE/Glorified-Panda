import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbSchema, gamesCollectionSchema, graph, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { GamesPortfolio } from "@/components/sections/GamesPortfolio";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = pageMetadata({
  title: "Glorified Panda Games – Skyforge and Upcoming PC Games",
  absoluteTitle: true,
  description: "All games by Glorified Panda, an independent game studio: Skyforge, an airline management and global aviation simulator for Windows PC, and what's next.",
  path: "/games",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Games", path: "/games" },
];

export default function GamesPage() {
  return (
    <>
      <JsonLd data={graph(gamesCollectionSchema(), breadcrumbSchema(crumbs))} />
      <PageHero
        crumbs={crumbs}
        eyebrow="Worlds built to be played"
        title={
          <>
            Glorified Panda <span className="glow-text">Games</span>
          </>
        }
        intro={
          <>
            Independent PC games from Glorified Panda — starting with{" "}
            <Link href="/games/skyforge" className="text-white underline decoration-neon/60 underline-offset-4 hover:text-cyan">
              Skyforge, an airline management and global aviation simulator
            </Link>
            .
          </>
        }
      />
      <GamesPortfolio title="The portfolio" eyebrow="All games" />
      <ContactCta />
    </>
  );
}
