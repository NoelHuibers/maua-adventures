import type { Meal, ReviewId, Sleep } from "../types.ts";
import type { CampId } from "./camps.ts";

/** What a day of a climb is for. */
export type DayKind = "arrival" | "trek" | "rest" | "summit" | "descent" | "departure";

/** One day of a Kilimanjaro itinerary, as Maua prints it (distances and times are Maua's). */
export type ClimbDay = {
  readonly day: number;
  readonly kind: DayKind;
  readonly from?: CampId;
  readonly to?: CampId;
  /** Landmarks passed on the way, in walking order (the summit on summit day). */
  readonly via?: readonly CampId[];
  readonly km?: number;
  /** Walking time in hours, shortest and longest. */
  readonly hours?: readonly [number, number];
  readonly meals: readonly Meal[];
  readonly sleep?: Sleep;
  readonly review?: ReviewId;
};

type Extra = {
  readonly via?: readonly CampId[];
  readonly sleep?: Sleep;
  readonly review?: ReviewId;
};

const allMeals: readonly Meal[] = ["breakfast", "lunch", "dinner"];

/** Distance in km and walking time in hours (shortest, longest) as Maua gives them; null if not. */
export type Walking = readonly [number | null, readonly [number, number] | null];

type Leg = readonly [CampId, CampId];

function walk(
  kind: DayKind,
  day: number,
  [from, to]: Leg,
  { walking: [km, hours], extra }: { walking: Walking; extra: Extra },
): ClimbDay {
  return {
    day,
    kind,
    from,
    to,
    ...(km === null ? {} : { km }),
    ...(hours === null ? {} : { hours }),
    meals: kind === "descent" ? ["breakfast", "lunch"] : allMeals,
    sleep: kind === "descent" ? "hotel" : "tent",
    ...extra,
  };
}

/** Day 1: airport pick-up, briefing and gear check, the night in a Moshi hotel. */
export function arrival(day: number, review?: ReviewId): ClimbDay {
  const base: ClimbDay = { day, kind: "arrival", meals: [], sleep: "hotel" };
  return review === undefined ? base : { ...base, review };
}

/** The last day: breakfast and the transfer to the airport. */
export function departure(day: number): ClimbDay {
  return { day, kind: "departure", meals: ["breakfast"] };
}

/** A walking day from one camp to the next. */
export function trek(day: number, leg: Leg, walking: Walking, extra: Extra = {}): ClimbDay {
  return walk("trek", day, leg, { walking, extra });
}

/** Summit night: up to Uhuru Peak and down to the camp named last. */
export function summit(day: number, leg: Leg, walking: Walking, extra: Extra): ClimbDay {
  return walk("summit", day, leg, { walking, extra });
}

/** The walk down to the gate and the drive back to the hotel in Moshi. */
export function descent(day: number, leg: Leg, walking: Walking, extra: Extra = {}): ClimbDay {
  return walk("descent", day, leg, { walking, extra });
}

/** A second night in the same camp to acclimatise. */
export function rest(day: number, camp: CampId, review: ReviewId): ClimbDay {
  return { day, kind: "rest", from: camp, to: camp, meals: allMeals, sleep: "tent", review };
}

/** The legs every route shares once it reaches the southern circuit. */
export const southernCircuit = {
  toBarranco: ["shira_2_camp", "barranco_camp"],
  toKaranga: ["barranco_camp", "karanga_camp"],
  toBarafu: ["karanga_camp", "barafu_camp"],
  summit: ["barafu_camp", "millennium_camp"],
  down: ["millennium_camp", "mweka_gate"],
} as const;

/** Summit night from Barafu: Stella Point, Uhuru Peak and back past Barafu. */
export const viaSummit = { via: ["stella_point", "uhuru_peak", "barafu_camp"] } as const;
