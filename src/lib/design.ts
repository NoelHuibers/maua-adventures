import { useRouterState } from "@tanstack/react-router";
import { deLocalizeHref, locales, localizeHref } from "#/paraglide/runtime.js";

/**
 * The three design directions (docs/design/direction-*.md). Each is a whole copy of the site
 * under its own path, after the language: `/kanga/…`, `/de/survey/…`, `/ja/summit-night/…`.
 * `data-design` on `<html>` picks its colour and font tokens, its component looks and its home.
 */
export const designs = ["a", "b", "c"] as const;

/** `a` Kanga, `b` Survey sheet, `c` Summit night. */
export type Design = (typeof designs)[number];

/** The direction of the pages without a design prefix, such as `/` and `/de/kilimanjaro`. */
export const DEFAULT_DESIGN: Design = "a";

/**
 * The design sites. Set to false for launch: the prefixes then stop meaning anything, the
 * build no longer writes the prefixed pages and the menu drops its Design section.
 */
export const DESIGN_SITES = true;

/**
 * The path segment of each direction. The prefixed pages are previews: every one is `noindex`,
 * its canonical and hreflang point at the unprefixed page, and the sitemap lists none of them.
 */
const designSlugs = {
  a: "kanga",
  b: "survey",
  c: "summit-night",
} as const satisfies Readonly<Record<Design, string>>;

/** A regular expression source that matches every design-prefixed path, for Vercel's routes. */
export const designPathPattern = `^/(?:(?:${locales.join("|")})/)?(?:${designs.map((design) => designSlugs[design]).join("|")})(?:/.*)?$`;

const anyOrigin = "https://maua.invalid";
const trailingSlashes = /\/+$/u;

/** A path without its language prefix, split into its design prefix and the page's own path. */
export function splitDesign(path: string): {
  readonly prefix: Design | undefined;
  readonly path: string;
} {
  if (!DESIGN_SITES) {
    return { prefix: undefined, path };
  }
  const [, first = "", ...rest] = path.split("/");
  const prefix = designs.find((design) => designSlugs[design] === first);
  if (prefix === undefined) {
    return { prefix, path };
  }
  const own = rest.join("/").replace(trailingSlashes, "");
  return { prefix, path: `/${own}` };
}

/** A page's path (`/kilimanjaro`) under a design prefix (`/kanga/kilimanjaro`), or as it is. */
export function withDesign(path: string, prefix: Design | undefined): string {
  if (prefix === undefined || !DESIGN_SITES) {
    return path;
  }
  const slug = `/${designSlugs[prefix]}`;
  return path === "/" || path.startsWith("/?") || path.startsWith("/#")
    ? `${slug}${path.slice(1)}`
    : `${slug}${path}`;
}

/** The design prefix of a public URL path such as `/de/survey/treks`. */
export function designPrefixOf(publicHref: string): Design | undefined {
  const { pathname } = new URL(publicHref, anyOrigin);
  return splitDesign(new URL(deLocalizeHref(pathname), anyOrigin).pathname).prefix;
}

/** The public link to a page in the current (or a given) language, under a design prefix. */
export function designHref(
  path: string,
  prefix: Design | undefined,
  options?: Parameters<typeof localizeHref>[1],
): string {
  return localizeHref(withDesign(path, prefix), options);
}

/** The direction a page is in, and the prefix its URL has (none for the default pages). */
export type DesignState = { readonly design: Design; readonly prefix: Design | undefined };

/** The direction of a public URL path. */
export function designStateOf(publicHref: string): DesignState {
  const prefix = designPrefixOf(publicHref);
  return { design: prefix ?? DEFAULT_DESIGN, prefix };
}

/** The current page's direction, from the address the visitor sees. */
export function useDesign(): DesignState {
  const prefix = useRouterState({ select: (state) => designPrefixOf(state.location.publicHref) });
  return { design: prefix ?? DEFAULT_DESIGN, prefix };
}
