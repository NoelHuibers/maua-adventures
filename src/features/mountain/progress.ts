/**
 * How scroll progress through the mountain section turns into drawn routes. The section's
 * progress `p` runs from 0 (its top reaches the top of the screen) to 1 (its end). Between
 * `start` and `end` every route gets an equal slot: it draws during the first `draw` share of
 * its slot and holds for the rest, so the visitor can read it before the next one starts.
 */
export type Timeline = {
  readonly start: number;
  readonly end: number;
  readonly draw: number;
};

/** Limits a value to 0..1. */
export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Where `value` lies between `from` and `to`, clamped to 0..1. */
export function phase(value: number, from: number, to: number): number {
  return to === from ? Number(value >= to) : clamp01((value - from) / (to - from));
}

/** Hermite smoothing of `phase(value, from, to)`. */
export function smoothstep(from: number, to: number, value: number): number {
  const t = phase(value, from, to);
  return t * t * (3 - 2 * t);
}

function slotLength(count: number, timeline: Timeline): number {
  return (timeline.end - timeline.start) / Math.max(1, count);
}

/** How far into its slot route `index` is: below 0 before it starts, above 1 after it ends. */
export function slotProgress(p: number, index: number, count: number, timeline: Timeline): number {
  const slot = slotLength(count, timeline);
  return (p - timeline.start - index * slot) / slot;
}

/** How much of route `index` is drawn at progress `p`, 0..1. */
export function drawnShare(p: number, index: number, count: number, timeline: Timeline): number {
  return clamp01(slotProgress(p, index, count, timeline) / timeline.draw);
}

/**
 * The route whose slot contains `p`: -1 before the first slot, the last route after the end.
 * This is the route in the spotlight, drawing or holding.
 */
export function activeRoute(p: number, count: number, timeline: Timeline): number {
  if (count === 0 || p < timeline.start) {
    return -1;
  }
  return Math.min(count - 1, Math.floor((p - timeline.start) / slotLength(count, timeline)));
}

/** The progress at the middle of route `index`'s hold, where it is drawn and still alone. */
export function holdProgress(index: number, count: number, timeline: Timeline): number {
  const slot = slotLength(count, timeline);
  return timeline.start + (index + (timeline.draw + 1) / 2) * slot;
}

/**
 * How many waypoints the drawing has passed. `fractions` are the waypoints' positions along the
 * route (0..1, ascending); a waypoint counts once the line reaches it.
 */
export function reachedCount(fractions: readonly number[], drawn: number): number {
  let count = 0;
  for (const fraction of fractions) {
    if (fraction > drawn + 1e-6) {
      break;
    }
    count += 1;
  }
  return count;
}

/** A jump in progress larger than this (a link to a far route) is taken at once. */
const snapDistance = 0.25;

/**
 * Moves `current` towards `target` with exponential smoothing at `rate` per second, frame-rate
 * independent. A large jump is taken at once instead of crawling across every route.
 */
export function damp(current: number, target: number, rate: number, seconds: number) {
  if (Math.abs(target - current) > snapDistance) {
    return target;
  }
  const next = current + (target - current) * (1 - Math.exp(-rate * seconds));
  return Math.abs(target - next) < 1e-5 ? target : next;
}
