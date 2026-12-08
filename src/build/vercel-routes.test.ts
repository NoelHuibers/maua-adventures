import { describe, expect, it } from "vitest";
import { localeRoutes } from "./vercel-routes.ts";

const [enRedirect, slashRedirect, byCookie, byLanguage] = localeRoutes();

function matches(source: string | undefined, value: string): boolean {
  return new RegExp(source ?? "", "u").test(value);
}

describe("localeRoutes", () => {
  it("redirects /en and /en/… to the unprefixed page", () => {
    expect("/en/impressum".replace(new RegExp(enRedirect!.src, "u"), "/$1")).toBe("/impressum");
    expect("/en".replace(new RegExp(enRedirect!.src, "u"), "/$1")).toBe("/");
    expect(matches(enRedirect!.src, "/english")).toBe(false);
  });

  it("drops trailing slashes but leaves the root alone", () => {
    expect("/de/".replace(new RegExp(slashRedirect!.src, "u"), "/$1")).toBe("/de");
    expect(matches(slashRedirect!.src, "/")).toBe(false);
  });

  it("sends only unprefixed page visits to the server", () => {
    for (const route of [byCookie!, byLanguage!]) {
      expect(route.dest).toBe("/__server");
      expect(matches(route.src, "/")).toBe(true);
      expect(matches(route.src, "/impressum")).toBe(true);
      expect(matches(route.src, "/deals")).toBe(true);
      expect(matches(route.src, "/de")).toBe(false);
      expect(matches(route.src, "/zh-Hant/impressum")).toBe(false);
      expect(matches(route.src, "/assets/index.js")).toBe(false);
      expect(matches(route.src, "/_serverFn/x")).toBe(false);
      expect(route.missing).toEqual([
        { type: "header", key: "sec-fetch-site", value: "same-origin" },
      ]);
    }
  });

  it("routes a visitor with a language cookie", () => {
    expect(byCookie!.has).toEqual([{ type: "cookie", key: "maua-locale" }]);
  });

  it("routes browsers that name another site language, and not English-only ones", () => {
    const header = byLanguage!.has?.[0]?.value;
    expect(matches(header, "de-DE,de;q=0.9")).toBe(true);
    expect(matches(header, "en-US,en;q=0.9,fr;q=0.8")).toBe(true);
    expect(matches(header, "zh-TW")).toBe(true);
    expect(matches(header, "en-US,en;q=0.9")).toBe(false);
    expect(matches(header, "sw,en")).toBe(false);
  });
});
