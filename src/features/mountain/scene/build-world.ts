import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  MeshBasicMaterial,
  type Vector3,
} from "three";
import type { Heightmap, TerrainArrays } from "../heightmap.ts";
import { type MountainPreset, presetSettings } from "../presets.ts";
import { familyOfVariant, primaryVariant, routeFamilies } from "../route-index.ts";
import type { WalkedRoute } from "../route-paths.ts";
import { headlamps, stars } from "./night-sky.ts";
import type { Palette } from "./palette.ts";
import { onGround, type RouteLine, routeLine } from "./route-lines.ts";
import { type TerrainMaterial, terrainMaterial } from "./terrain-materials.ts";

/** Everything the scene draws, built once per preset, heightmap and route choice. */
export type World = {
  readonly root: Group;
  readonly terrain: TerrainMaterial;
  readonly lines: readonly RouteLine[];
  /** The box around every route line. */
  readonly routes: Box3;
  readonly sky: ReturnType<typeof stars> | undefined;
  readonly lamps: ReturnType<typeof headlamps> | undefined;
  /** The Machame summit stretch from Barafu, walked by the headlamps before the climb starts. */
  readonly summitClimb: CatmullRomCurve3 | undefined;
  readonly repaint: (palette: Palette) => void;
  readonly dispose: () => void;
};

/** Inputs of `buildWorld`. */
export type WorldInput = {
  readonly preset: MountainPreset;
  readonly map: Heightmap;
  readonly arrays: TerrainArrays;
  readonly routes: readonly WalkedRoute[];
  /** A variant slug: only that route. */
  readonly route: string | undefined;
  readonly narrow: boolean;
};

function terrainGeometry(arrays: TerrainArrays): BufferGeometry {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(arrays.positions, 3));
  geometry.setAttribute("normal", new BufferAttribute(arrays.normals, 3));
  geometry.setAttribute("uv", new BufferAttribute(arrays.uvs, 2));
  geometry.setAttribute("elevation", new BufferAttribute(arrays.elevations, 1));
  geometry.setIndex(new BufferAttribute(arrays.indices, 1));
  return geometry;
}

/** The cut sides of the plaster model (Survey sheet), down to a base below the lowest point. */
function modelSides(arrays: TerrainArrays) {
  const { columns, rows, positions } = arrays;
  const base = -0.18;
  const vertex = (row: number, col: number) => {
    const i = (row * columns + col) * 3;
    return [positions[i] ?? 0, positions[i + 1] ?? 0, positions[i + 2] ?? 0] as const;
  };
  const wall = (edge: readonly (readonly [number, number, number])[]) => {
    const out: number[] = [];
    for (let i = 0; i < edge.length - 1; i += 1) {
      const [ax, ay, az] = edge[i] ?? [0, 0, 0];
      const [bx, by, bz] = edge[i + 1] ?? [0, 0, 0];
      out.push(ax, ay, az, ax, base, az, bx, by, bz, bx, by, bz, ax, base, az, bx, base, bz);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(out, 3));
    return geometry;
  };
  const south = wall(Array.from({ length: columns }, (_, col) => vertex(rows - 1, col)));
  const others = [
    wall(Array.from({ length: rows }, (_, row) => vertex(row, columns - 1))),
    wall(Array.from({ length: rows }, (_, row) => vertex(row, 0))),
    wall(Array.from({ length: columns }, (_, col) => vertex(0, col))),
  ];
  const front = new MeshBasicMaterial({ side: DoubleSide });
  const back = new MeshBasicMaterial({ side: DoubleSide });
  const meshes = [new Mesh(south, front), ...others.map((geometry) => new Mesh(geometry, back))];
  return {
    meshes,
    repaint: (palette: Palette) => {
      front.color.setRGB(...palette.ink("side").rgb);
      back.color.setRGB(...palette.ink("base").rgb);
    },
    dispose: () => {
      for (const mesh of meshes) {
        mesh.geometry.dispose();
      }
      front.dispose();
      back.dispose();
    },
  };
}

/** The routes to draw: one line per route family, or the one variant asked for. */
function drawnRoutes(routes: readonly WalkedRoute[], route: string | undefined) {
  if (route !== undefined) {
    return routes.filter((candidate) => candidate.slug === route);
  }
  const primaries = routeFamilies.map((family) => primaryVariant(family).slug);
  return primaries.flatMap((slug) => routes.filter((candidate) => candidate.slug === slug));
}

/** Summit night's stars, headlamps and the summit push the hero shot shows. */
function nightExtras(input: WorldInput) {
  const machame = input.routes.find((candidate) => candidate.slug === "machame-7-days");
  return {
    sky: stars(input.narrow ? 500 : 1400),
    lamps: headlamps(input.narrow ? 10 : 16),
    summitClimb:
      input.route === undefined && machame !== undefined
        ? summitStretch(machame, input.map, presetSettings.c.exaggeration)
        : undefined,
  };
}

/** Builds the scene's objects. */
export function buildWorld(input: WorldInput): World {
  const { preset, map, arrays, narrow } = input;
  const settings = presetSettings[preset];
  const terrain = terrainMaterial(preset);
  const ground = new Mesh(terrainGeometry(arrays), terrain.material);
  const root = new Group();
  root.add(ground);
  const sides = preset === "b" ? modelSides(arrays) : undefined;
  for (const mesh of sides?.meshes ?? []) {
    root.add(mesh);
  }
  const radius = narrow ? settings.line.narrow : settings.line.wide;
  const hitRadius = narrow ? 0.22 : 0.12;
  const lines = drawnRoutes(input.routes, input.route).map((route) =>
    routeLine(route, map, { exaggeration: settings.exaggeration, radius, hitRadius }),
  );
  root.add(...lines.map((line) => line.line));
  const routes = lines.reduce((box, line) => box.union(line.box), new Box3());
  const { sky, lamps, summitClimb } = preset === "c" ? nightExtras(input) : {};
  for (const object of [sky?.object, lamps?.object]) {
    if (object !== undefined) {
      root.add(object);
    }
  }
  return {
    root,
    terrain,
    lines,
    routes,
    sky,
    lamps,
    summitClimb,
    repaint: (palette) => {
      terrain.repaint(palette);
      sides?.repaint(palette);
    },
    dispose: () => {
      ground.geometry.dispose();
      terrain.material.dispose();
      sides?.dispose();
      for (const line of lines) {
        line.dispose();
      }
      sky?.dispose();
      lamps?.dispose();
    },
  };
}

/** Machame from Barafu Camp to Uhuru Peak, the summit-night climb most routes share. */
function summitStretch(route: WalkedRoute, map: Heightmap, exaggeration: number) {
  const from = route.stops.find((stop) => stop.key === "barafu_camp")?.fraction ?? 0;
  const to = route.stops.find((stop) => stop.kind === "summit")?.fraction ?? 1;
  const points: Vector3[] = [];
  route.fractions.forEach((fraction, i) => {
    if (fraction >= from && fraction <= to) {
      const [x = 0, z = 0, metres = 0] = route.points.subarray(i * 3, i * 3 + 3);
      points.push(onGround(map, { x, z, metres }, exaggeration));
    }
  });
  return new CatmullRomCurve3(points, false, "centripetal");
}

/** The route family a drawn line belongs to. */
export function familyOf(line: RouteLine): string {
  return familyOfVariant(line.route.slug)?.id ?? line.route.family;
}
