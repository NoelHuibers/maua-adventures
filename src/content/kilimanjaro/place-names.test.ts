import { describe, expect, it } from "vitest";
import routes from "../../../public/terrain/routes.json" with { type: "json" };
import poster from "../../features/mountain/poster-data.json" with { type: "json" };
import { camps } from "./camps.ts";
import { climbs } from "./climbs.ts";
import { campName, cyrillicNames, localPlaceName, localRouteName } from "./place-names.ts";
import { climbRoutes } from "./variants.ts";

const latin = /[A-Za-z]/u;
/** Letters only the other of the two languages writes. */
const foreign = { ru: /[ІіЇїЄєҐґ’]/u, uk: /[ЫыЭэЪъЁё]/u } as const;

const waypoints = routes.routes.flatMap((route) => route.waypoints);
const itineraryCamps = climbs.flatMap((climb) =>
  climb.itinerary.flatMap((day) =>
    [day.from, day.to, ...(day.via ?? [])].filter((id) => id !== undefined),
  ),
);

describe.each(["ru", "uk"] as const)("%s names", (locale) => {
  const names = cyrillicNames[locale];

  it("cover every route the pages and the mountain show", () => {
    const ids = [
      ...Object.keys(climbRoutes),
      ...poster.routes.map((route) => route.family),
      ...routes.routes.map((route) => route.routeSlug),
    ];
    for (const id of ids) {
      expect(Object.keys(names.routes), id).toContain(id);
    }
  });

  it("cover every camp of the itineraries and every waypoint on the mountain", () => {
    for (const id of [...Object.keys(camps), ...itineraryCamps]) {
      expect(Object.keys(names.places), id).toContain(id);
    }
    for (const { key } of waypoints) {
      expect(Object.keys(names.places), key).toContain(key);
    }
  });

  it("are written in the language's own Cyrillic", () => {
    for (const name of [...Object.values(names.routes), ...Object.values(names.places)]) {
      expect(name).not.toMatch(latin);
      expect(name).not.toMatch(foreign[locale]);
    }
  });
});

describe("localRouteName and localPlaceName", () => {
  it("write Russian and Ukrainian names in Cyrillic", () => {
    expect(localRouteName("ru", "lemosho", "Lemosho")).toBe("Лемошо");
    expect(localRouteName("uk", "rongai", "Rongai")).toBe("Ронгаї");
    expect(campName("ru", "barafu_camp")).toBe("Лагерь Барафу");
    expect(campName("uk", "uhuru_peak")).toBe("Пік Ухуру");
  });

  it("keep the English names in every other language", () => {
    expect(localRouteName("de", "lemosho", "Lemosho")).toBe("Lemosho");
    expect(campName("ja", "barafu_camp")).toBe("Barafu Camp");
    expect(localPlaceName("fr", "last_water_point", "Last Water Point")).toBe("Last Water Point");
  });

  it("fall back to the English name for an id they do not know", () => {
    expect(localPlaceName("ru", "constructor", "Somewhere")).toBe("Somewhere");
  });
});
