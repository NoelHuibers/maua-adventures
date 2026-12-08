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
import { item } from "./indexing.ts";
import { decodePng } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const INTERVAL_M = 100;
const INDEX_EVERY = 5;
/** Contours start above the plains so the foothills do not fill the sheet with noise. */
const FROM_M = 1500;

const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const { routes } = JSON.parse(await readFile(join(ROOT, "public/terrain/routes.json"), "utf8"));
const [, f] = meta.files;
const png = decodePng(await readFile(join(ROOT, "public/terrain", f.file)));
const W = png.width;
const H = png.height;
const SCALE = 1024 / W;
const raw = new Float32Array(W * H);
for (let i = 0; i < raw.length; i += 1) {
  raw[i] = (item(png.data, i * 3) * 256 + item(png.data, i * 3 + 1)) / f.scale;
}

// A light blur keeps the 100 m lines from wobbling over DEM noise in the flat plains.
const grid = new Float32Array(W * H);
for (let y = 0; y < H; y += 1) {
  for (let x = 0; x < W; x += 1) {
    let s = 0;
    let n = 0;
    for (let j = -1; j <= 1; j += 1) {
      for (let i = -1; i <= 1; i += 1) {
        const xx = Math.min(W - 1, Math.max(0, x + i));
        const yy = Math.min(H - 1, Math.max(0, y + j));
        s += item(raw, yy * W + xx);
        n += 1;
      }
    }
    grid[y * W + x] = s / n;
  }
}

type Pt = [number, number];

