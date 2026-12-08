/**
 * The pages of the site by their path in the base locale. The build prerenders each of them
 * and Vercel serves the result as a static file.
 */
export const sitePages = ["/"] as const;

/** A page path in the base locale, such as `/` or `/impressum`. */
export type SitePage = (typeof sitePages)[number];
