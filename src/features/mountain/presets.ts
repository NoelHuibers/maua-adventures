import type { Timeline } from "./progress.ts";

/** The three looks of the mountain, one per design direction (docs/design/direction-*.md). */
export const mountainPresets = ["a", "b", "c"] as const;

/**
 * `a` Kanga: indigo halftone print on turmeric, from the plan view tilting to oblique.
 * `b` Survey: a painted plaster relief with hypsometric tints and contour lines.
 * `c` Summit night: a starlit night turning to dawn, headlamps walking the routes.
 */
export type MountainPreset = (typeof mountainPresets)[number];

/** Settings of a preset that both the page and the 3D scene need. */
export type PresetSettings = {
  /** Vertical exaggeration of the terrain. */
  readonly exaggeration: number;
  /** When the routes draw during the section's scroll. */
  readonly timeline: Timeline;
  /** Route line radius in world units (the terrain is 10 units wide). */
  readonly line: { readonly wide: number; readonly narrow: number };
};

export const presetSettings: Readonly<Record<MountainPreset, PresetSettings>> = {
  a: {
    exaggeration: 2.5,
    timeline: { start: 0.16, end: 0.95, draw: 0.78 },
    line: { wide: 0.034, narrow: 0.05 },
  },
  b: {
    exaggeration: 2.4,
    timeline: { start: 0.05, end: 0.96, draw: 0.78 },
    line: { wide: 0.024, narrow: 0.036 },
  },
  c: {
    exaggeration: 2.1,
    timeline: { start: 0.12, end: 0.8, draw: 0.8 },
    line: { wide: 0.0115, narrow: 0.02 },
  },
};

/** Whether a value names a preset, for reading one from a URL. */
export function isMountainPreset(value: unknown): value is MountainPreset {
  return mountainPresets.some((preset) => preset === value);
}
