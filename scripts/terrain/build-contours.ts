// Draws contour lines from the heightmap and the routes on top as one SVG, the still that
// stands in for the 3D mountain (first paint, reduced motion, low-power devices).
//
//   node scripts/terrain/build-contours.ts
//
// Output: public/terrain/kilimanjaro-contours.svg, viewBox 0 0 1024 768 (the heightmap's pixels).
// Layers: #contours (paths with class "minor" every 100 m, "index" every 500 m), #routes (one
// group per route variant, id = slug, data-href = its page, with a path.walk and, where the
// start is reached by car, a path.drive). Styling is left to the page.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { decodePng } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const INTERVAL_M = 100;
const INDEX_EVERY = 5;
/** Contours start above the plains so the foothills do not fill the sheet with noise. */
const FROM_M = 1500;

const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const routes = JSON.parse(await readFile(join(ROOT, "public/terrain/routes.json"), "utf8")).routes;
const f = meta.files[1];
const png = decodePng(await readFile(join(ROOT, "public/terrain", f.file)));
const W = png.width;
const H = png.height;
const SCALE = 1024 / W;
const raw = new Float32Array(W * H);
for (let i = 0; i < raw.length; i++) raw[i] = (png.data[i * 3] * 256 + png.data[i * 3 + 1]) / f.scale;

// A light blur keeps the 100 m lines from wobbling over DEM noise in the flat plains.
const grid = new Float32Array(W * H);
for (let y = 0; y < H; y++)
	for (let x = 0; x < W; x++) {
		let s = 0;
		let n = 0;
		for (let j = -1; j <= 1; j++)
			for (let i = -1; i <= 1; i++) {
				const xx = Math.min(W - 1, Math.max(0, x + i));
				const yy = Math.min(H - 1, Math.max(0, y + j));
				s += raw[yy * W + xx];
				n++;
			}
		grid[y * W + x] = s / n;
	}

type Pt = [number, number];

