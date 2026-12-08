import { type Locale, locales } from "#/paraglide/runtime.js";
import { isSiteLocale } from "./locales.ts";

/** The cookie that keeps the language a visitor picked with the language switch. */
export const localeCookie = "maua-locale";

/** One year: the language cookie outlives the visit, so a returning visitor gets their language. */
export const localeCookieMaxAgeSeconds = 31_536_000;

/**
 * An unprefixed page path, such as `/` or `/impressum`, as a regular expression source: no
 * language prefix (`/de`, also `/en`, which is redirected), no file (a dot anywhere) and no
 * internal path (`/_serverFn`). Used by the server and by the Vercel routes, so both send the
 * same requests through the language redirect.
 */
export const unprefixedPagePath = `^/(?!(?:${locales.join("|")})(?:/|$))(?![_.])[^.]*$`;

/** The language kept in the language cookie, if the cookie header has a valid one. */
export function pickedLocale(cookieHeader: string | null): Locale | undefined {
  for (const pair of (cookieHeader ?? "").split(";")) {
    const [name = "", value = ""] = pair.split("=").map((part) => part.trim());
    if (name === localeCookie && isSiteLocale(value)) {
      return value;
    }
  }
  return undefined;
}
