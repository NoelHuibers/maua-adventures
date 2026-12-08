// Downloads AWS Terrain Tiles (terrarium encoding) around Kilimanjaro and writes the
// heightmap the 3D mountain is built from.
//
//   node scripts/terrain/build-heightmap.ts
//
// Tiles are cached in $MAUA_TERRAIN_CACHE (default /tmp/claude-1001/maua-terrain/tiles), outside
// the repository. Output: public/terrain/kilimanjaro-1024.png, kilimanjaro-512.png and
// kilimanjaro.json.
//
// The PNGs are RGB with the elevation split over two bytes, like Mapzen's terrarium tiles, so a
// browser can read them exactly: createImageBitmap(blob, { colorSpaceConversion: "none",
// premultiplyAlpha: "none" }), draw to a canvas, getImageData, then
// metres = (R * 256 + G) / scale. A 16-bit greyscale PNG would be smaller but browsers reduce
// it to 8 bits on decode.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
	BBOX,
	CENTRE,
	ELEVATION_SCALE,
	fromNormalised,
	HEIGHT,
	METRES_PER_PIXEL,
	TILE_ZOOM,
	WIDTH,
} from "./geo.ts";
import { decodePng, encodeRgb } from "./png.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT_DIR = join(ROOT, "public", "terrain");
const CACHE = process.env.MAUA_TERRAIN_CACHE ?? "/tmp/claude-1001/maua-terrain/tiles";
const TILE_URL = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium";
const TILE = 256;

function lonToTileX(lon: number, z: number): number {
	return ((lon + 180) / 360) * 2 ** z;
}

function latToTileY(lat: number, z: number): number {
	const r = (lat * Math.PI) / 180;
	return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** z;
}

async function tile(z: number, x: number, y: number): Promise<Uint8Array> {
	const path = join(CACHE, String(z), String(x), `${y}.png`);
	try {
		return await readFile(path);
	} catch {
		const res = await fetch(`${TILE_URL}/${z}/${x}/${y}.png`);
		if (!res.ok) throw new Error(`tile ${z}/${x}/${y}: HTTP ${res.status}`);
		const bytes = new Uint8Array(await res.arrayBuffer());
		await mkdir(dirname(path), { recursive: true });
		await writeFile(path, bytes);
		return bytes;
	}
}

/** Stitches the tiles covering the bounding box into one elevation grid in metres. */
async function mosaic() {
	const z = TILE_ZOOM;
	const x0 = Math.floor(lonToTileX(BBOX.west, z));
	const x1 = Math.floor(lonToTileX(BBOX.east, z));
	const y0 = Math.floor(latToTileY(BBOX.north, z));
	const y1 = Math.floor(latToTileY(BBOX.south, z));
	const w = (x1 - x0 + 1) * TILE;
	const h = (y1 - y0 + 1) * TILE;
	const grid = new Float32Array(w * h);
	for (let ty = y0; ty <= y1; ty++) {
		for (let tx = x0; tx <= x1; tx++) {
			const img = decodePng(await tile(z, tx, ty));
			for (let py = 0; py < TILE; py++) {
				for (let px = 0; px < TILE; px++) {
					const i = (py * TILE + px) * img.channels;
					// Terrarium: metres = R * 256 + G + B / 256 - 32768.
					const metres = img.data[i] * 256 + img.data[i + 1] + img.data[i + 2] / 256 - 32768;
					grid[((ty - y0) * TILE + py) * w + (tx - x0) * TILE + px] = metres;
				}
			}
		}
	}
	console.log(`read ${(x1 - x0 + 1) * (y1 - y0 + 1)} tiles at zoom ${z}`);
	return { grid, w, h, originX: x0 * TILE, originY: y0 * TILE };
}

/** Resamples the Web Mercator mosaic onto the square-metre grid with bicubic-ish smoothing. */
function resample(m: Awaited<ReturnType<typeof mosaic>>, width: number, height: number): Float32Array {
	const out = new Float32Array(width * height);
	const z = TILE_ZOOM;
	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			const { lat, lon } = fromNormalised((x + 0.5) / width, (y + 0.5) / height);
			const gx = lonToTileX(lon, z) * TILE - m.originX - 0.5;
			const gy = latToTileY(lat, z) * TILE - m.originY - 0.5;
			out[y * width + x] = catmullRom(m.grid, m.w, m.h, gx, gy);
		}
	}
	return out;
}

function cubic(p0: number, p1: number, p2: number, p3: number, t: number): number {
	return (
		p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0)))
	);
}

function catmullRom(grid: Float32Array, w: number, h: number, gx: number, gy: number): number {
	const ix = Math.floor(gx);
	const iy = Math.floor(gy);
	const at = (x: number, y: number) =>
		grid[Math.min(Math.max(y, 0), h - 1) * w + Math.min(Math.max(x, 0), w - 1)];
	const rows: number[] = [];
	for (let j = -1; j <= 2; j++) {
		rows.push(cubic(at(ix - 1, iy + j), at(ix, iy + j), at(ix + 1, iy + j), at(ix + 2, iy + j), gx - ix));
	}
	return cubic(rows[0], rows[1], rows[2], rows[3], gy - iy);
}

