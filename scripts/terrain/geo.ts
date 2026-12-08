// The heightmap's frame, shared by every terrain script. Pixels are square in metres:
// near the equator one degree of longitude and one of latitude are almost the same length,
// and a flat local projection around the centre is accurate to well under a pixel.

import { item } from "./indexing.ts";

export const CENTRE = { lat: -3.1, lon: 37.325 };
/** Metres per pixel of the full-size heightmap. */
export const METRES_PER_PIXEL = 52;
export const WIDTH = 1024;
export const HEIGHT = 768;
/** Zoom level of the terrarium tiles we read (about 38 m per tile pixel at this latitude). */
export const TILE_ZOOM = 12;
/** Elevation steps per metre in the half-size heightmap (the full-size one uses whole metres). */
export const ELEVATION_SCALE = 2;

const M_PER_DEG_LAT = 110_574;
const M_PER_DEG_LON = 111_320 * Math.cos((CENTRE.lat * Math.PI) / 180);

const HALF_W_M = (WIDTH * METRES_PER_PIXEL) / 2;
const HALF_H_M = (HEIGHT * METRES_PER_PIXEL) / 2;

export const BBOX = {
  west: CENTRE.lon - HALF_W_M / M_PER_DEG_LON,
  east: CENTRE.lon + HALF_W_M / M_PER_DEG_LON,
  north: CENTRE.lat + HALF_H_M / M_PER_DEG_LAT,
  south: CENTRE.lat - HALF_H_M / M_PER_DEG_LAT,
};

/**
 * Converts latitude/longitude to normalised map coordinates: x runs west to east and z north
 * to south, both 0..1 across the heightmap (z matches image rows, and three.js' +z axis).
 */
export function toNormalised(lat: number, lon: number): { x: number; z: number } {
  return {
    x: (lon - BBOX.west) / (BBOX.east - BBOX.west),
    z: (BBOX.north - lat) / (BBOX.north - BBOX.south),
  };
}

export function fromNormalised(x: number, z: number): { lat: number; lon: number } {
  return {
    lon: BBOX.west + x * (BBOX.east - BBOX.west),
    lat: BBOX.north - z * (BBOX.north - BBOX.south),
  };
}

/** Distance in metres between two points (flat approximation, fine at this scale). */
export function metresBetween(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const dx = (b.lon - a.lon) * M_PER_DEG_LON;
  const dy = (b.lat - a.lat) * M_PER_DEG_LAT;
  return Math.hypot(dx, dy);
}

/** A row-major grid of floats, `w` columns by `h` rows. */
export type Grid = { data: Float32Array; w: number; h: number };

/** Bilinear sample of a grid at fractional pixel coordinates. */
export function bilinear({ data, w, h }: Grid, px: number, py: number): number {
  const x = Math.min(Math.max(px, 0), w - 1);
  const y = Math.min(Math.max(py, 0), h - 1);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(x0 + 1, w - 1);
  const y1 = Math.min(y0 + 1, h - 1);
  const fx = x - x0;
  const fy = y - y0;
  const top = item(data, y0 * w + x0) * (1 - fx) + item(data, y0 * w + x1) * fx;
  const bottom = item(data, y1 * w + x0) * (1 - fx) + item(data, y1 * w + x1) * fx;
  return top * (1 - fy) + bottom * fy;
}
