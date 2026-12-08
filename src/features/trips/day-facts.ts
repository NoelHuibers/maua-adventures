import type { Comfort, Meal, Sleep } from "#/content/types.ts";
import { m } from "#/paraglide/messages.js";

const mealLabel: Record<Meal, () => string> = {
  breakfast: () => m.meal_breakfast(),
  lunch: () => m.meal_lunch(),
  dinner: () => m.meal_dinner(),
};

const sleepLabel: Record<Sleep, () => string> = {
  tent: () => m.sleep_tent(),
  hut: () => m.sleep_hut(),
  hotel: () => m.sleep_hotel(),
  lodge: () => m.sleep_lodge(),
};

/** "Breakfast, lunch and dinner" in the page's language. */
export function mealsText(locale: string, meals: readonly Meal[]): string {
  return new Intl.ListFormat(locale, { type: "conjunction" }).format(
    meals.map((meal) => mealLabel[meal]()),
  );
}

export function sleepText(sleep: Sleep): string {
  return sleepLabel[sleep]();
}

/** The heading of a price column. */
export function comfortLabel(comfort: Comfort): string {
  switch (comfort) {
    case "budget":
      return m.comfort_budget();
    case "midrange":
      return m.comfort_midrange();
    case "luxury":
      return m.comfort_luxury();
    default:
      return m.price_per_person_heading();
  }
}
