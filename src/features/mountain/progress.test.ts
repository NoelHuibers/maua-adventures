import { describe, expect, it } from "vitest";
import {
  activeRoute,
  clamp01,
  damp,
  drawnShare,
  holdProgress,
  phase,
  reachedCount,
  slotProgress,
  smoothstep,
  type Timeline,
} from "./progress.ts";

const timeline: Timeline = { start: 0.2, end: 0.9, draw: 0.8 };

describe("route progress", () => {
  it("draws nothing before the routes start and everything after they end", () => {
    expect(drawnShare(0, 0, 7, timeline)).toBe(0);
    expect(drawnShare(0.2, 0, 7, timeline)).toBe(0);
    expect(drawnShare(1, 6, 7, timeline)).toBe(1);
    expect(drawnShare(0.9, 6, 7, timeline)).toBe(1);
  });

  it("gives every route an equal slot and draws it in the first part", () => {
    // Seven slots of 0.1 each; route 2 starts at 0.4 and is drawn by 0.48.
    expect(slotProgress(0.4, 2, 7, timeline)).toBeCloseTo(0);
    expect(drawnShare(0.44, 2, 7, timeline)).toBeCloseTo(0.5);
    expect(drawnShare(0.48, 2, 7, timeline)).toBeCloseTo(1);
    expect(drawnShare(0.5, 2, 7, timeline)).toBe(1);
    expect(drawnShare(0.44, 3, 7, timeline)).toBe(0);
  });

  it("keeps earlier routes drawn while a later one draws", () => {
    expect(drawnShare(0.75, 0, 7, timeline)).toBe(1);
    expect(drawnShare(0.75, 4, 7, timeline)).toBe(1);
    expect(drawnShare(0.75, 5, 7, timeline)).toBeCloseTo(0.625);
  });

  it("names the route in the spotlight, none before and the last after the end", () => {
    expect(activeRoute(0.1, 7, timeline)).toBe(-1);
    expect(activeRoute(0.2, 7, timeline)).toBe(0);
    expect(activeRoute(0.45, 7, timeline)).toBe(2);
    expect(activeRoute(0.95, 7, timeline)).toBe(6);
    expect(activeRoute(0.5, 0, timeline)).toBe(-1);
  });

  it("holds a route at a point where it is fully drawn and still the active one", () => {
    for (let index = 0; index < 7; index += 1) {
      const p = holdProgress(index, 7, timeline);
      expect(drawnShare(p, index, 7, timeline)).toBe(1);
      expect(activeRoute(p, 7, timeline)).toBe(index);
      expect(drawnShare(p, index + 1, 7, timeline)).toBe(0);
    }
  });
});

describe("waypoints passed", () => {
  const fractions = [0, 0.2, 0.5, 0.5, 1];

  it("counts the waypoints the line has reached", () => {
    expect(reachedCount(fractions, 0)).toBe(1);
    expect(reachedCount(fractions, 0.3)).toBe(2);
    expect(reachedCount(fractions, 0.5)).toBe(4);
    expect(reachedCount(fractions, 1)).toBe(5);
    expect(reachedCount([], 1)).toBe(0);
  });
});

describe("helpers", () => {
  it("clamps and interpolates", () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(phase(5, 0, 10)).toBe(0.5);
    expect(phase(5, 5, 5)).toBe(1);
    expect(phase(4, 5, 5)).toBe(0);
    expect(smoothstep(0, 1, 0.5)).toBe(0.5);
    expect(smoothstep(0, 1, 0.25)).toBeCloseTo(0.156_25);
  });

  it("damps towards the target independently of the frame rate", () => {
    const once = damp(0, 0.1, 9, 1 / 30);
    let twice = damp(0, 0.1, 9, 1 / 60);
    twice = damp(twice, 0.1, 9, 1 / 60);
    expect(once).toBeCloseTo(twice);
    expect(once).toBeGreaterThan(0);
    expect(once).toBeLessThan(0.1);
  });

  it("snaps across a large jump and settles exactly on the target", () => {
    expect(damp(0, 0.9, 9, 1 / 60)).toBe(0.9);
    expect(damp(0.499_999, 0.5, 9, 1 / 60)).toBe(0.5);
  });
});
