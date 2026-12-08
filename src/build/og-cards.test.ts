import { describe, expect, it } from "vitest";
import enSeo from "#/content/locales/en/seo.json" with { type: "json" };
import { media } from "#/content/media.ts";
import { sitePages } from "#/lib/site-pages.ts";
import { ogCards } from "./og-cards.ts";

const titles = {
  "/treks/mount-meru-3-days": "Mount Meru, 3 days",
  "/day-trips/tarangire": "Tarangire day trip",
};
const cards = ogCards(sitePages, enSeo, titles);
const card = (path: string) => cards.find((c) => c.path === path);

describe("ogCards", () => {
  it("gives every page a card with a photo the site has", () => {
    expect(cards.map((c) => c.path)).toEqual(sitePages);
    for (const c of cards) {
      expect(Object.keys(media), c.path).toContain(c.image);
      expect(c.title, c.path).not.toBe("");
    }
  });

  it("shows a climb's route and days", () => {
    expect(card("/kilimanjaro/lemosho-8-days")).toEqual({
      path: "/kilimanjaro/lemosho-8-days",
      title: "Lemosho Route",
      detail: "8 days on Kilimanjaro",
      image: "climber-journal-tent",
    });
  });

  it("splits the days off a tour's title, and names day trips as such", () => {
    expect(card("/treks/mount-meru-3-days")).toMatchObject({
      title: "Mount Meru",
      detail: "3 days",
    });
    expect(card("/day-trips/tarangire")).toMatchObject({
      title: "Tarangire day trip",
      detail: "Day trip from Moshi",
    });
  });

  it("uses the page title elsewhere, without the site name", () => {
    expect(card("/")?.title).toBe("Kilimanjaro climbs and safaris from Moshi");
    expect(card("/kilimanjaro/packing-list")?.image).toBe("packing-gear");
  });
});
