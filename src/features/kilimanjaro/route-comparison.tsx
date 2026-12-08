import { Link } from "@tanstack/react-router";
import { climbs, priceFrom } from "#/content/kilimanjaro/climbs.ts";
import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import type { KilimanjaroText } from "#/content/text.ts";
import { formatDays, formatKm, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { climbLabel } from "./labels.ts";

const linkClass = "text-primary font-semibold underline-offset-4 hover:underline";

function price(locale: string, climb: ClimbVariant): string {
  const from = priceFrom(climb);
  return from === undefined ? m.price_on_request() : formatUsd(locale, from);
}

/**
 * Every climb side by side: days, distance, price from and Maua's notes on difficulty and
 * success. A table from tablet width; on phones one card per climb, so nothing scrolls sideways.
 */
export function RouteComparison({ text }: { readonly text: KilimanjaroText }) {
  const locale = getLocale();
  const note = (climb: ClimbVariant) => text.routes[climb.route];
  return (
    <>
      <ul className="grid gap-3 md:hidden">
        {climbs.map((climb) => (
          <li className="bg-card flex flex-col gap-2 rounded-lg border p-4" key={climb.slug}>
            <Link
              className={`${linkClass} inline-flex min-h-11 items-center text-lg`}
              params={{ slug: climb.slug }}
              to="/kilimanjaro/$slug"
            >
              {climbLabel(locale, climb)}
            </Link>
            <p className="text-sm font-medium tabular-nums">
              {[
                formatKm(locale, climb.walkedKm),
                m.price_from({ price: price(locale, climb) }),
              ].join(" · ")}
            </p>
            <p className="text-muted-foreground text-sm">{note(climb)?.difficulty}</p>
            {note(climb)?.success ? (
              <p className="text-muted-foreground text-sm">{note(climb)?.success}</p>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="hidden overflow-hidden rounded-lg border md:block">
        <table className="w-full text-sm">
          <caption className="sr-only">{m.compare_caption()}</caption>
          <thead className="bg-muted text-start">
            <tr>
              <th className="px-3 py-2 text-start font-semibold" scope="col">
                {m.compare_route()}
              </th>
              <th className="px-3 py-2 text-end font-semibold" scope="col">
                {m.fact_days_on_mountain()}
              </th>
              <th className="px-3 py-2 text-end font-semibold" scope="col">
                {m.fact_distance()}
              </th>
              <th className="px-3 py-2 text-end font-semibold" scope="col">
                {m.fact_price_from()}
              </th>
              <th className="px-3 py-2 text-start font-semibold" scope="col">
                {m.route_difficulty()}
              </th>
              <th className="px-3 py-2 text-start font-semibold" scope="col">
                {m.route_success()}
              </th>
            </tr>
          </thead>
          <tbody>
            {climbs.map((climb) => (
              <tr className="border-t align-top" key={climb.slug}>
                <th className="px-3 py-2 text-start font-normal" scope="row">
                  <Link
                    className={`${linkClass} inline-flex min-h-11 items-center`}
                    params={{ slug: climb.slug }}
                    to="/kilimanjaro/$slug"
                  >
                    {climbLabel(locale, climb)}
                  </Link>
                </th>
                <td className="px-3 py-3 text-end tabular-nums">
                  {formatDays(locale, climb.days)}
                </td>
                <td className="px-3 py-3 text-end tabular-nums">
                  {formatKm(locale, climb.walkedKm)}
                </td>
                <td className="px-3 py-3 text-end font-medium tabular-nums">
                  {price(locale, climb)}
                </td>
                <td className="text-muted-foreground px-3 py-3">{note(climb)?.difficulty}</td>
                <td className="text-muted-foreground px-3 py-3">{note(climb)?.success}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground text-sm">{m.compare_note()}</p>
    </>
  );
}
