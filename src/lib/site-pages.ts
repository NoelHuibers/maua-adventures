import { climbs } from "#/content/kilimanjaro/climbs.ts";
import { preparationTopics } from "#/content/preparation.ts";
import { dayTrips, safaris, treks } from "#/content/tours.ts";
import { locales, localizeHref } from "#/paraglide/runtime.js";

/** The pages of the site by their path in the base locale, such as `/` or `/impressum`. */
export const sitePages: readonly string[] = [
  "/",
  "/kilimanjaro",
  ...climbs.map((climb) => `/kilimanjaro/${climb.slug}`),
  "/kilimanjaro/faq",
  "/kilimanjaro/packing-list",
  "/kilimanjaro/preparation",
  ...preparationTopics.map((topic) => `/kilimanjaro/preparation/${topic.slug}`),
  "/kilimanjaro/join-a-group",
  "/treks",
  ...treks.map((tour) => `/treks/${tour.slug}`),
  "/safaris",
  ...safaris.map((tour) => `/safaris/${tour.slug}`),
  "/day-trips",
  ...dayTrips.map((tour) => `/day-trips/${tour.slug}`),
  "/zanzibar",
  "/about",
  "/community",
  "/travel-documents",
  "/terms",
  "/contact",
  "/impressum",
  "/datenschutz",
];

/**
 * Every page in every language (`/`, `/de`, …, `/zh-Hant/impressum`). The build prerenders each
 * of them and Vercel serves the result as a static file.
 */
export function localizedSitePaths(): string[] {
  return sitePages.flatMap((page) => locales.map((locale) => localizeHref(page, { locale })));
}
