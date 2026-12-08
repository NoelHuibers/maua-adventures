// Renders the heightmap and every route to docs/design/terrain-preview.png, to check by eye
// that the routes sit on the mountain and run in the right order.
//
//   node scripts/terrain/preview.ts
//
// Top: shaded relief with 500 m contours and all routes in red, waypoints as white dots, legs
// driven by car (gate to trailhead) dotted black.
// Below: one small map per route variant, the line running from yellow (start) to red (end),
// with its name, so a reversed or jumping route is easy to spot.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { item } from "./indexing.ts";
import { decodePng, encodeRgb } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const { routes } = JSON.parse(await readFile(join(ROOT, "public/terrain/routes.json"), "utf8"));
const [f] = meta.files;
const src = decodePng(await readFile(join(ROOT, "public/terrain", f.file)));
const W = src.width;
const H = src.height;
const dem = new Float32Array(W * H);
for (let i = 0; i < dem.length; i += 1) {
  dem[i] = (item(src.data, i * 3) * 256 + item(src.data, i * 3 + 1)) / f.scale;
}

const COLS = 4;
const THUMB_W = W / COLS;
const THUMB_H = H / COLS;
const ROWS = Math.ceil(routes.length / COLS);
const OUT_W = W;
const OUT_H = H + ROWS * THUMB_H;
const out = new Uint8Array(OUT_W * OUT_H * 3);

type Rgb = ArrayLike<number>;
type Pt = readonly [number, number];

function put(x: number, y: number, c: Rgb, a = 1) {
  const xi = Math.round(x);
  const yi = Math.round(y);
  if (xi < 0 || yi < 0 || xi >= OUT_W || yi >= OUT_H) {
    return;
  }
  const i = (yi * OUT_W + xi) * 3;
  for (let k = 0; k < 3; k += 1) {
    out[i + k] = item(out, i + k) * (1 - a) + item(c, k) * a;
  }
}

function disc(x: number, y: number, radius: number, c: Rgb) {
  for (let j = -radius; j <= radius; j += 1) {
    for (let i = -radius; i <= radius; i += 1) {
      if (i * i + j * j <= radius * radius) {
        put(x + i, y + j, c);
      }
    }
  }
}

// ---------------------------------------------------------------- relief

/** Hypsometric tint: green lowlands, ochre moorland, grey rock, white summit. */
function tint(t: number): Rgb {
  const stops = [
    [0, [92, 120, 78]],
    [0.35, [150, 140, 98]],
    [0.6, [140, 128, 118]],
    [0.85, [200, 196, 190]],
    [1, [250, 250, 250]],
  ] as const;
  for (let s = 1; s < stops.length; s += 1) {
    const [t0, c0] = item(stops, s - 1);
    const [t1, c1] = item(stops, s);
    if (t <= t1) {
      const k = Math.max(0, (t - t0) / (t1 - t0));
      return c0.map((v, ch) => v + (item(c1, ch) - v) * k);
    }
  }
  return stops.at(-1)?.[1] ?? [255, 255, 255];
}

const at = (x: number, y: number) =>
  item(dem, Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x)));
const relief = new Uint8Array(W * H * 3);
for (let y = 0; y < H; y += 1) {
  for (let x = 0; x < W; x += 1) {
    const e = at(x, y);
    const dx = (at(x + 1, y) - at(x - 1, y)) / (2 * f.metresPerPixel);
    const dy = (at(x, y + 1) - at(x, y - 1)) / (2 * f.metresPerPixel);
    // Light from the north-west, 45 degrees up.
    const nx = -dx;
    const ny = -dy;
    const len = Math.hypot(nx, ny, 1);
    const shade = Math.max(0, (nx * -0.5 + ny * -0.5 + Math.SQRT1_2) / len);
    const c = tint((e - 1000) / 4900);
    const contour =
      Math.floor(e / 500) !== Math.floor(at(x + 1, y) / 500) ||
      Math.floor(e / 500) !== Math.floor(at(x, y + 1) / 500);
    const i = (y * W + x) * 3;
    for (let k = 0; k < 3; k += 1) {
      relief[i + k] = Math.min(255, item(c, k) * (0.45 + 0.75 * shade) * (contour ? 0.7 : 1));
    }
  }
}
out.set(relief, 0);

// ---------------------------------------------------------------- tiny bitmap font for labels

const BLANK = "000000000000000";
const GLYPHS: Record<string, string> = {
  A: "010101111101101",
  B: "110101110101110",
  C: "011100100100011",
  D: "110101101101110",
  E: "111100110100111",
  F: "111100110100100",
  J: "001001001101010",
  V: "101101101101010",
  X: "101101010101101",
  Z: "111001010100111",
  G: "011100101101011",
  H: "101101111101101",
  I: "111010010010111",
  K: "101110100110101",
  L: "100100100100111",
  M: "101111111101101",
  N: "110101101101101",
  O: "010101101101010",
  P: "110101110100100",
  R: "110101110110101",
  S: "011100010001110",
  T: "111010010010010",
  U: "101101101101111",
  W: "101101111111101",
  Y: "101101010010010",
  "0": "111101101101111",
  "1": "010110010010111",
  "2": "110001010100111",
  "3": "110001010001110",
  "4": "101101111001001",
  "5": "111100110001110",
  "6": "011100111101111",
  "7": "111001010010010",
  "8": "111101111101111",
  "9": "111101111001110",
  " ": "000000000000000",
  "-": "000000111000000",
};

