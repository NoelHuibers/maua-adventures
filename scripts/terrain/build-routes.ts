// Converts the waypoints in content/data/kilimanjaro-routes.json into the heightmap's frame and
// writes public/terrain/routes.json with a path for each route variant that lies on the terrain.
//
//   node scripts/terrain/build-routes.ts
//
// Between two waypoints the path follows the OpenStreetMap footpath network when it connects
// them (shortest path over highway=path/footway/track ways), and a straight line otherwise.
// Either way every point is then draped on the heightmap. OSM data is cached in
// $MAUA_TERRAIN_CACHE/osm-paths.json (default /tmp/claude-1001/maua-terrain/osm-paths.json);
// delete it to fetch fresh data. Run build-heightmap.ts first.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { bilinear, metresBetween, toNormalised } from "./geo.ts";
import { item } from "./indexing.ts";
import {
  buildGraph,
  type Graph,
  type LatLon,
  loadOsm,
  nearestNode,
  polylineMetres,
  shortestPath,
} from "./osm-graph.ts";
import { decodePng } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CACHE_DIR = process.env["MAUA_TERRAIN_CACHE"] ?? "/tmp/claude-1001/maua-terrain";
const OSM_CACHE = join(CACHE_DIR, "osm-paths.json");
/** Spacing of the densified path in metres. */
const STEP_M = 60;
/** A waypoint further than this from the footpath network is joined by a straight line. */
const SNAP_M = 600;
/** Order in which the routes draw on the home page: the old site's featured routes first. */
const DRAW_ORDER = [
  "lemosho",
  "machame",
  "marangu",
  "shira",
  "rongai",
  "umbwe",
  "northern-circuit",
];

interface Waypoint extends LatLon {
  key: string;
  name: string;
  role: string;
  alt_m_maua: number | null;
  alt_m_ref: number | null;
  coords_source: string;
}

// ---------------------------------------------------------------- heightmap

const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const [fileMeta] = meta.files;
const png = decodePng(await readFile(join(ROOT, "public/terrain", fileMeta.file)));
const dem = new Float32Array(png.width * png.height);
for (let i = 0; i < dem.length; i += 1) {
  dem[i] =
    (item(png.data, i * png.channels) * 256 + item(png.data, i * png.channels + 1)) /
    fileMeta.scale;
}

function elevationAt(p: LatLon): number {
  const n = toNormalised(p.lat, p.lon);
  return bilinear(
    { data: dem, w: png.width, h: png.height },
    n.x * png.width - 0.5,
    n.z * png.height - 0.5,
  );
}

// ---------------------------------------------------------------- legs and densifying

const DRIVE_FROM = /vehicle|drive to/u;
const DRIVE_TO = /drive-in/u;

function isDriven(from: Waypoint, to: Waypoint): boolean {
  return DRIVE_FROM.test(from.role) || DRIVE_TO.test(to.role);
}

function leg(
  g: Graph,
  from: Waypoint,
  to: Waypoint,
): { points: LatLon[]; source: "osm" | "straight" } {
  if (from.key === to.key) {
    return { points: [from], source: "straight" };
  }
  if (g.nodes.length > 0) {
    const a = nearestNode(g, from);
    const b = nearestNode(g, to);
    if (a.metres <= SNAP_M && b.metres <= SNAP_M && a.id !== b.id) {
      const ids = shortestPath(g, a.id, b.id);
      if (ids) {
        const points = [from, ...ids.map((id) => item(g.nodes, id)), to];
        const straight = metresBetween(from, to);
        if (polylineMetres(points) <= straight * 2.6 + 1500) {
          return { points, source: "osm" };
        }
      }
    }
  }
  return { points: [from, to], source: "straight" };
}

/** Resamples a polyline at a fixed spacing, keeping its first and last point. */
function densify(points: LatLon[], step: number): LatLon[] {
  const out: LatLon[] = [item(points, 0)];
  let carry = 0;
  for (let i = 1; i < points.length; i += 1) {
    const a = item(points, i - 1);
    const b = item(points, i);
    const len = metresBetween(a, b);
    let t = step - carry;
    while (t < len) {
      const f = t / len;
      out.push({ lat: a.lat + (b.lat - a.lat) * f, lon: a.lon + (b.lon - a.lon) * f });
      t += step;
    }
    carry = len - (t - step);
  }
  const last = item(points, points.length - 1);
  if (metresBetween(item(out, out.length - 1), last) > 1) {
    out.push(last);
  }
  return out;
}

/** Light smoothing so the line does not zigzag over OSM's node spacing; keeps the ends fixed. */
function smooth(points: LatLon[], passes: number): LatLon[] {
  let cur = points;
  for (let p = 0; p < passes; p += 1) {
    const next = cur.slice();
    for (let i = 1; i < cur.length - 1; i += 1) {
      next[i] = {
        lat: (item(cur, i - 1).lat + 2 * item(cur, i).lat + item(cur, i + 1).lat) / 4,
        lon: (item(cur, i - 1).lon + 2 * item(cur, i).lon + item(cur, i + 1).lon) / 4,
      };
    }
    cur = next;
  }
  return cur;
}

