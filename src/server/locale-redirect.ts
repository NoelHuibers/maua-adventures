import { localeCookie, unprefixedPagePath } from "#/lib/locale-routing.ts";
import { isSiteLocale } from "#/lib/locales.ts";
import { baseLocale, type Locale, locales, localizeHref } from "#/paraglide/runtime.js";

const unprefixedPage = new RegExp(unprefixedPagePath, "u");
const qualityValue = /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/u;
const trailingSlashes = /\/+$/u;
const maxHeaderLength = 4096;

/** The request headers the answer to an unprefixed page depends on. */
const pageVary = "Accept-Language, Cookie, Sec-Fetch-Site, Referer";

/** Region subtags and scripts that mean Traditional Chinese. */
const traditionalChinese: ReadonlySet<string> = new Set(["hant", "tw", "hk", "mo"]);

type Preference = { readonly locale: Locale; readonly quality: number; readonly order: number };

/** The site locale for one language range: `de-AT` is German, `zh-TW` Traditional Chinese. */
export function localeOfRange(range: string): Locale | undefined {
  const lower = range.toLowerCase();
  const exact = locales.find((locale) => locale.toLowerCase() === lower);
  if (exact !== undefined) {
    return exact;
  }
  const [primary = "", ...rest] = lower.split("-");
  if (primary === "zh") {
    return rest.some((part) => traditionalChinese.has(part)) ? "zh-Hant" : "zh";
  }
  return locales.find((locale) => locale === primary);
}

function preferenceOf(entry: string, order: number): Preference | undefined {
  const [range = "", ...parameters] = entry.split(";").map((part) => part.trim());
  const locale = localeOfRange(range);
  if (locale === undefined) {
    return undefined;
  }
  let quality = 1;
  for (const parameter of parameters) {
    const [name = "", value = ""] = parameter.split("=").map((part) => part.trim());
    if (name.toLowerCase() !== "q" || !qualityValue.test(value)) {
      return undefined;
    }
    quality = Number(value);
  }
  return { locale, quality, order };
}

/**
 * The site language a browser asks for in its `Accept-Language` header: the one it rates highest,
 * the first of those on a tie. Languages the site does not have are skipped; when none is left,
 * or the header is missing, the browser asks for nothing.
 */
export function browserLocale(header: string | null): Locale | undefined {
  if (header === null || header.length > maxHeaderLength) {
    return undefined;
  }
  return header
    .split(",")
    .flatMap((entry, order) => {
      const preference = preferenceOf(entry, order);
      return preference !== undefined && preference.quality > 0 ? [preference] : [];
    })
    .toSorted((first, second) => second.quality - first.quality || first.order - second.order)[0]
    ?.locale;
}

/** The language kept in the language cookie, if the request has a valid one. */
export function pickedLocale(cookieHeader: string | null): Locale | undefined {
  for (const pair of (cookieHeader ?? "").split(";")) {
    const [name = "", value = ""] = pair.split("=").map((part) => part.trim());
    if (name === localeCookie && isSiteLocale(value)) {
      return value;
    }
  }
  return undefined;
}

/** Whether the visitor came from a page of this site (by `Sec-Fetch-Site`, else `Referer`). */
function comesFromSite(request: Request, url: URL): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite !== null) {
    return fetchSite === "same-origin";
  }
  return URL.parse(request.headers.get("referer") ?? "")?.origin === url.origin;
}

/** The URL of a page visit to an unprefixed page: a GET or HEAD for a document. */
function unprefixedVisit(request: Request): URL | undefined {
  const destination = request.headers.get("sec-fetch-dest");
  if (
    (request.method !== "GET" && request.method !== "HEAD") ||
    (destination !== null && destination !== "document")
  ) {
    return undefined;
  }
  const url = new URL(request.url);
  return unprefixedPage.test(url.pathname) ? url : undefined;
}

/**
 * Sends a visitor who arrives from outside the site at an unprefixed (English) page to the same
 * page in their language: the one they picked with the language switch, else the one their
 * browser asks for. Visits from a page of the site stay where they are, so following a link to
 * an English page never bounces. The redirect is temporary and private to the visitor.
 */
export function languageRedirect(request: Request): Response | undefined {
  const url = unprefixedVisit(request);
  if (url === undefined || comesFromSite(request, url)) {
    return undefined;
  }
  const locale =
    pickedLocale(request.headers.get("cookie")) ??
    browserLocale(request.headers.get("accept-language"));
  if (locale === undefined || locale === baseLocale) {
    return undefined;
  }
  return new Response(null, {
    status: 302,
    headers: {
      location: localizeHref(`${url.pathname}${url.search}`, { locale }),
      "cache-control": "private, no-store",
      vary: pageVary,
    },
  });
}

/**
 * One address per page: `/en/…` is the unprefixed English page and a trailing slash is dropped,
 * both with a permanent redirect that keeps the query.
 */
export function canonicalRedirect(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return undefined;
  }
  const url = new URL(request.url);
  let path = url.pathname;
  if (path === "/en" || path.startsWith("/en/")) {
    path = path.slice("/en".length);
  }
  path = path.replace(trailingSlashes, "") || "/";
  if (path === url.pathname) {
    return undefined;
  }
  return new Response(null, { status: 301, headers: { location: `${path}${url.search}` } });
}

/** Tells caches that an unprefixed page depends on the headers the language redirect reads. */
export function withLanguageVary(request: Request, response: Response): Response {
  if (unprefixedVisit(request) === undefined || response.status >= 300) {
    return response;
  }
  const answer = new Response(response.body, response);
  answer.headers.append("vary", pageVary);
  return answer;
}
