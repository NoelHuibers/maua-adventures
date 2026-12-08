import type { TourDayText } from "#/content/text.ts";
import type { TourDay } from "#/content/tours.ts";
import { formatHours, formatKm } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { mealsText } from "./day-facts.ts";
import { ItineraryDays } from "./itinerary-days.tsx";

function facts(locale: string, day: TourDay, text: TourDayText | undefined): [string, string][] {
  return [
    ...(text?.stay === undefined ? [] : [[m.fact_night(), text.stay] as [string, string]]),
    ...(day.driveKm === undefined
      ? []
      : [[m.fact_drive(), formatKm(locale, day.driveKm)] as [string, string]]),
    ...(day.hours === undefined
      ? []
      : [[m.fact_walking(), formatHours(locale, day.hours)] as [string, string]]),
    ...(day.meals === undefined || day.meals.length === 0
      ? []
      : [[m.fact_meals(), mealsText(locale, day.meals)] as [string, string]]),
  ];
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
