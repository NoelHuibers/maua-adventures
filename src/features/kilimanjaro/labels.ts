import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import { climbRoutes } from "#/content/kilimanjaro/variants.ts";
import { formatDays } from "#/lib/format.ts";

/** "Lemosho Route, 8 days" in the page's language; route names stay as they are. */
export function climbLabel(locale: string, climb: ClimbVariant): string {
  return `${climbRoutes[climb.route].name}, ${formatDays(locale, climb.days)}`;
}
