import { describe, expect, it } from "vitest";
import meta from "../../../public/terrain/kilimanjaro.json" with { type: "json" };
import {
  decodeHeightmap,
  heightmapFiles,
  metresAt,
  sampleMetres,
  terrainArrays,
  terrainFacts,
  toWorld,
  worldDepth,
  worldWidth,
  worldY,
} from "./heightmap.ts";

/** RGBA pixels that encode the given elevations with a scale. */
function encode(metres: readonly number[], scale: number): Uint8ClampedArray {
  const rgba = new Uint8ClampedArray(metres.length * 4);
  metres.forEach((value, i) => {
    const raw = Math.round(value * scale);
    rgba.set([Math.floor(raw / 256), raw % 256, 0, 255], i * 4);
  });
  return rgba;
}

describe("heightmap facts", () => {
  it("match public/terrain/kilimanjaro.json", () => {
    expect(terrainFacts).toEqual({
      minM: meta.elevation.minM,
      maxM: meta.elevation.maxM,
      widthM: meta.sizeMetres.width,
      heightM: meta.sizeMetres.height,
    });
    for (const file of meta.files) {
      const size = file.width === 1024 ? 1024 : 512;
      expect(heightmapFiles[size]).toEqual({
        url: `/terrain/${file.file}`,
        width: file.width,
        height: file.height,
        scale: file.scale,
      });
    }
  });
});

describe("decodeHeightmap", () => {
  it("reads elevation from the red high byte and the green low byte", () => {
    const map = decodeHeightmap(encode([1011, 5886, 2500, 300], 1), 2, 2, 1);
    expect([...map.metres]).toEqual([1011, 5886, 2500, 300]);
  });

  it("divides by the file's scale, keeping half metres in the 512 file", () => {
    const map = decodeHeightmap(encode([5886.5, 1011.5], 2), 2, 1, 2);
    expect([...map.metres]).toEqual([5886.5, 1011.5]);
  });

  it("ignores the blue and alpha channels", () => {
    const rgba = encode([4000], 1);
    rgba[2] = 200;
    rgba[3] = 17;
    expect([...decodeHeightmap(rgba, 1, 1, 1).metres]).toEqual([4000]);
  });
});

describe("sampleMetres", () => {
  const map = decodeHeightmap(encode([1000, 2000, 3000, 4000], 1), 2, 2, 1);

  it("returns a pixel's value at its centre", () => {
    expect(sampleMetres(map, 0.25, 0.25)).toBe(1000);
    expect(sampleMetres(map, 0.75, 0.75)).toBe(4000);
  });

  it("interpolates between pixel centres and clamps at the edges", () => {
    expect(sampleMetres(map, 0.5, 0.25)).toBe(1500);
    expect(sampleMetres(map, 0.5, 0.5)).toBe(2500);
    expect(sampleMetres(map, 0, 0)).toBe(1000);
    expect(sampleMetres(map, 1, 1)).toBe(4000);
  });
});

describe("world transform", () => {
  it("centres the map on the origin with north at negative z", () => {
    expect(toWorld(0, 0, terrainFacts.minM, 2)).toEqual([-worldWidth / 2, 0, -worldDepth / 2]);
    expect(toWorld(0.5, 0.5, terrainFacts.minM, 2)).toEqual([0, 0, 0]);
    expect(worldDepth / worldWidth).toBeCloseTo(768 / 1024);
  });

  it("raises the summit by the exaggeration and converts back", () => {
    const y = worldY(terrainFacts.maxM, 2.5);
    expect(y).toBeCloseTo(2.5 * ((terrainFacts.maxM - terrainFacts.minM) / 5324.8));
    expect(metresAt(y, 2.5)).toBeCloseTo(terrainFacts.maxM);
  });
});

describe("terrainArrays", () => {
  it("builds a grid with every step-th pixel and two triangles per cell", () => {
    const map = decodeHeightmap(encode(new Array(5 * 3).fill(2000), 1), 5, 3, 1);
    const arrays = terrainArrays(map, 2, 1);
    expect([arrays.columns, arrays.rows]).toEqual([3, 2]);
    expect(arrays.positions).toHaveLength(3 * 2 * 3);
    expect(arrays.indices).toHaveLength(2 * 1 * 6);
    expect(Math.max(...arrays.indices)).toBe(5);
  });

  it("points the normals of flat ground straight up", () => {
    const map = decodeHeightmap(encode(new Array(16).fill(3000), 1), 4, 4, 1);
    const { normals } = terrainArrays(map, 1, 2);
    for (let i = 0; i < normals.length; i += 3) {
      expect([normals[i], normals[i + 1], normals[i + 2]]).toEqual([-0, 1, -0]);
    }
  });

  it("tilts the normals away from a slope rising to the east", () => {
    const map = decodeHeightmap(encode([1000, 2000, 3000, 1000, 2000, 3000], 1), 3, 2, 1);
    const { normals } = terrainArrays(map, 1, 1);
    expect(normals[3]).toBeLessThan(0);
    expect(normals[4]).toBeGreaterThan(0);
    expect(normals[5]).toBeCloseTo(0);
  });
});
