import { pickedLocale, unprefixedPagePath } from "#/lib/locale-routing.ts";
import { baseLocale, localizeHref } from "#/paraglide/runtime.js";

const unprefixedPage = new RegExp(unprefixedPagePath, "u");
const trailingSlashes = /\/+$/u;

/** The request headers the answer to an unprefixed page depends on. */
const pageVary = "Cookie, Sec-Fetch-Site, Referer";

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
 * page in the language they picked with the language switch, which the language cookie keeps.
 * Nothing else decides the language: not `Accept-Language`, not the IP address. Crawlers keep
 * no cookies, so they always reach the page they asked for (Google's advice for multilingual
 * sites). Visits from a page of the site stay where they are, so following a link to an English
 * page never bounces. The redirect is temporary and private to the visitor.
 */
export function languageRedirect(request: Request): Response | undefined {
  const url = unprefixedVisit(request);
  if (url === undefined || comesFromSite(request, url)) {
    return undefined;
  }
  const locale = pickedLocale(request.headers.get("cookie"));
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
