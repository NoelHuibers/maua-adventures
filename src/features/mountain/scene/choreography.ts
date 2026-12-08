import { type Box3, type PerspectiveCamera, Vector3 } from "three";
import type { MountainPreset } from "../presets.ts";
import { smoothstep, type Timeline } from "../progress.ts";
import {
  type Area,
  type FitShot,
  mixPoses,
  type Pose,
  resolveShot,
  type Shot,
} from "./camera-rig.ts";
import type { RouteLine } from "./route-lines.ts";

/** What the camera choreography needs to know about the scene and the canvas. */
export type ShotContext = {
  readonly camera: PerspectiveCamera;
  readonly area: Area;
  readonly narrow: boolean;
  readonly lines: readonly RouteLine[];
  /** The box around every drawn route. */
  readonly routes: Box3;
  /** One route only (a route page): frame it and stay. */
  readonly single: boolean;
  readonly timeline: Timeline;
};

const summit = new Vector3(0.61, 2.0, -0.49);

/** A fit shot of `box` seen from `[elevation, azimuth]` in degrees. */
function fit(
  box: Box3,
  [elevation, azimuth]: readonly [number, number],
  fov: number,
  zoom = 1,
): FitShot {
  return { kind: "fit", box, elevation, azimuth, fov, zoom };
}

function look(position: readonly number[], target: readonly number[], fov: number): Shot {
  const [px = 0, py = 0, pz = 0] = position;
  const [tx = 0, ty = 0, tz = 0] = target;
  return { kind: "look", position: new Vector3(px, py, pz), target: new Vector3(tx, ty, tz), fov };
}

/** The direction (degrees, 0 = south) from the summit out to where a route starts. */
function routeAzimuth(line: RouteLine): number {
  const start = line.curve.getPointAt(0);
  return (Math.atan2(start.x - summit.x, start.z - summit.z) * 180) / Math.PI;
}

/** A shot that frames one route, from the preset's angle (Summit night looks up the route). */
function routeShot(preset: MountainPreset, line: RouteLine, narrow: boolean): Shot {
  if (preset === "a") {
    return fit(line.box, [52, -12], 12, narrow ? 0.92 : 0.86);
  }
  if (preset === "b") {
    return fit(line.box, [40, -8], 26, 0.86);
  }
  return fit(line.box, [44, routeAzimuth(line)], narrow ? 40 : 30, 0.9);
}

function kanga(p: number, context: ShotContext): Pose {
  const { camera, area, narrow, routes } = context;
  // The plan view matches the contour still; then the print tilts to about 41 degrees
  // (56 on a phone, whose picture is nearly square).
  const plan = resolveShot(fit(routes, [89, 0], 12, narrow ? 1.04 : 1.12), camera, area);
  const oblique = resolveShot(
    fit(routes, narrow ? [56, -12.6] : [41, -12.6], 12, narrow ? 1.1 : 1),
    camera,
    area,
  );
  return mixPoses(plan, oblique, smoothstep(0.02, context.timeline.start, p));
}

function survey(context: ShotContext): Pose {
  const { camera, area, narrow, routes } = context;
  // The camera stands still; the lines move (direction B, section 7).
  return resolveShot(fit(routes, [narrow ? 50 : 34, -8], 26, narrow ? 1.06 : 1), camera, area);
}

function night(p: number, context: ShotContext): Pose {
  const { camera, area, narrow, routes, timeline } = context;
  const hero = narrow
    ? look([3.7, 1.75, 6], [0.72, 1.2, -0.5], 26)
    : look([4.4, 1.85, 6.6], [0.75, 1.45, -0.55], 24);
  const dawn = narrow
    ? look([3.5, 2.6, 7.4], [0.7, 0.95, -0.5], 36)
    : look([3.7, 3, 8.4], [0.2, 1, -0.5], 26);
  const rise = smoothstep(0.03, timeline.start, p);
  const settle = smoothstep(timeline.end, 0.95, p);
  // A phone's picture is nearly square, so it looks down more steeply to keep every route in it.
  const climb = resolveShot(
    fit(routes, narrow ? [50, 3] : [37, 3], narrow ? 32 : 28),
    camera,
    area,
  );
  const start = mixPoses(resolveShot(hero, camera, area), climb, rise);
  return mixPoses(start, resolveShot(dawn, camera, area), settle);
}

/** Where the camera is at progress `p` for a preset. */
export function poseAt(preset: MountainPreset, p: number, context: ShotContext): Pose {
  if (context.single) {
    const [line] = context.lines;
    return line === undefined
      ? resolveShot(fit(context.routes, [40, 0], 30), context.camera, context.area)
      : resolveShot(routeShot(preset, line, context.narrow), context.camera, context.area);
  }
  if (preset === "a") {
    return kanga(p, context);
  }
  return preset === "b" ? survey(context) : night(p, context);
}
