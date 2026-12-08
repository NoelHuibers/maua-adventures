import { Link } from "@tanstack/react-router";
import { type Tour, tourPriceFrom } from "#/content/tours.ts";
import { formatDays, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { cardLink } from "./card-link.ts";
import type { TourWithText } from "./tour-texts.ts";
import { CardGrid, TripCard } from "./trip-card.tsx";

function facts(locale: string, tour: Tour): string[] {
  const from = tourPriceFrom(tour);
  return [
    ...(tour.days === null || tour.days < 2
      ? []
      : [formatDays(locale, tour.totalDays ?? tour.days)]),
    ...(from === undefined ? [] : [m.price_from({ price: formatUsd(locale, from) })]),
  ];
}

function TourLink({ tour, title }: { readonly tour: Tour; readonly title: string }) {
  const params = { slug: tour.slug };
  if (tour.kind === "trek") {
    return (
      <Link className={cardLink} params={params} to="/treks/$slug">
        {title}
      </Link>
    );
  }
  if (tour.kind === "safari") {
    return (
      <Link className={cardLink} params={params} to="/safaris/$slug">
        {title}
      </Link>
    );
  }
  return (
    <Link className={cardLink} params={params} to="/day-trips/$slug">
      {title}
    </Link>
  );
}

/** A grid of tours with photo, title, summary, days and price from. */
export function TourCards({ items }: { readonly items: readonly TourWithText[] }) {
  const locale = getLocale();
  return (
    <CardGrid>
      {items.map(({ tour, text }) => (
        <TripCard
          facts={facts(locale, tour)}
          image={tour.image}
          key={tour.slug}
          summary={text.summary}
          title={<TourLink title={text.title} tour={tour} />}
        />
      ))}
    </CardGrid>
  );
}
