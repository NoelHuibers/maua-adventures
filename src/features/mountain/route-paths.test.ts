import { describe, expect, it } from "vitest";
import data from "../../../public/terrain/routes.json" with { type: "json" };
import { labelledStops, type RouteRecord, shortStopName, walkedRoute } from "./route-paths.ts";

const records: readonly RouteRecord[] = data.routes;

function route(slug: string) {
  const record = records.find((candidate) => candidate.slug === slug);
  if (record === undefined) {
    throw new Error(`no route ${slug}`);
  }
  return walkedRoute(record);
}

describe("walkedRoute", () => {
  it("leaves out the drive from Londorossi Gate to the Lemosho trailhead", () => {
    const lemosho = route("lemosho-8-days");
    expect(lemosho.points.length / 3).toBe(1128 - 76);
    expect(lemosho.stops[0]?.key).toBe("lemosho_glades");
    expect(lemosho.stops.some((stop) => stop.key === "londorossi_gate")).toBe(false);
  });

  it("keeps a route without a drive whole", () => {
    expect(route("machame-7-days").points.length / 3).toBe(994);
  });

  it("measures along the line from 0 at the trailhead to 1 at the exit gate", () => {
    const { fractions, stops } = route("machame-7-days");
    expect(fractions[0]).toBe(0);
    expect(fractions.at(-1)).toBeCloseTo(1);
    expect(stops[0]?.fraction).toBe(0);
    expect(stops.at(-1)?.fraction).toBeCloseTo(1);
    const ordered = stops.map((stop) => stop.fraction);
    expect(ordered).toEqual(ordered.toSorted((a, b) => a - b));
  });

  it("reaches Uhuru Peak at its place in the path, on the way up", () => {
    const record = data.routes.find((candidate) => candidate.slug === "marangu-5-days");
    const marangu = route("marangu-5-days");
    const summit = marangu.stops.find((stop) => stop.kind === "summit");
    expect(summit?.fraction).toBeCloseTo(marangu.fractions[record?.summitPathIndex ?? 0] ?? 0);
    expect(summit?.fraction).toBeGreaterThan(0.3);
    expect(summit?.fraction).toBeLessThan(0.7);
  });

  it("uses Maua's altitude where there is one", () => {
    const shira2 = route("lemosho-8-days").stops.find((stop) => stop.key === "shira_2_camp");
    expect(shira2?.altitude).toBe(3900);
    expect(shira2?.metres).toBe(3890);
  });

  it("sorts stops into kinds the labels use", () => {
    // The first visit counts: Barafu is the base on the way up and a rest stop on the way down.
    const kinds = Object.fromEntries(
      route("machame-7-days")
        .stops.toReversed()
        .map((stop) => [stop.key, stop.kind]),
    );
    expect(kinds["machame_gate"]).toBe("start");
    expect(kinds["machame_camp"]).toBe("camp");
    expect(kinds["barafu_camp"]).toBe("base");
    expect(kinds["uhuru_peak"]).toBe("summit");
    expect(kinds["mweka_gate"]).toBe("exit");
  });
});

describe("shortStopName", () => {
  it("drops asides in brackets, alternative names and the word trailhead", () => {
    expect(shortStopName("Big Tree (Mti Mkubwa) Camp")).toBe("Big Tree Camp");
    expect(shortStopName("Lemosho Glades trailhead (Lemosho Gate)")).toBe("Lemosho Glades");
    expect(shortStopName("Barafu Camp")).toBe("Barafu Camp");
  });
});

describe("labelledStops", () => {
  const { stops } = route("machame-7-days");
  const names = (indexes: number[]) => indexes.map((i) => stops[i]?.key);

  it("labels nothing before the line starts", () => {
    expect(labelledStops(stops, 0, true)).toEqual([]);
  });

  it("labels the start, the latest camp, the base and the summit on wide screens", () => {
    expect(names(labelledStops(stops, 3, true))).toEqual(["machame_gate", "shira_2_camp"]);
    expect(names(labelledStops(stops, 9, true))).toEqual([
      "machame_gate",
      "uhuru_peak",
      "barafu_camp",
    ]);
  });

  it("labels only the latest stop and the summit on narrow screens", () => {
    expect(names(labelledStops(stops, 3, false))).toEqual(["shira_2_camp"]);
    expect(names(labelledStops(stops, stops.length, false))).toEqual(["mweka_gate", "uhuru_peak"]);
  });
});
