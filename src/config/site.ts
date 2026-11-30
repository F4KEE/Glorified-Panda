/**
 * Site-wide configuration for the Glorified Panda website.
 * Values that differ per deployment come from environment variables (see .env.example).
 */

const clean = (value: string | undefined): string | null => {
  const v = value?.trim();
  return v ? v : null;
};

function resolveSiteUrl(): string {
  const explicit = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export type SocialLink = {
  /** Visible platform name */
  label: string;
  /** Short key used to pick an icon */
  key: "x" | "youtube" | "discord" | "instagram" | "tiktok" | "itch" | "steam";
  url: string;
};

const socialCandidates: Array<Omit<SocialLink, "url"> & { url: string | null }> = [
  { key: "x", label: "X (Twitter)", url: clean(process.env.NEXT_PUBLIC_SOCIAL_X) },
  { key: "youtube", label: "YouTube", url: clean(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  { key: "discord", label: "Discord", url: clean(process.env.NEXT_PUBLIC_SOCIAL_DISCORD) },
  { key: "instagram", label: "Instagram", url: clean(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  { key: "tiktok", label: "TikTok", url: clean(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK) },
  { key: "itch", label: "itch.io", url: clean(process.env.NEXT_PUBLIC_SOCIAL_ITCH) },
  { key: "steam", label: "Steam", url: clean(process.env.NEXT_PUBLIC_SOCIAL_STEAM) },
];

export const site = {
  name: "Glorified Panda",
  /** How the studio is introduced everywhere: name — what it is. */
  descriptor: "Independent Game Studio",
  url: resolveSiteUrl(),
  tagline: "We build worlds. You play them.",
  shortDescription: "Independent game development. Unforgettable experiences.",
  description:
    "Glorified Panda is an independent game studio creating immersive PC games. Discover Skyforge, our airline management and global aviation simulator for Windows.",
  locale: "en_US",
  /** Shown only when configured. Never invent an address. */
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Only accounts that really exist are configured, so only those are rendered. */
  socials: socialCandidates.filter((s): s is SocialLink => Boolean(s.url)),
  googleSiteVerification: clean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION),
  gaMeasurementId: clean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  logo: {
    full: "/images/brand/glorified-panda-logo.webp",
    fullPng: "/images/brand/glorified-panda-logo.png",
    mark: "/images/brand/glorified-panda-mark.webp",
    square: "/images/brand/glorified-panda-logo-square.png",
  },
  ogImage: "/og/glorified-panda.jpg",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Games", href: "/games" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
] as const;