type Point = { x: number; y: number };

function block(x: number, y: number, scale: number, c: Rgb) {
  for (let sy = 0; sy < scale; sy += 1) {
    for (let sx = 0; sx < scale; sx += 1) {
      put(x + sx, y + sy, c);
    }
  }
}

function glyph(g: string, origin: Point, scale: number, c: Rgb) {
  for (let j = 0; j < 5; j += 1) {
    for (let i = 0; i < 3; i += 1) {
      if (g[j * 3 + i] === "1") {
        block(origin.x + i * scale, origin.y + j * scale, scale, c);
      }
    }
  }
}

function text(s: string, origin: Point, scale: number, c: Rgb) {
  let { x } = origin;
  for (const ch of s.toUpperCase()) {
    glyph(GLYPHS[ch] ?? BLANK, { x, y: origin.y }, scale, c);
    x += 4 * scale;
  }
}

// ---------------------------------------------------------------- routes

/** The parts of a routes.json entry the preview draws. */
type Route = {
  name: string;
  order: number;
  days: number;
  path: number[];
  legs: { mode: string; startIndex: number }[];
  waypoints: { x: number; z: number }[];
};
type Frame = { ox: number; oy: number; w: number; h: number };

/** Path indices that belong to legs driven by car rather than walked. */
function drivenIndices(route: Route, n: number): Set<number> {
  const driven = new Set<number>();
  route.legs.forEach((leg, k) => {
    const end = route.legs[k + 1]?.startIndex ?? n - 1;
    if (leg.mode === "drive") {
      for (let i = leg.startIndex + 1; i <= end; i += 1) {
        driven.add(i);
      }
    }
  });
  return driven;
}

function segment(from: Pt, to: Pt, c: Rgb, thin: boolean) {
  const [x0, y0] = from;
  const [x1, y1] = to;
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
  for (let s = 0; s <= steps; s += 1) {
    const x = x0 + ((x1 - x0) * s) / steps;
    const y = y0 + ((y1 - y0) * s) / steps;
    if (thin) {
      put(x, y, c);
    } else {
      disc(x, y, 1, c);
    }
  }
}

function drawRoute(route: Route, frame: Frame, gradient: boolean) {
  const { ox, oy, w, h } = frame;
  const n = route.path.length / 3;
  const pts = Array.from(
    { length: n },
    (_, i): Pt => [ox + item(route.path, i * 3) * w, oy + item(route.path, i * 3 + 1) * h],
  );
  const driven = drivenIndices(route, n);
  for (let i = 1; i < n; i += 1) {
    if (!driven.has(i)) {
      const t = i / (n - 1);
      const c = gradient ? [255, Math.round(220 * (1 - t)), 0] : [214, 30, 30];
      segment(item(pts, i - 1), item(pts, i), c, gradient);
    } else if (i % 3 === 0) {
      const [x, y] = item(pts, i);
      disc(x, y, gradient ? 0 : 1, [20, 20, 20]);
    }
  }
  for (const wp of route.waypoints) {
    disc(ox + wp.x * w, oy + wp.z * h, gradient ? 1 : 2, [255, 255, 255]);
  }
}

for (const r of routes) {
  drawRoute(r, { ox: 0, oy: 0, w: W, h: H }, false);
}
text("KILIMANJARO HEIGHTMAP AND ROUTES - 500 M CONTOURS", { x: 12, y: 12 }, 2, [20, 20, 20]);

routes.forEach((r: Route, k: number) => {
  const ox = (k % COLS) * THUMB_W;
  const oy = H + Math.floor(k / COLS) * THUMB_H;
  for (let y = 0; y < THUMB_H; y += 1) {
    for (let x = 0; x < THUMB_W; x += 1) {
      const i = (y * COLS * W + x * COLS) * 3;
      put(ox + x, oy + y, relief.subarray(i, i + 3));
    }
  }
  drawRoute(r, { ox, oy, w: THUMB_W, h: THUMB_H }, true);
  text(
    `${r.order + 1} ${r.name.replace(" Route", "")} ${r.days}`,
    { x: ox + 6, y: oy + 6 },
    2,
    [20, 20, 20],
  );
  for (let y = 0; y < THUMB_H; y += 1) {
    put(ox, oy + y, [0, 0, 0]);
  }
  for (let x = 0; x < THUMB_W; x += 1) {
    put(ox + x, oy, [0, 0, 0]);
  }
});

const file = join(ROOT, "docs/design/terrain-preview.png");
await writeFile(file, encodeRgb(OUT_W, OUT_H, out));
console.log(`wrote ${file}`);
