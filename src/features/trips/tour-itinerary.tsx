import { Prose } from "#/components/prose.tsx";
import type { TourDayText } from "#/content/text.ts";
import type { TourDay } from "#/content/tours.ts";
import { formatHours, formatKm } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { mealsText } from "./day-facts.ts";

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
    <ol className="flex flex-col">
      {days.map((day) => {
        const text = texts[String(day.day)];
        return (
          <li
            className="grid gap-x-4 border-t py-5 sm:grid-cols-[6rem_minmax(0,1fr)]"
            key={day.day}
          >
            <p className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
              {day.toDay === undefined
                ? m.day_number({ day: String(day.day) })
                : m.day_range({ from: String(day.day), to: String(day.toDay) })}
            </p>
            <div className="flex flex-col gap-3">
              {text === undefined ? null : (
                <h3 className="text-lg font-semibold text-balance">{text.title}</h3>
              )}
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
                {facts(locale, day, text).map(([label, value]) => (
                  <div className="contents" key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              {text === undefined ? null : <Prose text={text.text} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
