// Minimal PNG reader and writer, so the terrain scripts need no npm packages.
// Reads 8-bit non-interlaced greyscale, RGB and RGBA (what terrarium tiles are);
// writes 8-bit RGB(A).
import { crc32, deflateSync, inflateSync } from "node:zlib";
import { item } from "./indexing.ts";

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const FILTER_COUNT = 5;
const CHANNELS_BY_COLOUR_TYPE: Record<number, number> = { 0: 1, 2: 3, 6: 4 };

export type DecodedImage = {
  width: number;
  height: number;
  channels: number;
  data: Uint8Array;
};

type Header = Omit<DecodedImage, "data">;

/** Row layout shared by the filter and unfilter passes. */
type Rows = { bytes: Uint8Array; rowBytes: number; bpp: number };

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
  if (pa <= pb && pa <= pc) {
    return a;
  }
  return pb <= pc ? b : c;
}

/** The value PNG filter `filter` predicts for byte `x` of row `y`, from already known bytes. */
function predict(filter: number, rows: Rows, y: number, x: number): number {
  const { bytes, rowBytes, bpp } = rows;
  const at = y * rowBytes + x;
  const a = x >= bpp ? item(bytes, at - bpp) : 0;
  const b = y > 0 ? item(bytes, at - rowBytes) : 0;
  switch (filter) {
    case 1:
      return a;
    case 2:
      return b;
    case 3:
      return Math.floor((a + b) / 2);
    case 4:
      return paeth(a, b, x >= bpp && y > 0 ? item(bytes, at - rowBytes - bpp) : 0);
    default:
      return 0;
  }
}

function readHeader(data: Buffer): Header {
  const depth = data.readUInt8(8);
  const colour = data.readUInt8(9);
  const interlace = data.readUInt8(12);
  if (depth !== 8 || interlace !== 0) {
    throw new Error(`unsupported PNG (depth ${depth}, interlace ${interlace})`);
  }
  const channels = CHANNELS_BY_COLOUR_TYPE[colour];
  if (channels === undefined) {
    throw new Error(`unsupported PNG colour type ${colour}`);
  }
  return { width: data.readUInt32BE(0), height: data.readUInt32BE(4), channels };
}

/** Splits a PNG into its header and the concatenated, still compressed image data. */
function readChunks(buf: Buffer): { header: Header; compressed: Buffer } {
  let header: Header | undefined;
  const idat: Buffer[] = [];
  let pos = SIGNATURE.length;
  let type = "";
  while (pos < buf.length && type !== "IEND") {
    const len = buf.readUInt32BE(pos);
    type = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      header = readHeader(data);
    } else if (type === "IDAT") {
      idat.push(data);
    }
    pos += 12 + len;
  }
  if (header === undefined) {
    throw new Error("PNG has no IHDR chunk");
  }
  return { header, compressed: Buffer.concat(idat) };
}

/** Decodes an 8-bit, non-interlaced greyscale, RGB or RGBA PNG. */
export function decodePng(file: Uint8Array): DecodedImage {
  const buf = Buffer.from(file);
  if (!buf.subarray(0, SIGNATURE.length).equals(SIGNATURE)) {
    throw new Error("not a PNG");
  }
  const { header, compressed } = readChunks(buf);
  const raw = inflateSync(compressed);
  const rowBytes = header.width * header.channels;
  const rows: Rows = {
    bytes: new Uint8Array(rowBytes * header.height),
    rowBytes,
    bpp: header.channels,
  };
  for (let y = 0; y < header.height; y += 1) {
    const src = y * (rowBytes + 1);
    const filter = item(raw, src);
    for (let x = 0; x < rowBytes; x += 1) {
      rows.bytes[y * rowBytes + x] = (item(raw, src + 1 + x) + predict(filter, rows, y, x)) % 256;
    }
  }
  return { ...header, data: rows.bytes };
}

/** Writes row `y` filtered with `filter` into `out`; returns the sum of absolute residuals. */
function filterRow(rows: Rows, y: number, filter: number, out: Uint8Array): number {
  let score = 0;
  for (let x = 0; x < rows.rowBytes; x += 1) {
    const residual =
      (item(rows.bytes, y * rows.rowBytes + x) - predict(filter, rows, y, x) + 256) % 256;
    out[x] = residual;
    score += residual < 128 ? residual : 256 - residual;
  }
  return score;
}

/** Filters each row with the PNG filter that gives the smallest sum of absolute bytes. */
function filterRows(rows: Rows, rowCount: number): Buffer {
  const { rowBytes } = rows;
  const out = Buffer.alloc((rowBytes + 1) * rowCount);
  const candidate = new Uint8Array(rowBytes);
  const best = new Uint8Array(rowBytes);
  for (let y = 0; y < rowCount; y += 1) {
    let bestScore = Number.POSITIVE_INFINITY;
    let bestFilter = 0;
    for (let filter = 0; filter < FILTER_COUNT; filter += 1) {
      const score = filterRow(rows, y, filter, candidate);
      if (score < bestScore) {
        bestScore = score;
        bestFilter = filter;
        best.set(candidate);
      }
    }
    out[y * (rowBytes + 1)] = bestFilter;
    out.set(best, y * (rowBytes + 1) + 1);
  }
  return out;
}

/** Encodes 8-bit RGB (channels 3) or RGBA (channels 4) pixels. */
export function encodeRgb(
  width: number,
  height: number,
  pixels: Uint8Array,
  channels: 3 | 4 = 3,
): Buffer {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = channels === 4 ? 6 : 2;
  const filtered = filterRows({ bytes: pixels, rowBytes: width * channels, bpp: channels }, height);
  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(filtered, { level: 9, memLevel: 9 })),
    chunk("IEND", new Uint8Array(0)),
  ]);
}
