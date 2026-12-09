import { altitudeProfile } from "#/content/kilimanjaro/climbs.ts";
import { campName } from "#/content/kilimanjaro/place-names.ts";
import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import type { PageMeta, TourText } from "#/content/text.ts";
import type { Tour } from "#/content/tours.ts";
import { itemList, type JsonLd, type Linked, touristTrip } from "#/lib/structured-data.ts";
import type { Locale } from "#/paraglide/runtime.js";

function knownPrices(tiers: readonly { readonly usd: number | null }[]): number[] {
  return tiers.flatMap((tier) => (tier.usd === null ? [] : [tier.usd]));
}

/** The places a climb passes in walking order, each once in a row (a camp ends one day and starts the next). */
export function climbPlaces(climb: ClimbVariant, locale: string): string[] {
  return altitudeProfile(climb)
    .map((point) => campName(locale, point.id))
    .filter((name, index, names) => names[index - 1] !== name);
}

/** A Kilimanjaro climb as a TouristTrip: the places it passes and its price range. */
export function climbGraph(climb: ClimbVariant, name: string) {
  return (meta: PageMeta, locale: Locale): readonly JsonLd[] => [
    touristTrip(
      {
        path: `/kilimanjaro/${climb.slug}`,
        name,
        description: meta.description,
        prices: knownPrices(climb.prices),
        itinerary: climbPlaces(climb, locale),
      },
      locale,
    ),
  ];
}

/** A trek, safari or day trip as a TouristTrip: its day titles and its price range. */
export function tourGraph(path: string, tour: Tour, text: TourText) {
  return (meta: PageMeta, locale: Locale): readonly JsonLd[] => [
    touristTrip(
      {
        path,
        name: text.title,
        description: meta.description,
        prices: (tour.prices ?? []).flatMap((row) => knownPrices(row.tiers)),
        itinerary: Object.values(text.days ?? {}).map((day) => day.title),
      },
      locale,
    ),
  ];
}

/** An overview page as the list of the pages it links to. */
export function listGraph(items: readonly Linked[]) {
  return (_meta: PageMeta, locale: Locale): readonly JsonLd[] => [itemList(items, locale)];
}
