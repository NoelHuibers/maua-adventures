import type { Choreography } from "#/features/mountain/choreography.ts";

/** The title sinks away as the climb starts, and the chapter card comes up from below. */
export const nightChoreography: Choreography = (timeline, { hero, panel }) => {
  if (hero !== null) {
    timeline.to(hero, { autoAlpha: 0, y: 30, ease: "power2.in", duration: 0.04 }, 0.02);
  }
  timeline.fromTo(
    panel,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, ease: "power3.out", duration: 0.035 },
    0.075,
  );
};
