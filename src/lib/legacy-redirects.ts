import { climbs } from "#/content/kilimanjaro/climbs.ts";
import { preparationTopics } from "#/content/preparation.ts";
import { dayTrips, safaris, type Tour, treks } from "#/content/tours.ts";

/**
 * Pages of the old mauaadventures.com (`/<name>.php`, also answered without the extension and,
 * for some, as stale `.html` copies) and the page that replaces each. Trips list their old
 * paths in the content data; the rest are here.
 */
const otherPages: Readonly<Record<string, string>> = {
  index: "/",
  "about-us": "/about",
  "contact-us": "/contact",
  // The old menu linked "contact us.php", with a space, on every page.
  "contact us": "/contact",
  education: "/community",
  "terms-conditions": "/terms",
  "travelling-document": "/travel-documents",
  faqs: "/kilimanjaro/faq",
  "kilimanjaro-packing-list": "/kilimanjaro/packing-list",
  "mount-kilimanjaro-gear-list": "/kilimanjaro/packing-list",
  "mount-kilimanjaro-climbing-preperations": "/kilimanjaro/preparation",
  "mount-kilimanjaro": "/kilimanjaro",
  "mount-kilimanjaro-join-group": "/kilimanjaro/join-a-group",
  "mount-meru-routes": "/treks",
  "oldonyo-lengai": "/treks",
  "wildlife-safari-routes": "/safaris",
  "4-types-of-wildlife-safaris-we-organize": "/safaris",
  // Hotel pages the old site never linked to.
  "budget-hotels": "/safaris",
  "mid-range-hotels": "/safaris",
  "luxury-hotels": "/safaris",
  "day-trips": "/day-trips",
  "zanzibar-beach-holidays": "/zanzibar",
  "bkite-zanzibar": "/zanzibar",
  "deluxe-zanzibar-beach-apartments": "/zanzibar",
};

function tourPages(section: string, tours: readonly Tour[]): [string, string][] {
  return tours.flatMap((tour) =>
    tour.legacy.map((path): [string, string] => [path.slice(1), `/${section}/${tour.slug}`]),
  );
}

/** Every old page name (without `/` and extension) and its new path. */
export const legacyPages: ReadonlyMap<string, string> = new Map([
  ...Object.entries(otherPages),
  ...climbs.flatMap((climb) =>
    climb.legacy.map((path): [string, string] => [path.slice(1), `/kilimanjaro/${climb.slug}`]),
  ),
  ...preparationTopics.flatMap((topic) =>
    topic.legacy.map((path): [string, string] => [
      path.slice(1),
      `/kilimanjaro/preparation/${topic.slug}`,
    ]),
  ),
  ...tourPages("treks", treks),
  ...tourPages("safaris", safaris),
  ...tourPages("day-trips", dayTrips),
]);

/**
 * The old join-a-group date pages, such as `/16-december-2026-route-machame.php`. They come and
 * go with the dates, so a pattern matches them all.
 */
export const joinDatePage =
  "^/\\d{1,2}-[a-z]+-\\d{4}-route-[a-z-]+(?:\\.php|\\.html|\\.ph\\.html)?$";

const withExtension = /^\/(?<name>[^/]+?)(?<ext>\.php|\.html)?$/u;

function decoded(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

/**
 * Where an old URL now lives, or undefined when the path is not an old page. A name without
 * extension that is also a page of the new site (like `/day-trips`) is that page, not a redirect.
 */
export function legacyTarget(pathname: string, newPages: readonly string[]): string | undefined {
  const path = decoded(pathname).toLowerCase().replaceAll(" ", " ");
  if (new RegExp(joinDatePage, "u").test(path)) {
    return "/kilimanjaro/join-a-group";
  }
  const match = withExtension.exec(path);
  const name = match?.groups?.["name"];
  if (name === undefined) {
    return undefined;
  }
  const target = legacyPages.get(name);
  if (target === undefined || (match?.groups?.["ext"] === undefined && newPages.includes(path))) {
    return undefined;
  }
  return target;
}
