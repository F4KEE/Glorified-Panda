/**
 * Builds every web-ready image from the original brand artwork in assets/source.
 *
 *   npm run images
 *
 * - The Glorified Panda logo is used as-is: only its plain black background is made
 *   transparent (flood-filled from the edges), so it sits on any dark surface.
 * - The Skyforge key art and in-game screenshots are resized into responsive WebP sizes.
 * - The Skyforge logo (app icon) gets its black surround removed and is resized.
 * - Open Graph share images, the transparent PNG tab icon and the Organization logo are generated.
 *
 * Outputs are committed, so this only needs to run again when the source art changes.
 */
import sharp from "sharp";
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (f) => path.join(root, "assets", "source", f);
const out = (f) => path.join(root, f);

const LOGO = src("glorified-panda-logo.png");
const KEY_ART = src("skyforge-key-art.png");
const SKYFORGE_LOGO = src("skyforge-logo.png");
const BG = { r: 7, g: 7, b: 9 }; // site background #070709

async function ensure(dir) {
  await mkdir(out(dir), { recursive: true });
}

/** Removes the logo's black background. Panda ears/eyes (~rgb 23) stay opaque. */
async function transparentLogo() {
  const { data, info } = await sharp(LOGO).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const lum = (i) => (data[i * 3] * 0.2126 + data[i * 3 + 1] * 0.7152 + data[i * 3 + 2] * 0.0722);
  const bg = new Uint8Array(w * h);

  // Flood fill the background from the image border through near-black pixels.
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || lum(i) > 14) continue;
    bg[i] = 1;
    const x = i % w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (i >= w) stack.push(i - w);
    if (i < w * (h - 1)) stack.push(i + w);
  }

  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const l = lum(i);
    let r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2], a = 255;
    // Holes inside the pixel letters (pure black, enclosed by white) are background too.
    if (bg[i] || l < 6) a = 0;
    else {
      // Anti-aliased white edges touching the background: keep them white, fade by luminance.
      const x = i % w;
      const nearBg = (x > 0 && bg[i - 1]) || (x < w - 1 && bg[i + 1]) || (i >= w && bg[i - w]) || (i < w * (h - 1) && bg[i + w]);
      if (nearBg && l > 30) {
        a = Math.min(255, Math.round((l / 248) * 255));
        r = 251; g = 246; b = 243;
      }
    }
    rgba.set([r, g, b, a], i * 4);
  }
  return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

/** Removes the plain black surround of the Skyforge app-icon logo, softening its outer edge. */
async function transparentIcon(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const maxc = (i) => Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
  const bg = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || maxc(i) > 14) continue;
    bg[i] = 1;
    const x = i % w;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (i >= w) stack.push(i - w);
    if (i < w * (h - 1)) stack.push(i + w);
  }
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    let r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2], a = 255;
    if (bg[i]) a = 0;
    else {
      const x = i % w;
      const edge = (x > 0 && bg[i - 1]) || (x < w - 1 && bg[i + 1]) || (i >= w && bg[i - w]) || (i < w * (h - 1) && bg[i + w]);
      if (edge) {
        // Anti-aliased rim pixel blended with black: recover its colour and fade it.
        a = Math.min(255, Math.round(maxc(i) * 1.6));
        const k = a ? 255 / a : 0;
        r = Math.min(255, Math.round(r * k)); g = Math.min(255, Math.round(g * k)); b = Math.min(255, Math.round(b * k));
      }
    }
    rgba.set([r, g, b, a], i * 4);
  }
  return sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

