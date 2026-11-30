/**
 * Everything the website says about Skyforge lives here.
 *
 * Content is taken from the game project itself (README, project.godot and git history of
 * the Skyforge Godot project), not invented. Update it when the game changes.
 *
 * ── RELEASE / DOWNLOAD ───────────────────────────────────────────────────────────────
 * Set NEXT_PUBLIC_SKYFORGE_DOWNLOAD_URL (hosting dashboard or .env.local) to the real
 * HTTPS link of the published Windows build. Until it is set, every download button on
 * the site shows a clear "Coming Soon" state instead of a link.
 * You can also edit the `release` defaults below instead of using environment variables.
 *
 * ── LAUNCHER (default) ───────────────────────────────────────────────────────────────
 * Without NEXT_PUBLIC_SKYFORGE_DOWNLOAD_URL, every download button points at the Skyforge
 * Launcher of the newest GitHub release of the public releases repository (GitHub's permanent
 * "latest" link), so a new game version never needs a website change. The launcher installs
 * and updates the game. The latest version and its notes are read live from the GitHub API
 * (components/skyforge/LatestRelease.tsx). NEXT_PUBLIC_SKYFORGE_RELEASES_REPO overrides the
 * repository ("owner/name").
 */

const env = (value: string | undefined): string | null => {
  const v = value?.trim();
  return v ? v : null;
};

/** The public GitHub repository holding Skyforge releases (launcher, game, manifest). */
export const releasesRepo = env(process.env.NEXT_PUBLIC_SKYFORGE_RELEASES_REPO) ?? "F4KEE/skyforge-releases";
/** Always the launcher of the newest release. */
export const launcherUrl = `https://github.com/${releasesRepo}/releases/latest/download/SkyforgeLauncher.zip`;

const downloadUrl = env(process.env.NEXT_PUBLIC_SKYFORGE_DOWNLOAD_URL) ?? launcherUrl;

export const release = {
  /** Direct link to the installer/archive. Must be https:// to be treated as published. */
  downloadUrl: downloadUrl && /^https:\/\//i.test(downloadUrl) ? downloadUrl : null,
  /** Version of the published build, e.g. "1.0.0". null = not announced. */
  version: env(process.env.NEXT_PUBLIC_SKYFORGE_VERSION) ?? null,
  /** Human readable download size, e.g. "420 MB". null = not announced. */
  downloadSize: env(process.env.NEXT_PUBLIC_SKYFORGE_DOWNLOAD_SIZE) ?? "Launcher under 1 MB · game about 110 MB",
  /** ISO date (YYYY-MM-DD) of the public release. null = not announced. */
  releaseDate: env(process.env.NEXT_PUBLIC_SKYFORGE_RELEASE_DATE) ?? null,
  /** Optional SHA-256 checksum of the download, shown so players can verify the file. */
  sha256: null as string | null,
};

export const isSkyforgeAvailable = release.downloadUrl !== null;

