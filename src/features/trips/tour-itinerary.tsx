import type { TourDayText } from "#/content/text.ts";
import type { TourDay } from "#/content/tours.ts";
import { formatHours, formatKm } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { mealsText } from "./day-facts.ts";
import { ItineraryDays } from "./itinerary-days.tsx";

function facts(locale: string, day: TourDay, text: TourDayText | undefined): [string, string][] {
  const list: [string, string][] = [];
  if (text?.stay !== undefined) {
    list.push([m.fact_night(), text.stay]);
  }
  if (day.driveKm !== undefined) {
    list.push([m.fact_drive(), formatKm(locale, day.driveKm)]);
  }
  if (day.hours !== undefined) {
    list.push([m.fact_walking(), formatHours(locale, day.hours)]);
  }
  if (day.meals !== undefined && day.meals.length > 0) {
    list.push([m.fact_meals(), mealsText(locale, day.meals)]);
  }
  return list;
}

/** The day-by-day plan of a trek or safari. */
export function TourItinerary({
  days,
  texts,
}: {
  readonly days: readonly TourDay[];
  readonly texts: Readonly<Record<string, TourDayText>>;
}) {
  const locale = getLocale();
  return (
    <ItineraryDays
      days={days.map((day) => {
        const text = texts[String(day.day)];
        const label =
          day.toDay === undefined
            ? m.day_number({ day: String(day.day) })
            : m.day_range({ from: String(day.day), to: String(day.toDay) });
        return {
          key: day.day,
          label,
          title: text?.title ?? label,
          facts: facts(locale, day, text),
          text: text?.text ?? "",
        };
      })}
    />
  );
}
