import { m } from "#/paraglide/messages.js";
import { dayRange, type RouteFamily } from "./route-index.ts";

/** How long a route takes: "7 or 8 days", "5 days". */
export function daysText(family: RouteFamily): string {
  const [shorter, longer] = dayRange(family);
  return shorter === longer
    ? m.mountain_days({ days: shorter })
    : m.mountain_days_choice({ shorter, longer });
}
