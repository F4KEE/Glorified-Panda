import type { Metadata } from "next";
import { site } from "@/config/site";
import { isSkyforgeAvailable, release, skyforge } from "@/config/skyforge";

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
      title: fullTitle,
      description,
      images: [{ url: absoluteUrl(img), alt: imageAlt ?? fullTitle }],
    },
  };
}

const ORG_ID = () => absoluteUrl("/#organization");
const WEBSITE_ID = () => absoluteUrl("/#website");

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORG_ID(),
    name: site.name,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(site.logo.square),
      width: 512,
      height: 512,
    },
    description: site.description,
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.url) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    name: site.name,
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
    "@id": absoluteUrl(`${skyforge.path}#game`),
    name: skyforge.name,
    alternateName: "Skyforge by Glorified Panda",
    url: absoluteUrl(skyforge.path),
    description: skyforge.shortDescription,
    image: [absoluteUrl(skyforge.keyArt.fallback), absoluteUrl(skyforge.logo.png)],
    genre: ["Simulation", "Business simulation", "Management"],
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

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
