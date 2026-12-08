// Turns the originals in public/media/original/ into responsive AVIF and WebP files.
//
//   pnpm images
//
// Output: public/media/<name>-<width>.avif and .webp for every image in src/content/media.ts,
// at 480, 960 and 1600 px wide (2400 for hero images), never wider than the original, and
// src/content/media-manifest.json with each image's widths, aspect ratio and a tiny blurred
// placeholder. Originals not listed in media.ts are skipped. Existing outputs are reused, so
// delete a file to rebuild it.
import { access, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { media } from "#/content/media.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const originals = join(root, "public/media/original");
const out = join(root, "public/media");
const baseWidths = [480, 960, 1600];
const heroWidths = [...baseWidths, 2400];

type Entry = { width: number; height: number; widths: number[]; placeholder: string };

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function build(name: string, file: string, hero: boolean): Promise<Entry> {
  const source = await readFile(join(originals, file));
  const image = sharp(source).rotate();
  const { width = 0, height = 0 } = await image.metadata();
  const wanted = hero ? heroWidths : baseWidths;
  const widths = wanted.filter((w) => w <= width);
  if (widths.length === 0 || widths.at(-1) !== Math.min(width, wanted.at(-1) ?? width)) {
    widths.push(Math.min(width, wanted.at(-1) ?? width));
  }
  // One width at a time: sharp already uses every core, and big originals need the memory.
  for (const w of widths) {
    const avif = join(out, `${name}-${w}.avif`);
    const webp = join(out, `${name}-${w}.webp`);
    // biome-ignore lint/performance/noAwaitInLoops: one image at a time on purpose
    if (!(await exists(avif))) {
      await image.clone().resize({ width: w }).avif({ quality: 42, effort: 4 }).toFile(avif);
    }
    if (!(await exists(webp))) {
      await image.clone().resize({ width: w }).webp({ quality: 66, effort: 5 }).toFile(webp);
    }
  }
  const tiny = await image.clone().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  return {
    width,
    height,
    widths,
    placeholder: `data:image/webp;base64,${tiny.toString("base64")}`,
  };
}

const manifest: Record<string, Entry> = {};
for (const [name, item] of Object.entries(media)) {
  // biome-ignore lint/performance/noAwaitInLoops: one image at a time on purpose
  manifest[name] = await build(name, item.file, "hero" in item);
}
await writeFile(
  join(root, "src/content/media-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
