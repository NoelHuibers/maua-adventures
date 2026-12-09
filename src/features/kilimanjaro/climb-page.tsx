import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { KeyFacts } from "#/components/key-facts.tsx";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import {
  altitudeProfile,
  highestCamp,
  priceFrom,
  variantsOf,
} from "#/content/kilimanjaro/climbs.ts";
import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import type { ClimbText, KilimanjaroText } from "#/content/text.ts";
import { MountainCanvas } from "#/features/mountain/mountain-canvas.tsx";
import { useDesign } from "#/lib/design.ts";
import { formatDays, formatKm, formatMetres, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { BookingCta } from "../booking/booking-cta.tsx";
import { BookingSheet } from "../booking/booking-sheet.tsx";
import type { BookingHandle } from "../booking/booking-types.ts";
import { IncludeLists } from "../trips/include-lists.tsx";
import { PriceTable } from "../trips/price-table.tsx";
import { AltitudeProfile } from "./altitude-profile.tsx";
import { ClimbItinerary } from "./climb-itinerary.tsx";
import { climbLabel, climbTrip } from "./labels.ts";

type Props = {
  readonly climb: ClimbVariant;
  readonly text: ClimbText;
  readonly shared: KilimanjaroText;
  readonly book: boolean;
};

function facts(locale: string, climb: ClimbVariant): [string, string][] {
  const from = priceFrom(climb);
  return [
    [m.fact_days_on_mountain(), formatDays(locale, climb.days)],
    [m.fact_total_days(), formatDays(locale, climb.totalDays)],
    [m.fact_distance(), formatKm(locale, climb.walkedKm)],
    [m.fact_highest_camp(), formatMetres(locale, highestCamp(climb))],
    ...(from === undefined
      ? []
      : [[m.fact_price_from(), formatUsd(locale, from)] as [string, string]]),
  ];
}

/** Other lengths of the same route, as links. */
function Lengths({ climb }: { readonly climb: ClimbVariant }) {
  const locale = getLocale();
  const others = variantsOf(climb.route);
  if (others.length < 2) {
    return null;
  }
  return (
    <nav aria-label={m.climb_lengths()} className="flex flex-wrap gap-2">
      {others.map((other) => (
        <Link
          className="hover:bg-secondary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground inline-flex min-h-11 items-center rounded-lg border px-4 text-sm font-medium"
          key={other.slug}
          params={{ slug: other.slug }}
          to="/kilimanjaro/$slug"
        >
          {formatDays(locale, other.days)}
        </Link>
      ))}
    </nav>
  );
}

/** A Kilimanjaro climb: overview, altitude profile, day by day, prices, inclusions, booking. */
export function ClimbPage({ climb, text, shared, book }: Props) {
  const locale = getLocale();
  const { design } = useDesign();
  const sheet = useRef<BookingHandle>(null);
  const route = shared.routes[climb.route];
  const options = [climb, ...variantsOf(climb.route).filter((c) => c.slug !== climb.slug)].map(
    (c) => ({
      id: c.slug,
      label: climbLabel(locale, c),
      trip: climbTrip(locale, c),
      tiers: c.prices,
    }),
  );
  return (
    <>
      <PageHeader
        image={climb.image}
        lead={text.summary}
        title={climbLabel(locale, climb)}
        trail={[{ label: m.nav_kilimanjaro(), to: "/kilimanjaro" }]}
      >
        <KeyFacts facts={facts(locale, climb)} />
        <Lengths climb={climb} />
        <div>
          <BookingSheet openOnLoad={book} options={options} ref={sheet} />
        </div>
      </PageHeader>
      <PageSection title={m.climb_overview()}>
        <Prose text={text.overview} />
        {route === undefined ? null : (
          <dl className="grid max-w-[68ch] gap-3 sm:grid-cols-3">
            {[
              [m.route_approach(), route.approach],
              [m.route_difficulty(), route.difficulty],
              [m.route_success(), route.success],
            ]
              .filter(([, value]) => value !== "")
              .map(([label, value]) => (
                <div className="bg-card flex flex-col gap-1 rounded-lg border p-3" key={label}>
                  <dt className="text-muted-foreground text-sm">{label}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              ))}
          </dl>
        )}
      </PageSection>
      <PageSection title={m.profile_heading()}>
        <MountainCanvas
          className="frame aspect-[4/3] w-full overflow-hidden rounded-(--radius) sm:aspect-[16/9]"
          key={design}
          preset={design}
          route={climb.slug}
        />
        <AltitudeProfile points={altitudeProfile(climb)} />
      </PageSection>
      <PageSection title={m.itinerary_heading()}>
        <ClimbItinerary days={climb.itinerary} shared={shared} text={text} />
      </PageSection>
      <PageSection title={m.prices_heading()}>
        <PriceTable rows={[{ comfort: "standard", tiers: climb.prices }]} />
      </PageSection>
      <PageSection title={m.included_section()}>
        <IncludeLists exclusions={shared.exclusions} inclusions={shared.inclusions} />
        <p className="text-muted-foreground text-sm">
          <span className="me-1">{shared.tipping}</span>
          <a
            className="text-primary underline underline-offset-4"
            href={shared.tippingUrl}
            rel="noopener"
          >
            {m.tipping_link()}
          </a>
        </p>
      </PageSection>
      <BookingCta onBook={() => sheet.current?.open()} />
    </>
  );
}
