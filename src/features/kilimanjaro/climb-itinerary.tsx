import { Prose } from "#/components/prose.tsx";
import { camps } from "#/content/kilimanjaro/camps.ts";
import type { ClimbDay } from "#/content/kilimanjaro/days.ts";
import type { ClimbText, KilimanjaroText } from "#/content/text.ts";
import { formatHours, formatKm, formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { mealsText, sleepText } from "../trips/day-facts.ts";

function campLabel(locale: string, id: keyof typeof camps): string {
  const { name, altM } = camps[id];
  return altM === null ? name : `${name} (${formatMetres(locale, altM)})`;
}

function dayTitle(day: ClimbDay): string {
  if (day.kind === "arrival") {
    return m.day_arrival();
  }
  if (day.kind === "departure") {
    return m.day_departure();
  }
  if (day.kind === "rest" && day.to !== undefined) {
    return m.day_rest({ place: camps[day.to].name });
  }
  if (day.from === undefined || day.to === undefined) {
    return "";
  }
  return m.day_route({ from: camps[day.from].name, to: camps[day.to].name });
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
    <ol className="flex flex-col">
      {days.map((day) => (
        <li className="grid gap-x-4 border-t py-5 sm:grid-cols-[6rem_minmax(0,1fr)]" key={day.day}>
          <p className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
            {m.day_number({ day: String(day.day) })}
          </p>
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold text-balance">{dayTitle(day)}</h3>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm sm:grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
              {dayFacts(locale, day).map(([label, value]) => (
                <div className="contents" key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <Prose text={dayText(day, text, shared)} />
          </div>
        </li>
      ))}
    </ol>
  );
}
