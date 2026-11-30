# Glorified Panda — Official Website

The official website of **Glorified Panda**, an independent game studio, and home of **Skyforge**, a realistic 3D airline management game for Windows PC.

- **Pages:** Home · Games · Skyforge (`/games/skyforge`) · Studio · Contact · Privacy Policy · Terms of Use · 404
- **Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons
- **Output:** plain static HTML/CSS/JS in `out/`. Every page is pre-rendered, so it is fast and fully crawlable, and it can be hosted anywhere.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build for production

```bash
npm run build        # writes the static site to out/
npm start            # previews out/ at http://localhost:3000
npm run lint         # ESLint
npm run typecheck    # TypeScript
```

Set `NEXT_PUBLIC_SITE_URL` before building for production (see **Configuration**). Without it, canonical URLs, the sitemap and social previews point to `localhost`, and the build prints a warning.

## Configuration

Every per-deployment setting is an environment variable. Copy `.env.example` to `.env.local` for local builds, or add the variables in your host's dashboard. Values are read **at build time**, so redeploy after you change one.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Required.** Your domain, e.g. `https://www.glorifiedpanda.com` (no trailing slash) |
| `NEXT_PUBLIC_SKYFORGE_DOWNLOAD_URL` | Direct `https://` link to the published Windows build. Empty = "Coming Soon" |
| `NEXT_PUBLIC_SKYFORGE_VERSION` / `_DOWNLOAD_SIZE` / `_RELEASE_DATE` | Release details shown in the download section |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact address (hidden when empty) |
| `NEXT_PUBLIC_SOCIAL_X`, `_YOUTUBE`, `_DISCORD`, `_INSTAGRAM`, `_TIKTOK`, `_ITCH`, `_STEAM` | Social profile URLs. Only the ones you set are shown, and they are added to the Organization `sameAs` data |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag verification code |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID (`G-…`). Analytics stays off when this is empty |

### Where to set the Skyforge download link

1. Publish the Windows build somewhere that gives a permanent HTTPS link, for example a **GitHub Release** asset, itch.io or your own storage such as Cloudflare R2.
2. Set `NEXT_PUBLIC_SKYFORGE_DOWNLOAD_URL` to that link. Also set `NEXT_PUBLIC_SKYFORGE_VERSION`, `NEXT_PUBLIC_SKYFORGE_DOWNLOAD_SIZE` and `NEXT_PUBLIC_SKYFORGE_RELEASE_DATE`.
3. Redeploy. Every download button turns live, Skyforge shows **Available now**, and the VideoGame structured data gains `downloadUrl` and `softwareVersion`.

Until a link is set, the site shows a clear **Coming Soon** state and no download link. The download logic is in `src/config/skyforge.ts`, where you can also add a SHA-256 checksum and release notes (`changelog`).

### Editing content

| What | File |
|---|---|
| Skyforge description, features, stats, system requirements, install steps, changelog, FAQ, screenshots | `src/config/skyforge.ts` |
| Studio vision and practices | `src/config/studio.ts` |
| Site name, description, navigation | `src/config/site.ts` |
| Colours, fonts, animations | `src/app/globals.css` |

**Screenshots:** put images in `public/images/skyforge/screenshots/` and list them in `skyforge.screenshots` with a descriptive `alt`. The screenshot gallery appears on the Skyforge page automatically.

**System requirements:** only measured values are filled in. The recommended spec is the hardware the game is tested on. Fill in the minimum spec and storage size once the release build is final.

### Images

The original artwork is in `assets/source/`: the Glorified Panda logo, the Skyforge logo and the Skyforge key art. `npm run images` regenerates every web image from these files, including transparent logos, responsive WebP files, Open Graph share images and the transparent PNG browser-tab icon. The generated files are committed, so you only need to run it after changing the artwork.

## Deploy

The site is fully static, so any static host works. On every host, add `NEXT_PUBLIC_SITE_URL` and any other variables from `.env.example`.

**Vercel (recommended):** import the GitHub repository at vercel.com and keep the detected Next.js settings. Vercel builds and serves `out/` automatically.

**Netlify:** set the build command to `npm run build` and the publish directory to `out`.

**Cloudflare Pages:** framework preset *None*, build command `npm run build`, output directory `out`.

### Connect your domain

1. In your host's dashboard, add the domain (for example `glorifiedpanda.com` and `www.glorifiedpanda.com`).
2. At your domain registrar, create the DNS records the host shows. This is usually an `A` record for the root domain and a `CNAME` for `www`.
3. Choose one main version (with or without `www`) and redirect the other to it in the host's domain settings.
4. Set `NEXT_PUBLIC_SITE_URL` to exactly that main version and redeploy. HTTPS certificates are issued automatically by Vercel, Netlify and Cloudflare.

