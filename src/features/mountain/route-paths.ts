import { terrainFacts } from "./heightmap.ts";

/** A route variant as public/terrain/routes.json stores it (the parts the scene reads). */
export type RouteRecord = {
  readonly order: number;
  readonly slug: string;
  readonly routeSlug: string;
  readonly name: string;
  readonly days: number;
  readonly href: string;
  readonly legs: readonly { readonly mode: string; readonly startIndex: number }[];
  readonly waypoints: readonly {
    readonly key: string;
    readonly name: string;
    readonly role: string;
    readonly elevationM: number;
    readonly altitudeMaua: number | null;
    readonly altitudeReference: number | null;
    readonly pathIndex: number;
  }[];
  readonly path: readonly number[];
};

/** What a waypoint is to the label layout. */
export type WaypointKind = "start" | "camp" | "base" | "summit" | "exit" | "pass";

/** A waypoint on the walked part of a route. */
export type RouteStop = {
  readonly key: string;
  readonly name: string;
  readonly kind: WaypointKind;
  /** Maua's altitude where it gives one, else the reference altitude, in metres. */
  readonly altitude: number;
  /** Where along the walked line it sits, 0..1 by distance. */
  readonly fraction: number;
  readonly x: number;
  readonly z: number;
  readonly metres: number;
};

/** The walked legs of a route: drive legs from the registration gate are left out. */
export type WalkedRoute = {
  readonly slug: string;
  readonly family: string;
  readonly name: string;
  readonly days: number;
  readonly href: string;
  /** Map coordinates and elevation, `[x, z, metres, x, z, metres, …]`. */
  readonly points: Float32Array;
  /** Distance along the line of each point, 0..1. */
  readonly fractions: Float32Array;
  readonly stops: readonly RouteStop[];
};

const campRole = /^(?:camp|hut)/u;
const bracketed = / \([^)]*\)/gu;
const alternative = / \/ .*$/u;
const trailheadWord = / trailhead$/u;
const routeWord = / Route$/u;

function kindOf(role: string, key: string, first: boolean): WaypointKind {
  if (key === "uhuru_peak") {
    return "summit";
  }
  if (first || role.includes("trailhead")) {
    return "start";
  }
  if (role.includes("summit base")) {
    return "base";
  }
  if (role.includes("exit gate")) {
    return "exit";
  }
  return campRole.test(role) ? "camp" : "pass";
}

/** "Big Tree (Mti Mkubwa) Camp" → "Big Tree Camp", "Lemosho Glades trailhead" → "Lemosho Glades". */
export function shortStopName(name: string): string {
  return name.replace(bracketed, "").replace(alternative, "").replace(trailheadWord, "");
}

function cumulativeFractions(points: Float32Array): Float32Array {
  const count = points.length / 3;
  const fractions = new Float32Array(count);
  let total = 0;
  for (let i = 1; i < count; i += 1) {
    const dx = ((points[i * 3] ?? 0) - (points[i * 3 - 3] ?? 0)) * terrainFacts.widthM;
    const dz = ((points[i * 3 + 1] ?? 0) - (points[i * 3 - 2] ?? 0)) * terrainFacts.heightM;
    const dy = (points[i * 3 + 2] ?? 0) - (points[i * 3 - 1] ?? 0);
    total += Math.hypot(dx, dy, dz);
    fractions[i] = total;
  }
  return fractions.map((distance) => (total > 0 ? distance / total : 0));
}

/** The walked line of a route with its stops placed along it. */
export function walkedRoute(record: RouteRecord): WalkedRoute {
  const start = record.legs.find((leg) => leg.mode === "walk")?.startIndex ?? 0;
  const points = Float32Array.from(record.path.slice(start * 3));
  const fractions = cumulativeFractions(points);
  const stops = record.waypoints
    .filter((waypoint) => waypoint.pathIndex >= start)
    .map((waypoint, i) => {
      const index = waypoint.pathIndex - start;
      return {
        key: waypoint.key,
        name: shortStopName(waypoint.name),
        kind: kindOf(waypoint.role, waypoint.key, i === 0),
        altitude: waypoint.altitudeMaua ?? waypoint.altitudeReference ?? waypoint.elevationM,
        fraction: fractions[index] ?? 1,
        x: points[index * 3] ?? 0,
        z: points[index * 3 + 1] ?? 0,
        metres: points[index * 3 + 2] ?? 0,
      };
    });
  return {
    slug: record.slug,
    family: record.routeSlug,
    name: record.name.replace(routeWord, ""),
    days: record.days,
    href: record.href,
    points,
    fractions,
    stops,
  };
}

/**
 * The stops to label once the line has reached `reached` of them: on wide screens the start,
 * the latest camp, the summit-night base and the summit; on narrow ones the latest camp and the
 * summit. Indexes into `stops`, without repeats.
 */
export function labelledStops(
  stops: readonly RouteStop[],
  reached: number,
  wide: boolean,
): number[] {
  const passed = stops.slice(0, reached);
  const latest = passed.findLastIndex((stop) => stop.kind !== "pass");
  const find = (kind: WaypointKind) => passed.findIndex((stop) => stop.kind === kind);
  const picks = wide
    ? [find("start"), latest, find("base"), find("summit")]
    : [latest, find("summit")];
  return [...new Set(picks.filter((index) => index >= 0))];
}
