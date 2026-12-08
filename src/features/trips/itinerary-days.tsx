import { Prose } from "#/components/prose.tsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion.tsx";

/** One day of an itinerary as shown: its label ("Day 3"), title, facts and description. */
export type ItineraryDay = {
  readonly key: number;
  readonly label: string;
  readonly title: string;
  readonly facts: readonly (readonly [string, string])[];
  readonly text: string;
};

/**
 * The day-by-day plan of a climb or tour as a Base UI accordion: the day and its title as the
 * heading, the facts and the description folded under it. Closed panels stay in the HTML
 * (`hidden="until-found"`), so crawlers read them and find-in-page opens them.
 */
export function ItineraryDays({ days }: { readonly days: readonly ItineraryDay[] }) {
  return (
    <Accordion className="border-y" hiddenUntilFound={true} multiple={true}>
      {days.map((day) => (
        <AccordionItem key={day.key} value={day.key}>
          <AccordionTrigger className="min-h-14 items-center gap-3 py-3 text-base hover:no-underline">
            <span className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
              <span className="text-muted-foreground shrink-0 text-xs font-semibold tracking-wide uppercase sm:w-20">
                {day.label}
              </span>
              <span className="text-lg font-semibold text-balance">{day.title}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-3 pb-5 text-base sm:ps-24">
            {day.facts.length === 0 ? null : (
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm sm:grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
                {day.facts.map(([label, value]) => (
                  <div className="contents" key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {day.text === "" ? null : <Prose text={day.text} />}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
