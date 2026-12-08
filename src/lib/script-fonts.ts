import arabic from "@fontsource-variable/noto-sans-arabic/files/noto-sans-arabic-arabic-wght-normal.woff2?url";
import devanagari from "@fontsource-variable/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-wght-normal.woff2?url";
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
 * The font file with a script's own letters, which a page in that script needs for its first
 * text. The Chinese, Japanese and Korean fonts come in about a hundred slices by character, of
 * which a page loads the ones it uses; there is no single file to fetch first.
 */
const primaryFiles: Readonly<Record<string, string>> = { arabic, devanagari, thai };

/** The script font file a page in this language should fetch first, if there is one. */
export function scriptFontFile(locale: Locale): string | undefined {
  const name = scriptFonts[locale];
  return name === undefined ? undefined : primaryFiles[name];
}
