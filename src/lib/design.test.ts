import { describe, expect, it } from "vitest";
import {
  DEFAULT_DESIGN,
  designHref,
  designPathPattern,
  designPrefixOf,
  designStateOf,
  splitDesign,
  withDesign,
} from "./design.ts";

describe("splitDesign", () => {
  it("takes the design prefix off a path", () => {
    expect(splitDesign("/kanga/kilimanjaro/lemosho-8-days")).toEqual({
      prefix: "a",
      path: "/kilimanjaro/lemosho-8-days",
    });
    expect(splitDesign("/summit-night")).toEqual({ prefix: "c", path: "/" });
    expect(splitDesign("/survey/")).toEqual({ prefix: "b", path: "/" });
  });

  it("leaves other paths alone", () => {
    expect(splitDesign("/kilimanjaro")).toEqual({ prefix: undefined, path: "/kilimanjaro" });
    expect(splitDesign("/")).toEqual({ prefix: undefined, path: "/" });
    expect(splitDesign("/kangaroo")).toEqual({ prefix: undefined, path: "/kangaroo" });
  });
});

describe("withDesign", () => {
  it("puts a page under a design prefix", () => {
    expect(withDesign("/", "b")).toBe("/survey");
    expect(withDesign("/treks", "c")).toBe("/summit-night/treks");
    expect(withDesign("/?book=1", "a")).toBe("/kanga?book=1");
  });

  it("keeps unprefixed pages unprefixed", () => {
    expect(withDesign("/treks", undefined)).toBe("/treks");
  });
});

describe("design of a public URL", () => {
  it("reads the prefix after the language", () => {
    expect(designPrefixOf("/de/survey/treks")).toBe("b");
    expect(designPrefixOf("/summit-night?x=1")).toBe("c");
    expect(designPrefixOf("/ja/kanga")).toBe("a");
  });

  it("falls back to the default direction without a prefix", () => {
    expect(designStateOf("/de/treks")).toEqual({ design: DEFAULT_DESIGN, prefix: undefined });
    expect(designStateOf("/")).toEqual({ design: DEFAULT_DESIGN, prefix: undefined });
  });

  it("puts the language before the design in links", () => {
    expect(designHref("/treks", "b", { locale: "de" })).toBe("/de/survey/treks");
    expect(designHref("/", "c", { locale: "en" })).toBe("/summit-night");
    expect(designHref("/", undefined, { locale: "fr" })).toBe("/fr");
  });
});

describe("designPathPattern", () => {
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
