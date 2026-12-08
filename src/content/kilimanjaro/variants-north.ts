import { climbGroups, tiers } from "../types.ts";
import {
  arrival,
  departure,
  descent,
  rest,
  southernCircuit,
  summit,
  trek,
  viaSummit,
} from "./days.ts";
import type { ClimbVariant } from "./variants.ts";

const northernSummit = {
  via: ["hans_meyer_cave", "gilmans_point", "uhuru_peak", "stella_point", "barafu_camp"],
} as const;

const shira7: ClimbVariant = {
  slug: "shira-7-days",
  route: "shira",
  days: 7,
  totalDays: 9,
  walkedKm: 50.4,
  legacy: ["/seven-days-shira-route"],
  prices: tiers(climbGroups, [2100, 1900, 1900, 1745], "Q23"),
  review: ["Q08", "Q24"],
  image: "climber-rock-cloud",
  itinerary: [
    arrival(1, "Q08"),
    trek(2, ["shira_trailhead", "shira_1_camp"], [null, [1, 2]]),
    trek(3, ["shira_1_camp", "shira_2_camp"], [8, [5, 6]]),
    trek(4, southernCircuit.toBarranco, [10, [6, 7]], { via: ["lava_tower"] }),
    trek(5, southernCircuit.toKaranga, [5.5, [5, 6]], { via: ["barranco_wall"] }),
    trek(6, southernCircuit.toBarafu, [3, [3, 4]]),
    summit(7, southernCircuit.summit, [13.4, [12, 15]], viaSummit),
    descent(8, southernCircuit.down, [12.1, [6, 7]]),
    departure(9),
  ],
};

const rongai7: ClimbVariant = {
  slug: "rongai-7-days",
  route: "rongai",
  days: 7,
  totalDays: 9,
  walkedKm: 66.3,
  legacy: ["/seven-days-rongai-route"],
  prices: tiers(climbGroups, [1955, 1905, 1855, 1805]),
  image: "climbers-with-guide",
  itinerary: [
    arrival(1),
    trek(2, ["nalemoru_gate", "simba_camp_rongai"], [8, [4, 5]]),
    trek(3, ["simba_camp_rongai", "second_cave_camp"], [5, [3, 4]]),
    trek(4, ["second_cave_camp", "kikelewa_camp"], [5, [3, 4]]),
    trek(5, ["kikelewa_camp", "mawenzi_tarn_hut"], [8, [4, 5]]),
    trek(6, ["mawenzi_tarn_hut", "kibo_hut"], [8, [5, 6]], { via: ["saddle"], review: "Q07" }),
    summit(7, ["kibo_hut", "horombo_hut"], [22, [12, 15]], {
      via: ["hans_meyer_cave", "gilmans_point", "uhuru_peak", "kibo_hut"],
      sleep: "hut",
    }),
    descent(8, ["horombo_hut", "marangu_gate"], [20.8, [7, 8]], { via: ["mandara_hut"] }),
    departure(9),
  ],
};

const umbwe6: ClimbVariant = {
  slug: "umbwe-6-days",
  route: "umbwe",
  days: 6,
  totalDays: 8,
  walkedKm: 41.3,
  legacy: ["/six-days-umbwe-route"],
  prices: tiers(climbGroups, [2100, 1900, 1800, 1745], "Q23"),
  review: ["Q09"],
  image: "barranco-wall-scramble",
  itinerary: [
    arrival(1, "Q09"),
    trek(2, ["umbwe_gate", "umbwe_cave_camp"], [null, [5, 5]]),
    trek(3, ["umbwe_cave_camp", "barranco_camp"], [null, [6, 6]]),
    trek(4, ["barranco_camp", "arrow_glacier_camp"], [null, null], { via: ["lava_tower"] }),
    trek(5, ["arrow_glacier_camp", "crater_camp"], [null, [5, 5]], {
      via: ["western_breach"],
      review: "Q09",
    }),
    summit(6, ["crater_camp", "millennium_camp"], [null, [9, 10]], {
      via: ["uhuru_peak", "barafu_camp"],
      review: "Q09",
    }),
    descent(7, southernCircuit.down, [12.1, [6, 7]]),
    departure(8),
  ],
};

const northernCircuit8: ClimbVariant = {
  slug: "northern-circuit-8-days",
  route: "northern-circuit",
  days: 8,
  totalDays: 9,
  walkedKm: 72.1,
  legacy: ["/eight-days-northern-circuit"],
  prices: tiers(climbGroups, [2355, 2155, 2055, 2005]),
  review: ["Q19", "Q21"],
  image: "karanga-camp-sign",
  itinerary: [
    trek(1, ["londorossi_gate", "big_tree_camp"], [4.8, [3, 4]], {
      via: ["lemosho_glades"],
      review: "Q19",
    }),
    trek(2, ["big_tree_camp", "shira_1_camp"], [7.9, [5, 6]]),
    trek(3, ["shira_1_camp", "moir_hut"], [9.8, [5, 7]], { via: ["lava_tower"] }),
    trek(4, ["moir_hut", "buffalo_camp"], [9.2, [5, 7]], { via: ["little_lent_hill"] }),
    trek(5, ["buffalo_camp", "third_cave_camp"], [6.8, [5, 7]], { via: ["pofu_camp"] }),
    trek(6, ["third_cave_camp", "school_hut"], [null, null], { review: "Q19" }),
    summit(7, ["school_hut", "millennium_camp"], [5.9, [10, 14]], {
      ...northernSummit,
      review: "Q19",
    }),
    descent(8, southernCircuit.down, [12.2, [3, 4]], { review: "Q19" }),
    departure(9),
  ],
};

const northernCircuit9: ClimbVariant = {
  slug: "northern-circuit-9-days",
  route: "northern-circuit",
  days: 9,
  totalDays: 11,
  walkedKm: 70.7,
  legacy: ["/nine-days-northern-circuit"],
  prices: tiers(climbGroups, [2355, 2155, 2055, 2005]),
  review: ["Q20", "Q21"],
  image: "trail-rainforest",
  itinerary: [
    arrival(1),
    trek(2, ["lemosho_glades", "big_tree_camp"], [7, [4, 4]]),
    trek(3, ["big_tree_camp", "shira_1_camp"], [8.5, [6, 7]]),
    trek(4, ["shira_1_camp", "moir_hut"], [10, [5, 7]]),
    rest(5, "moir_hut", "Q20"),
    trek(6, ["moir_hut", "pofu_camp"], [9.2, [5, 7]], { via: ["little_lent_hill"] }),
    trek(7, ["pofu_camp", "third_cave_camp"], [8, [5, 7]]),
    trek(8, ["third_cave_camp", "school_hut"], [4.8, [4, 5]]),
    summit(9, ["school_hut", "millennium_camp"], [5.9, [10, 14]], {
      ...northernSummit,
      review: "Q20",
    }),
    descent(10, southernCircuit.down, [12.1, [4, 5]]),
    departure(11),
  ],
};

export const northAndEast: readonly ClimbVariant[] = [
  shira7,
  rongai7,
  umbwe6,
  northernCircuit8,
  northernCircuit9,
];
