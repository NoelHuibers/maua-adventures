import { useEffect } from "react";
import type { ProgressStore } from "./progress-store.ts";

/** The parts of a mountain section a page can move while the routes draw. */
export type SectionParts = {
  readonly section: HTMLElement;
  readonly hero: HTMLElement | null;
  readonly panel: HTMLElement;
};

/**
 * Adds tweens to `timeline`, placed in section progress: a tween at 0.05 with duration 0.04 runs
 * while the visitor scrolls from 5 % to 9 % of the section.
 */
export type Choreography = (timeline: gsap.core.Timeline, parts: SectionParts) => void;

/**
 * Runs a page's choreography while the section scrolls: GSAP loads on its own chunk, builds one
 * paused timeline one unit long and follows the section's progress, so the DOM moves in step
 * with the 3D scene. Nothing runs in still mode; the page then reads top to bottom.
 */
export function useChoreography(
  parts: SectionParts | null,
  store: ProgressStore,
  choreography: Choreography | undefined,
  active: boolean,
) {
  useEffect(() => {
    if (!active || parts === null || choreography === undefined) {
      return;
    }
    let stop: (() => void) | undefined;
    let current = true;
    import("gsap")
      .then(({ gsap }) => {
        if (!current) {
          return;
        }
        const timeline = gsap.timeline({ paused: true, defaults: { ease: "none" } });
        choreography(timeline, parts);
        timeline.set({}, {}, 1);
        const follow = () => timeline.seek(store.get(), false);
        follow();
        const unsubscribe = store.subscribe(follow);
        stop = () => {
          unsubscribe();
          timeline.revert();
        };
      })
      .catch(() => undefined);
    return () => {
      current = false;
      stop?.();
    };
  }, [parts, store, choreography, active]);
}
