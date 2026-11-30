import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { screenshotSrc, skyforge } from "@/config/skyforge";

export const dynamic = "force-static";

/** XML sitemap: every indexable page, served at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly"; images?: string[] }> = [
    { path: "/", priority: 1, changeFrequency: "weekly", images: [absoluteUrl("/og/glorified-panda.jpg")] },
    { path: skyforge.path, priority: 0.95, changeFrequency: "weekly", images: [absoluteUrl(skyforge.keyArt.fallback), ...skyforge.screenshots.map((s) => absoluteUrl(screenshotSrc(s.id, 1600)))] },
    { path: "/games", priority: 0.8, changeFrequency: "monthly" },
    { path: "/studio", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
    ...(p.images ? { images: p.images } : {}),
  }));
}
