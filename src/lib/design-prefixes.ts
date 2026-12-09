import { locales } from "#/paraglide/runtime.js";

/**
 * The path prefixes under which the three design directions run as full sites (`/kanga/…`,
 * `/de/survey/…`). They are previews: every prefixed page is `noindex`, its canonical and
 * hreflang point at the unprefixed page, and the sitemap lists none of them.
 */
export const designPrefixes = ["kanga", "survey", "summit-night"] as const;

export type DesignPrefix = (typeof designPrefixes)[number];

/** A regular expression source that matches every design-prefixed path, for Vercel's routes. */
export const designPathPattern = `^/(?:(?:${locales.join("|")})/)?(?:${designPrefixes.join("|")})(?:/.*)?$`;
