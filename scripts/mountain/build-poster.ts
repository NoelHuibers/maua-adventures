// Builds the data of the mountain poster, the server-rendered still that stands in for the 3D
// scene: contours from public/terrain/kilimanjaro-contours.svg and the walked legs of every route
// from public/terrain/routes.json, simplified. The routes are inlined into the page; the contours
// are two static files the page uses as CSS masks, so their long paths never reach the DOM or JS.
//
//   node scripts/mountain/build-poster.ts
//
// Output: src/features/mountain/poster-data.json and public/mountain/contours-{minor,index}.svg
// (viewBox 0 0 1024 768, the heightmap's pixels).
import { mkdir, readFile, writeFile } from "node:fs/promises";

type Point = readonly [number, number];

type Waypoint = { readonly key: string; readonly name: string; readonly pathIndex: number };

type Leg = { readonly mode: "walk" | "drive"; readonly startIndex: number };

type Route = {
  readonly order: number;
  readonly slug: string;
  readonly routeSlug: string;
  readonly name: string;
  readonly days: number;
  readonly href: string;
  readonly legs: readonly Leg[];
  readonly waypoints: readonly Waypoint[];
  readonly path: readonly number[];
};

const root = new URL("../../", import.meta.url);
const width = 1024;
const height = 768;
/** Contours lose detail a phone could not show anyway; the routes stay close to the 3D lines. */
const contourTolerance = 0.9;
const routeTolerance = 0.3;

const separator = /\s+/u;
const negativeGap = / -/gu;
const leadingMove = /^m/u;
const routeSuffix = / Route$/u;

/** How far `p` lies from the line through `a` and `b`, or from `a` when the two meet. */
function offset([px, py]: Point, [ax, ay]: Point, [bx, by]: Point): number {
  const length = Math.hypot(bx - ax, by - ay);
  // A closed contour starts where it ends; measure from that point instead of a line.
  return length === 0
    ? Math.hypot(px - ax, py - ay)
    : Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length;
}

/** The point between `first` and `last` furthest from their chord, if any is beyond `tolerance`. */
function furthest(points: readonly Point[], first: number, last: number, tolerance: number) {
  const a = points[first] ?? [0, 0];
  const b = points[last] ?? [0, 0];
  let worst = -1;
  let worstDistance = tolerance;
  for (let i = first + 1; i < last; i += 1) {
    const distance = offset(points[i] ?? [0, 0], a, b);
    if (distance > worstDistance) {
      worst = i;
      worstDistance = distance;
    }
  }
  return worst;
}

/** Ramer–Douglas–Peucker simplification of an open polyline. */
function simplify(points: readonly Point[], tolerance: number): Point[] {
  if (points.length < 3) {
    return [...points];
  }
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  while (stack.length > 0) {
    const [first, last] = stack.pop() ?? [0, 0];
    const worst = furthest(points, first, last, tolerance);
    if (worst > 0) {
      keep[worst] = 1;
      stack.push([first, worst], [worst, last]);
    }
  }
  return points.filter((_, i) => keep[i] === 1);
}

/** Writes polylines as a path with relative moves, which compresses well. */
function pathData(lines: readonly Point[][], decimals: number): string {
  const factor = 10 ** decimals;
  const round = (value: number) => Math.round(value * factor) / factor;
  const command = ["m", "l"];
  let x = 0;
  let y = 0;
  const parts: string[] = [];
  for (const point of lines.flatMap((line) => line.map((p, i) => [p, i] as const))) {
    const [[px, py], i] = point;
    const nx = round(px);
    const ny = round(py);
    parts.push(`${command[i] ?? " "}${round(nx - x)} ${round(ny - y)}`);
    x = nx;
    y = ny;
  }
  return parts.join("").replace(negativeGap, "-").replace(leadingMove, "M");
}

/** The polylines of one absolute M/L path from the contour SVG. */
function polylines(d: string): Point[][] {
  return d
    .split("M")
    .filter((part) => part.trim() !== "")
    .map((part) =>
      part.split("L").map((pair) => {
        const [x, y] = pair.trim().split(separator).map(Number);
        return [x ?? 0, y ?? 0] as const;
      }),
    );
}

function contourPath(source: string, kind: "minor" | "index"): string {
  const d = new RegExp(`<path class="${kind}" d="([^"]*)"`, "u").exec(source)?.[1] ?? "";
  const lines = polylines(d)
    .map((line) => simplify(line, contourTolerance))
    .filter((line) => line.length > 2);
  return pathData(lines, 0);
}

function walkedPath(route: Route): string {
  const start = route.legs.find((leg) => leg.mode === "walk")?.startIndex ?? 0;
  const points: Point[] = [];
  for (let i = start; i < route.path.length / 3; i += 1) {
    points.push([(route.path[i * 3] ?? 0) * width, (route.path[i * 3 + 1] ?? 0) * height]);
  }
  return pathData([simplify(points, routeTolerance)], 1);
}

const svg = await readFile(new URL("public/terrain/kilimanjaro-contours.svg", root), "utf8");
const { routes } = JSON.parse(
  await readFile(new URL("public/terrain/routes.json", root), "utf8"),
) as { routes: Route[] };

/** A contour layer as its own SVG file; the page uses it as a CSS mask and colours it per look. */
function contourFile(kind: "minor" | "index", strokeWidth: number): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path d="${contourPath(svg, kind)}" fill="none" stroke="#000" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/></svg>\n`;
}

const data = {
  source: "scripts/mountain/build-poster.ts",
  width,
  height,
  routes: routes.map((route) => ({
    slug: route.slug,
    family: route.routeSlug,
    name: route.name.replace(routeSuffix, ""),
    days: route.days,
    href: route.href,
    path: walkedPath(route),
  })),
};

await mkdir(new URL("public/mountain/", root), { recursive: true });
await Promise.all([
  writeFile(new URL("public/mountain/contours-minor.svg", root), contourFile("minor", 0.7)),
  writeFile(new URL("public/mountain/contours-index.svg", root), contourFile("index", 1.2)),
  writeFile(
    new URL("src/features/mountain/poster-data.json", root),
    `${JSON.stringify(data, null, 2)}\n`,
  ),
]);
