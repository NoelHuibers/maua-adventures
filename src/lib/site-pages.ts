import { locales, localizeHref } from "#/paraglide/runtime.js";

/** The pages of the site by their path in the base locale. */
export const sitePages = ["/", "/impressum", "/datenschutz"] as const;

/** A page path in the base locale, such as `/` or `/impressum`. */
export type SitePage = (typeof sitePages)[number];

/**
 * Every page in every language (`/`, `/de`, …, `/zh-Hant/impressum`). The build prerenders each
 * of them and Vercel serves the result as a static file.
 */
export function localizedSitePaths(): string[] {
  return sitePages.flatMap((page) => locales.map((locale) => localizeHref(page, { locale })));
}
