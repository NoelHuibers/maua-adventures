import { describe, expect, it } from "vitest";
import { locales } from "#/paraglide/runtime.js";
import { designSitePaths, localizedSitePaths, sitePages } from "./site-pages.ts";

describe("localizedSitePaths", () => {
  it("lists every page once per language", () => {
    const paths = localizedSitePaths();
    expect(paths).toHaveLength(sitePages.length * locales.length);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("writes English without a prefix and the others with theirs, never with a trailing slash", () => {
    const paths = localizedSitePaths();
    expect(paths).toContain("/");
    expect(paths).toContain("/de");
    expect(paths).toContain("/zh-Hant");
    expect(paths.filter((path) => path !== "/" && path.endsWith("/"))).toEqual([]);
  });
});

describe("designSitePaths", () => {
  it("puts the language before the design and every English page in each design", () => {
    const paths = designSitePaths();
    expect(paths).toContain("/kanga");
    expect(paths).toContain("/de/survey");
    expect(paths).toContain("/zh-Hant/summit-night/kilimanjaro");
    expect(paths).toContain("/survey/impressum");
    expect(paths).not.toContain("/de/survey/impressum");
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.filter((path) => path.endsWith("/"))).toEqual([]);
  });
});
