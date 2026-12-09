import { describe, expect, it } from "vitest";
import { designPathPattern } from "./design-prefixes.ts";

describe("design prefixes", () => {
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
