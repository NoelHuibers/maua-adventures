import {
  allMeals,
  breakfastLunch,
  knownPrices,
  lowestPrice,
  type Meal,
  type MediaName,
  type PriceRow,
  type ReviewId,
  tiers,
  tourGroups,
} from "./types.ts";

/** Which overview page lists a tour. */
export type TourKind = "trek" | "safari" | "day-trip";

/** One day (or, for `toDay`, several) of a trek or safari. */
export type TourDay = {
  readonly day: number;
  readonly toDay?: number;
  /** Driving distance as Maua gives it. */
  readonly driveKm?: number;
  /** Walking time in hours, shortest and longest. */
  readonly hours?: readonly [number, number];
  readonly meals?: readonly Meal[];
  readonly review?: ReviewId;
};

/** A trek, safari or day trip with its own page at `/<kind>s/<slug>`. */
export type Tour = {
  readonly slug: string;
  readonly kind: TourKind;
  /** Which mountain an overview groups a trek under. */
  readonly group?: "meru" | "lengai" | "ngorongoro";
  /** Days in the name; safaris add an arrival day on top (`totalDays`). */
  readonly days: number | null;
  readonly totalDays?: number;
  readonly prices: readonly PriceRow[] | null;
  readonly itinerary: readonly TourDay[];
  readonly image: MediaName;
  /** Paths of the old site's pages, for the redirects. */
  readonly legacy: readonly string[];
  readonly review?: readonly ReviewId[];
};

/** Day 1 of most safaris: airport pick-up and a night in Moshi or Arusha. */
const arrivalDay: TourDay = { day: 1 };

/** Safari days that only carry a driving distance and full board. */
function drive(day: number, driveKm?: number, meals: readonly Meal[] = allMeals): TourDay {
  return driveKm === undefined ? { day, meals } : { day, driveKm, meals };
}

const lengaiPrices: readonly PriceRow[] = [
  { comfort: "budget", tiers: tiers(tourGroups, [1716, 1636, 1496, 1268]) },
  { comfort: "midrange", tiers: tiers(tourGroups, [2116, 1956, 1816, 1588]) },
];

export const treks: readonly Tour[] = [
  {
    slug: "mount-meru-3-days",
    kind: "trek",
    group: "meru",
    days: 3,
    prices: [{ comfort: "standard", tiers: tiers(tourGroups, [1080, 930, 830, 730]) }],
    itinerary: [
      { day: 1, hours: [3.5, 3.5], meals: ["lunch", "dinner"] },
      { day: 2, hours: [2.5, 2.5], meals: ["breakfast", "dinner"] },
      { day: 3 },
    ],
    image: "meru-summit-group",
    legacy: ["/three-days-mount-meru"],
    review: ["Q53"],
  },
  {
    slug: "mount-meru-4-days",
    kind: "trek",
    group: "meru",
    days: 4,
    prices: [{ comfort: "standard", tiers: tiers(tourGroups, [1230, 1030, 980, 880]) }],
    itinerary: [
      { day: 1, hours: [4, 4], meals: ["lunch", "dinner"] },
      { day: 2, meals: allMeals },
      { day: 3, meals: allMeals },
      { day: 4, hours: [2, 3], meals: ["breakfast"] },
    ],
    image: "meru-summit-sign",
    legacy: ["/four-days-mount-meru"],
  },
  {
    slug: "ol-doinyo-lengai-3-days",
    kind: "trek",
    group: "lengai",
    days: 3,
    prices: lengaiPrices,
    itinerary: [
      { day: 1, meals: ["lunch", "dinner"] },
      { day: 2, meals: allMeals },
      { day: 3, meals: breakfastLunch },
    ],
    image: "lengai-volcano",
    legacy: ["/oldonyo-lengai-three-days-trek"],
    review: ["Q38", "Q39"],
  },
  {
    slug: "ol-doinyo-lengai-safari-5-days",
    kind: "trek",
    group: "lengai",
    days: 5,
    prices: lengaiPrices,
    itinerary: [
      { day: 1, meals: ["lunch", "dinner"] },
      { day: 2, meals: allMeals },
      { day: 3, meals: allMeals },
      { day: 4, meals: allMeals },
      { day: 5, meals: breakfastLunch, review: "Q40" },
    ],
    image: "lengai-trek-rocks",
    legacy: ["/ol-doinyo-lengai-trek-wildlife-safari-five-days-four-nights"],
    review: ["Q38"],
  },
  {
    slug: "ngorongoro-conservation-area",
    kind: "trek",
    group: "ngorongoro",
    days: null,
    prices: null,
    itinerary: [],
    image: "crater-rim-group",
    legacy: ["/ngorongoro-conservation-area-trekking"],
    review: ["Q52"],
  },
];

