import { describe, expect, it } from "vitest";
import { legacyRoutes } from "#/build/vercel-routes.ts";
import { legacyPages, legacyTarget } from "#/lib/legacy-redirects.ts";
import { sitePages } from "#/lib/site-pages.ts";
import { legacyRedirect } from "./legacy-redirect.ts";

function vercelTarget(path: string): string | undefined {
  const route = legacyRoutes(sitePages).find((r) => new RegExp(r.src, "u").test(path));
  return route?.headers?.["Location"];
}

const cases: [string, string][] = [
  ["/index.php", "/"],
  ["/about-us.php", "/about"],
  ["/about-us", "/about"],
  ["/contact-us.php", "/contact"],
  ["/contact%20us.php", "/contact"],
  ["/faqs.php", "/kilimanjaro/faq"],
  ["/eight-days-lemosho-route.php", "/kilimanjaro/lemosho-8-days"],
  ["/8-days-lemosho-route.php", "/kilimanjaro/lemosho-8-days"],
  ["/nine-days-northern-circuit", "/kilimanjaro/northern-circuit-9-days"],
  ["/oldonyo-lengai-three-days-trek.html", "/treks/ol-doinyo-lengai-3-days"],
  ["/wildlife-safari-routes.html", "/safaris"],
  ["/two-days-itinerary.php", "/safaris/tarangire-ngorongoro-2-days"],
  ["/tarangire-day-trip.php", "/day-trips/tarangire"],
  ["/luxury-hotels.php", "/safaris"],
  ["/day-trips.php", "/day-trips"],
  ["/which-mount-kilimanjaro-route.php", "/kilimanjaro/preparation/which-route"],
  ["/16-december-2026-route-machame.php", "/kilimanjaro/join-a-group"],
  ["/9-december-2023-route-lemosho.ph.html", "/kilimanjaro/join-a-group"],
];

describe("legacy redirects", () => {
  it.each(cases)("sends %s to %s, on the server and on Vercel", (from, to) => {
    expect(legacyTarget(from, sitePages)).toBe(to);
    const response = legacyRedirect(new Request(`https://mauaadventures.com${from}`));
    expect(response?.status).toBe(301);
    expect(response?.headers.get("Location")).toBe(`https://mauaadventures.com${to}`);
    expect(vercelTarget(from)).toBe(to);
  });

  it("leaves the new pages alone, also where an old name matches one", () => {
    for (const page of sitePages) {
      expect(legacyTarget(page, sitePages)).toBeUndefined();
      expect(vercelTarget(page)).toBeUndefined();
    }
    expect(legacyRedirect(new Request("https://mauaadventures.com/assets/app.js"))).toBeUndefined();
  });

  it("points every old page at a page of the new site", () => {
    for (const target of legacyPages.values()) {
      expect(sitePages).toContain(target);
    }
  });

  it("covers every page the scrape found", async () => {
    const { readdirSync } = await import("node:fs");
    const names = readdirSync(new URL("../../content/pages", import.meta.url))
      .map((file) => file.replace(/(?:--html-variant)?\.md$/u, ""))
      .filter((name) => !["_site-chrome", "home"].includes(name));
    for (const name of names) {
      expect(legacyTarget(`/${name}.php`, sitePages), name).toBeDefined();
    }
  });
});