const pointKey = (p: Pt) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`;

/** Marching-squares segments where `level` crosses the cell with top-left corner (x, y). */
function cellSegments(x: number, y: number, level: number): [Pt, Pt][] {
  const v = (px: number, py: number) => item(grid, py * W + px);
  const lerp = (from: number, to: number) => (level - from) / (to - from);
  const a = v(x, y);
  const b = v(x + 1, y);
  const c = v(x + 1, y + 1);
  const d = v(x, y + 1);
  const idx = (a > level ? 8 : 0) + (b > level ? 4 : 0) + (c > level ? 2 : 0) + (d > level ? 1 : 0);
  if (idx === 0 || idx === 15) {
    return [];
  }
  const top: Pt = [x + lerp(a, b), y];
  const right: Pt = [x + 1, y + lerp(b, c)];
  const bottom: Pt = [x + lerp(d, c), y + 1];
  const left: Pt = [x, y + lerp(a, d)];
  const table: Record<number, [Pt, Pt][]> = {
    1: [[left, bottom]],
    2: [[bottom, right]],
    3: [[left, right]],
    4: [[top, right]],
    5: [
      [left, top],
      [bottom, right],
    ],
    6: [[top, bottom]],
    7: [[left, top]],
    8: [[left, top]],
    9: [[top, bottom]],
    10: [
      [left, bottom],
      [top, right],
    ],
    11: [[top, right]],
    12: [[left, right]],
    13: [[bottom, right]],
    14: [[left, bottom]],
  };
  return table[idx] ?? [];
}

/** Endpoint key -> indices of the segments that touch it. */
function endpointIndex(segs: [Pt, Pt][]): Map<string, number[]> {
  const ends = new Map<string, number[]>();
  segs.forEach((seg, i) => {
    for (const p of seg) {
      const k = pointKey(p);
      const list = ends.get(k);
      if (list) {
        list.push(i);
      } else {
        ends.set(k, [i]);
      }
    }
  });
  return ends;
}

/** Grows `line` at one end (dir 1: tail, -1: head) with unused segments that share its tip. */
function extend(line: Pt[], dir: 1 | -1, chain: Chain) {
  let tip = dir === 1 ? line.at(-1) : line[0];
  let next = tip && chain.ends.get(pointKey(tip))?.find((j) => chain.used[j] === 0);
  while (tip && next !== undefined) {
    chain.used[next] = 1;
    const [p, q] = item(chain.segs, next);
    const other = pointKey(p) === pointKey(tip) ? q : p;
    if (dir === 1) {
      line.push(other);
    } else {
      line.unshift(other);
    }
    tip = other;
    next = chain.ends.get(pointKey(tip))?.find((j) => chain.used[j] === 0);
  }
}

type Chain = { segs: [Pt, Pt][]; ends: Map<string, number[]>; used: Uint8Array };

/** Chains segments into polylines by matching endpoints. */
function chainSegments(segs: [Pt, Pt][]): Pt[][] {
  const chain: Chain = { segs, ends: endpointIndex(segs), used: new Uint8Array(segs.length) };
  const lines: Pt[][] = [];
  segs.forEach((seg, i) => {
    if (chain.used[i] === 0) {
      chain.used[i] = 1;
      const line: Pt[] = [seg[0], seg[1]];
      extend(line, 1, chain);
      extend(line, -1, chain);
      lines.push(line);
    }
  });
  return lines;
}

/** Marching squares for one level; returns polylines in heightmap pixel units. */
function contour(level: number): Pt[][] {
  const segs: [Pt, Pt][] = [];
  for (let y = 0; y < H - 1; y += 1) {
    for (let x = 0; x < W - 1; x += 1) {
      segs.push(...cellSegments(x, y, level));
    }
  }
  return chainSegments(segs);
}

/** Douglas-Peucker simplification; a closed ring is split in two so its ends stay apart. */
function simplify(points: Pt[], tolerance: number): Pt[] {
  if (points.length < 3) {
    return points;
  }
  const first = item(points, 0);
  const last = item(points, points.length - 1);
  if (first[0] === last[0] && first[1] === last[1]) {
    const mid = Math.floor(points.length / 2);
    return [
      ...simplify(points.slice(0, mid + 1), tolerance).slice(0, -1),
      ...simplify(points.slice(mid), tolerance),
    ];
  }
  const [ax, ay] = first;
  const [bx, by] = last;
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let max = 0;
  let at = 0;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [px, py] = item(points, i);
    const d = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len;
    if (d > max) {
      max = d;
      at = i;
    }
  }
  if (max <= tolerance) {
    return [first, last];
  }
  return [
    ...simplify(points.slice(0, at + 1), tolerance).slice(0, -1),
    ...simplify(points.slice(at), tolerance),
  ];
}

const fmt = (n: number) => (Math.round(n * 10) / 10).toString();
const toPath = (pts: Pt[]) =>
  pts
    .map((p, i) => `${i ? "L" : "M"}${fmt((p[0] + 0.5) * SCALE)} ${fmt((p[1] + 0.5) * SCALE)}`)
    .join("");

const minor: string[] = [];
const index: string[] = [];
for (let level = FROM_M; level < meta.elevation.maxM; level += INTERVAL_M) {
  const isIndex = Math.round(level / INTERVAL_M) % INDEX_EVERY === 0;
  for (const line of contour(level).filter((l) => l.length >= 6)) {
    (isIndex ? index : minor).push(toPath(simplify(line, 0.35)));
  }
}

type Route = {
  slug: string;
  href: string;
  name: string;
  days: number;
  path: number[];
  legs: { mode: string; startIndex: number }[];
};

// Walked legs form the route's path; legs driven by car (gate to trailhead) go in a second
// path with class "drive" so the page can dot them or leave them out.
const routePaths = routes.map((r: Route) => {
  const n = r.path.length / 3;
  const point = (i: number): Pt => [
    item(r.path, i * 3) * W - 0.5,
    item(r.path, i * 3 + 1) * H - 0.5,
  ];
  const walk: Pt[][] = [];
  const drive: Pt[][] = [];
  r.legs.forEach((leg, k) => {
    const end = r.legs[k + 1]?.startIndex ?? n - 1;
    const pts: Pt[] = [];
    for (let i = leg.startIndex; i <= end; i += 1) {
      pts.push(point(i));
    }
    const target = leg.mode === "drive" ? drive : walk;
    const prev = target.at(-1);
    if (prev && prev.at(-1) === pts[0]) {
      prev.push(...pts.slice(1));
    } else if (prev && k > 0 && item(r.legs, k - 1).mode === leg.mode) {
      prev.push(...pts.slice(1));
    } else {
      target.push(pts);
    }
  });
  const d = (lines: Pt[][]) => lines.map((l) => toPath(simplify(l, 0.25))).join("");
  const driven = drive.length > 0 ? `<path class="drive" d="${d(drive)}"/>` : "";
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
console.log(
  `${out}: ${(svg.length / 1024).toFixed(0)} KB, ${minor.length + index.length} contour lines`,
);
