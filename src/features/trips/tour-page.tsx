import { useRef } from "react";
import type { Crumb } from "#/components/breadcrumbs.tsx";
import { KeyFacts } from "#/components/key-facts.tsx";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import type { TourText } from "#/content/text.ts";
import { type Tour, tourPriceFrom } from "#/content/tours.ts";
import { formatDays, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { BookingCta } from "../booking/booking-cta.tsx";
import { BookingSheet } from "../booking/booking-sheet.tsx";
import type { BookingHandle, BookingOption } from "../booking/booking-types.ts";
import { comfortLabel } from "./day-facts.ts";
import { IncludeLists } from "./include-lists.tsx";
import { PriceTable } from "./price-table.tsx";
import { TourItinerary } from "./tour-itinerary.tsx";

type Props = {
  readonly tour: Tour;
  readonly text: TourText;
  readonly trail: readonly Crumb[];
  /** The section's own lists, for tours that have none of their own. */
  readonly fallback: {
    readonly inclusions: readonly string[];
    readonly exclusions: readonly string[];
  };
  readonly book: boolean;
};

function facts(locale: string, tour: Tour): [string, string][] {
  const from = tourPriceFrom(tour);
  return [
    ...(tour.days === null || tour.days < 2
      ? []
      : [[m.fact_days(), formatDays(locale, tour.totalDays ?? tour.days)] as [string, string]]),
    ...(from === undefined
      ? []
      : [[m.fact_price_from(), formatUsd(locale, from)] as [string, string]]),
  ];
}

/** One option per comfort level, so the visitor sees the price of the one they pick. */
function options(tour: Tour, title: string): BookingOption[] {
  const rows = tour.prices ?? [];
  if (rows.length < 2) {
    return [{ id: tour.slug, label: title, tiers: rows[0]?.tiers ?? null }];
  }
  return rows.map((row) => ({
    id: `${tour.slug}-${row.comfort}`,
    label: `${title} (${comfortLabel(row.comfort)})`,
    tiers: row.tiers,
  }));
}

/** A trek, safari or day trip: overview, day by day, prices, what is included, booking. */
export function TourPage({ tour, text, trail, fallback, book }: Props) {
  const locale = getLocale();
  const sheet = useRef<BookingHandle>(null);
  const inclusions = text.inclusions ?? fallback.inclusions;
  const exclusions = text.exclusions ?? fallback.exclusions;
  return (
    <>
      <PageHeader image={tour.image} lead={text.summary} title={text.title} trail={trail}>
        <KeyFacts facts={facts(locale, tour)} />
        <div>
          <BookingSheet openOnLoad={book} options={options(tour, text.title)} ref={sheet} />
        </div>
      </PageHeader>
      {text.overview === "" ? null : (
        <PageSection title={m.climb_overview()}>
          <Prose text={text.overview} />
          {text.activities === undefined ? null : (
            <ul className="text-muted-foreground list-disc space-y-1 ps-5">
              {text.activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          )}
        </PageSection>
      )}
      {tour.itinerary.length === 0 || text.days === undefined ? null : (
        <PageSection title={m.itinerary_heading()}>
          <TourItinerary days={tour.itinerary} texts={text.days} />
        </PageSection>
      )}
      <PageSection title={m.prices_heading()}>
        {tour.prices === null ? (
          <p className="text-muted-foreground max-w-[68ch]">{m.prices_on_request_body()}</p>
        ) : (
          <PriceTable rows={tour.prices} />
        )}
      </PageSection>
      {inclusions.length + exclusions.length === 0 ? null : (
        <PageSection title={m.included_section()}>
          <IncludeLists exclusions={exclusions} inclusions={inclusions} />
        </PageSection>
      )}
      <BookingCta onBook={() => sheet.current?.open()} />
    </>
  );
}