## Google Search Console & indexing

1. Open [Google Search Console](https://search.google.com/search-console) and **Add property**.
   - **Domain property (recommended):** add the TXT record Google gives you at your DNS provider.
   - **URL-prefix property:** choose *HTML tag*, copy only the `content="…"` value into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click **Verify**.
2. Go to **Sitemaps** and submit `sitemap.xml` (the full URL is `https://your-domain/sitemap.xml`).
3. Use **URL Inspection** on `/` and `/games/skyforge` and click **Request indexing**.
4. Check the structured data (Organization, WebSite, VideoGame, BreadcrumbList) with the [Rich Results Test](https://search.google.com/test/rich-results) or the [Schema Markup Validator](https://validator.schema.org/).

Indexing usually takes days to weeks. SEO cannot guarantee rankings. The site is built to be easy to crawl and to make clear that **Skyforge is a game by Glorified Panda**, which helps tell it apart from other products named Skyforge. Links from your own channels to `/games/skyforge` help as well: social profiles, the in-game credits, YouTube descriptions, press coverage and store pages.

**Analytics:** set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to turn on Google Analytics 4. In regions that require consent (the EU and UK), add a cookie-consent banner before enabling it. The Privacy Policy updates itself to mention analytics when it is on.

## SEO status

| Item | Status |
|---|---|
| Unique titles and descriptions, one H1 per page, logical H2/H3 | Done: automated audit passes |
| Alt text, Open Graph, X cards, canonical URLs | Done |
| JSON-LD: Organization, WebSite, VideoGame (with screenshots), AboutPage, CollectionPage, BreadcrumbList | Done |
| `sitemap.xml` and `robots.txt` | Done: `https://YOUR-DOMAIN/sitemap.xml` and `https://YOUR-DOMAIN/robots.txt` |
| Favicon (transparent PNG), web manifest, site name in WebSite schema | Done |
| Brand relationship | "Glorified Panda — Independent Game Studio" (`/studio`) and "Skyforge — an airline management and global aviation simulator by Glorified Panda" (`/games/skyforge`) |
| Lighthouse (local) | SEO 100 · Accessibility 100 · Best Practices 96–100 · desktop LCP ≈ 1 s, CLS 0 |
| Google Search Console | **Not set up yet.** It needs the site deployed on your domain and your Google account. Follow the steps below |

## SEO features

- A dedicated Skyforge page with the title *Skyforge – Official PC Game | Glorified Panda* and the requested meta description
- Canonical URLs, Open Graph and X (Twitter) card tags, and custom 1200×630 share images
- JSON-LD structured data: Organization, WebSite, VideoGame and BreadcrumbList, built only from true facts (no fake ratings or offers)
- `sitemap.xml` (with image entries), `robots.txt` and a web manifest
- Semantic HTML: one `<h1>` per page, a logical heading order, descriptive alt text, and a native `<details>` FAQ
- An FAQ answer that separates this Skyforge from other products with the same name

## Performance & accessibility

- Images are pre-optimised responsive WebP files and load lazily below the fold. Fonts are self-hosted through `next/font`.
- The particle and globe canvases cap the device pixel ratio, scale the particle count to screen size, and pause when off-screen or when the tab is hidden.
- `prefers-reduced-motion` turns off the intro, parallax, tilt, particles and reveal animations.
- Content is visible without JavaScript: scroll reveals only apply after the page's JavaScript runs.
- The intro plays once per browser session.
- There is a skip link, visible focus styles, an `Esc`-closable mobile menu and labelled controls.

## Project structure

```
assets/source/          Original brand artwork (inputs to npm run images)
public/                 Generated images and Open Graph share images
scripts/                prepare-images.mjs, fix-export-prefetch.mjs
src/app/                Pages, layout, page transition, sitemap, robots, manifest, icons
src/components/
  layout/               Navbar, Footer, IntroLoader, MouseGlow, RevealObserver, Analytics
  sections/             Hero, FeaturedSkyforge, GamesPortfolio, StudioSection, PageHero…
  skyforge/             DownloadSection, Faq
  effects/              ParticleField, NetworkGlobe, TiltCard, parallax helpers
  ui/                   Buttons, headings, logos, badges, breadcrumbs
  seo/                  JsonLd
src/config/             Site, Skyforge and studio content
src/lib/                SEO helpers (metadata, structured data), formatting
```

`scripts/fix-export-prefetch.mjs` runs after every build. On Windows, Next.js writes nested route prefetch files into folders instead of the flat file names the browser requests, which causes harmless 404s. The script copies them to the expected names. On Linux and macOS builds, such as Vercel, it does nothing.

The legal pages are a starting point that describes what this site actually does. Have them reviewed for your jurisdiction before launch.
