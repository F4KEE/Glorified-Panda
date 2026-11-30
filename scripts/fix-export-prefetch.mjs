/**
 * Post-build fix for static exports built on Windows.
 *
 * The client router prefetches nested route segments from flat, dot-separated files such as
 *   /games/skyforge/__next.games.skyforge.__PAGE__.txt
 * but a Windows build writes them as nested folders:
 *   /games/skyforge/__next.games/skyforge/__PAGE__.txt
 * which makes those prefetches 404. This script copies each nested file to the flat name the
 * client asks for. On Linux/macOS builds there are no such folders and it does nothing.
 */
import { copyFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "out");

async function walk(dir, files = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else files.push(full);
  }
  return files;
}

async function main() {
  try {
    await stat(outDir);
  } catch {
    return;
  }
  let fixed = 0;
  for (const file of await walk(outDir)) {
    const parts = path.relative(outDir, file).split(path.sep);
    const i = parts.findIndex((p, idx) => idx < parts.length - 1 && p.startsWith("__next."));
    if (i === -1) continue;
    const flatName = parts.slice(i).join(".");
    const target = path.join(outDir, ...parts.slice(0, i), flatName);
    await copyFile(file, target);
    fixed++;
  }
  if (fixed) console.log(`fix-export-prefetch: wrote ${fixed} flat prefetch file(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
