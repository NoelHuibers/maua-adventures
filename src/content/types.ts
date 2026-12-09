/**
 * The facts of the site's content: what is the same in every language (slugs, prices, altitudes,
 * distances, day counts). The words live in `src/content/locales/<locale>/`.
 */

/**
 * A question for Maua about a value the old site contradicts or gets wrong, listed in
 * `docs/content-questions.md`. The data carries the most plausible value; the id is never shown.
 */
export type ReviewId = `Q${number}`;

/** A per-person price in US dollars for groups of `min` to `max` people (`null`: and more). */
export type PriceTier = {
  readonly min: number;
  readonly max: number | null;
  /** `null` when the old site's figure is clearly wrong and Maua has to confirm it. */
  readonly usd: number | null;
  readonly review?: ReviewId;
};

export type Meal = "breakfast" | "lunch" | "dinner";

/** Full board. */
export const allMeals: readonly Meal[] = ["breakfast", "lunch", "dinner"];

/** The last day of a trip, which ends before dinner. */
export const breakfastLunch: readonly Meal[] = ["breakfast", "lunch"];

/** Where the night is spent. */
export type Sleep = "tent" | "hut" | "hotel" | "lodge";

/** A comfort level of a safari or trek, each with its own prices. */
export type Comfort = "standard" | "budget" | "midrange" | "luxury";

/** One price table row: a comfort level and its tiers by group size. */
export type PriceRow = {
  readonly comfort: Comfort;
  readonly tiers: readonly PriceTier[];
  readonly review?: ReviewId;
};

export type { MediaName } from "./media.ts";

/**
 * Group sizes the old site prices: Kilimanjaro by 1, 2–3, 4–5, 6+; everything else by 1, 2–4,
 * 5–7, 8–10.
 */
export const climbGroups = [
  [1, 1],
  [2, 3],
  [4, 5],
  [6, null],
] as const;

export const tourGroups = [
  [1, 1],
  [2, 4],
  [5, 7],
  [8, 10],
] as const;

/** The prices of `priceTiers` that Maua publishes, without the ones it still has to confirm. */
export function knownPrices(priceTiers: readonly PriceTier[]): number[] {
  return priceTiers.flatMap((tier) => (tier.usd === null ? [] : [tier.usd]));
}

/** The lowest of `prices`, the "from" price; undefined when there are none. */
export function lowestPrice(prices: readonly number[]): number | undefined {
  return prices.length === 0 ? undefined : Math.min(...prices);
}

/** Price tiers from the old site's four columns, in the order of `groups`. */
export function tiers(
  groups: typeof climbGroups | typeof tourGroups,
  prices: readonly [number | null, number | null, number | null, number | null],
  review?: ReviewId,
): readonly PriceTier[] {
  return groups.map(([min, max], index) => {
    const usd = prices[index] ?? null;
    return review === undefined ? { min, max, usd } : { min, max, usd, review };
  });
}
