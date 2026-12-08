import { camps } from "./camps.ts";
import type { ClimbDay } from "./days.ts";
import { type ClimbRouteId, type ClimbVariant, westAndSouth } from "./variants.ts";
import { northAndEast } from "./variants-north.ts";

/** Every Kilimanjaro climb, in the order of `public/terrain/routes.json`. */
export const climbs: readonly ClimbVariant[] = [...westAndSouth, ...northAndEast];

/** The climb at `/kilimanjaro/<slug>`, if there is one. */
export function climbBySlug(slug: string): ClimbVariant | undefined {
  return climbs.find((climb) => climb.slug === slug);
}

/** The climb of a route and length, if Maua sells it. */
export function climbOf(route: ClimbRouteId, days: number): ClimbVariant | undefined {
  return climbs.find((climb) => climb.route === route && climb.days === days);
}

/** The lengths a route is sold in, shortest first. */
export function variantsOf(route: ClimbRouteId): readonly ClimbVariant[] {
  return climbs.filter((climb) => climb.route === route).toSorted((a, b) => a.days - b.days);
}

/** A point of the altitude profile: a camp or landmark reached on a day. */
export type ProfilePoint = {
  /** Position on the day axis: the end of day 2 is 2, a summit halfway through day 8 is 7.5. */
  readonly x: number;
  readonly altM: number;
  readonly name: string;
  readonly day: number;
};

function namedPoint(id: keyof typeof camps, x: number, day: number): ProfilePoint[] {
  const { name, altM } = camps[id];
  return altM === null ? [] : [{ x, altM, name, day }];
}

function dayPoints(day: ClimbDay, start: number): ProfilePoint[] {
  const via = (day.via ?? []).flatMap((id, index, list) =>
    namedPoint(id, start + (index + 1) / (list.length + 1), day.day),
  );
  return day.to === undefined ? via : [...via, ...namedPoint(day.to, start + 1, day.day)];
}

/**
 * The altitude profile of a climb from Maua's itinerary: the start gate, every landmark passed
 * and every camp slept in, spaced by day. Arrival and departure days are not on the mountain.
 */
export function altitudeProfile(climb: ClimbVariant): readonly ProfilePoint[] {
  const mountainDays = climb.itinerary.filter((day) => day.from !== undefined);
  const [first] = mountainDays;
  if (first?.from === undefined) {
    return [];
  }
  return [
    ...namedPoint(first.from, 0, first.day),
    ...mountainDays.flatMap((day, index) => dayPoints(day, index)),
  ];
}

/** The lowest per-person price of a climb, the "from" price. */
export function priceFrom(climb: ClimbVariant): number | undefined {
  const prices = climb.prices.flatMap((tier) => (tier.usd === null ? [] : [tier.usd]));
  return prices.length === 0 ? undefined : Math.min(...prices);
}

/** The highest point a climb sleeps at. */
export function highestCamp(climb: ClimbVariant): number {
  return Math.max(
    ...climb.itinerary.flatMap((day) => {
      const alt = day.to === undefined ? null : camps[day.to].altM;
      return alt === null || day.kind === "arrival" ? [] : [alt];
    }),
  );
}
