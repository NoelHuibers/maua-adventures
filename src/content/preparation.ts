import type { MediaName } from "./types.ts";

/** The sub-pages of the preparation hub at `/kilimanjaro/preparation/<topic>`, in reading order. */
export const preparationTopics = [
  {
    slug: "when-to-climb",
    image: "climber-rock-cloud",
    legacy: ["/when-to-go-to-mount-kilimanjaro"],
  },
  {
    slug: "which-route",
    image: "barranco-wall-scramble",
    legacy: ["/which-mount-kilimanjaro-route"],
  },
  {
    slug: "how-many-days",
    image: "karanga-camp-sign",
    legacy: ["/how-many-days-to-climb-kilimanjaro"],
  },
  {
    slug: "physical-training",
    image: "trail-rainforest",
    legacy: ["/mount-kilimanjaro-physical-training"],
  },
] as const satisfies readonly { slug: string; image: MediaName; legacy: readonly string[] }[];

export type PreparationSlug = (typeof preparationTopics)[number]["slug"];