async function main() {
  await Promise.all(["public/images/brand", "public/images/skyforge", "public/og", "src/app"].map(ensure));

  // ---- Glorified Panda logo -------------------------------------------------
  const clear = await transparentLogo();
  // Full logo (panda + wordmark), trimmed to its artwork with a little breathing room.
  const full = sharp(clear).extract({ left: 187, top: 272, width: 884, height: 731 });
  await full.clone().resize({ width: 640 }).webp({ quality: 90, alphaQuality: 100 }).toFile(out("public/images/brand/glorified-panda-logo.webp"));
  await full.clone().resize({ width: 640 }).png({ compressionLevel: 9 }).toFile(out("public/images/brand/glorified-panda-logo.png"));

  // Panda head only (the mark), for the navbar, loader and favicons.
  const mark = sharp(clear).extract({ left: 300, top: 268, width: 654, height: 448 });
  await mark.clone().resize({ width: 320 }).webp({ quality: 92, alphaQuality: 100 }).toFile(out("public/images/brand/glorified-panda-mark.webp"));
  await mark.clone().resize({ width: 320 }).png({ compressionLevel: 9 }).toFile(out("public/images/brand/glorified-panda-mark.png"));

  // Square logo on black for structured data (Organization.logo) — the original artwork.
  await sharp(LOGO).resize(512, 512).png({ compressionLevel: 9 }).toFile(out("public/images/brand/glorified-panda-logo-square.png"));

  // Browser-tab icon: the panda mark as a transparent PNG (no background square).
  const markPng = await mark.clone().png().toBuffer();
  const square = async (size, pad, background) => {
    const inner = Math.round(size * (1 - pad * 2));
    const m = await sharp(markPng).resize({ width: inner, height: inner, fit: "inside" }).toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background } })
      .composite([{ input: m, gravity: "center" }])
      .png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 })
      .toBuffer();
  };
  const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
  await writeFile(out("src/app/icon.png"), await square(512, 0.02, transparent));
  // iOS home-screen icons cannot be transparent, so the Apple icon keeps the site background.
  await writeFile(out("src/app/apple-icon.png"), await square(180, 0.12, { ...BG, alpha: 1 }));

  // ---- Skyforge logo (app icon) ---------------------------------------------
  const skyLogo = await sharp(await transparentIcon(SKYFORGE_LOGO)).trim({ threshold: 0 }).png().toBuffer();
  for (const size of [128, 256, 512]) {
    await sharp(skyLogo).resize(size, size, { fit: "contain", background: transparent }).webp({ quality: 90, alphaQuality: 100 }).toFile(out(`public/images/skyforge/skyforge-logo-${size}.webp`));
  }
  await sharp(skyLogo).resize(512, 512, { fit: "contain", background: transparent }).png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 }).toFile(out("public/images/skyforge/skyforge-logo.png"));

  // ---- Skyforge key art -----------------------------------------------------
  for (const width of [640, 1024, 1376]) {
    await sharp(KEY_ART).resize({ width }).webp({ quality: 82 }).toFile(out(`public/images/skyforge/skyforge-key-art-${width}.webp`));
  }
  await sharp(KEY_ART).resize({ width: 1376 }).jpeg({ quality: 84, mozjpeg: true }).toFile(out("public/images/skyforge/skyforge-key-art.jpg"));

  // ---- Skyforge screenshots ---------------------------------------------------
  // Sources in assets/source/screenshots are in-game captures. Real-world airline logos from
  // test saves are blurred in the sources before they are added here.
  await ensure("public/images/skyforge/screenshots");
  for (const file of (await readdir(src("screenshots"))).filter((f) => f.endsWith(".png"))) {
    const name = file.replace(/\.png$/, "");
    for (const width of [800, 1600]) {
      await sharp(src(`screenshots/${file}`))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(out(`public/images/skyforge/screenshots/${name}-${width}.webp`));
    }
  }

  // ---- Open Graph images (1200x630) ------------------------------------------
  const glow = (w, h) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs>
      <radialGradient id="p" cx="30%" cy="35%" r="60%"><stop offset="0" stop-color="#7c3aed" stop-opacity=".45"/><stop offset="1" stop-color="#070709" stop-opacity="0"/></radialGradient>
      <radialGradient id="b" cx="75%" cy="70%" r="55%"><stop offset="0" stop-color="#2563eb" stop-opacity=".35"/><stop offset="1" stop-color="#070709" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="#070709"/><rect width="100%" height="100%" fill="url(#p)"/><rect width="100%" height="100%" fill="url(#b)"/>
  </svg>`);

  const logoForOg = await full.clone().resize({ height: 420 }).png().toBuffer();
  await sharp(glow(1200, 630))
    .composite([{ input: logoForOg, gravity: "center" }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(out("public/og/glorified-panda.jpg"));

  const markSmall = await mark.clone().resize({ height: 54 }).png().toBuffer();
  const markMeta = await sharp(markSmall).metadata();
  const badge = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#070709" stop-opacity="0"/><stop offset="1" stop-color="#070709" stop-opacity=".92"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#f)"/>
    <text x="${48 + markMeta.width + 18}" y="590" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="5" fill="#ffffff">A GLORIFIED PANDA GAME</text>
    <text x="1152" y="590" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="3" fill="#a5b4fc">WINDOWS PC</text>
  </svg>`);
  await sharp(KEY_ART)
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .composite([
      { input: badge, top: 0, left: 0 },
      { input: markSmall, top: 552, left: 48 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out("public/og/skyforge.jpg"));

  console.log("Images prepared.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
