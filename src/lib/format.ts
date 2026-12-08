/**
 * Numbers, units and dates in the page's language. Units go through Intl, so "8 days" gets the
 * right plural in every locale without a message per count.
 */

function unit(locale: string, name: string, display: "long" | "short" = "short") {
  return new Intl.NumberFormat(locale, { style: "unit", unit: name, unitDisplay: display });
}

/** A price in US dollars without cents: "USD 1,855". */
export function formatUsd(locale: string, usd: number): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(usd);
}

/** "8 days", "8 Tage", "8 дней". */
export function formatDays(locale: string, days: number): string {
  // A no-break space, so "8" and "days" (or "6" and "日") never end up on two lines.
  return unit(locale, "day", "long").format(days).replaceAll(" ", "\u00a0");
}

/** An altitude: "5,895 m". */
export function formatMetres(locale: string, metres: number): string {
  return unit(locale, "meter").format(metres);
}

/** A distance: "8.5 km". */
export function formatKm(locale: string, km: number): string {
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 1,
  }).format(km);
}

/** Walking time, a single value or a range: "6 hr", "5–7 hr". */
export function formatHours(locale: string, [min, max]: readonly [number, number]): string {
  const format = unit(locale, "hour");
  return min === max ? format.format(min) : format.formatRange(min, max);
}

/** A calendar date from an ISO day such as 2027-01-06: "6 January 2027" (British, like the texts). */
export function formatDate(locale: string, isoDay: string): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${isoDay}T00:00:00Z`));
}

/** A group-size range: "1", "2–3", "6+". */
export function formatGroup(locale: string, min: number, max: number | null): string {
  const format = new Intl.NumberFormat(locale);
  if (max === null) {
    return `${format.format(min)}+`;
  }
  return min === max ? format.format(min) : format.formatRange(min, max);
}

/**
 * A script for the document head: a worker makes one Intl format and quits. The first format a
 * page makes sets up the browser's locale data, some 20 ms; that set-up is shared with the
 * page, so the main thread no longer pays it in the middle of hydration.
 */
export const intlWarmUpScript = `try{new Worker(URL.createObjectURL(new Blob(["new Intl.NumberFormat().format(0);close()"],{type:"text/javascript"})))}catch{}`;
