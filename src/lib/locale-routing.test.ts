import { describe, expect, it } from "vitest";
import { pickedLocale } from "./locale-routing.ts";

describe("pickedLocale", () => {
  it("reads the language cookie", () => {
    expect(pickedLocale("theme=x; maua-locale=ar; other=1")).toBe("ar");
  });

  it("ignores unknown values and other cookies", () => {
    expect(pickedLocale("maua-locale=xx")).toBeUndefined();
    expect(pickedLocale("not-maua-locale=de")).toBeUndefined();
    expect(pickedLocale(null)).toBeUndefined();
  });
});
