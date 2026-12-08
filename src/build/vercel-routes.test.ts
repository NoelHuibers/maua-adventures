import { describe, expect, it } from "vitest";
import { headerRoutes, localeRoutes, noindexPaths } from "./vercel-routes.ts";

const [enRedirect, slashRedirect, byCookie] = localeRoutes();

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
    const route = byCookie!;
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
  });

  it("routes a visitor with a language cookie", () => {
    expect(byCookie!.has).toEqual([{ type: "cookie", key: "maua-locale" }]);
  });

  it("never routes by Accept-Language, so crawlers and visitors get the page they asked for", () => {
    expect(localeRoutes()).toHaveLength(3);
    expect(JSON.stringify(localeRoutes()).toLowerCase()).not.toContain("accept-language");
  });
});

describe("headerRoutes", () => {
  const [everything, noindex, designs, assets] = headerRoutes();

  it("hardens every response and lets the request go on", () => {
    expect(matches(everything!.src, "/de/kilimanjaro")).toBe(true);
    expect(everything!.continue).toBe(true);
    expect(everything!.headers?.["X-Content-Type-Options"]).toBe("nosniff");
    expect(everything!.headers?.["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
  });

  it("marks the lab and the design prototypes noindex in every language", () => {
    expect(noindex!.src).toBe(noindexPaths);
    expect(noindex!.headers).toEqual({ "X-Robots-Tag": "noindex" });
    for (const path of [
      "/lab/mountain",
      "/de/lab/mountain",
      "/zh-Hant/lab",
      "/designs",
      "/designs/direction-a.html",
    ]) {
      expect(matches(noindexPaths, path), path).toBe(true);
    }
    for (const path of ["/", "/kilimanjaro", "/laboratory", "/de/designs-of-safaris", "/xx/lab"]) {
      expect(matches(noindexPaths, path), path).toBe(false);
    }
  });

  it("marks the design-prefixed previews noindex", () => {
    expect(designs!.headers).toEqual({ "X-Robots-Tag": "noindex" });
    expect(new RegExp(designs!.src, "u").test("/de/kanga/safaris")).toBe(true);
    expect(new RegExp(designs!.src, "u").test("/safaris")).toBe(false);
  });

  it("caches photos, brand files and social images for a week, not the pages", () => {
    expect(assets!.headers?.["Cache-Control"]).toBe(
      "public, max-age=604800, stale-while-revalidate=86400",
    );
    expect(matches(assets!.src, "/media/giraffes-960.avif")).toBe(true);
    expect(matches(assets!.src, "/og/kilimanjaro/lemosho-8-days.jpg")).toBe(true);
    expect(matches(assets!.src, "/kilimanjaro")).toBe(false);
  });
});
