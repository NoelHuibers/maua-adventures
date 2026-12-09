import { localRouteName } from "#/content/kilimanjaro/place-names.ts";
import type { ClimbRouteId, ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import { climbRoutes } from "#/content/kilimanjaro/variants.ts";
import type { BookingOption } from "#/features/booking/booking-types.ts";
import { formatDays } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";

type Climb = Pick<ClimbVariant, "route" | "days">;

/** "Lemosho Route", "Lemosho-Route", "Маршрут Лемошо"; the Northern Circuit keeps its name. */
function routeLabel(route: ClimbRouteId, name: string): string {
  return climbRoutes[route].short === null ? name : m.climb_route_name({ name });
}

function englishName(route: ClimbRouteId): string {
  const { name, short } = climbRoutes[route];
  return short ?? name;
}

/** "Lemosho Route, 8 days" in the page's language. */
export function climbLabel(locale: string, climb: Climb): string {
  const name = localRouteName(locale, climb.route, englishName(climb.route));
  return m.climb_label({
    route: routeLabel(climb.route, name),
    days: formatDays(locale, climb.days),
  });
}

/**
 * The climb as a booking message names it for Maua's staff in Moshi: where the page writes the
 * route in another script, the English name follows it ("Маршрут Лемошо (Lemosho), 8 дней").
 */
export function climbTrip(locale: string, climb: Climb): string {
  const english = englishName(climb.route);
  const local = localRouteName(locale, climb.route, english);
  return m.climb_label({
    route: routeLabel(climb.route, local === english ? local : `${local} (${english})`),
    days: formatDays(locale, climb.days),
  });
}

/** A climb as an option of the booking sheet, with its prices. */
export function climbOption(locale: string, climb: ClimbVariant): BookingOption {
  return {
    id: climb.slug,
    label: climbLabel(locale, climb),
    trip: climbTrip(locale, climb),
    tiers: climb.prices,
  };
}
