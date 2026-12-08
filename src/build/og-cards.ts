import { climbs } from "#/content/kilimanjaro/climbs.ts";
import { climbRoutes } from "#/content/kilimanjaro/variants.ts";
import { preparationTopics } from "#/content/preparation.ts";
import type { SeoText } from "#/content/text.ts";
import { dayTrips, safaris, type Tour, treks } from "#/content/tours.ts";
import type { MediaName } from "#/content/types.ts";

/** What the social image of a page shows: a photo, a title and a line under it. */
export type OgCard = {
  readonly path: string;
  readonly title: string;
  readonly detail?: string;
  readonly image: MediaName;
};

/** The photo of each page that has none of its own in the content. */
const pagePhotos: Readonly<Record<string, MediaName>> = {
  "/": "summit-group",
  "/kilimanjaro": "trail-rainforest",
  "/kilimanjaro/faq": "climbers-with-guide",
  "/kilimanjaro/packing-list": "packing-gear",
  "/kilimanjaro/preparation": "climber-rock-cloud",
  "/kilimanjaro/join-a-group": "group-at-gate",
  "/treks": "meru-summit-group",
  "/safaris": "elephants-acacia",
  "/day-trips": "materuni-waterfall",
  "/zanzibar": "zanzibar-beach",
  "/about": "guide-omary",
  "/community": "camp-sign-group",
  "/travel-documents": "gate-registration",
  "/terms": "safari-vehicle-guests",
  "/contact": "lake-picnic",
  "/impressum": "summit-group",
  "/datenschutz": "summit-group",
};

const tourSections: readonly (readonly [string, readonly Tour[]])[] = [
  ["treks", treks],
  ["safaris", safaris],
  ["day-trips", dayTrips],
];

const daysInTitle = /^(?<name>.+), (?<days>\d+) days$/u;
const siteNameInTitle = / \| Maua Adventures$/u;

function tourCard(section: string, tour: Tour, titles: Readonly<Record<string, string>>): OgCard {
  const path = `/${section}/${tour.slug}`;
  const title = titles[path] ?? tour.slug;
  const match = daysInTitle.exec(title);
  const name = match?.groups?.["name"] ?? title;
  const days = match?.groups?.["days"];
  if (days !== undefined) {
    return { path, title: name, detail: `${days} days`, image: tour.image };
  }
  if (tour.kind === "day-trip") {
    return { path, title: name, detail: "Day trip from Moshi", image: tour.image };
  }
  return { path, title: name, image: tour.image };
}

/**
 * The social image of every page. The text on the images is English (route and park names
 * read the same in every language); the `og:image:alt` of each page is in the page's language.
 * `tourTitles` are the English titles of the treks, safaris and day trips by path.
 */
export function ogCards(
  pages: readonly string[],
  seo: SeoText,
  tourTitles: Readonly<Record<string, string>>,
): OgCard[] {
  const trips = new Map<string, OgCard>([
    ...climbs.map((climb): [string, OgCard] => [
      `/kilimanjaro/${climb.slug}`,
      {
        path: `/kilimanjaro/${climb.slug}`,
        title: climbRoutes[climb.route].name,
        detail: `${climb.days} days on Kilimanjaro`,
        image: climb.image,
      },
    ]),
    ...preparationTopics.map((topic): [string, OgCard] => {
      const path = `/kilimanjaro/preparation/${topic.slug}`;
      return [path, { path, title: seo[path]?.title ?? topic.slug, image: topic.image }];
    }),
    ...tourSections.flatMap(([section, tours]) =>
      tours.map((tour): [string, OgCard] => {
        const card = tourCard(section, tour, tourTitles);
        return [card.path, card];
      }),
    ),
  ]);
  return pages.map((path) => {
    const card = trips.get(path);
    if (card !== undefined) {
      return card;
    }
    const title = (seo[path]?.title ?? path).replace(siteNameInTitle, "");
    return { path, title, detail: "Moshi, Tanzania", image: pagePhotos[path] ?? "summit-group" };
  });
}
