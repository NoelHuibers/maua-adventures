import { describe, expect, it } from "vitest";
import data from "../../../public/terrain/routes.json" with { type: "json" };
import poster from "./poster-data.json" with { type: "json" };
import { dayRange, familyOfVariant, primaryVariant, routeFamilies } from "./route-index.ts";

describe("poster-data.json", () => {
  it("is built from the current routes.json (run scripts/mountain/build-poster.ts)", () => {
    expect(
      poster.routes.map(({ slug, family, days, href }) => ({ slug, family, days, href })),
    ).toEqual(
      data.routes.map((route) => ({
        slug: route.slug,
        family: route.routeSlug,
        days: route.days,
        href: route.href,
      })),
    );
  });
});

describe("routeFamilies", () => {
  it("lists the seven routes in drawing order", () => {
    expect(routeFamilies.map((family) => family.name)).toEqual([
      "Lemosho",
      "Machame",
      "Marangu",
      "Shira",
      "Rongai",
      "Umbwe",
      "Northern Circuit",
    ]);
  });

  it("groups the lengths of a route and keeps routes.json's first as the main one", () => {
    const lemosho = familyOfVariant("lemosho-7-days");
    expect(lemosho?.variants.map((variant) => variant.days)).toEqual([8, 7]);
    expect(lemosho && primaryVariant(lemosho).href).toBe("/kilimanjaro/lemosho-8-days");
    expect(lemosho && dayRange(lemosho)).toEqual([7, 8]);
    expect(familyOfVariant("no-such-route")).toBeUndefined();
  });
});
