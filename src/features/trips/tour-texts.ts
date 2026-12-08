import type { TourText } from "#/content/text.ts";
import type { Tour } from "#/content/tours.ts";

export type TourWithText = { readonly tour: Tour; readonly text: TourText };

/** Pairs each tour with its text, loaded in the same order. */
export function withTexts(tours: readonly Tour[], texts: readonly TourText[]): TourWithText[] {
  return tours.flatMap((tour, index) => {
    const text = texts[index];
    return text === undefined ? [] : [{ tour, text }];
  });
}
