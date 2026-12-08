import { baseLocale, locales } from "#/paraglide/runtime.js";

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

/**
 * An `Accept-Language` header that names a language of the site other than English, as a
 * regular expression source. Vercel uses it to send only those visitors to the server.
 */
export const otherLanguageHeader = `(?:^|,)\\s*(?:${[
  ...new Set(locales.filter((locale) => locale !== baseLocale).map((l) => l.split("-")[0])),
].join("|")})(?:[-;,\\s]|$)`;
