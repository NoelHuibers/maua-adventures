import { type Box3, MathUtils, type PerspectiveCamera, Vector3 } from "three";

/** A rectangle of the canvas as fractions of its size, y down. */
export type Area = {
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
};

/** A camera that fits a box into the area, seen from a direction. Angles in degrees. */
export type FitShot = {
  readonly kind: "fit";
  /** Height above the horizon; 90 looks straight down with north up. */
  readonly elevation: number;
  /** 0 looks from the south, negative from the west. */
  readonly azimuth: number;
  readonly fov: number;
  readonly box: Box3;
  /** Above 1 the box overflows the area by that factor. */
  readonly zoom: number;
};

/** A camera at a fixed place, centred on the area. */
export type LookShot = {
  readonly kind: "look";
  readonly position: Vector3;
  readonly target: Vector3;
  readonly fov: number;
};

export type Shot = FitShot | LookShot;

/** Where a shot puts the camera; poses can be blended. Offsets are fractions of the canvas. */
export type Pose = {
  readonly position: Vector3;
  readonly target: Vector3;
  readonly fov: number;
  readonly offsetX: number;
  readonly offsetY: number;
};

const corner = new Vector3();

/** The eight corners of a box. */
function cornersOf(box: Box3): Vector3[] {
  return [box.min.x, box.max.x].flatMap((x) =>
    [box.min.y, box.max.y].flatMap((y) => [box.min.z, box.max.z].map((z) => new Vector3(x, y, z))),
  );
}

/** The corners' extent on screen in NDC, or undefined when one is behind the camera. */
function projectedBounds(camera: PerspectiveCamera, corners: readonly Vector3[]) {
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  const behind = corners.some(
    (point) => corner.copy(point).applyMatrix4(camera.matrixWorldInverse).z > -camera.near,
  );
  if (behind) {
    return;
  }
  const xs: number[] = [];
  const ys: number[] = [];
  for (const point of corners) {
    corner.copy(point).project(camera);
    xs.push(corner.x);
    ys.push(corner.y);
  }
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}

/** The view offset that moves the point at NDC `x`, `y` to the centre of the area. */
function offsetTo(area: Area, x: number, y: number) {
  const wantX = area.x0 + area.x1 - 1;
  const wantY = 1 - (area.y0 + area.y1);
  return { offsetX: (x - wantX) / 2, offsetY: -(y - wantY) / 2 };
}

function fitPose(shot: FitShot, camera: PerspectiveCamera, area: Area): Pose {
  const target = shot.box.getCenter(new Vector3());
  const elevation = MathUtils.degToRad(Math.min(shot.elevation, 89));
  const azimuth = MathUtils.degToRad(shot.azimuth);
  const direction = new Vector3(
    Math.sin(azimuth) * Math.cos(elevation),
    Math.sin(elevation),
    Math.cos(azimuth) * Math.cos(elevation),
  );
  const corners = cornersOf(shot.box);
  camera.fov = shot.fov;
  camera.clearViewOffset();
  const place = (distance: number) => {
    camera.position.copy(target).addScaledVector(direction, distance);
    camera.lookAt(target);
    return projectedBounds(camera, corners);
  };
  const width = (2 * (area.x1 - area.x0)) / shot.zoom;
  const height = (2 * (area.y1 - area.y0)) / shot.zoom;
  let near = 0.5;
  let far = 400;
  for (let step = 0; step < 28; step += 1) {
    const distance = (near + far) / 2;
    const bounds = place(distance);
    if (bounds !== undefined && bounds.x1 - bounds.x0 <= width && bounds.y1 - bounds.y0 <= height) {
      far = distance;
    } else {
      near = distance;
    }
  }
  const bounds = place(far) ?? { x0: 0, x1: 0, y0: 0, y1: 0 };
  return {
    position: camera.position.clone(),
    target,
    fov: shot.fov,
    ...offsetTo(area, (bounds.x0 + bounds.x1) / 2, (bounds.y0 + bounds.y1) / 2),
  };
}

/** Where the camera stands for a shot on a canvas with the given area free for the mountain. */
export function resolveShot(shot: Shot, camera: PerspectiveCamera, area: Area): Pose {
  if (shot.kind === "fit") {
    return fitPose(shot, camera, area);
  }
  return { position: shot.position, target: shot.target, fov: shot.fov, ...offsetTo(area, 0, 0) };
}

/** Blends two poses; `t` 0 is `from`, 1 is `to`. */
export function mixPoses(from: Pose, to: Pose, t: number): Pose {
  if (t <= 0) {
    return from;
  }
  if (t >= 1) {
    return to;
  }
  const mix = (a: number, b: number) => a + (b - a) * t;
  return {
    position: from.position.clone().lerp(to.position, t),
    target: from.target.clone().lerp(to.target, t),
    fov: mix(from.fov, to.fov),
    offsetX: mix(from.offsetX, to.offsetX),
    offsetY: mix(from.offsetY, to.offsetY),
  };
}

/** Puts the camera at a pose for a canvas of `width` × `height` pixels. */
export function applyPose(camera: PerspectiveCamera, pose: Pose, width: number, height: number) {
  camera.position.copy(pose.position);
  camera.fov = pose.fov;
  camera.aspect = width / height;
  camera.lookAt(pose.target);
  camera.far = pose.position.distanceTo(pose.target) + 40;
  camera.setViewOffset(width, height, pose.offsetX * width, pose.offsetY * height, width, height);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
