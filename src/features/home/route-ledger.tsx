import { Link } from "@tanstack/react-router";
import { campName } from "#/content/kilimanjaro/place-names.ts";
import type { KilimanjaroText } from "#/content/text.ts";
import { familyName, type RouteFamily } from "#/features/mountain/route-index.ts";
import { formatKm, formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { LengthLinks, MiniProfile } from "./home-actions.tsx";
import { summaryOf } from "./home-data.ts";
import { fromPrice, primaryClimb, summaryDays } from "./home-format.ts";

/**
 * The card of the route in front while the routes draw, on all three homes: name, how it goes,
 * one sentence, the camps in order and four facts (from tablets), and the two actions. Each
 * direction styles its parts (`ledger-*`); Summit night adds the altitude line.
 */
export function RouteLedger({
  family,
  text,
  profile = false,
}: {
  readonly family: RouteFamily;
  readonly text: KilimanjaroText;
  readonly profile?: boolean;
}) {
  const locale = getLocale();
  const summary = summaryOf(family);
  const climb = summary === undefined ? undefined : primaryClimb(summary);
  if (summary === undefined || climb === undefined) {
    return null;
  }
  const route = text.routes[summary.id];
  const facts = [
    [m.fact_start(), summary.gate === undefined ? "" : campName(locale, summary.gate)],
    [
      m.home_fact_summit(),
      summary.summitBase === undefined ? "" : campName(locale, summary.summitBase),
    ],
    [m.fact_distance(), formatKm(locale, summary.walkedKm)],
    [m.fact_price_from(), fromPrice(summary.from)],
  ] as const;
  return (
    <div className="ledger flex flex-col gap-2 sm:gap-3">
      <h3 className="heading text-[clamp(1.5rem,0.9rem+3vw,3.2rem)]">{familyName(family)}</h3>
      <p className="text-sm font-semibold opacity-85">
        {summaryDays(summary)}
        <span aria-hidden="true" className="mx-1.5 before:content-['·']" />
        <span className="whitespace-nowrap">
          {summary.sleep === "hut" ? m.home_sleep_hut() : m.home_sleep_tent()}
        </span>
        <span aria-hidden="true" className="mx-1.5 before:content-['·']" />
        <span className="figures">{fromPrice(summary.from)}</span>
      </p>
      {route === undefined ? null : (
        <p className="ledger-line max-w-[44ch] text-pretty">{route.difficulty || route.approach}</p>
      )}
      {profile ? <MiniProfile className="ledger-profile text-route h-10" climb={climb} /> : null}
      <ol className="ledger-nights">
        {summary.nights.map((night) => (
          <li key={night.id}>
            {campName(locale, night.id)}
            <span>{formatMetres(locale, night.altM)}</span>
          </li>
        ))}
      </ol>
      <dl className="ledger-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center gap-2">
        <Link
          className="home-button home-primary"
          params={{ slug: climb.slug }}
          search={{ book: 1 }}
          to="/kilimanjaro/$slug"
        >
          {m.home_ask_dates()}
        </Link>
        {summary.climbs.length > 1 ? (
          <LengthLinks className="ledger-lengths" summary={summary} />
        ) : null}
        <Link
          className={summary.climbs.length > 1 ? "home-button ledger-details" : "home-button"}
          params={{ slug: climb.slug }}
          to="/kilimanjaro/$slug"
        >
          {m.home_details()}
        </Link>
      </div>
    </div>
  );
}
