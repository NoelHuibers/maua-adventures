import { locales } from "#/paraglide/runtime.js";

/**
 * The path prefixes under which the three design directions run as full sites (`/kanga/…`,
 * `/de/survey/…`). They are previews: every prefixed page is `noindex`, its canonical and
 * hreflang point at the unprefixed page, and the sitemap lists none of them.
 */
export const designPrefixes = ["kanga", "survey", "summit-night"] as const;

export type DesignPrefix = (typeof designPrefixes)[number];

function isDesignPrefix(segment: string | undefined): segment is DesignPrefix {
  return designPrefixes.some((prefix) => prefix === segment);
}

function isLocaleSegment(segment: string | undefined): boolean {
  return locales.some((locale) => locale === segment);
}

/**
 * The design prefix of a path, if it has one: first (`/kanga/de/safaris`) or right after the
 * language (`/de/kanga/safaris`).
 */
export function designOf(path: string): DesignPrefix | undefined {
  const [, first, second] = path.split("/");
  if (isDesignPrefix(first)) {
    return first;
  }
  return isLocaleSegment(first) && isDesignPrefix(second) ? second : undefined;
}

/** The path without its design prefix: `/de/kanga/safaris` → `/de/safaris`, `/kanga` → `/`. */
export function stripDesignPrefix(path: string): string {
  const design = designOf(path);
  if (design === undefined) {
    return path;
  }
  const segments = path.split("/").filter((segment, index) => !(index <= 2 && segment === design));
  return segments.join("/") || "/";
}

/** A regular expression source that matches every design-prefixed path, for Vercel's routes. */
export const designPathPattern = `^/(?:(?:${locales.join("|")})/)?(?:${designPrefixes.join("|")})(?:/.*)?$`;