/** Marching squares for one level; returns polylines in heightmap pixel units. */
function contour(level: number): Pt[][] {
	const segs: [Pt, Pt][] = [];
	const v = (x: number, y: number) => grid[y * W + x];
	const lerp = (a: number, b: number) => (level - a) / (b - a);
	for (let y = 0; y < H - 1; y++) {
		for (let x = 0; x < W - 1; x++) {
			const a = v(x, y);
			const b = v(x + 1, y);
			const c = v(x + 1, y + 1);
			const d = v(x, y + 1);
			const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
			if (idx === 0 || idx === 15) continue;
			const top: Pt = [x + lerp(a, b), y];
			const right: Pt = [x + 1, y + lerp(b, c)];
			const bottom: Pt = [x + lerp(d, c), y + 1];
			const left: Pt = [x, y + lerp(a, d)];
			const table: Record<number, [Pt, Pt][]> = {
				1: [[left, bottom]], 2: [[bottom, right]], 3: [[left, right]], 4: [[top, right]],
				5: [[left, top], [bottom, right]], 6: [[top, bottom]], 7: [[left, top]], 8: [[left, top]],
				9: [[top, bottom]], 10: [[left, bottom], [top, right]], 11: [[top, right]], 12: [[left, right]],
				13: [[bottom, right]], 14: [[left, bottom]],
			};
			for (const s of table[idx]) segs.push(s);
		}
	}
	// Chain segments into polylines by matching endpoints.
	const key = (p: Pt) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`;
	const ends = new Map<string, number[]>();
	segs.forEach((s, i) => {
		for (const p of s) {
			const k = key(p);
			const list = ends.get(k);
			if (list) list.push(i);
			else ends.set(k, [i]);
		}
	});
	const used = new Uint8Array(segs.length);
	const lines: Pt[][] = [];
	for (let i = 0; i < segs.length; i++) {
		if (used[i]) continue;
		used[i] = 1;
		const line: Pt[] = [segs[i][0], segs[i][1]];
		for (const dir of [1, -1]) {
			for (;;) {
				const tip = dir === 1 ? line[line.length - 1] : line[0];
				const next = (ends.get(key(tip)) ?? []).find((j) => !used[j]);
				if (next === undefined) break;
				used[next] = 1;
				const [p, q] = segs[next];
				const other = key(p) === key(tip) ? q : p;
				if (dir === 1) line.push(other);
				else line.unshift(other);
			}
		}
		lines.push(line);
	}
	return lines;
}

/** Douglas-Peucker simplification; a closed ring is split in two so its ends stay apart. */
function simplify(points: Pt[], tolerance: number): Pt[] {
	if (points.length < 3) return points;
	const first = points[0];
	const last = points[points.length - 1];
	if (first[0] === last[0] && first[1] === last[1]) {
		const mid = Math.floor(points.length / 2);
		return [...simplify(points.slice(0, mid + 1), tolerance).slice(0, -1), ...simplify(points.slice(mid), tolerance)];
	}
	const [ax, ay] = points[0];
	const [bx, by] = points[points.length - 1];
	const len = Math.hypot(bx - ax, by - ay) || 1;
	let max = 0;
	let at = 0;
	for (let i = 1; i < points.length - 1; i++) {
		const [px, py] = points[i];
		const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len;
		if (d > max) {
			max = d;
			at = i;
		}
	}
	if (max <= tolerance) return [points[0], points[points.length - 1]];
	return [...simplify(points.slice(0, at + 1), tolerance).slice(0, -1), ...simplify(points.slice(at), tolerance)];
}

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();
const toPath = (pts: Pt[]) =>
	pts.map((p, i) => `${i ? "L" : "M"}${fmt((p[0] + 0.5) * SCALE)} ${fmt((p[1] + 0.5) * SCALE)}`).join("");

const minor: string[] = [];
const index: string[] = [];
for (let level = FROM_M; level < meta.elevation.maxM; level += INTERVAL_M) {
	const isIndex = Math.round(level / INTERVAL_M) % INDEX_EVERY === 0;
	for (const line of contour(level)) {
		if (line.length < 6) continue;
		(isIndex ? index : minor).push(toPath(simplify(line, 0.35)));
	}
}

interface Route {
	slug: string;
	href: string;
	name: string;
	days: number;
	path: number[];
	legs: { mode: string; startIndex: number }[];
}

// Walked legs form the route's path; legs driven by car (gate to trailhead) go in a second
// path with class "drive" so the page can dot them or leave them out.
const routePaths = routes.map((r: Route) => {
	const n = r.path.length / 3;
	const point = (i: number): Pt => [r.path[i * 3] * W - 0.5, r.path[i * 3 + 1] * H - 0.5];
	const walk: Pt[][] = [];
	const drive: Pt[][] = [];
	r.legs.forEach((leg, k) => {
		const end = r.legs[k + 1]?.startIndex ?? n - 1;
		const pts: Pt[] = [];
		for (let i = leg.startIndex; i <= end; i++) pts.push(point(i));
		const target = leg.mode === "drive" ? drive : walk;
		const prev = target[target.length - 1];
		if (prev && prev[prev.length - 1] === pts[0]) prev.push(...pts.slice(1));
		else if (prev && k > 0 && r.legs[k - 1].mode === leg.mode) prev.push(...pts.slice(1));
		else target.push(pts);
	});
	const d = (lines: Pt[][]) => lines.map((l) => toPath(simplify(l, 0.25))).join("");
	const driven = drive.length ? `<path class="drive" d="${d(drive)}"/>` : "";
	return `<g id="${r.slug}" data-href="${r.href}"><title>${r.name}, ${r.days} days</title><path class="walk" d="${d(walk)}"/>${driven}</g>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 768" fill="none" stroke-linejoin="round" stroke-linecap="round">
<title>Kilimanjaro: contours every 100 m and the climbing routes</title>
<g id="contours"><path class="minor" d="${minor.join("")}"/><path class="index" d="${index.join("")}"/></g>
<g id="routes">${routePaths.join("")}</g>
</svg>
`;
const out = join(ROOT, "public/terrain/kilimanjaro-contours.svg");
await writeFile(out, svg);
console.log(`${out}: ${(svg.length / 1024).toFixed(0)} KB, ${minor.length + index.length} contour lines`);