export const safaris: readonly Tour[] = [
  {
    slug: "tarangire-ngorongoro-2-days",
    kind: "safari",
    days: 2,
    totalDays: 3,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [850, 790, 730, 690]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [1000, 940, 910, 870]) },
      { comfort: "luxury", tiers: tiers(tourGroups, [1220, 1160, 1090, 950]) },
    ],
    itinerary: [arrivalDay, drive(2), drive(3, undefined, breakfastLunch)],
    image: "giraffes",
    legacy: ["/two-days-itinerary"],
  },
  {
    slug: "manyara-ngorongoro-tarangire-3-days",
    kind: "safari",
    days: 3,
    totalDays: 4,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [1150, 980, 880, 780]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [1425, 1335, 1240, 1080]), review: "Q41" },
    ],
    itinerary: [arrivalDay, drive(2), drive(3), drive(4, undefined, breakfastLunch)],
    image: "elephant-waterhole",
    legacy: ["/three-days-itinerary"],
    review: ["Q41"],
  },
  {
    slug: "tarangire-serengeti-ngorongoro-4-days",
    kind: "safari",
    days: 4,
    totalDays: 5,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [1370, 1200, 1050, 1000]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [1700, 1580, 1460, 1380]) },
      { comfort: "luxury", tiers: tiers(tourGroups, [2040, 1920, 1780, 1700]) },
    ],
    itinerary: [
      arrivalDay,
      drive(2, 140),
      drive(3, 205),
      drive(4, 145),
      drive(5, 273, breakfastLunch),
    ],
    image: "cheetah-vehicle",
    legacy: ["/four-days-itinerary"],
  },
  {
    slug: "tarangire-serengeti-ngorongoro-5-days",
    kind: "safari",
    days: 5,
    totalDays: 6,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [1790, 1590, 1490, 1420]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [2230, 2075, 1925, 1825]) },
      { comfort: "luxury", tiers: tiers(tourGroups, [2650, 2500, 2325, 2225]) },
    ],
    itinerary: [
      arrivalDay,
      drive(2, 140),
      drive(3, 205),
      drive(4),
      drive(5, 145),
      drive(6, 273, breakfastLunch),
    ],
    image: "elephants-acacia",
    legacy: ["/five-days-itinerary"],
  },
  {
    slug: "serengeti-migration-6-days",
    kind: "safari",
    days: 6,
    totalDays: 6,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [2110, 1930, 1810, 1665]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [2760, 2570, 2390, 2270]) },
      { comfort: "luxury", tiers: tiers(tourGroups, [null, 3080, 2870, 2750]), review: "Q42" },
    ],
    itinerary: [drive(1, 120), drive(2, 5), drive(3, 205), drive(4), drive(5, 145), drive(6, 10)],
    image: "elephants-grass",
    legacy: ["/six-days-serengeti-migration"],
    review: ["Q42", "Q43"],
  },
  {
    slug: "lake-natron-manyara-7-days",
    kind: "safari",
    days: 7,
    totalDays: 8,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [2430, 2220, 2080, 1900]), review: "Q44" },
      { comfort: "midrange", tiers: tiers(tourGroups, [3180, 2965, 2755, 2620]), review: "Q44" },
    ],
    itinerary: [
      arrivalDay,
      drive(2, 140),
      drive(3, 180),
      drive(4, 160),
      drive(5),
      drive(6, 145),
      drive(7, 25),
      drive(8, 175, breakfastLunch),
    ],
    image: "lake-picnic",
    legacy: ["/seven-days-lake-natron-lake-manyara-itinerary"],
    review: ["Q44"],
  },
  {
    slug: "wildebeest-migration-8-days",
    kind: "safari",
    days: 8,
    totalDays: 9,
    prices: [
      { comfort: "budget", tiers: tiers(tourGroups, [2864, 2544, 2384, 2272]) },
      { comfort: "midrange", tiers: tiers(tourGroups, [3664, 3344, 3184, 3072]) },
    ],
    itinerary: [
      arrivalDay,
      drive(2, 140),
      drive(3, 205),
      drive(4, 150),
      { day: 5, toDay: 6, meals: allMeals, review: "Q45" },
      drive(7, 150),
      drive(8, 145),
      drive(9, 273, breakfastLunch),
    ],
    image: "wildebeest",
    legacy: ["/eight-days-wildebeest-migration"],
  },
];

export const dayTrips: readonly Tour[] = [
  {
    slug: "materuni-waterfalls",
    kind: "day-trip",
    days: 1,
    prices: null,
    itinerary: [],
    image: "materuni-waterfall",
    legacy: ["/materuni-waterfalls"],
    review: ["Q50"],
  },
  {
    slug: "chemka-hot-springs",
    kind: "day-trip",
    days: 1,
    prices: null,
    itinerary: [],
    image: "hot-springs",
    legacy: ["/chemka-hot-springs"],
  },
  {
    slug: "tarangire",
    kind: "day-trip",
    days: 1,
    prices: null,
    itinerary: [],
    image: "tarangire-river",
    legacy: ["/tarangire-day-trip"],
    review: ["Q49"],
  },
  {
    slug: "ngorongoro-crater",
    kind: "day-trip",
    days: 1,
    prices: null,
    itinerary: [],
    image: "safari-picnic-vehicle",
    legacy: ["/ngorongoro-crater-day-trip-itinerary"],
    review: ["Q48"],
  },
];

/** The tour at `/<section>/<slug>` in one of the lists above, if there is one. */
export function tourBySlug(list: readonly Tour[], slug: string): Tour | undefined {
  return list.find((tour) => tour.slug === slug);
}

/** The lowest per-person price of a tour, the "from" price. */
export function tourPriceFrom(tour: Tour): number | undefined {
  return lowestPrice(tourPrices(tour));
}

/** Every per-person price a tour lists, across comfort levels and group sizes. */
export function tourPrices(tour: Tour): number[] {
  return (tour.prices ?? []).flatMap((row) => knownPrices(row.tiers));
}