/** Box-downsamples by an integer factor. */
function downsample(src: Float32Array, w: number, h: number, f: number): Float32Array {
	const ow = w / f;
	const oh = h / f;
	const out = new Float32Array(ow * oh);
	for (let y = 0; y < oh; y++) {
		for (let x = 0; x < ow; x++) {
			let sum = 0;
			for (let j = 0; j < f; j++) for (let i = 0; i < f; i++) sum += src[(y * f + j) * w + x * f + i];
			out[y * ow + x] = sum / (f * f);
		}
	}
	return out;
}

/** Packs metres * scale into R (high byte) and G (low byte); B stays 0. */
function toRgb(grid: Float32Array, scale: number): Uint8Array {
	const out = new Uint8Array(grid.length * 3);
	for (let i = 0; i < grid.length; i++) {
		const v = Math.max(0, Math.min(65535, Math.round(grid[i] * scale)));
		out[i * 3] = v >> 8;
		out[i * 3 + 1] = v & 0xff;
	}
	return out;
}

function range(grid: Float32Array) {
	let min = Number.POSITIVE_INFINITY;
	let max = Number.NEGATIVE_INFINITY;
	let maxAt = 0;
	for (let i = 0; i < grid.length; i++) {
		if (grid[i] < min) min = grid[i];
		if (grid[i] > max) {
			max = grid[i];
			maxAt = i;
		}
	}
	return { min, max, maxAt };
}

const m = await mosaic();
const full = resample(m, WIDTH, HEIGHT);
const half = downsample(full, WIDTH, HEIGHT, 2);
const { min, max, maxAt } = range(full);
const peak = fromNormalised(((maxAt % WIDTH) + 0.5) / WIDTH, (Math.floor(maxAt / WIDTH) + 0.5) / HEIGHT);

await mkdir(OUT_DIR, { recursive: true });
const files = [
	// Full size for desktop: whole metres are enough once the app smooths the normals.
	{ name: "kilimanjaro-1024.png", width: WIDTH, height: HEIGHT, grid: full, metresPerPixel: METRES_PER_PIXEL, scale: 1 },
	// Half size for phones and for the mesh itself: half-metre steps.
	{ name: "kilimanjaro-512.png", width: WIDTH / 2, height: HEIGHT / 2, grid: half, metresPerPixel: METRES_PER_PIXEL * 2, scale: ELEVATION_SCALE },
];
for (const f of files) {
	const png = encodeRgb(f.width, f.height, toRgb(f.grid, f.scale));
	await writeFile(join(OUT_DIR, f.name), png);
	console.log(`${f.name}: ${f.width}x${f.height}, ${(png.length / 1024).toFixed(0)} KB`);
}

const meta = {
	name: "Kilimanjaro heightmap",
	generated: new Date().toISOString().slice(0, 10),
	generator: "scripts/terrain/build-heightmap.ts",
	source: {
		dataset: "Terrain Tiles on AWS Open Data (Mapzen/Tilezen terrarium encoding)",
		url: `${TILE_URL}/{z}/{x}/{y}.png`,
		zoom: TILE_ZOOM,
		attribution: "public/terrain/ATTRIBUTION.md",
	},
	projection:
		"Local equirectangular around the centre with square pixels in metres. North is up (row 0), west is left (column 0).",
	centre: CENTRE,
	bbox: {
		west: +BBOX.west.toFixed(6),
		east: +BBOX.east.toFixed(6),
		north: +BBOX.north.toFixed(6),
		south: +BBOX.south.toFixed(6),
	},
	sizeMetres: { width: WIDTH * METRES_PER_PIXEL, height: HEIGHT * METRES_PER_PIXEL },
	encoding: {
		format: "PNG, 8-bit RGB; elevation split over R (high byte) and G (low byte), B unused",
		decode: "elevation_m = (R * 256 + G) / scale, with scale per file below",
		browser:
			'createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" }) and read the pixels on the CPU. Do not sample the PNG with GPU filtering: interpolating split bytes gives garbage.',
	},
	elevation: {
		minM: +min.toFixed(1),
		maxM: +max.toFixed(1),
		highestPixel: { lat: +peak.lat.toFixed(5), lon: +peak.lon.toFixed(5) },
		note: "Uhuru Peak is 5,895 m; the DEM is smoothed at this resolution, so the highest pixel is a little lower.",
	},
	files: files.map((f) => ({ file: f.name, width: f.width, height: f.height, metresPerPixel: f.metresPerPixel, scale: f.scale })),
};
await writeFile(join(OUT_DIR, "kilimanjaro.json"), `${JSON.stringify(meta, null, "\t")}\n`);
console.log(`elevation ${min.toFixed(0)}..${max.toFixed(0)} m, highest pixel at ${peak.lat.toFixed(4)}, ${peak.lon.toFixed(4)}`);
