import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import { formatDays, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import type { RouteSummary, TripTeaser } from "./home-data.ts";

/** The first climb of a route, the one its line and links stand for. */
export function primaryClimb(summary: RouteSummary): ClimbVariant | undefined {
  return summary.climbs.find((climb) => climb.slug === summary.family.variants[0]?.slug);
}

/** "From USD 1,700", or nothing when Maua publishes no price. */
export function fromPrice(usd: number | undefined): string {
  return usd === undefined ? "" : m.price_from({ price: formatUsd(getLocale(), usd) });
}

/** "6 or 7 days" in the page's language. */
export function summaryDays(summary: RouteSummary): string {
  const locale = getLocale();
  const days = summary.climbs.map((climb) => formatDays(locale, climb.days));
  return days.length === 1
    ? (days[0] ?? "")
    : new Intl.ListFormat(locale, { type: "disjunction" }).format(days);
}

/** "2 to 8 days", or one length when the range is a single day count. */
function daysRange(days: TripTeaser["days"]): string {
  if (days === undefined) {
    return "";
  }
  const locale = getLocale();
  const [min, max] = days;
  return min === max
    ? formatDays(locale, min)
    : m.home_days_range({ min: String(min), max: String(max) });
}

/** The figures of a trip family: its days and its lowest price, where Maua has them. */
export function tripFigures(trip: TripTeaser): string {
  return [daysRange(trip.days), fromPrice(trip.from)].filter((part) => part !== "").join(" · ");
}

/** Maua's motto, kept in English in every language as the brand line. */
export const motto = "One dream. One team.";
