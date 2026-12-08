import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { camps } from "./kilimanjaro/camps.ts";
import { climbs } from "./kilimanjaro/climbs.ts";
import { departures } from "./kilimanjaro/departures.ts";
import { media } from "./media.ts";
import manifest from "./media-manifest.json" with { type: "json" };
import type { ClimbText, TourText } from "./text.ts";
import { dayTrips, safaris, treks } from "./tours.ts";

const root = new URL("../../", import.meta.url);
const read = <T>(path: string): T => JSON.parse(readFileSync(new URL(path, root), "utf8")) as T;

type TerrainRoute = {
  slug: string;
  days: number;
  daysWithArrivalAndDeparture: number;
  walkedKm: number;
};
const terrain = read<{ routes: TerrainRoute[] }>("public/terrain/routes.json").routes;

describe("Kilimanjaro climbs", () => {
  it("are the routes of routes.json, in its order, with its numbers", () => {
    expect(climbs.map((c) => c.slug)).toEqual(terrain.map((r) => r.slug));
    for (const [index, climb] of climbs.entries()) {
      const route = terrain[index]!;
      expect(climb.slug).toBe(`${climb.route}-${climb.days}-days`);
      expect(climb.days).toBe(route.days);
      expect(climb.totalDays).toBe(route.daysWithArrivalAndDeparture);
      expect(climb.walkedKm).toBe(route.walkedKm);
    }
  });

  it.each(climbs.map((c) => [c.slug, c] as const))(
    "%s has one entry per day, in order",
    (_, climb) => {
      const first = climb.itinerary[0]!.day;
      expect(climb.itinerary.map((d) => d.day)).toEqual(climb.itinerary.map((__, i) => first + i));
      expect(climb.itinerary.at(-1)!.day).toBe(climb.totalDays);
      expect(climb.itinerary.filter((d) => d.kind === "summit")).toHaveLength(1);
    },
  );

  it.each(climbs.map((c) => [c.slug, c] as const))("%s walks from camp to camp", (_, climb) => {
    const walks = climb.itinerary.filter((d) => d.from !== undefined);
    for (const day of walks) {
      expect(camps[day.from!], `day ${day.day} from`).toBeDefined();
      expect(camps[day.to!], `day ${day.day} to`).toBeDefined();
    }
    // Each day starts where the day before ended.
    expect(walks.slice(1).map((day) => day.from)).toEqual(walks.slice(0, -1).map((day) => day.to));
  });

  it.each(climbs.map((c) => [c.slug, c] as const))(
    "%s has a text for every mountain day",
    (_, climb) => {
      const text = read<ClimbText>(`src/content/locales/en/kilimanjaro/${climb.slug}.json`);
      expect(text.summary).not.toBe("");
      expect(text.overview).not.toBe("");
      const mountainDays = climb.itinerary.filter(
        (d) => d.kind !== "arrival" && d.kind !== "departure",
      );
      // A day whose old text was wrong carries a question instead (see docs/content-questions.md).
      const untold = mountainDays
        .filter((day) => day.review === undefined && !text.days[String(day.day)])
        .map((day) => day.day);
      expect(untold).toEqual([]);
      const known = new Set(mountainDays.map((d) => String(d.day)));
      expect(Object.keys(text.days).filter((key) => !known.has(key))).toEqual([]);
    },
  );

  it("has departures only for routes Maua climbs", () => {
    for (const departure of departures) {
      expect(climbs.some((c) => c.route === departure.route)).toBe(true);
      expect(departure.date).toMatch(/^\d{4}-\d{2}-\d{2}$/u);
    }
  });
});

const allPrices = [
  ...climbs.map((c) => [c.slug, c.prices] as const),
  ...[...treks, ...safaris, ...dayTrips].flatMap((t) =>
    (t.prices ?? []).map((row) => [`${t.slug} ${row.comfort}`, row.tiers] as const),
  ),
];

describe("prices", () => {
  it.each(allPrices)("%s are whole US dollars for groups from one person up", (_, tiers) => {
    expect(tiers[0]!.min).toBe(1);
    const known = tiers.flatMap((tier) => (tier.usd === null ? [] : [tier.usd]));
    expect(known.length).toBeGreaterThan(0);
    expect(known.filter((usd) => !Number.isInteger(usd) || usd < 100 || usd > 10_000)).toEqual([]);
    expect(tiers.slice(1).map((tier) => tier.min)).toEqual(
      tiers.slice(0, -1).map((tier) => (tier.max ?? Number.NaN) + 1),
    );
  });
});

describe("tours", () => {
  const sections = [
    ["treks", treks],
    ["safaris", safaris],
    ["day-trips", dayTrips],
  ] as const;
  it.each(
    sections.flatMap(([section, list]) => list.map((t) => [`${section}/${t.slug}`, t] as const)),
  )("%s has a title, a summary and a text for each day", (path, tour) => {
    const text = read<TourText>(`src/content/locales/en/${path}.json`);
    expect(text.title).not.toBe("");
    expect(text.summary).not.toBe("");
    expect(Object.keys(text.days ?? {})).toEqual(tour.itinerary.map((d) => String(d.day)));
  });

  it("have unique slugs", () => {
    for (const [, list] of sections) {
      expect(new Set(list.map((t) => t.slug)).size).toBe(list.length);
    }
  });
});

describe("media", () => {
  it("has a resized image and an alt text for every photo", () => {
    const files = new Set(readdirSync(new URL("public/media", root)));
    for (const [name, item] of Object.entries(media)) {
      expect(item.alt.length, name).toBeGreaterThan(3);
      const entry = manifest[name as keyof typeof manifest];
      expect(entry, name).toBeDefined();
      for (const width of entry.widths) {
        expect(files.has(`${name}-${width}.avif`), `${name}-${width}.avif`).toBe(true);
        expect(files.has(`${name}-${width}.webp`), `${name}-${width}.webp`).toBe(true);
      }
    }
  });
});

describe("content questions", () => {
  it("lists every question id the data refers to", () => {
    const doc = readFileSync(new URL("docs/content-questions.md", root), "utf8");
    const sources = [
      "kilimanjaro/camps.ts",
      "kilimanjaro/days.ts",
      "kilimanjaro/variants.ts",
      "kilimanjaro/variants-north.ts",
      "kilimanjaro/departures.ts",
      "tours.ts",
    ]
      .map((file) => readFileSync(new URL(`src/content/${file}`, root), "utf8"))
      .join("\n");
    const ids = new Set(sources.match(/"Q\d{2}"/gu)?.map((id) => id.slice(1, -1)));
    expect(ids.size).toBeGreaterThan(0);
    for (const id of ids) {
      expect(doc, id).toMatch(new RegExp(`\\*\\*${id}\\*\\*`, "u"));
    }
  });

  it("never shows the wrong company's e-mail address", () => {
    const files = readdirSync(new URL("src/content/locales", root), {
      recursive: true,
      encoding: "utf8",
    });
    for (const file of files.filter((f) => f.endsWith(".json"))) {
      expect(readFileSync(new URL(`src/content/locales/${file}`, root), "utf8"), file).not.toMatch(
        /mboni/iu,
      );
    }
  });
});
