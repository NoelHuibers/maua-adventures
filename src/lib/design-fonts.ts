import anybody from "@fontsource-variable/anybody/files/anybody-latin-standard-normal.woff2?url";
import commissioner from "@fontsource-variable/commissioner/files/commissioner-latin-wght-normal.woff2?url";
import geologica from "@fontsource-variable/geologica/files/geologica-latin-wght-normal.woff2?url";
import onest from "@fontsource-variable/onest/files/onest-latin-wght-normal.woff2?url";
import unbounded from "@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2?url";
import type { Design } from "./design.ts";

/**
 * The Latin font files each direction shows above the fold, preloaded by the head script for
 * the direction on screen only. They are the same files the @font-face rules in styles.css
 * name, so the preload is what the page uses. Other subsets load by unicode-range.
 */
export const designFonts: Readonly<Record<Design, readonly string[]>> = {
  a: [unbounded, onest],
  b: [geologica],
  c: [anybody, commissioner],
};
