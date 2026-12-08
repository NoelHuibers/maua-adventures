// Minimal PNG reader and writer, so the terrain scripts need no npm packages.
// Reads 8-bit non-interlaced greyscale, RGB and RGBA (what terrarium tiles are);
// writes 8-bit RGB(A) and 16-bit greyscale.
import { deflateSync, inflateSync } from "node:zlib";

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = (() => {
	const table = new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
		table[n] = c >>> 0;
	}
	return table;
})();

function crc32(buf: Uint8Array): number {
	let c = 0xffffffff;
	for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array): Buffer {
	const len = Buffer.alloc(4);
	len.writeUInt32BE(data.length);
	const body = Buffer.concat([Buffer.from(type, "ascii"), Buffer.from(data)]);
	const crc = Buffer.alloc(4);
	crc.writeUInt32BE(crc32(body));
	return Buffer.concat([len, body, crc]);
}

function paeth(a: number, b: number, c: number): number {
	const p = a + b - c;
	const pa = Math.abs(p - a);
	const pb = Math.abs(p - b);
	const pc = Math.abs(p - c);
	if (pa <= pb && pa <= pc) return a;
	return pb <= pc ? b : c;
}

export interface DecodedImage {
	width: number;
	height: number;
	channels: number;
	data: Uint8Array;
}

/** Decodes an 8-bit, non-interlaced greyscale, RGB or RGBA PNG. */
export function decodePng(file: Uint8Array): DecodedImage {
	const buf = Buffer.from(file);
	if (!buf.subarray(0, 8).equals(SIGNATURE)) throw new Error("not a PNG");
	let pos = 8;
	let width = 0;
	let height = 0;
	let channels = 0;
	const idat: Buffer[] = [];
	while (pos < buf.length) {
		const len = buf.readUInt32BE(pos);
		const type = buf.toString("ascii", pos + 4, pos + 8);
		const data = buf.subarray(pos + 8, pos + 8 + len);
		if (type === "IHDR") {
			width = data.readUInt32BE(0);
			height = data.readUInt32BE(4);
			const depth = data[8];
			const colour = data[9];
			if (depth !== 8 || data[12] !== 0) throw new Error(`unsupported PNG (depth ${depth}, interlace ${data[12]})`);
			channels = ({ 0: 1, 2: 3, 6: 4 } as Record<number, number>)[colour] ?? 0;
			if (!channels) throw new Error(`unsupported PNG colour type ${colour}`);
		} else if (type === "IDAT") {
			idat.push(data);
		} else if (type === "IEND") {
			break;
		}
		pos += 12 + len;
	}
	const raw = inflateSync(Buffer.concat(idat));
	const stride = width * channels;
	const out = new Uint8Array(stride * height);
	for (let y = 0; y < height; y++) {
		const filter = raw[y * (stride + 1)];
		const src = y * (stride + 1) + 1;
		const dst = y * stride;
		for (let x = 0; x < stride; x++) {
			const a = x >= channels ? out[dst + x - channels] : 0;
			const b = y > 0 ? out[dst - stride + x] : 0;
			const c = x >= channels && y > 0 ? out[dst - stride + x - channels] : 0;
			let v = raw[src + x];
			if (filter === 1) v += a;
			else if (filter === 2) v += b;
			else if (filter === 3) v += (a + b) >> 1;
			else if (filter === 4) v += paeth(a, b, c);
			out[dst + x] = v & 0xff;
		}
	}
	return { width, height, channels, data: out };
}

/** Filters each row with the PNG filter that gives the smallest sum of absolute bytes. */
function filterRows(bytes: Uint8Array, rowBytes: number, rows: number, bpp: number): Buffer {
	const out = Buffer.alloc((rowBytes + 1) * rows);
	const candidate = new Uint8Array(rowBytes);
	const best = new Uint8Array(rowBytes);
	for (let y = 0; y < rows; y++) {
		const row = y * rowBytes;
		let bestScore = Number.POSITIVE_INFINITY;
		let bestFilter = 0;
		for (let f = 0; f < 5; f++) {
			let score = 0;
			for (let x = 0; x < rowBytes; x++) {
				const a = x >= bpp ? bytes[row + x - bpp] : 0;
				const b = y > 0 ? bytes[row - rowBytes + x] : 0;
				const c = x >= bpp && y > 0 ? bytes[row - rowBytes + x - bpp] : 0;
				const v = bytes[row + x];
				const pred = f === 0 ? 0 : f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : paeth(a, b, c);
				const r = (v - pred) & 0xff;
				candidate[x] = r;
				score += r < 128 ? r : 256 - r;
			}
			if (score < bestScore) {
				bestScore = score;
				bestFilter = f;
				best.set(candidate);
			}
		}
		out[y * (rowBytes + 1)] = bestFilter;
		out.set(best, y * (rowBytes + 1) + 1);
	}
	return out;
}

function assemble(width: number, height: number, depth: number, colour: number, filtered: Buffer): Buffer {
	const ihdr = Buffer.alloc(13);
	ihdr.writeUInt32BE(width, 0);
	ihdr.writeUInt32BE(height, 4);
	ihdr[8] = depth;
	ihdr[9] = colour;
	return Buffer.concat([
		SIGNATURE,
		chunk("IHDR", ihdr),
		chunk("IDAT", deflateSync(filtered, { level: 9, memLevel: 9 })),
		chunk("IEND", new Uint8Array(0)),
	]);
}

/** Encodes 16-bit greyscale samples (big-endian in the file, as PNG requires). */
export function encodeGrey16(width: number, height: number, samples: Uint16Array): Buffer {
	const bytes = new Uint8Array(width * height * 2);
	for (let i = 0; i < samples.length; i++) {
		bytes[i * 2] = samples[i] >> 8;
		bytes[i * 2 + 1] = samples[i] & 0xff;
	}
	return assemble(width, height, 16, 0, filterRows(bytes, width * 2, height, 2));
}

/** Encodes 8-bit RGB (channels 3) or RGBA (channels 4) pixels. */
export function encodeRgb(width: number, height: number, pixels: Uint8Array, channels: 3 | 4 = 3): Buffer {
	return assemble(width, height, 8, channels === 4 ? 6 : 2, filterRows(pixels, width * channels, height, channels));
}
