// Turns the originals in public/media/original/ into responsive AVIF and WebP files.
//
//   pnpm images
//
// Output: public/media/<name>-<width>.avif and .webp for every image in src/content/media.ts,
// at 480, 720, 960 and 1600 px wide (2400 for hero images), never wider than the original, and
// src/content/media-manifest.json with each image's widths and size. Originals not listed in
// media.ts are skipped. Existing outputs are reused, so delete a file to rebuild it.
import { access, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { media } from "#/content/media.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const originals = join(root, "public/media/original");
const out = join(root, "public/media");
// 720 fits a full-width photo on a phone at a device pixel ratio of about 1.75 (a 412 px wide
// Android phone), which would otherwise fetch the 960.
const baseWidths = [480, 720, 960, 1600];
const heroWidths = [...baseWidths, 2400];

type Entry = { width: number; height: number; widths: number[] };

/** Originals worked on at the same time; sharp already spreads each image over every core. */
const parallelImages = 2;

async function exists(path: string): Promise<boolean> {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

/** Runs `task` on every item, at most `limit` at a time, and returns the results in order. */
async function inPool<T, R>(
  items: readonly T[],
  limit: number,
  task: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = [];
  const queue = items.entries();
  const worker = async (): Promise<void> => {
    const step = queue.next();
    if (step.done === true) {
      return;
    }
    const [index, item] = step.value;
    results[index] = await task(item);
    await worker();
  };
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function encode(path: string, make: () => Promise<unknown>): Promise<void> {
  if (!(await exists(path))) {
    await make();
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
  await Promise.all(
    widths.flatMap((w) => {
      const avif = join(out, `${name}-${w}.avif`);
      const webp = join(out, `${name}-${w}.webp`);
      return [
        encode(avif, () =>
          image.clone().resize({ width: w }).avif({ quality: 42, effort: 4 }).toFile(avif),
        ),
        encode(webp, () =>
          image.clone().resize({ width: w }).webp({ quality: 66, effort: 5 }).toFile(webp),
        ),
      ];
    }),
  );
  return { width, height, widths };
}

const entries = Object.entries(media);
const built = await inPool(entries, parallelImages, ([name, item]) =>
  build(name, item.file, "hero" in item),
);
const manifest = Object.fromEntries(entries.map(([name], index) => [name, built[index]]));
await writeFile(
  join(root, "src/content/media-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
