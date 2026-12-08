import {
  Box3,
  CatmullRomCurve3,
  Color,
  Mesh,
  MeshBasicMaterial,
  TubeGeometry,
  Vector3,
} from "three";
import { type Heightmap, sampleMetres, toWorld } from "../heightmap.ts";
import type { WalkedRoute } from "../route-paths.ts";

/** A route drawn as a tube on the terrain, revealed along its length, with a wide hit tube. */
export type RouteLine = {
  readonly route: WalkedRoute;
  readonly line: Mesh<TubeGeometry, MeshBasicMaterial>;
  readonly hit: Mesh<TubeGeometry, MeshBasicMaterial>;
  readonly curve: CatmullRomCurve3;
  readonly box: Box3;
  /** World positions of the route's stops, lifted like the line. */
  readonly stops: readonly Vector3[];
  /** Shows the first `share` (0..1) of the line. */
  readonly reveal: (share: number) => void;
  readonly dispose: () => void;
};

const radialSegments = 6;
/** Lines float a little above the ground so the coarse mesh does not swallow them in valleys. */
const lift = 0.03;

/** A place in map coordinates with its elevation. */
export type MapPoint = { readonly x: number; readonly z: number; readonly metres: number };

/** The world position of a map point on the terrain, never below the ground. */
export function onGround(
  map: Heightmap,
  { x, z, metres }: MapPoint,
  exaggeration: number,
): Vector3 {
  const [wx, wy, wz] = toWorld(x, z, Math.max(metres, sampleMetres(map, x, z)), exaggeration);
  return new Vector3(wx, wy + lift, wz);
}

/** How a route line is drawn: the terrain's exaggeration and the radii in world units. */
export type LineStyle = {
  readonly exaggeration: number;
  readonly radius: number;
  readonly hitRadius: number;
};

/** Builds the line of a route. */
export function routeLine(
  route: WalkedRoute,
  map: Heightmap,
  { exaggeration, radius, hitRadius }: LineStyle,
): RouteLine {
  const points: Vector3[] = [];
  for (let i = 0; i < route.points.length; i += 3) {
    const [x = 0, z = 0, metres = 0] = route.points.subarray(i, i + 3);
    points.push(onGround(map, { x, z, metres }, exaggeration));
  }
  const curve = new CatmullRomCurve3(points, false, "centripetal");
  const segments = Math.min(1600, points.length * 2);
  const geometry = new TubeGeometry(curve, segments, radius, radialSegments, false);
  const line = new Mesh(geometry, new MeshBasicMaterial({ color: new Color(), transparent: true }));
  const hit = new Mesh(
    new TubeGeometry(curve, 240, hitRadius, 5, false),
    new MeshBasicMaterial({ visible: false }),
  );
  line.frustumCulled = false;
  const perSegment = radialSegments * 6;
  const reveal = (share: number) => {
    const shown = Math.floor(segments * Math.min(1, Math.max(0, share)));
    geometry.setDrawRange(0, shown * perSegment);
    line.visible = shown > 0;
  };
  reveal(0);
  return {
    route,
    line,
    hit,
    curve,
    box: new Box3().setFromPoints(points),
    stops: route.stops.map((stop) => onGround(map, stop, exaggeration)),
    reveal,
    dispose: () => {
      geometry.dispose();
      line.material.dispose();
      hit.geometry.dispose();
      hit.material.dispose();
    },
  };
}
