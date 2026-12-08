import { siteOrigin } from "#/lib/site.ts";
import { type Locale, localizeHref } from "#/paraglide/runtime.js";

/** The absolute address of a page, given by its base-locale path, in a language. */
export function pageUrl(path: string, locale: Locale): string {
  return `${siteOrigin}${localizeHref(path, { locale })}`;
}

/** Where the build writes the social image of a page: `/og/home.jpg`, `/og/safaris.jpg`, … */
export function ogImagePath(path: string): string {
  return `/og/${path === "/" ? "home" : path.slice(1)}.jpg`;
}

/** The size of every social image, as Open Graph and X recommend for large cards. */
export const ogImageSize = { width: 1200, height: 630 } as const;
