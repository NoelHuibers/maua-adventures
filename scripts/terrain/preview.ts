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
import { decodePng, encodeRgb } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const meta = JSON.parse(await readFile(join(ROOT, "public/terrain/kilimanjaro.json"), "utf8"));
const routes = JSON.parse(await readFile(join(ROOT, "public/terrain/routes.json"), "utf8")).routes;
const f = meta.files[0];
const src = decodePng(await readFile(join(ROOT, "public/terrain", f.file)));
const W = src.width;
const H = src.height;
const dem = new Float32Array(W * H);
for (let i = 0; i < dem.length; i++) dem[i] = (src.data[i * 3] * 256 + src.data[i * 3 + 1]) / f.scale;

const COLS = 4;
const THUMB_W = W / COLS;
const THUMB_H = H / COLS;
const ROWS = Math.ceil(routes.length / COLS);
const OUT_W = W;
const OUT_H = H + ROWS * THUMB_H;
const out = new Uint8Array(OUT_W * OUT_H * 3);

function put(x: number, y: number, r: number, g: number, b: number, a = 1) {
	const xi = Math.round(x);
	const yi = Math.round(y);
	if (xi < 0 || yi < 0 || xi >= OUT_W || yi >= OUT_H) return;
	const i = (yi * OUT_W + xi) * 3;
	out[i] = out[i] * (1 - a) + r * a;
	out[i + 1] = out[i + 1] * (1 - a) + g * a;
	out[i + 2] = out[i + 2] * (1 - a) + b * a;
}

function disc(x: number, y: number, radius: number, c: number[]) {
	for (let j = -radius; j <= radius; j++)
		for (let i = -radius; i <= radius; i++) if (i * i + j * j <= radius * radius) put(x + i, y + j, c[0], c[1], c[2]);
}

// ---------------------------------------------------------------- relief

const at = (x: number, y: number) => dem[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))];
const relief = new Uint8Array(W * H * 3);
for (let y = 0; y < H; y++) {
	for (let x = 0; x < W; x++) {
		const e = at(x, y);
		const dx = (at(x + 1, y) - at(x - 1, y)) / (2 * f.metresPerPixel);
		const dy = (at(x, y + 1) - at(x, y - 1)) / (2 * f.metresPerPixel);
		// Light from the north-west, 45 degrees up.
		const nx = -dx;
		const ny = -dy;
		const len = Math.hypot(nx, ny, 1);
		const shade = Math.max(0, (nx * -0.5 + ny * -0.5 + 0.707) / len);
		const t = (e - 1000) / 4900;
		// Hypsometric tint: green lowlands, ochre moorland, grey rock, white summit.
		const stops = [
			[0, [92, 120, 78]],
			[0.35, [150, 140, 98]],
			[0.6, [140, 128, 118]],
			[0.85, [200, 196, 190]],
			[1, [250, 250, 250]],
		] as const;
		let c: readonly number[] = stops[stops.length - 1][1];
		for (let s = 1; s < stops.length; s++) {
			if (t <= stops[s][0]) {
				const k = (t - stops[s - 1][0]) / (stops[s][0] - stops[s - 1][0]);
				c = stops[s - 1][1].map((v, i) => v + (stops[s][1][i] - v) * Math.max(0, k));
				break;
			}
		}
		const contour = Math.floor(e / 500) !== Math.floor(at(x + 1, y) / 500) || Math.floor(e / 500) !== Math.floor(at(x, y + 1) / 500);
		const i = (y * W + x) * 3;
		for (let k = 0; k < 3; k++) relief[i + k] = Math.min(255, c[k] * (0.45 + 0.75 * shade) * (contour ? 0.7 : 1));
	}
}
out.set(relief, 0);

// ---------------------------------------------------------------- tiny bitmap font for labels