export const skyforge = {
  name: "Skyforge",
  slug: "skyforge",
  path: "/games/skyforge",
  developer: "Glorified Panda",
  publisher: "Glorified Panda",
  platform: "Windows PC",
  genre: "Airline management simulation",
  categories: ["Simulation", "Management", "Tycoon", "Strategy"],
  playMode: "Single-player",
  engine: "Godot Engine 4",
  seo: {
    title: "Skyforge – Official PC Game | Glorified Panda",
    description:
      "Discover Skyforge, an independent PC game developed and published by Glorified Panda. Explore the game and download it for Windows.",
    ogImage: "/og/skyforge.jpg",
  },
  tagline: "Forge an airline. Rule the skies.",
  /** How Skyforge is introduced everywhere, tying the game to the studio. */
  descriptor: "An airline management and global aviation simulator by Glorified Panda",
  shortDescription:
    "A realistic 3D airline management and global aviation simulator for Windows PC. Found your airline, open routes between thousands of real airports and grow from a domestic startup into a global aviation empire.",
  longDescription: [
    "Skyforge is a realistic 3D airline management and global aviation simulator for Windows PC, developed and published by Glorified Panda. You found your own airline, choose a home base, buy and lease real aircraft types, open routes, set fares and schedules, and watch every flight take off, cross a living 3D globe and land on time — or not.",
    "Behind the globe runs a deep simulation: passengers choose between airlines by fare, frequency and reputation; crews have duty limits; aircraft age and need maintenance checks; delays ripple through tight schedules. Rival airlines play by exactly the same rules, so every route you open is a real fight for market share.",
    "Start as a small domestic carrier and climb 25 levels to become a global aviation empire, with hubs, connecting flights, cargo, alliances, codeshares, loyalty programmes, your own terminals, the stock market and subsidiary airlines.",
  ],
  /** The Skyforge game logo (app icon): a glowing globe circled by an airliner. */
  logo: {
    alt: "Skyforge logo: a glowing blue globe circled by an airliner",
    png: "/images/skyforge/skyforge-logo.png",
    webp128: "/images/skyforge/skyforge-logo-128.webp",
    webp256: "/images/skyforge/skyforge-logo-256.webp",
    webp512: "/images/skyforge/skyforge-logo-512.webp",
  },
  keyArt: {
    alt: "Skyforge key art: the Skyforge title over a glowing 3D Earth with flight routes, and an airliner climbing through the clouds",
    width: 1376,
    height: 768,
    sources: [
      { src: "/images/skyforge/skyforge-key-art-640.webp", width: 640 },
      { src: "/images/skyforge/skyforge-key-art-1024.webp", width: 1024 },
      { src: "/images/skyforge/skyforge-key-art-1376.webp", width: 1376 },
    ],
    fallback: "/images/skyforge/skyforge-key-art.jpg",
  },
  stats: [
    { value: "3,200+", label: "Real airports" },
    { value: "1,000+", label: "Airports with real 3D layouts" },
    { value: "32", label: "Real aircraft types" },
    { value: "25", label: "Levels to a global empire" },
  ],
  /**
   * In-game screenshots. Sources live in assets/source/screenshots; run `npm run images` to
   * build the WebP files. Add new entries here to show them on the Skyforge page.
   */
  screenshots: [
    {
      id: "globe-night",
      title: "A living 3D globe",
      caption: "Your network over the Americas at night, with city lights, airports and competitor routes.",
      alt: "Skyforge gameplay: the 3D globe at night over North and South America, with glowing city lights, airports and airline routes",
      width: 1593,
      height: 889,
    },
    {
      id: "airport-3d",
      title: "Real airports in 3D",
      caption: "Zoom from the globe into JFK, built from real-world layout data with runways, taxiways and terminals.",
      alt: "Skyforge gameplay: a 3D night view of John F. Kennedy International Airport with lit runways, taxiways and terminals",
      width: 1594,
      height: 895,
    },
    {
      id: "aircraft-market",
      title: "Buy & lease aircraft",
      caption: "Compare real aircraft types, plan the cabin seat by seat and preview the aircraft in 3D.",
      alt: "Skyforge gameplay: the Fleet buy and lease screen showing an Embraer E190 in 3D with specifications and a cabin layout editor",
      width: 1905,
      height: 961,
    },
    {
      id: "progression",
      title: "25 levels of progression",
      caption: "The unlock tree spirals from Private Airline to Global Aviation Empire, with optional paths.",
      alt: "Skyforge gameplay: the progression tree with 25 levels spiralling out through six colour-coded stages",
      width: 1898,
      height: 961,
    },
    {
      id: "insights",
      title: "Insights & statistics",
      caption: "Track passengers, seats filled, punctuality, satisfaction and reputation day by day.",
      alt: "Skyforge gameplay: the Insights statistics panel with charts of passengers per day, seats filled, on-time departures, satisfaction and reputation",
      width: 1902,
      height: 954,
    },
  ] as Screenshot[],
} as const;

export type Screenshot = { id: string; title: string; caption: string; alt: string; width: number; height: number };

/** Responsive sources for a screenshot built by scripts/prepare-images.mjs. */
export const screenshotSrc = (id: string, width: 800 | 1600) => `/images/skyforge/screenshots/${id}-${width}.webp`;

