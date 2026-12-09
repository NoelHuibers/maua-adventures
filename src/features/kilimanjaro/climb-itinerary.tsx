import { type CampId, camps } from "#/content/kilimanjaro/camps.ts";
import type { ClimbDay } from "#/content/kilimanjaro/days.ts";
import { campName } from "#/content/kilimanjaro/place-names.ts";
import type { ClimbText, KilimanjaroText } from "#/content/text.ts";
import { formatHours, formatKm, formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { mealsText, sleepText } from "../trips/day-facts.ts";
import { ItineraryDays } from "../trips/itinerary-days.tsx";

function campLabel(locale: string, id: CampId): string {
  const { altM } = camps[id];
  const name = campName(locale, id);
  return altM === null ? name : `${name} (${formatMetres(locale, altM)})`;
}

function dayTitle(locale: string, day: ClimbDay): string {
  if (day.kind === "arrival") {
    return m.day_arrival();
  }
  if (day.kind === "departure") {
    return m.day_departure();
  }
  if (day.kind === "rest" && day.to !== undefined) {
    return m.day_rest({ place: campName(locale, day.to) });
  }
  if (day.from === undefined || day.to === undefined) {
    return "";
  }
  return m.day_route({ from: campName(locale, day.from), to: campName(locale, day.to) });
}

/** The facts of a day as label–value pairs; only those Maua gives. */
function dayFacts(locale: string, day: ClimbDay): [string, string][] {
  const facts: [string, string][] = [];
  if (day.from !== undefined && day.kind !== "rest") {
    facts.push([m.fact_start(), campLabel(locale, day.from)]);
  }
  if (day.to !== undefined && day.kind !== "arrival") {
    facts.push([day.kind === "rest" ? m.fact_camp() : m.fact_end(), campLabel(locale, day.to)]);
  }
  if (day.km !== undefined) {
    facts.push([m.fact_distance(), formatKm(locale, day.km)]);
  }
  if (day.hours !== undefined) {
    facts.push([m.fact_walking(), formatHours(locale, day.hours)]);
  }
  if (day.meals.length > 0) {
    facts.push([m.fact_meals(), mealsText(locale, day.meals)]);
  }
  if (day.sleep !== undefined) {
    facts.push([m.fact_night(), sleepText(day.sleep)]);
  }
  return facts;
}

function dayText(day: ClimbDay, climb: ClimbText, shared: KilimanjaroText): string {
  if (day.kind === "arrival") {
    return `${shared.arrival}\n\n${shared.hotelNote}`;
  }
  if (day.kind === "departure") {
    return shared.departure;
  }
  return climb.days[String(day.day)] ?? "";
}

type Props = {
  readonly days: readonly ClimbDay[];
  readonly text: ClimbText;
  readonly shared: KilimanjaroText;
};

/** The day-by-day plan of a climb: per day a title, its facts, and Maua's description. */
export function ClimbItinerary({ days, text, shared }: Props) {
  const locale = getLocale();
  return (
    <ItineraryDays
      days={days.map((day) => ({
        key: day.day,
        label: m.day_number({ day: String(day.day) }),
        title: dayTitle(locale, day),
        facts: dayFacts(locale, day),
        text: dayText(day, text, shared),
      }))}
    />
  );
}
