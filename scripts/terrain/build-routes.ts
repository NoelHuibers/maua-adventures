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
import { fileURLToPath } from "node:url";
import { BBOX, bilinear, metresBetween, toNormalised } from "./geo.ts";
import { decodePng } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const CACHE_DIR = process.env.MAUA_TERRAIN_CACHE ?? "/tmp/claude-1001/maua-terrain";
const OSM_CACHE = join(CACHE_DIR, "osm-paths.json");
const OVERPASS = [
	"https://overpass-api.de/api/interpreter",
	"https://maps.mail.ru/osm/tools/overpass/api/interpreter",
	"https://overpass.private.coffee/api/interpreter",
];
/** Spacing of the densified path in metres. */
const STEP_M = 60;
/** A waypoint further than this from the footpath network is joined by a straight line. */
const SNAP_M = 600;
/** Order in which the routes draw on the home page: the old site's featured routes first. */
const DRAW_ORDER = ["lemosho", "machame", "marangu", "shira", "rongai", "umbwe", "northern-circuit"];

interface LatLon {
	lat: number;
	lon: number;
}

interface Waypoint extends LatLon {
	key: string;
	name: string;
	role: string;
	alt_m_maua: number | null;
	alt_m_ref: number | null;
	coords_source: string;
}

interface OsmWay {
	type: string;
	id: number;
	tags?: Record<string, string>;
	geometry?: LatLon[];
}

// ---------------------------------------------------------------- heightmap

const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const fileMeta = meta.files[0];
const png = decodePng(await readFile(join(ROOT, "public/terrain", fileMeta.file)));
const dem = new Float32Array(png.width * png.height);
for (let i = 0; i < dem.length; i++) {
	dem[i] = (png.data[i * png.channels] * 256 + png.data[i * png.channels + 1]) / fileMeta.scale;
}

function elevationAt(p: LatLon): number {
	const n = toNormalised(p.lat, p.lon);
	return bilinear(dem, png.width, png.height, n.x * png.width - 0.5, n.z * png.height - 0.5);
}

// ---------------------------------------------------------------- footpath graph

async function loadOsm(): Promise<{ ways: OsmWay[]; timestamp: string }> {
	try {
		const cached = JSON.parse(await readFile(OSM_CACHE, "utf8"));
		return { ways: cached.elements, timestamp: cached.osm3s?.timestamp_osm_base ?? "unknown" };
	} catch {
		// Not cached yet: fetch below.
	}
	const box = `${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east}`;
	const query = `[out:json][timeout:180];way["highway"~"^(path|footway|track|bridleway|unclassified)$"](${box});out geom;`;
	for (let attempt = 0; attempt < 4; attempt++) {
		for (const url of OVERPASS) {
			try {
				const res = await fetch(url, {
					method: "POST",
					body: new URLSearchParams({ data: query }),
					headers: { "User-Agent": "maua-terrain-build/1.0" },
				});
				const text = await res.text();
				if (!res.ok || !text.startsWith("{")) continue;
				await writeFile(OSM_CACHE, text);
				const json = JSON.parse(text);
				return { ways: json.elements, timestamp: json.osm3s?.timestamp_osm_base ?? "unknown" };
			} catch {
				// Try the next mirror.
			}
		}
		await new Promise((r) => setTimeout(r, 20_000 * (attempt + 1)));
	}
	console.warn("Overpass unreachable: every leg will be a straight line draped on the terrain.");
	return { ways: [], timestamp: "none" };
}

const WEIGHT: Record<string, number> = { path: 1, footway: 1, bridleway: 1, track: 1.15, unclassified: 1.6 };

interface Graph {
	nodes: LatLon[];
	edges: { to: number; cost: number; metres: number }[][];
}

function buildGraph(ways: OsmWay[]): Graph {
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
		if (way.type !== "way" || !way.geometry) continue;
		const weight = WEIGHT[way.tags?.highway ?? ""] ?? 2;
		for (let i = 1; i < way.geometry.length; i++) {
			const a = nodeId(way.geometry[i - 1]);
			const b = nodeId(way.geometry[i]);
			const metres = metresBetween(nodes[a], nodes[b]);
			edges[a].push({ to: b, cost: metres * weight, metres });
			edges[b].push({ to: a, cost: metres * weight, metres });
		}
	}
	return { nodes, edges };
}

function nearestNode(g: Graph, p: LatLon): { id: number; metres: number } {
	let best = -1;
	let bestM = Number.POSITIVE_INFINITY;
	for (let i = 0; i < g.nodes.length; i++) {
		const m = metresBetween(p, g.nodes[i]);
		if (m < bestM) {
			bestM = m;
			best = i;
		}
	}
	return { id: best, metres: bestM };
}