export type Feature = { icon: FeatureIcon; title: string; body: string };
export type FeatureIcon =
  | "globe"
  | "plane"
  | "building"
  | "trophy"
  | "users"
  | "wrench"
  | "chart"
  | "sparkles"
  | "compass"
  | "music";

export const features: Feature[] = [
  {
    icon: "globe",
    title: "A living 3D globe",
    body: "Run your airline on a real Earth with day and night, clouds and city lights, plus Satellite, Political, Physical and Topographic map styles. Flights follow realistic curved paths between more than 3,200 real airports.",
  },
  {
    icon: "building",
    title: "Fly down into real airports",
    body: "Zoom from orbit straight into a 3D airport. More than 1,000 airports are built from real-world layouts, with taxiways, stands and jet bridges, and your aircraft taxi, take off and land on their real runways.",
  },
  {
    icon: "plane",
    title: "32 real aircraft types",
    body: "From regional turboprops to super-jumbos and freighters, each built from its real dimensions. Configure Economy, Business and First cabins, and paint every aircraft in your own livery — or upload your own airline logo.",
  },
  {
    icon: "trophy",
    title: "Rivals who play fair",
    body: "33 AI airlines modelled on real-world carriers from every continent fly from their real hubs, follow the same rules and compete for the same passengers on fare, frequency and reputation.",
  },
  {
    icon: "users",
    title: "Crews, delays and passengers",
    body: "Pilots with type ratings and duty limits, cabin crew and ground teams. Delays, cancellations and missed connections. Passengers rate every flight on value, comfort, punctuality and service.",
  },
  {
    icon: "wrench",
    title: "Maintenance that matters",
    body: "Aircraft age by the hour and the landing. Plan routine, A, C and major checks, repair or replace worn parts, and manage hangar capacity — or face technical faults and grounded fleets.",
  },
  {
    icon: "chart",
    title: "Run a real business",
    body: "Choose Budget or Full-service, set fares per class, design catering menus, build your brand, and read a full profit and loss statement — down to every aircraft's own profit and live dollars per second.",
  },
  {
    icon: "compass",
    title: "From startup to empire",
    body: "Climb 25 levels through six stages: hubs, connecting flights, cargo, alliances and codeshares, loyalty programmes, your own terminals, the stock market and subsidiary airlines.",
  },
];

/** Progression stages, from the game's own progression table. */
export const progressionStages = [
  { code: "A", name: "Domestic startup", levels: "Levels 1–4", body: "Domestic routes, regional turboprops and jets." },
  { code: "B", name: "Regional growth", levels: "Levels 5–7", body: "Longer ranges, narrow-body jets and bigger fleets." },
  { code: "C", name: "International airline", levels: "Levels 8–14", body: "Neighbouring countries, then every continent and wide-bodies." },
  { code: "D", name: "Domestic cargo", levels: "Levels 15–16", body: "Freighters and cargo routes at home." },
  { code: "E", name: "International cargo", levels: "Level 17", body: "Cargo abroad once your freight operation is proven." },
  { code: "F", name: "Global airline", levels: "Levels 18–25", body: "Unlimited range and the path to a global aviation empire." },
];

/** System requirements. Only measured values are filled in; the rest is shown as "To be confirmed". */
export const systemRequirements = {
  minimum: {
    os: "Windows 10 or 11 (64-bit)",
    processor: null as string | null,
    memory: null as string | null,
    graphics: "DirectX 12 compatible graphics card",
    storage: null as string | null,
  },
  recommended: {
    os: "Windows 10 or 11 (64-bit)",
    processor: "Intel Core i5-11260H or equivalent",
    memory: "16 GB RAM",
    graphics: "NVIDIA GeForce RTX 3050 (Laptop) or equivalent",
    storage: null as string | null,
  },
  note: "Recommended specification is the hardware Skyforge is tested on: a steady 60 fps at 1920 × 1080 with the default frame-rate cap and v-sync. Minimum requirements and storage size will be confirmed with the release build.",
};

