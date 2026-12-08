import { camps } from "#/content/kilimanjaro/camps.ts";
import { climbs, priceFrom } from "#/content/kilimanjaro/climbs.ts";
import {
  type ClimbRouteId,
  type ClimbVariant,
  climbRoutes,
} from "#/content/kilimanjaro/variants.ts";
import { dayTrips, safaris, type Tour, tourPriceFrom, treks } from "#/content/tours.ts";
import type { MediaName } from "#/content/types.ts";
import type { BookingOption } from "#/features/booking/booking-types.ts";
import { whatsappUrl } from "#/features/booking/message.ts";
import { climbLabel } from "#/features/kilimanjaro/labels.ts";
import { type RouteFamily, routeFamilies } from "#/features/mountain/route-index.ts";
import { company } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";

/** A route as the home pages list it: its line on the mountain and its climbs. */
export type RouteSummary = {
  readonly family: RouteFamily;
  readonly id: ClimbRouteId;
  readonly climbs: readonly ClimbVariant[];
  /** The lowest listed price of any of its lengths. */
  readonly from: number | undefined;
  /** Where the walking starts. */
  readonly gate: string;
  /** The camp summit night starts from. */
  readonly summitBase: string;
  /** Kilometres walked on the longest length. */
  readonly walkedKm: number;
  readonly sleep: "tent" | "hut";
  /** The camps slept in on the longest length, in order, with their altitudes. */
  readonly nights: readonly { readonly name: string; readonly altM: number }[];
};

function isRoute(id: string): id is ClimbRouteId {
  return Object.hasOwn(climbRoutes, id);
}

function nightsOf(climb: ClimbVariant) {
  return climb.itinerary.flatMap((day) => {
    const camp = day.to === undefined || day.kind === "arrival" ? undefined : camps[day.to];
    return camp === undefined || camp.altM === null || day.kind === "departure"
      ? []
      : [{ name: camp.name, altM: camp.altM }];
  });
}

function summarise(family: RouteFamily): RouteSummary[] {
  const { id } = family;
  if (!isRoute(id)) {
    return [];
  }
  const own = climbs.filter((climb) => climb.route === id).toSorted((a, b) => a.days - b.days);
  const longest = own.at(-1);
  if (longest === undefined) {
    return [];
  }
  const prices = own.flatMap((climb) => priceFrom(climb) ?? []);
  const firstWalk = longest.itinerary.find((day) => day.from !== undefined);
  const summitDay = longest.itinerary.find((day) => day.kind === "summit");
  return [
    {
      family,
      id,
      climbs: own,
      from: prices.length === 0 ? undefined : Math.min(...prices),
      gate: firstWalk?.from === undefined ? "" : camps[firstWalk.from].name,
      summitBase: summitDay?.from === undefined ? "" : camps[summitDay.from].name,
      walkedKm: longest.walkedKm,
      sleep: climbRoutes[id].sleep,
      nights: nightsOf(longest).slice(0, -1),
    },
  ];
}

/** Every route in the order the mountain draws them. */
export const routeSummaries: readonly RouteSummary[] = routeFamilies.flatMap(summarise);

/** The summary of a route family, as the mountain's panel shows it. */
export function summaryOf(family: RouteFamily): RouteSummary | undefined {
  return routeSummaries.find((summary) => summary.family.id === family.id);
}

/** Every Kilimanjaro climb for the home page's booking sheet. */
export function climbOptions(locale: string): readonly BookingOption[] {
  return climbs.map((climb) => ({
    id: climb.slug,
    label: climbLabel(locale, climb),
    tiers: climb.prices,
  }));
}

/** The WhatsApp link of the home page's first button: a greeting to start from. */
export function homeWhatsappUrl(): string {
  return whatsappUrl(company.whatsapp, m.home_whatsapp_text());
}

/** A family of trips besides Kilimanjaro, for the home pages' teasers. */
export type TripTeaser = {
  readonly to: "/safaris" | "/treks" | "/day-trips";
  readonly title: () => string;
  readonly line: () => string;
  readonly image: MediaName;
  readonly count: number;
  /** Day range of the trips, when they have days. */
  readonly days: readonly [number, number] | undefined;
  readonly from: number | undefined;
};

function range(tours: readonly Tour[]): readonly [number, number] | undefined {
  const days = tours.flatMap((tour) => tour.days ?? []);
  return days.length === 0 ? undefined : [Math.min(...days), Math.max(...days)];
}

function cheapest(tours: readonly Tour[]): number | undefined {
  const prices = tours.flatMap((tour) => tourPriceFrom(tour) ?? []);
  return prices.length === 0 ? undefined : Math.min(...prices);
}

/** Safaris, other treks and day trips, with the numbers the data holds. */
export const tripTeasers: readonly TripTeaser[] = [
  {
    to: "/safaris",
    title: () => m.nav_safaris(),
    line: () => m.home_safaris_line(),
    image: "elephants-acacia",
    count: safaris.length,
    days: range(safaris),
    from: cheapest(safaris),
  },
  {
    to: "/treks",
    title: () => m.nav_treks(),
    line: () => m.home_treks_line(),
    image: "lengai-volcano",
    count: treks.length,
    days: range(treks),
    from: cheapest(treks),
  },
  {
    to: "/day-trips",
    title: () => m.nav_day_trips(),
    line: () => m.home_day_trips_line(),
    image: "materuni-waterfall",
    count: dayTrips.length,
    days: undefined,
    from: undefined,
  },
];

/** The team the home pages show, by their id in about.json, with their portraits. */
export const homeTeam: readonly { readonly id: string; readonly image: MediaName }[] = [
  { id: "jackson", image: "team-jackson" },
  { id: "lilian", image: "team-lilian" },
  { id: "justine", image: "team-justine" },
  { id: "fadhir", image: "team-fadhir" },
  { id: "chrispin", image: "team-chrispin" },
  { id: "emmanuel", image: "team-emmanuel" },
];
