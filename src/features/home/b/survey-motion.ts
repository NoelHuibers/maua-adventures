import type { Choreography } from "#/features/mountain/choreography.ts";

/**
 * The sheet turns into the route stage (direction B, section 6): the margin column slides off
 * to the inline start while the route card takes its place.
 */
export const surveyChoreography: Choreography = (timeline, { section, hero, panel }) => {
  // Towards the inline start: left, or right in Arabic.
  const start = getComputedStyle(section).direction === "rtl" ? 1 : -1;
  if (hero !== null) {
    timeline.to(hero, { autoAlpha: 0, x: 40 * start, ease: "power2.in", duration: 0.03 }, 0.005);
  }
  timeline.fromTo(
    panel,
    { autoAlpha: 0, x: 24 * start },
    { autoAlpha: 1, x: 0, ease: "power3.out", duration: 0.03 },
    0.035,
  );
};
