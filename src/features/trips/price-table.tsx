import type { PriceRow } from "#/content/types.ts";
import { formatGroup, formatUsd } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { comfortLabel } from "./day-facts.ts";

/**
 * Per-person prices by group size: one row per group size, one column per comfort level. That
 * keeps the table narrow enough for a phone.
 */
export function PriceTable({ rows }: { readonly rows: readonly PriceRow[] }) {
  const locale = getLocale();
  const groups = rows[0]?.tiers ?? [];
  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-start text-sm tabular-nums">
          <caption className="sr-only">{m.prices_caption()}</caption>
          <thead className="bg-muted">
            <tr>
              <th className="px-3 py-2 text-start font-semibold" scope="col">
                {m.group_size_heading()}
              </th>
              {rows.map((row) => (
                <th
                  className="px-3 py-2 text-end font-semibold whitespace-nowrap"
                  key={row.comfort}
                  scope="col"
                >
                  {comfortLabel(row.comfort)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((group, index) => (
              <tr className="border-t" key={group.min}>
                <th className="px-3 py-2 text-start font-normal" scope="row">
                  {formatGroup(locale, group.min, group.max)}
                </th>
                {rows.map((row) => {
                  const usd = row.tiers[index]?.usd ?? null;
                  return (
                    <td className="px-3 py-2 text-end font-medium" key={row.comfort}>
                      {usd === null ? m.price_on_request() : formatUsd(locale, usd)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground text-sm">{m.prices_note()}</p>
    </div>
  );
}
