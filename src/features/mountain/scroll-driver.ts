import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProgressStore } from "./progress-store.ts";

/** A section's scroll progress, kept up to date by ScrollTrigger. */
export type ScrollDriver = {
  /** Measures again, after the section changed its height. */
  readonly refresh: () => void;
  readonly kill: () => void;
};

/**
 * Writes the scroll progress through `section` (0 when its sticky `frame` pins under the
 * header, 1 when it lets go) into `store`. The page scrolls natively; nothing is hijacked.
 */
export function driveProgress(
  section: HTMLElement,
  frame: HTMLElement,
  store: ProgressStore,
): ScrollDriver {
  gsap.registerPlugin(ScrollTrigger);
  // Phones show and hide their address bar while scrolling; that resize must not re-measure.
  ScrollTrigger.config({ ignoreMobileResize: true });
  const pinnedAt = () => Number.parseFloat(getComputedStyle(frame).top) || 0;
  const trigger = ScrollTrigger.create({
    trigger: section,
    start: () => `top ${pinnedAt()}px`,
    end: () => `bottom ${pinnedAt() + frame.offsetHeight}px`,
    invalidateOnRefresh: true,
    onUpdate: (self) => store.set(self.progress),
    onRefresh: (self) => store.set(self.progress),
  });
  const refresh = () => ScrollTrigger.refresh();
  screen.orientation?.addEventListener("change", refresh);
  return {
    refresh,
    kill: () => {
      screen.orientation?.removeEventListener("change", refresh);
      trigger.kill();
    },
  };
}
