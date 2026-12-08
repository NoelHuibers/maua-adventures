import type { HeightmapSize } from "./heightmap.ts";
import type { MountainPreset } from "./presets.ts";
import type { ProgressStore } from "./progress-store.ts";

/** What the scene tells the page while the routes draw. Changes a few times per route. */
export type SceneStatus = {
  /** The route family in the spotlight, drawing or holding; null before the first. */
  readonly active: string | null;
  /** The latest stop the active line has reached. */
  readonly stop: { readonly name: string; readonly altitude: number } | null;
};

/** The props of the lazily loaded 3D scene. */
export type SceneProps = {
  readonly preset: MountainPreset;
  readonly heightmap: HeightmapSize;
  /** Draw only this variant and frame the camera on it. */
  readonly route: string | undefined;
  /** Scroll progress of the section; without it the scene draws once when it is seen. */
  readonly progress: ProgressStore | undefined;
  readonly selected: string | null;
  /** The element whose tokens colour the scene (a `data-mountain` element). */
  readonly host: HTMLElement;
  /** The part of the canvas the mountain is fitted into. */
  readonly area: HTMLElement;
  /** Where labels and the hover name are drawn, over the canvas. */
  readonly overlay: HTMLElement;
  readonly onReady: () => void;
  readonly onStatus: (status: SceneStatus) => void;
  readonly onHover: (family: string | null) => void;
  /** A click or tap on a route; `open` when it was already selected. */
  readonly onPick: (family: string | null, open: boolean) => void;
};
