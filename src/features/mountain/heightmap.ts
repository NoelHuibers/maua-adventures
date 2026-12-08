/**
 * The heightmap of public/terrain/ and the world it is drawn in. World units: the map is
 * `worldWidth` units wide and centred on the origin, x runs east, z runs south, y is up.
 * Map coordinates (`x`, `z` in 0..1) are those of routes.json: image columns and rows.
 */

/** Facts from public/terrain/kilimanjaro.json; a test keeps them in step with the file. */
export const terrainFacts = {
  minM: 1011.2,
  maxM: 5886.3,
  widthM: 53_248,
  heightM: 39_936,
} as const;

/** The two heightmap files: elevation = (R × 256 + G) / scale. */
export const heightmapFiles = {
  512: { url: "/terrain/kilimanjaro-512.png", width: 512, height: 384, scale: 2 },
  1024: { url: "/terrain/kilimanjaro-1024.png", width: 1024, height: 768, scale: 1 },
} as const;

/** Which heightmap a device loads. */
export type HeightmapSize = keyof typeof heightmapFiles;

/** Decoded elevations in metres, row by row from the north-west corner. */
export type Heightmap = {
  readonly width: number;
  readonly height: number;
  readonly metres: Float32Array;
};

/** The width of the terrain in world units. */
export const worldWidth = 10;

/** The depth (north–south) of the terrain in world units. */
export const worldDepth = (worldWidth * terrainFacts.heightM) / terrainFacts.widthM;

const metresPerUnit = terrainFacts.widthM / worldWidth;

/**
 * Elevations from the pixels of a heightmap PNG read without colour conversion (RGBA, as
 * `getImageData` returns them). Sampling the PNG on the GPU would blend the split bytes.
 */
export function decodeHeightmap(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
  scale: number,
): Heightmap {
  const metres = new Float32Array(width * height);
  for (let i = 0; i < metres.length; i += 1) {
    metres[i] = ((rgba[i * 4] ?? 0) * 256 + (rgba[i * 4 + 1] ?? 0)) / scale;
  }
  return { width, height, metres };
}

/** The elevation at map coordinates `x`, `z` (0..1), interpolated between pixel centres. */
export function sampleMetres(map: Heightmap, x: number, z: number): number {
  const px = Math.min(map.width - 1, Math.max(0, x * map.width - 0.5));
  const pz = Math.min(map.height - 1, Math.max(0, z * map.height - 0.5));
  const x0 = Math.floor(px);
  const z0 = Math.floor(pz);
  const x1 = Math.min(x0 + 1, map.width - 1);
  const z1 = Math.min(z0 + 1, map.height - 1);
  const fx = px - x0;
  const fz = pz - z0;
  const at = (col: number, row: number) => map.metres[row * map.width + col] ?? 0;
  const north = at(x0, z0) * (1 - fx) + at(x1, z0) * fx;
  const south = at(x0, z1) * (1 - fx) + at(x1, z1) * fx;
  return north * (1 - fz) + south * fz;
}

/** World height of an elevation for a vertical exaggeration. */
export function worldY(metres: number, exaggeration: number): number {
  return ((metres - terrainFacts.minM) / metresPerUnit) * exaggeration;
}

/** Elevation in metres of a world height; the inverse of `worldY`. */
export function metresAt(y: number, exaggeration: number): number {
  return (y / exaggeration) * metresPerUnit + terrainFacts.minM;
}

/** World position of map coordinates at an elevation. */
export function toWorld(
  x: number,
  z: number,
  metres: number,
  exaggeration: number,
): [number, number, number] {
  return [(x - 0.5) * worldWidth, worldY(metres, exaggeration), (z - 0.5) * worldDepth];
}

/** Vertex data of the displaced terrain plane, ready for a BufferGeometry. */
export type TerrainArrays = {
  readonly columns: number;
  readonly rows: number;
  readonly positions: Float32Array;
  readonly normals: Float32Array;
  readonly uvs: Float32Array;
  readonly elevations: Float32Array;
  readonly indices: Uint32Array;
};

function gridPositions(map: Heightmap, step: number, exaggeration: number) {
  const columns = Math.floor((map.width - 1) / step) + 1;
  const rows = Math.floor((map.height - 1) / step) + 1;
  const positions = new Float32Array(columns * rows * 3);
  const uvs = new Float32Array(columns * rows * 2);
  const elevations = new Float32Array(columns * rows);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const i = row * columns + col;
      const x = (col * step + 0.5) / map.width;
      const z = (row * step + 0.5) / map.height;
      const metres = map.metres[row * step * map.width + col * step] ?? 0;
      positions.set(toWorld(x, z, metres, exaggeration), i * 3);
      uvs.set([x, 1 - z], i * 2);
      elevations[i] = metres;
    }
  }
  return { columns, rows, positions, uvs, elevations };
}

/**
 * Normals from central differences on the full-resolution heightmap, so a coarse mesh keeps
 * the shading of the fine relief.
 */
function gridNormals(
  map: Heightmap,
  step: number,
  exaggeration: number,
  { columns, rows }: { readonly columns: number; readonly rows: number },
) {
  const normals = new Float32Array(columns * rows * 3);
  const cell = worldWidth / map.width;
  const at = (col: number, row: number) =>
    map.metres[
      Math.min(map.height - 1, Math.max(0, row)) * map.width +
        Math.min(map.width - 1, Math.max(0, col))
    ] ?? 0;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const c = col * step;
      const r = row * step;
      const dx = worldY(at(c + 1, r), exaggeration) - worldY(at(c - 1, r), exaggeration);
      const dz = worldY(at(c, r + 1), exaggeration) - worldY(at(c, r - 1), exaggeration);
      const nx = -dx;
      const ny = 2 * cell;
      const nz = -dz;
      const length = Math.hypot(nx, ny, nz);
      normals.set([nx / length, ny / length, nz / length], (row * columns + col) * 3);
    }
  }
  return normals;
}

function gridIndices(columns: number, rows: number): Uint32Array {
  const indices = new Uint32Array((columns - 1) * (rows - 1) * 6);
  let k = 0;
  for (let row = 0; row < rows - 1; row += 1) {
    for (let col = 0; col < columns - 1; col += 1) {
      const a = row * columns + col;
      const b = a + 1;
      const d = a + columns;
      const e = d + 1;
      indices.set([a, d, b, b, d, e], k);
      k += 6;
    }
  }
  return indices;
}

/** Builds the terrain plane; `step` skips heightmap pixels (2 = every second pixel). */
export function terrainArrays(map: Heightmap, step: number, exaggeration: number): TerrainArrays {
  const { columns, rows, positions, uvs, elevations } = gridPositions(map, step, exaggeration);
  return {
    columns,
    rows,
    positions,
    uvs,
    elevations,
    normals: gridNormals(map, step, exaggeration, { columns, rows }),
    indices: gridIndices(columns, rows),
  };
}
