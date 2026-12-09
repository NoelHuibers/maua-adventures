import { climbGroups, type MediaName, type PriceTier, type ReviewId, tiers } from "../types.ts";
import {
  arrival,
  type ClimbDay,
  departure,
  descent,
  southernCircuit,
  summit,
  trek,
  viaSummit,
} from "./days.ts";

/**
 * The seven Kilimanjaro routes Maua sells, by the `routeSlug` of `public/terrain/routes.json`.
 * `name` is the English name (social images); pages show `climbLabel`, which puts `short`, or
 * its Cyrillic form on Russian and Ukrainian pages (`place-names.ts`), into the word for "route".
 */
export const climbRoutes = {
  lemosho: { name: "Lemosho Route", short: "Lemosho", sleep: "tent" },
  machame: { name: "Machame Route", short: "Machame", sleep: "tent" },
  marangu: { name: "Marangu Route", short: "Marangu", sleep: "hut" },
  shira: { name: "Shira Route", short: "Shira", sleep: "tent" },
  rongai: { name: "Rongai Route", short: "Rongai", sleep: "tent" },
  umbwe: { name: "Umbwe Route", short: "Umbwe", sleep: "tent" },
  /** A name on its own, without the word for "route". */
  "northern-circuit": { name: "Northern Circuit", short: null, sleep: "tent" },
} as const;

export type ClimbRouteId = keyof typeof climbRoutes;

/** One climb Maua sells: a route over a number of days, with its page at `/kilimanjaro/<slug>`. */
export type ClimbVariant = {
  /** The slug of `public/terrain/routes.json`, `<route>-<days>-days`. */
  readonly slug: string;
  readonly route: ClimbRouteId;
  /** Days on the mountain. */
  readonly days: number;
  /** Days with arrival and departure. */
  readonly totalDays: number;
  /** Kilometres walked, measured along the OpenStreetMap paths (`routes.json` `walkedKm`). */
  readonly walkedKm: number;
  /** Paths of the old site's page, for the redirects. */
  readonly legacy: readonly string[];
  readonly prices: readonly PriceTier[];
  readonly itinerary: readonly ClimbDay[];
  readonly image: MediaName;
  readonly review?: readonly ReviewId[];
};

const viaLava = { via: ["lava_tower"] } as const;
const viaWall = { via: ["barranco_wall"] } as const;
const maranguSummit = {
  via: ["hans_meyer_cave", "gilmans_point", "uhuru_peak", "kibo_hut"],
} as const;

const lemosho8: ClimbVariant = {
  slug: "lemosho-8-days",
  route: "lemosho",
  days: 8,
  totalDays: 10,
  walkedKm: 58.5,
  legacy: ["/eight-days-lemosho-route", "/8-days-lemosho-route"],
  prices: tiers(climbGroups, [2155, 1955, 1855, 1805]),
  image: "climber-journal-tent",
  itinerary: [
    arrival(1),
    trek(2, ["lemosho_glades", "big_tree_camp"], [7, [3, 4]]),
    trek(3, ["big_tree_camp", "shira_1_camp"], [8.5, [6, 7]], { review: "Q01" }),
    trek(4, ["shira_1_camp", "shira_2_camp"], [8, [5, 6]]),
    trek(5, southernCircuit.toBarranco, [10, [6, 7]], viaLava),
    trek(6, southernCircuit.toKaranga, [5.5, [5, 6]], viaWall),
    trek(7, southernCircuit.toBarafu, [3, [3, 4]]),
    summit(8, southernCircuit.summit, [13.4, [12, 15]], viaSummit),
    descent(9, southernCircuit.down, [12.1, [6, 7]]),
    departure(10),
  ],
};

