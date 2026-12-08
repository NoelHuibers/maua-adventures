import arabic from "@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wght-normal.woff2?url";
import arabicLatin from "@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-latin-wght-normal.woff2?url";
import devanagari from "@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2?url";
import devanagariLatin from "@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-latin-wght-normal.woff2?url";
import thaiLatin from "@fontsource-variable/noto-sans-thai/files/noto-sans-thai-latin-wght-normal.woff2?url";
import thai from "@fontsource-variable/noto-sans-thai/files/noto-sans-thai-thai-wght-normal.woff2?url";
import type { Locale } from "#/paraglide/runtime.js";
import { scriptFonts } from "./locales.ts";

/**
 * The built URL of each script font stylesheet, by name. Vite compiles each file on its own, so
 * a page links only the stylesheet of its own script and Latin pages download no CJK, Arabic,
 * Thai or Devanagari fonts.
 */
const stylesheets = import.meta.glob<string>("../styles/script-fonts/*.css", {
  query: "?url",
  import: "default",
  eager: true,
});

/** The stylesheet URL of the script font a language needs, if it needs one. */
export function scriptFontStylesheet(locale: Locale): string | undefined {
  const name = scriptFonts[locale];
  if (name === undefined) {
    return undefined;
  }
  return stylesheets[`../styles/script-fonts/${name}.css`];
}

/**
 * The font files a page in a script needs for its first text: the script's own letters, and the
 * font's Latin letters, which set the brand, digits and names in it. Without the Latin file in
 * the preloads it is found only while the page is laid out, and the text set in a fallback font
 * until then moves when it arrives. The Chinese, Japanese and Korean fonts come in about a
 * hundred slices by character, of which a page loads the ones it uses; there is no set of files
 * to fetch first.
 */
const firstFiles: Readonly<Record<string, readonly string[]>> = {
  arabic: [arabic, arabicLatin],
  devanagari: [devanagari, devanagariLatin],
  thai: [thai, thaiLatin],
};

/** The script font files a page in this language should fetch first, if it has any. */
export function scriptFontFiles(locale: Locale): readonly string[] {
  const name = scriptFonts[locale];
  return name === undefined ? [] : (firstFiles[name] ?? []);
}
