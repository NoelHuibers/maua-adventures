// OpenStreetMap footpaths around Kilimanjaro as a routable graph, for build-routes.ts.
import { readFile, writeFile } from "node:fs/promises";
import { BBOX, metresBetween } from "./geo.ts";
import { item } from "./indexing.ts";

const OVERPASS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
/** Rounds over all mirrors before giving up; the pause after round n is 20 s * n. */
const OVERPASS_ROUNDS = 4;

/** Cost per metre by OSM highway type: footpaths are preferred over tracks and roads. */
const WEIGHT: Record<string, number> = {
  path: 1,
  footway: 1,
  bridleway: 1,
  track: 1.15,
  unclassified: 1.6,
};

export type LatLon = {
  lat: number;
  lon: number;
};

type OsmWay = {
  type: string;
  id: number;
  tags?: Record<string, string>;
  geometry?: LatLon[];
};

export type Graph = {
  nodes: LatLon[];
  edges: { to: number; cost: number; metres: number }[][];
};

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/** Asks the Overpass mirrors in turn; returns the JSON text, or undefined when all fail. */
async function fetchOverpass(query: string, attempt = 0): Promise<string | undefined> {
  if (attempt >= OVERPASS.length * OVERPASS_ROUNDS) {
    return;
  }
  const text = await fetch(item(OVERPASS, attempt % OVERPASS.length), {
    method: "POST",
    body: new URLSearchParams({ data: query }),
    headers: { "User-Agent": "maua-terrain-build/1.0" },
  })
    .then((res) => (res.ok ? res.text() : ""))
    .catch(() => "");
  if (text.startsWith("{")) {
    return text;
  }
  const round = (attempt + 1) / OVERPASS.length;
  if (Number.isInteger(round)) {
    await sleep(20_000 * round);
  }
  return fetchOverpass(query, attempt + 1);
}

function parseOsm(text: string): { ways: OsmWay[]; timestamp: string } {
  const json = JSON.parse(text);
  return { ways: json.elements, timestamp: json.osm3s?.timestamp_osm_base ?? "unknown" };
}

/** Footpaths in the bounding box, from `cacheFile` if present, otherwise from Overpass. */
export async function loadOsm(cacheFile: string): Promise<{ ways: OsmWay[]; timestamp: string }> {
  const cached = await readFile(cacheFile, "utf8").catch(() => undefined);
  if (cached !== undefined) {
    return parseOsm(cached);
  }
  const box = `${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east}`;
  const query = `[out:json][timeout:180];way["highway"~"^(path|footway|track|bridleway|unclassified)$"](${box});out geom;`;
  const text = await fetchOverpass(query);
  if (text === undefined) {
    console.warn("Overpass unreachable: every leg will be a straight line draped on the terrain.");
    return { ways: [], timestamp: "none" };
  }
  await writeFile(cacheFile, text);
  return parseOsm(text);
}

export function buildGraph(ways: OsmWay[]): Graph {
  const nodes: LatLon[] = [];
  const edges: Graph["edges"] = [];
  const index = new Map<string, number>();
  const nodeId = (p: LatLon) => {
    const key = `${p.lat.toFixed(6)},${p.lon.toFixed(6)}`;
    let id = index.get(key);
    if (id === undefined) {
      id = nodes.length;
      index.set(key, id);
      nodes.push(p);
      edges.push([]);
    }
    return id;
  };
  for (const way of ways) {
    const geometry = way.type === "way" ? (way.geometry ?? []) : [];
    const weight = WEIGHT[way.tags?.["highway"] ?? ""] ?? 2;
    for (let i = 1; i < geometry.length; i += 1) {
      const a = nodeId(item(geometry, i - 1));
      const b = nodeId(item(geometry, i));
      const metres = metresBetween(item(nodes, a), item(nodes, b));
      item(edges, a).push({ to: b, cost: metres * weight, metres });
      item(edges, b).push({ to: a, cost: metres * weight, metres });
    }
  }
  return { nodes, edges };
}

export function nearestNode(g: Graph, p: LatLon): { id: number; metres: number } {
  let best = -1;
  let bestM = Number.POSITIVE_INFINITY;
  g.nodes.forEach((node, i) => {
    const m = metresBetween(p, node);
    if (m < bestM) {
      bestM = m;
      best = i;
    }
  });
  return { id: best, metres: bestM };
}

/** Binary min-heap of [distance, node] pairs. */
class MinHeap {
  private readonly items: [number, number][] = [];

  get size(): number {
    return this.items.length;
  }

  push(entry: [number, number]) {
    this.items.push(entry);
    let i = this.items.length - 1;
    let parent = Math.floor((i - 1) / 2);
    while (i > 0 && this.priority(parent) > this.priority(i)) {
      this.swap(i, parent);
      i = parent;
      parent = Math.floor((i - 1) / 2);
    }
  }

  pop(): [number, number] | undefined {
    const [top] = this.items;
    const last = this.items.pop();
    if (last !== undefined && this.items.length > 0) {
      this.items[0] = last;
      let i = 0;
      let smallest = this.smallestOf(i);
      while (smallest !== i) {
        this.swap(i, smallest);
        i = smallest;
        smallest = this.smallestOf(i);
      }
    }
    return top;
  }

  /** Index of the smallest of node i and its two children. */
  private smallestOf(i: number): number {
    const l = i * 2 + 1;
    const r = l + 1;
    let m = i;
    if (l < this.items.length && this.priority(l) < this.priority(m)) {
      m = l;
    }
    if (r < this.items.length && this.priority(r) < this.priority(m)) {
      m = r;
    }
    return m;
  }

  private priority(i: number): number {
    return item(this.items, i)[0];
  }

  private swap(a: number, b: number) {
    [this.items[a], this.items[b]] = [item(this.items, b), item(this.items, a)];
  }
}

/** Dijkstra; returns the node ids from a to b, or null when b is unreachable. */
export function shortestPath(g: Graph, a: number, b: number): number[] | null {
  const dist = new Float64Array(g.nodes.length).fill(Number.POSITIVE_INFINITY);
  const prev = new Int32Array(g.nodes.length).fill(-1);
  const heap = new MinHeap();
  heap.push([0, a]);
  dist[a] = 0;
  let entry = heap.pop();
  while (entry !== undefined && entry[1] !== b) {
    const [d, u] = entry;
    if (d <= item(dist, u)) {
      for (const e of item(g.edges, u)) {
        const nd = d + e.cost;
        if (nd < item(dist, e.to)) {
          dist[e.to] = nd;
          prev[e.to] = u;
          heap.push([nd, e.to]);
        }
      }
    }
    entry = heap.pop();
  }
  if (!Number.isFinite(dist[b])) {
    return null;
  }
  const path: number[] = [];
  for (let u = b; u !== -1; u = item(prev, u)) {
    path.push(u);
  }
  return path.reverse();
}

export function polylineMetres(points: LatLon[]): number {
  let m = 0;
  for (let i = 1; i < points.length; i += 1) {
    m += metresBetween(item(points, i - 1), item(points, i));
  }
  return m;
}
