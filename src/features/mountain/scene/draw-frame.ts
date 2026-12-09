import { type PerspectiveCamera, SRGBColorSpace, Vector3 } from "three";
import { formatOklch, mixOklch, type Oklch } from "../css-color.ts";
import type { MountainPreset } from "../presets.ts";
import { activeRoute, drawnShare, reachedCount, smoothstep, type Timeline } from "../progress.ts";
import { labelledStops, type RouteStop } from "../route-paths.ts";
import type { SceneStatus } from "../scene-types.ts";
import { familyOf, type World } from "./build-world.ts";
import { type Area, applyPose } from "./camera-rig.ts";
import { poseAt } from "./choreography.ts";
import type { Overlay, ScreenPoint } from "./overlay.ts";
import { oklchInk, type Palette } from "./palette.ts";
import type { RouteLine } from "./route-lines.ts";

/** Everything one frame depends on. */
export type FrameInput = {
  readonly preset: MountainPreset;
  readonly timeline: Timeline;
  readonly world: World;
  readonly camera: PerspectiveCamera;
  readonly width: number;
  readonly height: number;
  readonly area: Area;
  readonly dpr: number;
  readonly narrow: boolean;
  /** Progress, smoothed: of the section's scroll, or of the one route's drawing. */
  readonly p: number;
  readonly single: boolean;
  readonly selected: string | null;
  readonly hovered: string | null;
  readonly palette: Palette;
  readonly host: HTMLElement;
  readonly overlay: Overlay;
  readonly altitude: (metres: number) => string;
  /** A stop's name in the page's language. */
  readonly stopName: (stop: RouteStop) => string;
  /** Seconds since the scene started, for the headlamps of the first screen. */
  readonly seconds: number;
};

/** What the frame reports back: the page's status and whether to draw again soon. */
export type FrameOutput = {
  readonly status: SceneStatus;
  /** The headlamps of the first screen are walking: draw again in a moment. */
  readonly walking: boolean;
  /** How much of each line is drawn. */
  readonly draws: readonly number[];
};

const projected = new Vector3();

function toScreen(point: Vector3, input: FrameInput): ScreenPoint {
  projected.copy(point).project(input.camera);
  return { x: ((projected.x + 1) / 2) * input.width, y: ((1 - projected.y) / 2) * input.height };
}

/** Whether a point shows in the free area, the part of the canvas no panel covers. */
function inArea(point: Vector3 | undefined, input: FrameInput): boolean {
  if (point === undefined) {
    return false;
  }
  projected.copy(point).project(input.camera);
  const x = (projected.x + 1) / 2;
  const y = (1 - projected.y) / 2;
  const { x0, x1, y0, y1 } = input.area;
  return projected.z < 1 && x >= x0 && x <= x1 && y >= y0 && y <= y1;
}

/** The page ground of Summit night: midnight, violet, rose, then apricot at sunrise. */
function groundAt(p: number, palette: Palette): Oklch {
  const stops: [number, Oklch][] = [
    [0.3, palette.oklch("night")],
    [0.8, palette.oklch("violet")],
    [0.865, palette.oklch("rose")],
    [0.9, palette.oklch("apricot")],
  ];
  let ground = stops[0]?.[1] ?? palette.oklch("night");
  for (let i = 1; i < stops.length; i += 1) {
    const [from, fromColor] = stops[i - 1] ?? [0, ground];
    const [to, toColor] = stops[i] ?? [1, ground];
    if (p > from) {
      ground = mixOklch(fromColor, toColor, smoothstep(from, to, p));
    }
  }
  return ground;
}

function paintLines(input: FrameInput, draws: readonly number[], active: number) {
  const focus = input.hovered ?? input.selected;
  input.world.lines.forEach((line, i) => {
    line.reveal(draws[i] ?? 0);
    const lit = focus === null ? i === active : familyOf(line) === focus;
    const ink = input.palette.ink(lit ? "route" : "route-muted");
    line.line.material.color.setRGB(...ink.rgb, SRGBColorSpace);
    line.line.material.opacity = ink.alpha;
    // Kanga prints the line being shown over Kibo instead of hiding it behind the mountain.
    line.line.material.depthTest = !(lit && input.preset === "a");
    line.line.renderOrder = lit ? 2 : 1;
  });
}

