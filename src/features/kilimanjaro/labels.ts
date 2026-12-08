import type { ClimbRouteId, ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import { climbRoutes } from "#/content/kilimanjaro/variants.ts";
import { formatDays } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";

/** "Lemosho Route", "Lemosho-Route", "Маршрут Lemosho"; the Northern Circuit keeps its name. */
export function routeName(route: ClimbRouteId): string {
  const { name, short } = climbRoutes[route];
  return short === null ? name : m.climb_route_name({ name: short });
}

/** "Lemosho Route, 8 days" in the page's language. */
export function climbLabel(locale: string, climb: Pick<ClimbVariant, "route" | "days">): string {
  return m.climb_label({ route: routeName(climb.route), days: formatDays(locale, climb.days) });
}
