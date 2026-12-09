import { localRouteName } from "#/content/kilimanjaro/place-names.ts";
import { getLocale } from "#/paraglide/runtime.js";
import poster from "./poster-data.json" with { type: "json" };

/** A length of a route: its own page, named by the number of days on the mountain. */
export type RouteVariant = {
  readonly slug: string;
  readonly days: number;
  readonly href: string;
};

/**
 * A route up the mountain, drawn as one line: Lemosho, Machame, … Its variants (7 or 8 days)
 * share the line, except the Northern Circuit, whose 9-day variant climbs Little Lent Hill.
 */
export type RouteFamily = {
  readonly id: string;
  /** The English name; pages show `familyName`. */
  readonly name: string;
  readonly variants: readonly RouteVariant[];
};

/** Every route in the order the scene draws them, from poster-data.json (built from routes.json). */
export const routeFamilies: readonly RouteFamily[] = [
  ...new Set(poster.routes.map((route) => route.family)),
].map((id) => {
  const variants = poster.routes.filter((route) => route.family === id);
  return {
    id,
    name: variants[0]?.name ?? id,
    variants: variants.map(({ slug, days, href }) => ({ slug, days, href })),
  };
});

/** A route's name in the page's language: "Lemosho", "Лемошо". */
export function familyName(family: RouteFamily): string {
  return localRouteName(getLocale(), family.id, family.name);
}

/** The variant a family's line and its "Open route" link stand for: the first in routes.json. */
export function primaryVariant(family: RouteFamily): RouteVariant {
  const [first] = family.variants;
  if (first === undefined) {
    throw new Error(`Route ${family.id} has no variant`);
  }
  return first;
}

/** The family a variant slug belongs to. */
export function familyOfVariant(slug: string): RouteFamily | undefined {
  return routeFamilies.find((family) => family.variants.some((variant) => variant.slug === slug));
}

/** The shortest and longest stay on the mountain of a family, in days. */
export function dayRange(family: RouteFamily): readonly [number, number] {
  const days = family.variants.map((variant) => variant.days);
  return [Math.min(...days), Math.max(...days)];
}