function drawLabels(input: FrameInput, line: RouteLine | undefined, drawn: number) {
  if (line === undefined || drawn <= 0) {
    input.overlay.setLabels([]);
    input.overlay.layout([], []);
    return;
  }
  const { stops } = line.route;
  const reached = reachedCount(
    stops.map((stop) => stop.fraction),
    drawn,
  );
  // Stops outside the free area get no label; a plate pinned to the edge would point nowhere.
  const labelled = labelledStops(stops, reached, !input.narrow).filter((index) =>
    inArea(line.stops[index], input),
  );
  input.overlay.setLabels(
    labelled.map((index) => {
      const stop = stops[index];
      return {
        key: `${line.route.slug}:${index}`,
        name: stop === undefined ? "" : input.stopName(stop),
        altitude: input.altitude(stop?.altitude ?? 0),
        summit: stop?.kind === "summit",
      };
    }),
  );
  const markers = stops
    .slice(0, reached)
    .flatMap((stop, i) => (stop.kind === "pass" ? [] : [line.stops[i]]))
    .filter((point) => point !== undefined);
  input.overlay.layout(
    labelled.map((index) => toScreen(line.stops[index] ?? projected, input)),
    markers.map((point) => toScreen(point, input)),
  );
}

function latestStop(input: FrameInput, line: RouteLine | undefined, drawn: number) {
  if (line === undefined || drawn <= 0) {
    return null;
  }
  const reached = line.route.stops.slice(
    0,
    reachedCount(
      line.route.stops.map((s) => s.fraction),
      drawn,
    ),
  );
  const stop = reached.findLast((candidate) => candidate.kind !== "pass");
  return stop === undefined ? null : { name: input.stopName(stop), altitude: stop.altitude };
}

function nightSky(input: FrameInput, active: RouteLine | undefined, drawn: number): boolean {
  const { world, palette, p, single, timeline } = input;
  const ground = groundAt(single ? 0.95 : p, palette);
  input.host.style.setProperty("--mtn-ground", formatOklch(ground));
  world.terrain.update({
    dpr: input.dpr,
    dawn: smoothstep(0.84, 0.95, single ? 1 : p),
    ground: oklchInk(ground),
  });
  world.sky?.update(palette.ink("star"), 1 - smoothstep(0.82, 0.9, single ? 1 : p), input.dpr);
  world.lamps?.style(palette.ink("headlamp"), (input.narrow ? 3.6 : 4.2) * input.dpr);
  const hero = !single && p < timeline.start;
  if (hero && world.summitClimb !== undefined) {
    world.lamps?.place(world.summitClimb, ((input.seconds / 40) % 1) * 0.9 + 0.1, 0.012);
    return true;
  }
  world.lamps?.place(drawn > 0 && drawn < 1 ? active?.curve : undefined, drawn, 0.006);
  return false;
}

/** Updates the scene for one frame: lines, camera, materials, labels. */
export function drawFrame(input: FrameInput): FrameOutput {
  const { world, timeline, p, single, selected } = input;
  const count = world.lines.length;
  const active = single ? 0 : activeRoute(p, count, timeline);
  // Every route is on the mountain from the first screen, muted; the one in the spotlight
  // draws itself over its own line in the route colour, and the ones after it wait in place.
  const draws = world.lines.map((line, i) => {
    if (single) {
      return p;
    }
    return familyOf(line) === selected || i > active ? 1 : drawnShare(p, i, count, timeline);
  });
  paintLines(input, draws, active);
  applyPose(
    input.camera,
    poseAt(input.preset, p, {
      camera: input.camera,
      area: input.area,
      narrow: input.narrow,
      lines: world.lines,
      routes: world.routes,
      single,
      timeline,
    }),
    input.width,
    input.height,
  );
  const focus = input.hovered ?? selected;
  const labelIndex =
    focus === null ? active : world.lines.findIndex((line) => familyOf(line) === focus);
  drawLabels(input, world.lines[labelIndex], draws[labelIndex] ?? 0);
  const activeLine = world.lines[active];
  const drawn = draws[active] ?? 0;
  let walking = false;
  if (input.preset === "c") {
    walking = nightSky(input, activeLine, drawn);
  } else {
    world.terrain.update({ dpr: input.dpr, dawn: 0, ground: input.palette.ink("bg") });
  }
  return {
    status: {
      active: activeLine === undefined ? null : familyOf(activeLine),
      stop: latestStop(input, activeLine, drawn),
    },
    walking,
    draws,
  };
}