const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;

// ---------------------------------------------------------------- build

const content = JSON.parse(
  await readFile(join(ROOT, "content/data/kilimanjaro-routes.json"), "utf8"),
);
const osm = await loadOsm(OSM_CACHE);
const graph = buildGraph(osm.ways);
console.log(
  `footpath graph: ${graph.nodes.length} nodes from ${osm.ways.length} ways (OSM ${osm.timestamp})`,
);

type RouteWaypoint = {
  key: string;
  name: string;
  role: string;
  x: number;
  z: number;
  elevationM: number;
  altitudeMaua: number | null;
  altitudeReference: number | null;
  pathIndex: number;
};

type Leg = {
  from: string;
  to: string;
  mode: "drive" | "walk";
  geometry: "osm" | "straight";
  startIndex: number;
  lengthKm: number;
};

const routes: Record<string, unknown>[] = [];
const sortedRoutes = [...content.routes].sort(
  (a: { slug: string }, b: { slug: string }) =>
    DRAW_ORDER.indexOf(a.slug) - DRAW_ORDER.indexOf(b.slug),
);
let order = 0;
for (const route of sortedRoutes) {
  for (const variant of route.variants) {
    const wps: Waypoint[] = variant.waypoints_in_order;
    const path: number[] = [];
    const waypoints: RouteWaypoint[] = [];
    const legs: Leg[] = [];
    for (let i = 0; i < wps.length; i += 1) {
      const w = item(wps, i);
      const n = toNormalised(w.lat, w.lon);
      waypoints.push({
        key: w.key,
        name: w.name,
        role: w.role,
        x: round(n.x, 5),
        z: round(n.z, 5),
        elevationM: Math.round(elevationAt(w)),
        altitudeMaua: w.alt_m_maua,
        altitudeReference: w.alt_m_ref,
        pathIndex: path.length / 3,
      });
      if (i === wps.length - 1) {
        path.push(round(n.x, 4), round(n.z, 4), Math.round(elevationAt(w)));
        break;
      }
      const next = item(wps, i + 1);
      const { points, source } = leg(graph, w, next);
      const dense = smooth(densify(points, STEP_M), source === "osm" ? 2 : 0);
      const start = path.length / 3;
      // Every point except the last; the next leg starts with it.
      for (const p of dense.slice(0, -1)) {
        const q = toNormalised(p.lat, p.lon);
        path.push(round(q.x, 4), round(q.z, 4), Math.round(elevationAt(p)));
      }
      legs.push({
        from: w.key,
        to: next.key,
        mode: isDriven(w, next) ? "drive" : "walk",
        geometry: source,
        startIndex: start,
        lengthKm: round(polylineMetres(dense) / 1000, 1),
      });
    }
    const walkedKm = legs.filter((l) => l.mode === "walk").reduce((s, l) => s + l.lengthKm, 0);
    const summitIndex = waypoints.find((w) => w.key === "uhuru_peak")?.pathIndex ?? null;
    const slug = `${route.slug}-${variant.trek_days}-days`;
    routes.push({
      order,
      slug,
      routeSlug: route.slug,
      legacySlug: variant.slug,
      name: route.name,
      title: variant.name,
      days: variant.trek_days,
      daysWithArrivalAndDeparture: variant.total_days_incl_arrival_departure,
      approach: route.approach,
      descent: route.descent,
      href: `/kilimanjaro/${slug}`,
      walkedKm: round(walkedKm, 1),
      summitPathIndex: summitIndex,
      waypoints,
      legs,
      path,
    });
    order += 1;
    const osmLegs = legs.filter((l) => l.geometry === "osm").length;
    console.log(
      `${slug.padEnd(26)} ${String(path.length / 3).padStart(5)} points, ${walkedKm.toFixed(1).padStart(5)} km walked, ${osmLegs}/${legs.length} legs on OSM paths`,
    );
  }
}

const out = {
  generated: new Date().toISOString().slice(0, 10),
  generator: "scripts/terrain/build-routes.ts",
  heightmap: "kilimanjaro.json",
  coordinates:
    "x and z are 0..1 across the heightmap (x west to east, z north to south, like image columns and rows); elevation is metres above sea level sampled from the heightmap.",
  path: "Flat array [x, z, elevationM, x, z, elevationM, ...] at about 60 m spacing. Waypoint pathIndex and leg startIndex count points, not array entries.",
  sources: {
    waypoints:
      "content/data/kilimanjaro-routes.json (OpenStreetMap nodes, two estimates marked there)",
    paths: `OpenStreetMap footpaths (highway=path/footway/track), Overpass snapshot ${osm.timestamp}, © OpenStreetMap contributors, ODbL`,
    elevation: "public/terrain/kilimanjaro.json",
  },
  routes,
};
await writeFile(join(ROOT, "public/terrain/routes.json"), `${JSON.stringify(out)}\n`);
const size = (await readFile(join(ROOT, "public/terrain/routes.json"))).length;
console.log(`routes.json: ${routes.length} variants, ${(size / 1024).toFixed(0)} KB`);
