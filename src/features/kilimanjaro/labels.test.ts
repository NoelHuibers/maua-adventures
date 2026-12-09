import { afterEach, describe, expect, it } from "vitest";
import { getLocale, overwriteGetLocale } from "#/paraglide/runtime.js";
import { climbLabel, climbTrip } from "./labels.ts";

const pageLocale = getLocale;

afterEach(() => {
  overwriteGetLocale(pageLocale);
});

const lemosho = { route: "lemosho", days: 8 } as const;
const northern = { route: "northern-circuit", days: 9 } as const;

describe("climbLabel", () => {
  it("writes the route in Cyrillic on a Russian page", () => {
    overwriteGetLocale(() => "ru");
    expect(climbLabel("ru", lemosho)).toBe("Маршрут Лемошо, 8 дней");
    expect(climbLabel("ru", northern)).toBe("Северный круговой маршрут, 9 дней");
  });

  it("keeps the English name in other languages", () => {
    overwriteGetLocale(() => "de");
    expect(climbLabel("de", lemosho)).toBe("Lemosho-Route, 8 Tage");
  });
});

describe("climbTrip", () => {
  it("adds the English route name to a Cyrillic one, for the staff in Moshi", () => {
    overwriteGetLocale(() => "uk");
    expect(climbTrip("uk", lemosho)).toBe("Маршрут Лемошо (Lemosho), 8 днів");
    expect(climbTrip("uk", northern)).toBe("Північний круговий маршрут (Northern Circuit), 9 днів");
  });

  it("is the label where the page already writes the English name", () => {
    overwriteGetLocale(() => "en");
    expect(climbTrip("en", lemosho)).toBe(climbLabel("en", lemosho));
  });
});
