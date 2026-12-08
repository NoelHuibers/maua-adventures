import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { climbOf, priceFrom } from "#/content/kilimanjaro/climbs.ts";
import type { Departure } from "#/content/kilimanjaro/departures.ts";
import { climbRoutes } from "#/content/kilimanjaro/variants.ts";
import { formatDate, formatDays, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { BookingSheet } from "../booking/booking-sheet.tsx";
import type { BookingHandle, BookingOption } from "../booking/booking-types.ts";

const idOf = (d: Departure) => `${d.route}-${d.days}-days`;

function label(locale: string, d: Departure): string {
  return `${climbRoutes[d.route].name}, ${formatDays(locale, d.days)}`;
}

/**
 * The scheduled group climbs as a list: date, climb, price from, and a button that opens the
 * booking sheet with that climb and date filled in.
 */
export function DepartureList({ departures }: { readonly departures: readonly Departure[] }) {
  const locale = getLocale();
  const sheet = useRef<BookingHandle>(null);
  const options: BookingOption[] = [...new Map(departures.map((d) => [idOf(d), d])).values()].map(
    (d) => ({
      id: idOf(d),
      label: label(locale, d),
      tiers: climbOf(d.route, d.days)?.prices ?? null,
    }),
  );
  return (
    <>
      <ul className="flex flex-col">
        {departures.map((d) => {
          const climb = climbOf(d.route, d.days);
          const from = climb === undefined ? undefined : priceFrom(climb);
          return (
            <li
              className="flex flex-col gap-2 border-t py-4 sm:flex-row sm:items-center sm:gap-6"
              key={`${d.date}-${idOf(d)}`}
            >
              <p className="font-semibold tabular-nums sm:w-48">{formatDate(locale, d.date)}</p>
              <p className="flex-1">
                {climb === undefined ? (
                  label(locale, d)
                ) : (
                  <Link
                    className="text-primary inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
                    params={{ slug: climb.slug }}
                    to="/kilimanjaro/$slug"
                  >
                    {label(locale, d)}
                  </Link>
                )}
              </p>
              <p className="text-muted-foreground text-sm tabular-nums sm:w-36">
                {from === undefined
                  ? m.price_on_request()
                  : m.price_from({ price: formatUsd(locale, from) })}
              </p>
              <button
                className="bg-secondary hover:bg-muted inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-sm font-semibold"
                onClick={() => sheet.current?.open({ option: idOf(d), date: d.date })}
                type="button"
              >
                {m.join_button({ date: formatDate(locale, d.date) })}
              </button>
            </li>
          );
        })}
      </ul>
      <BookingSheet hideButton={true} options={options} ref={sheet} />
    </>
  );
}