export const installSteps = [
  {
    title: "Download the launcher",
    body: "Download the Skyforge Launcher from this page — the official source for Skyforge. It is a small download.",
  },
  {
    title: "Extract and run it",
    body: "Extract the archive to a folder of your choice and run SkyforgeLauncher.exe. Windows SmartScreen may show “Windows protected your PC” for new independent games: choose More info → Run anyway.",
  },
  {
    title: "Install the game",
    body: "Choose an install folder if you like, then press Install. The launcher downloads the latest version of Skyforge and checks it before installing.",
  },
  {
    title: "Play",
    body: "Press Play. Next time, open the launcher: it tells you when an update is available and installs it for you.",
  },
];

export const installNotes = [
  "Your saves and settings are kept in %APPDATA%\\Skyforge, separate from the game files, so updates, repairs and reinstalls never remove them.",
  "If an update ever causes a problem, the launcher can go back to the previous version.",
  "The game saves automatically every game day and when you close it.",
];

/**
 * Development log, taken from the game's version history.
 * When builds are published, add release notes here (newest first).
 */
export const changelog: Array<{ date: string; title: string; tag: "release" | "development"; items: string[] }> = [
  {
    date: "2026-11-30",
    title: "Skyforge takes shape",
    tag: "development",
    items: [
      "The game is named Skyforge, with a new startup introduction and loading screen.",
      "Interactive new-player tutorial and three difficulty modes.",
      "Progression: 25 levels, daily XP, unlock tree, cargo and the stock market.",
      "Hubs, alliances and codeshares, loyalty programmes, dedicated terminals and subsidiary airlines.",
      "33 competitor airlines from every continent and a Super large aircraft class.",
      "Original synthesised soundtrack and sound effects; full display settings.",
    ],
  },
  {
    date: "2026-11-29",
    title: "Running a real airline",
    tag: "development",
    items: [
      "Aircraft ageing, maintenance checks, components, technical faults and hangar capacity.",
      "Budget and Full-service business models, catering menus and rewards.",
      "Custom airline logos on the dashboard and on 3D tails.",
    ],
  },
  {
    date: "2026-11-27",
    title: "Passengers, crews and connections",
    tag: "development",
    items: [
      "Delays, punctuality, cancellations, passenger satisfaction and brand reputation.",
      "Connecting flights through hubs, pilots, crews and staff teams.",
      "Real layouts for 1,092 airports from OpenStreetMap data.",
    ],
  },
  {
    date: "2026-11-26",
    title: "Foundations",
    tag: "development",
    items: [
      "3D Earth globe with real airports, routes, fleets, schedules and live flight operations.",
      "AI competitor airlines, a shared passenger market and rankings.",
      "3D airports, generated aircraft, taxi, take-off and landing, liveries and cabin classes.",
    ],
  },
];

export const faqs = [
  {
    q: "Who makes Skyforge?",
    a: "Skyforge is developed and published by Glorified Panda, an independent game development studio.",
  },
  {
    q: "Is this Skyforge related to other games or products called Skyforge?",
    a: "No. Skyforge by Glorified Panda is a 3D airline management and global aviation simulator for Windows PC. It is not affiliated with any other game, product or company that uses the name Skyforge.",
  },
  {
    q: "What kind of game is Skyforge?",
    a: "Skyforge is a single-player airline management and global aviation simulator: you build and run your own airline on a 3D globe, competing with AI airlines for passengers and cargo.",
  },
  {
    q: "Is Skyforge a flight simulator?",
    a: "No. Skyforge is an airline simulator — a management game. You don't fly the aircraft yourself; you run the airline: fleet, routes, schedules, fares, crews, maintenance and finances, while every flight operates in real time on the globe.",
  },
  {
    q: "Which platforms is Skyforge available on?",
    a: "Skyforge is made for Windows PC (Windows 10 and 11, 64-bit).",
  },
  {
    q: "Where can I download Skyforge?",
    a: "Only from this official page. Builds published by Glorified Panda are linked in the Download section above.",
  },
];
