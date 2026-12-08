import type { Choreography } from "#/features/mountain/choreography.ts";

/**
 * The cloth holds still while the print moves (direction A, section 6): the jina lifts away,
 * the mountain's field widens from the upper field to the ledger's side, and the ledger comes in
 * before the first route draws.
 */
export const kangaChoreography: Choreography = (timeline, { section, hero, panel }) => {
  if (hero !== null) {
    timeline.to(hero, { autoAlpha: 0, y: -30, ease: "power2.in", duration: 0.035 }, 0.015);
  }
  timeline.fromTo(
    section,
    { "--out": 0 },
    { "--out": 1, ease: "power2.inOut", duration: 0.12 },
    0.02,
  );
  timeline.fromTo(
    panel,
    { autoAlpha: 0, y: 14 },
    { autoAlpha: 1, y: 0, ease: "power3.out", duration: 0.035 },
    0.105,
  );
};
