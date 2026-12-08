import type { AboutText, KilimanjaroText } from "#/content/text.ts";

/** The content the home pages read: the shared Kilimanjaro text and the team. */
export type HomeText = {
  readonly kilimanjaro: KilimanjaroText;
  readonly about: AboutText;
};
