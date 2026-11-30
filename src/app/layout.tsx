import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { isSkyforgeAvailable } from "@/config/skyforge";
import { absoluteUrl, graph, organizationSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { MouseGlow } from "@/components/layout/MouseGlow";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Analytics } from "@/components/layout/Analytics";

const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070709",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Glorified Panda – Independent Game Studio | Creators of Skyforge",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl("/") }],
  creator: site.name,
  publisher: site.name,
  keywords: ["Glorified Panda", "Glorified Panda games", "Glorified Panda gaming studio", "Skyforge", "Skyforge PC game", "independent game studio"],
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: absoluteUrl("/"),
    title: "Glorified Panda – Independent Game Studio",
    description: site.description,
    images: [{ url: absoluteUrl(site.ogImage), width: 1200, height: 630, alt: "Glorified Panda logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glorified Panda – Independent Game Studio",
    description: site.description,
    images: [absoluteUrl(site.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
  formatDetection: { telephone: false, email: false, address: false },
};

/**
 * Runs before first paint: marks JS as available (enables scroll reveals) and decides
 * whether the brand intro plays (once per session, never with reduced motion).
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('gp-intro')){d.classList.add('intro-skip')}else{sessionStorage.setItem('gp-intro','1')}}catch(e){d.classList.add('intro-skip')}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[200] bg-white px-4 py-2 font-display text-sm font-bold text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <IntroLoader />
        <MotionProvider>
          <Navbar skyforgeAvailable={isSkyforgeAvailable} />
          <main id="main" className="relative flex-1">
            {children}
          </main>
        </MotionProvider>
        <Footer />
        <MouseGlow />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