/** Dijkstra with a binary heap; returns the node ids from a to b, or null. */
function shortestPath(g: Graph, a: number, b: number): number[] | null {
	const dist = new Float64Array(g.nodes.length).fill(Number.POSITIVE_INFINITY);
	const prev = new Int32Array(g.nodes.length).fill(-1);
	const heap: [number, number][] = [[0, a]];
	dist[a] = 0;
	const push = (item: [number, number]) => {
		heap.push(item);
		let i = heap.length - 1;
		while (i > 0) {
			const p = (i - 1) >> 1;
			if (heap[p][0] <= heap[i][0]) break;
			[heap[p], heap[i]] = [heap[i], heap[p]];
			i = p;
		}
	};
	const pop = () => {
		const top = heap[0];
		const last = heap.pop() as [number, number];
		if (heap.length) {
			heap[0] = last;
			let i = 0;
			for (;;) {
				const l = i * 2 + 1;
				const r = l + 1;
				let m = i;
				if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
				if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
				if (m === i) break;
				[heap[m], heap[i]] = [heap[i], heap[m]];
				i = m;
			}
		}
		return top;
	};
	while (heap.length) {
		const [d, u] = pop();
		if (u === b) break;
		if (d > dist[u]) continue;
		for (const e of g.edges[u]) {
			const nd = d + e.cost;
			if (nd < dist[e.to]) {
				dist[e.to] = nd;
				prev[e.to] = u;
				push([nd, e.to]);
			}
		}
	}
	if (!Number.isFinite(dist[b])) return null;
	const path: number[] = [];
	for (let u = b; u !== -1; u = prev[u]) path.push(u);
	return path.reverse();
}

function polylineMetres(points: LatLon[]): number {
	let m = 0;
	for (let i = 1; i < points.length; i++) m += metresBetween(points[i - 1], points[i]);
	return m;
}

// ---------------------------------------------------------------- legs and densifying

function isDriven(from: Waypoint, to: Waypoint): boolean {
	return /vehicle|drive to/.test(from.role) || /drive-in/.test(to.role);
}

function leg(g: Graph, from: Waypoint, to: Waypoint): { points: LatLon[]; source: "osm" | "straight" } {
	if (from.key === to.key) return { points: [from], source: "straight" };
	if (g.nodes.length) {
		const a = nearestNode(g, from);
		const b = nearestNode(g, to);
		if (a.metres <= SNAP_M && b.metres <= SNAP_M && a.id !== b.id) {
			const ids = shortestPath(g, a.id, b.id);
			if (ids) {
				const points = [from, ...ids.map((id) => g.nodes[id]), to];
				const straight = metresBetween(from, to);
				if (polylineMetres(points) <= straight * 2.6 + 1500) return { points, source: "osm" };
			}
		}
	}
	return { points: [from, to], source: "straight" };
}

/** Resamples a polyline at a fixed spacing, keeping its first and last point. */
function densify(points: LatLon[], step: number): LatLon[] {
	const out: LatLon[] = [points[0]];
	let carry = 0;
	for (let i = 1; i < points.length; i++) {
		const a = points[i - 1];
		const b = points[i];
		const len = metresBetween(a, b);
		let t = step - carry;
		while (t < len) {
			const f = t / len;
			out.push({ lat: a.lat + (b.lat - a.lat) * f, lon: a.lon + (b.lon - a.lon) * f });
			t += step;
		}
		carry = len - (t - step);
	}
	const last = points[points.length - 1];
	if (metresBetween(out[out.length - 1], last) > 1) out.push(last);
	return out;
}

/** Light smoothing so the line does not zigzag over OSM's node spacing; keeps the ends fixed. */
function smooth(points: LatLon[], passes: number): LatLon[] {
	let cur = points;
	for (let p = 0; p < passes; p++) {
		const next = cur.slice();
		for (let i = 1; i < cur.length - 1; i++) {
			next[i] = {
				lat: (cur[i - 1].lat + 2 * cur[i].lat + cur[i + 1].lat) / 4,
				lon: (cur[i - 1].lon + 2 * cur[i].lon + cur[i + 1].lon) / 4,
			};
		}
		cur = next;
	}
	return cur;
}

const round = (v: number, d: number) => Math.round(v * 10 ** d) / 10 ** d;

// ---------------------------------------------------------------- build

const content = JSON.parse(await readFile(join(ROOT, "content/data/kilimanjaro-routes.json"), "utf8"));
const osm = await loadOsm();
const graph = buildGraph(osm.ways);
console.log(`footpath graph: ${graph.nodes.length} nodes from ${osm.ways.length} ways (OSM ${osm.timestamp})`);

const routes = [];
const sortedRoutes = [...content.routes].sort(
	(a: { slug: string }, b: { slug: string }) => DRAW_ORDER.indexOf(a.slug) - DRAW_ORDER.indexOf(b.slug),
);
let order = 0;
for (const route of sortedRoutes) {
	for (const variant of route.variants) {
		const wps: Waypoint[] = variant.waypoints_in_order;
		const path: number[] = [];
		const waypoints = [];
		const legs = [];
		for (let i = 0; i < wps.length; i++) {
			const w = wps[i];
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
			const next = wps[i + 1];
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
			order: order++,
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
		waypoints: "content/data/kilimanjaro-routes.json (OpenStreetMap nodes, two estimates marked there)",
		paths: `OpenStreetMap footpaths (highway=path/footway/track), Overpass snapshot ${osm.timestamp}, © OpenStreetMap contributors, ODbL`,
		elevation: "public/terrain/kilimanjaro.json",
	},
	routes,
};
await writeFile(join(ROOT, "public/terrain/routes.json"), `${JSON.stringify(out)}\n`);
const size = (await readFile(join(ROOT, "public/terrain/routes.json"))).length;
console.log(`routes.json: ${routes.length} variants, ${(size / 1024).toFixed(0)} KB`);
