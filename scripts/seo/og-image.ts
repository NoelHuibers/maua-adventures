// Draws the 1200×630 social image of a page at build time: the page's photo, darkened at the
// bottom, with the site name, a title and a detail line in Inter. Satori lays the text out and
// turns it into paths, so the build needs no system fonts; sharp puts both on the photo.
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement, ReactNode } from "react";
import satori from "satori";
import sharp from "sharp";
import subsetFont from "subset-font";
import type { OgCard } from "#/build/og-cards.ts";
import { ogImageSize } from "#/lib/page-urls.ts";

const { width, height } = ogImageSize;
const eyebrow = "Maua Adventures · Moshi, Tanzania";

type Font = { name: string; data: ArrayBuffer; weight: 400 | 700; style: "normal" };

/** Inter at a fixed weight, cut down to the characters the cards use, as TrueType for satori. */
async function interAt(root: string, weight: 400 | 700, text: string): Promise<Font> {
  const file = join(
    root,
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  );
  const subset = await subsetFont(await readFile(file), text, {
    targetFormat: "truetype",
    variationAxes: { wght: weight },
  });
  const data = new ArrayBuffer(subset.byteLength);
  new Uint8Array(data).set(subset);
  return { name: "Inter", data, weight, style: "normal" };
}

/** The fonts of a set of cards: regular for the small lines, bold for the titles. */
export async function cardFonts(root: string, cards: readonly OgCard[]): Promise<Font[]> {
  const text = [eyebrow, ...cards.flatMap((card) => [card.title, card.detail ?? ""])].join("");
  return [await interAt(root, 400, text), await interAt(root, 700, text)];
}

/** The widest resized WebP of a photo in public/media, the best source for a 1200 px image. */
export async function photoFile(root: string, name: string): Promise<string> {
  const media = join(root, "public/media");
  const widths = (await readdir(media))
    .map((file) => new RegExp(`^${name}-(\\d+)\\.webp$`, "u").exec(file)?.[1])
    .flatMap((size) => (size === undefined ? [] : [Number(size)]));
  if (widths.length === 0) {
    throw new Error(`No WebP of ${name} in public/media`);
  }
  return join(media, `${name}-${Math.max(...widths)}.webp`);
}

type Box = ReactElement<{ readonly tw: string; readonly children: ReactNode }>;

/** A satori element styled with its Tailwind subset (`tw`), which satori lays out itself. */
function box(tw: string, children: ReactNode): Box {
  return { type: "div", props: { tw, children }, key: null };
}

/** The text of a card: site name, title and detail, bottom left. */
function caption(card: OgCard): Box {
  return box("flex h-full w-full flex-col justify-end px-[72px] pb-[72px] text-white", [
    box("mb-4 text-[26px] opacity-90", eyebrow),
    box("max-w-[1000px] text-[72px] font-bold leading-[1.05]", card.title),
    card.detail === undefined ? null : box("mt-4 text-[36px] opacity-95", card.detail),
  ]);
}

/** Darkens the lower half of the photo, so the white text reads on any photo. */
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <linearGradient id="s" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.25" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.58" stop-color="#000" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#000" stop-opacity="0.85"/>
    </linearGradient>
    <rect width="100%" height="100%" fill="url(#s)"/>
  </svg>`,
);

/** The JPEG of one card, about 60–120 KB. */
export async function renderCard(root: string, card: OgCard, fonts: Font[]): Promise<Buffer> {
  const svg = await satori(caption(card), { width, height, fonts });
  return sharp(await photoFile(root, card.image))
    .resize(width, height, { fit: "cover", position: "attention" })
    .composite([{ input: shade }, { input: Buffer.from(svg) }])
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toBuffer();
}
