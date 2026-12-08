import type { ReviewId } from "../types.ts";
import type { ClimbRouteId } from "./variants.ts";

/** A scheduled group climb that travellers can join. */
export type Departure = {
  /** First day of the climb, ISO date. */
  readonly date: string;
  readonly route: ClimbRouteId;
  readonly days: number;
  readonly review?: ReviewId;
};

/**
 * The old site's join-a-group table. Lemosho 9 days and Marangu 6 days are listed although Maua
 * publishes no such climb; they stay, without a link, until Maua confirms them.
 */
export const departures: readonly Departure[] = [
  { date: "2026-12-02", route: "machame", days: 7 },
  { date: "2026-12-09", route: "lemosho", days: 8 },
  { date: "2026-12-16", route: "machame", days: 7 },
  { date: "2026-12-23", route: "marangu", days: 5 },
  { date: "2026-12-30", route: "lemosho", days: 8 },
  { date: "2027-01-06", route: "machame", days: 7 },
  { date: "2027-01-13", route: "machame", days: 7 },
  { date: "2027-01-20", route: "lemosho", days: 8 },
  { date: "2027-01-27", route: "marangu", days: 6, review: "Q37" },
  { date: "2027-01-31", route: "umbwe", days: 6 },
  { date: "2027-02-10", route: "lemosho", days: 8 },
  { date: "2027-02-17", route: "machame", days: 7 },
  { date: "2027-02-24", route: "marangu", days: 5 },
  { date: "2027-03-02", route: "lemosho", days: 9, review: "Q37" },
  { date: "2027-03-09", route: "machame", days: 7 },
  { date: "2027-03-16", route: "marangu", days: 6, review: "Q37" },
  { date: "2027-03-23", route: "machame", days: 6 },
  { date: "2027-03-30", route: "lemosho", days: 8 },
];

/** The departures that start after `today` (an ISO date), earliest first. */
export function upcomingDepartures(
  list: readonly Departure[],
  today: string,
): readonly Departure[] {
  return list
    .filter((departure) => departure.date > today)
    .toSorted((a, b) => a.date.localeCompare(b.date));
}
