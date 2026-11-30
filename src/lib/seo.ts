import type { Metadata } from "next";
import { site } from "@/config/site";
import { isSkyforgeAvailable, release, screenshotSrc, skyforge } from "@/config/skyforge";

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/" || path === "") return `${site.url}/`;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  /** Use the title exactly as given instead of the "%s | Glorified Panda" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

/** Consistent title, description, canonical, Open Graph and X card for a page. */
export function pageMetadata({ title, description, path, image, imageAlt, absoluteTitle, type = "website" }: PageMetaInput): Metadata {
  const img = image ?? site.ogImage;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type,
      siteName: site.name,
      locale: site.locale,
      url: absoluteUrl(path),
      title: fullTitle,
      description,
      images: [{ url: absoluteUrl(img), width: 1200, height: 630, alt: imageAlt ?? fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      ...(xHandle() ? { site: xHandle()! } : {}),
      title: fullTitle,
      description,
      images: [{ url: absoluteUrl(img), alt: imageAlt ?? fullTitle }],
    },
  };
}

/** @handle of the configured X account, if any (for twitter:site). */
export function xHandle(): string | null {
  const x = site.socials.find((s) => s.key === "x")?.url;
  const m = x?.match(/(?:x|twitter)\.com\/@?([A-Za-z0-9_]{1,15})/);
  return m ? `@${m[1]}` : null;
}

const ORG_ID = () => absoluteUrl("/#organization");
const GAME_ID = () => absoluteUrl(`${skyforge.path}#game`);
const WEBSITE_ID = () => absoluteUrl("/#website");

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID(),
    name: site.name,
    alternateName: "Glorified Panda Games",
    slogan: "We build worlds. You play them.",
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(site.logo.square),
      width: 512,
      height: 512,
    },
    description: site.description,
    knowsAbout: ["Video game development", "PC games", "Simulation games"],
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.url) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    name: site.name,
    alternateName: ["Glorified Panda Games", "Glorified Panda — Independent Game Studio"],
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID() },
  };
}

/** VideoGame schema built only from facts that are true today. */
export function skyforgeSchema() {
  return {
    "@type": "VideoGame",
    "@id": GAME_ID(),
    name: skyforge.name,
    alternateName: "Skyforge by Glorified Panda",
    url: absoluteUrl(skyforge.path),
    description: `${skyforge.descriptor}. ${skyforge.shortDescription}`,
    image: [absoluteUrl(skyforge.keyArt.fallback), absoluteUrl(skyforge.logo.png)],
    screenshot: skyforge.screenshots.map((s) => ({
      "@type": "ImageObject",
      url: absoluteUrl(screenshotSrc(s.id, 1600)),
      caption: s.caption,
    })),
    genre: ["Simulation", "Business simulation", "Management", "Airline management"],
    gamePlatform: "PC",
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "GameApplication",
    playMode: "SinglePlayer",
    inLanguage: "en",
    author: { "@id": ORG_ID() },
    publisher: { "@id": ORG_ID() },
    ...(isSkyforgeAvailable && release.downloadUrl ? { downloadUrl: release.downloadUrl } : {}),
    ...(isSkyforgeAvailable && release.version ? { softwareVersion: release.version } : {}),
    ...(isSkyforgeAvailable && release.releaseDate ? { datePublished: release.releaseDate } : {}),
    ...(isSkyforgeAvailable && release.downloadSize ? { fileSize: release.downloadSize } : {}),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** /studio: an About page whose subject is the studio itself. */
export function aboutPageSchema() {
  return {
    "@type": "AboutPage",
    "@id": absoluteUrl("/studio#page"),
    url: absoluteUrl("/studio"),
    name: "About Glorified Panda",
    isPartOf: { "@id": WEBSITE_ID() },
    mainEntity: { "@id": ORG_ID() },
    about: { "@id": ORG_ID() },
  };
}

/** /games: the studio's game catalogue. */
export function gamesCollectionSchema() {
  return {
    "@type": "CollectionPage",
    "@id": absoluteUrl("/games#page"),
    url: absoluteUrl("/games"),
    name: "Glorified Panda Games",
    isPartOf: { "@id": WEBSITE_ID() },
    about: { "@id": ORG_ID() },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [{ "@type": "ListItem", position: 1, item: { "@id": GAME_ID() }, url: absoluteUrl(skyforge.path), name: skyforge.name }],
    },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
