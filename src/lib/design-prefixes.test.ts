import { describe, expect, it } from "vitest";
import { designOf, designPathPattern, stripDesignPrefix } from "./design-prefixes.ts";

describe("design prefixes", () => {
  it("finds the design before or after the language", () => {
    expect(designOf("/kanga/safaris")).toBe("kanga");
    expect(designOf("/de/survey/safaris")).toBe("survey");
    expect(designOf("/summit-night")).toBe("summit-night");
    expect(designOf("/safaris")).toBeUndefined();
    expect(designOf("/de/safaris/kanga")).toBeUndefined();
  });

  it("strips the design and keeps the language and the page", () => {
    expect(stripDesignPrefix("/kanga/safaris")).toBe("/safaris");
    expect(stripDesignPrefix("/de/survey/kilimanjaro/faq")).toBe("/de/kilimanjaro/faq");
    expect(stripDesignPrefix("/summit-night/ja")).toBe("/ja");
    expect(stripDesignPrefix("/kanga")).toBe("/");
    expect(stripDesignPrefix("/de/kanga")).toBe("/de");
    expect(stripDesignPrefix("/safaris")).toBe("/safaris");
  });

  it("matches only prefixed paths", () => {
    const pattern = new RegExp(designPathPattern, "u");
    for (const path of ["/kanga", "/kanga/safaris", "/de/survey", "/zh-Hant/summit-night/x"]) {
      expect(pattern.test(path), path).toBe(true);
    }
    for (const path of ["/", "/safaris", "/kangaroo", "/de/safaris", "/xx/kanga"]) {
      expect(pattern.test(path), path).toBe(false);
    }
  });
});