const GLYPHS: Record<string, string> = {
	A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
	F: "111100110100100", J: "001001001101010", V: "101101101101010", X: "101101010101101", Z: "111001010100111", G: "011100101101011", H: "101101111101101", I: "111010010010111", K: "101110100110101",
	L: "100100100100111", M: "101111111101101", N: "110101101101101", O: "010101101101010", P: "110101110100100",
	R: "110101110110101", S: "011100010001110", T: "111010010010010", U: "101101101101111", W: "101101111111101",
	Y: "101101010010010", "0": "111101101101111", "1": "010110010010111", "2": "110001010100111", "3": "110001010001110",
	"4": "101101111001001", "5": "111100110001110", "6": "011100111101111", "7": "111001010010010", "8": "111101111101111",
	"9": "111101111001110", " ": "000000000000000", "-": "000000111000000",
};

function text(s: string, x: number, y: number, scale: number, c: number[]) {
	let cx = x;
	for (const ch of s.toUpperCase()) {
		const g = GLYPHS[ch] ?? GLYPHS[" "];
		for (let j = 0; j < 5; j++)
			for (let i = 0; i < 3; i++)
				if (g[j * 3 + i] === "1")
					for (let sy = 0; sy < scale; sy++) for (let sx = 0; sx < scale; sx++) put(cx + i * scale + sx, y + j * scale + sy, c[0], c[1], c[2]);
		cx += 4 * scale;
	}
}

// ---------------------------------------------------------------- routes

function drawRoute(route: (typeof routes)[number], ox: number, oy: number, w: number, h: number, gradient: boolean) {
	const n = route.path.length / 3;
	const pts = Array.from({ length: n }, (_, i) => [ox + route.path[i * 3] * w, oy + route.path[i * 3 + 1] * h]);
	const driven = new Set<number>();
	route.legs.forEach((leg: { mode: string; startIndex: number }, k: number) => {
		const end = route.legs[k + 1]?.startIndex ?? n - 1;
		if (leg.mode === "drive") for (let i = leg.startIndex + 1; i <= end; i++) driven.add(i);
	});
	for (let i = 1; i < n; i++) {
		const t = i / (n - 1);
		if (driven.has(i)) {
			if (i % 3 === 0) disc(pts[i][0], pts[i][1], gradient ? 0 : 1, [20, 20, 20]);
			continue;
		}
		const c = gradient ? [255, Math.round(220 * (1 - t)), 0] : [214, 30, 30];
		const [x0, y0] = pts[i - 1];
		const [x1, y1] = pts[i];
		const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2));
		for (let s = 0; s <= steps; s++) {
			const x = x0 + ((x1 - x0) * s) / steps;
			const y = y0 + ((y1 - y0) * s) / steps;
			if (gradient) put(x, y, c[0], c[1], c[2]);
			else disc(x, y, 1, c);
		}
	}
	for (const wp of route.waypoints) disc(ox + wp.x * w, oy + wp.z * h, gradient ? 1 : 2, [255, 255, 255]);
}

for (const r of routes) drawRoute(r, 0, 0, W, H, false);
text("KILIMANJARO HEIGHTMAP AND ROUTES - 500 M CONTOURS", 12, 12, 2, [20, 20, 20]);

routes.forEach((r: (typeof routes)[number], k: number) => {
	const ox = (k % COLS) * THUMB_W;
	const oy = H + Math.floor(k / COLS) * THUMB_H;
	for (let y = 0; y < THUMB_H; y++)
		for (let x = 0; x < THUMB_W; x++) {
			const i = ((y * COLS) * W + x * COLS) * 3;
			put(ox + x, oy + y, relief[i], relief[i + 1], relief[i + 2]);
		}
	drawRoute(r, ox, oy, THUMB_W, THUMB_H, true);
	text(`${r.order + 1} ${r.name.replace(" Route", "")} ${r.days}`, ox + 6, oy + 6, 2, [20, 20, 20]);
	for (let y = 0; y < THUMB_H; y++) put(ox, oy + y, 0, 0, 0);
	for (let x = 0; x < THUMB_W; x++) put(ox + x, oy, 0, 0, 0);
});

const file = join(ROOT, "docs/design/terrain-preview.png");
await writeFile(file, encodeRgb(OUT_W, OUT_H, out));
console.log(`wrote ${file}`);
