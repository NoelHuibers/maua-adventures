/**
 * The day the site was built (ISO, UTC), set by `vite.config.ts`. Pages are prerendered, so
 * anything dated, like the join-a-group departures, is current as of this day. Outside a
 * build (unit tests) it is today.
 */
export const buildDate: string =
  import.meta.env["VITE_BUILD_DATE"] ?? new Date().toISOString().slice(0, 10);