const lemosho7: ClimbVariant = {
  slug: "lemosho-7-days",
  route: "lemosho",
  days: 7,
  totalDays: 9,
  walkedKm: 58.5,
  legacy: ["/seven-days-lemosho-route"],
  prices: tiers(climbGroups, [1955, 1905, 1855, 1700]),
  review: ["Q22"],
  image: "shira-camp-sign",
  itinerary: [
    arrival(1),
    trek(2, ["lemosho_glades", "big_tree_camp"], [7, [3, 4]]),
    trek(3, ["big_tree_camp", "shira_2_camp"], [16.5, [9, 11]], { via: ["shira_1_camp"] }),
    trek(4, southernCircuit.toBarranco, [10, [6, 7]], viaLava),
    trek(5, southernCircuit.toKaranga, [5.5, [5, 6]], viaWall),
    trek(6, southernCircuit.toBarafu, [3, [3, 4]]),
    summit(7, southernCircuit.summit, [13.4, [12, 15]], { ...viaSummit, review: "Q02" }),
    descent(8, southernCircuit.down, [12.1, [6, 7]]),
    departure(9),
  ],
};

const machameStart = [
  arrival(1),
  trek(2, ["machame_gate", "machame_camp"], [10, [6, 7]]),
  trek(3, ["machame_camp", "shira_2_camp"], [4.8, [5, 6]]),
  trek(4, southernCircuit.toBarranco, [10, [7, 8]], viaLava),
];

const machame7: ClimbVariant = {
  slug: "machame-7-days",
  route: "machame",
  days: 7,
  totalDays: 9,
  walkedKm: 55.4,
  legacy: ["/seven-days-machame-route"],
  prices: tiers(climbGroups, [1905, 1855, 1805, 1755]),
  review: ["Q03", "Q04"],
  image: "barranco-camp-group",
  itinerary: [
    ...machameStart,
    trek(5, southernCircuit.toKaranga, [5.5, [5, 5]], viaWall),
    trek(6, southernCircuit.toBarafu, [3, [3, 4]]),
    summit(7, southernCircuit.summit, [13.4, [12, 15]], viaSummit),
    descent(8, southernCircuit.down, [12.1, [6, 7]]),
    departure(9),
  ],
};

const machame6: ClimbVariant = {
  slug: "machame-6-days",
  route: "machame",
  days: 6,
  totalDays: 8,
  walkedKm: 55.4,
  legacy: ["/six-days-machame-route"],
  prices: tiers(climbGroups, [1905, 1855, 1805, 1755]),
  review: ["Q03"],
  image: "shira-cave-camp-group",
  itinerary: [
    ...machameStart,
    trek(5, ["barranco_camp", "barafu_camp"], [8.5, [7, 8]], {
      via: ["barranco_wall", "karanga_camp"],
      review: "Q05",
    }),
    summit(6, southernCircuit.summit, [13.4, [12, 15]], viaSummit),
    descent(7, southernCircuit.down, [12.1, [6, 7]]),
    departure(8),
  ],
};

const marangu5: ClimbVariant = {
  slug: "marangu-5-days",
  route: "marangu",
  days: 5,
  totalDays: 7,
  walkedKm: 63.4,
  legacy: ["/five-days-marangu-route"],
  prices: tiers(climbGroups, [1705, 1655, 1605, 1555], "Q25"),
  review: ["Q06"],
  image: "camp-sign-group",
  itinerary: [
    arrival(1),
    trek(2, ["marangu_gate", "mandara_hut"], [8.3, [5, 6]], { sleep: "hut" }),
    trek(3, ["mandara_hut", "horombo_hut"], [12.5, [8, 9]], { sleep: "hut", review: "Q06" }),
    trek(4, ["horombo_hut", "kibo_hut"], [9.5, [7, 8]], {
      via: ["saddle"],
      sleep: "hut",
      review: "Q06",
    }),
    summit(5, ["kibo_hut", "horombo_hut"], [22, [12, 15]], { ...maranguSummit, sleep: "hut" }),
    descent(6, ["horombo_hut", "marangu_gate"], [20.8, [7, 8]], {
      via: ["mandara_hut"],
      review: "Q06",
    }),
    departure(7),
  ],
};

export const westAndSouth: readonly ClimbVariant[] = [
  lemosho8,
  lemosho7,
  machame7,
  machame6,
  marangu5,
];
