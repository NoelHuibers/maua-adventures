import { describe, expect, it } from "vitest";
import { canonicalRedirect, languageRedirect, withLanguageVary } from "./locale-redirect.ts";

const origin = "https://maua.test";

function visit(path: string, headers: Record<string, string> = {}, method = "GET"): Request {
  return new Request(`${origin}${path}`, { method, headers });
}

describe("languageRedirect", () => {
  it("sends a visitor from outside to the language they picked, query kept", () => {
    const response = languageRedirect(visit("/impressum?tab=1", { cookie: "maua-locale=ja" }));
    expect(response?.status).toBe(302);
    expect(response?.headers.get("location")).toBe("/ja/impressum?tab=1");
    expect(response?.headers.get("cache-control")).toBe("private, no-store");
    expect(response?.headers.get("vary")).toBe("Cookie, Sec-Fetch-Site, Referer");
  });

  it("never redirects by the browser's language, so every language stays reachable", () => {
    expect(languageRedirect(visit("/", { "accept-language": "de-DE,de;q=0.9" }))).toBeUndefined();
    expect(languageRedirect(visit("/kilimanjaro", { "accept-language": "fr" }))).toBeUndefined();
  });

  it("keeps a visitor who picked English on the English page", () => {
    expect(languageRedirect(visit("/", { cookie: "maua-locale=en" }))).toBeUndefined();
  });

  it("leaves visits from a page of this site alone", () => {
    const cookie = { cookie: "maua-locale=de" };
    expect(
      languageRedirect(visit("/", { ...cookie, "sec-fetch-site": "same-origin" })),
    ).toBeUndefined();
    expect(languageRedirect(visit("/", { ...cookie, referer: `${origin}/de` }))).toBeUndefined();
  });

  it("redirects a visit that arrives from another site", () => {
    const response = languageRedirect(
      visit("/", { cookie: "maua-locale=fr", "sec-fetch-site": "cross-site" }),
    );
    expect(response?.headers.get("location")).toBe("/fr");
  });

  it("leaves prefixed pages, files, internal paths, non-documents and posts alone", () => {
    const french = { cookie: "maua-locale=fr" };
    expect(languageRedirect(visit("/de", french))).toBeUndefined();
    expect(languageRedirect(visit("/brand/maua-logo.webp", french))).toBeUndefined();
    expect(languageRedirect(visit("/_serverFn/abc", french))).toBeUndefined();
    expect(languageRedirect(visit("/", { ...french, "sec-fetch-dest": "image" }))).toBeUndefined();
    expect(languageRedirect(visit("/", french, "POST"))).toBeUndefined();
  });

  it("leaves crawlers, which keep no cookies, on the page they asked for", () => {
    expect(languageRedirect(visit("/"))).toBeUndefined();
  });
});

describe("canonicalRedirect", () => {
  it("sends /en and /en/… to the unprefixed page for good", () => {
    expect(canonicalRedirect(visit("/en"))?.headers.get("location")).toBe("/");
    const response = canonicalRedirect(visit("/en/impressum?x=1"));
    expect(response?.status).toBe(301);
    expect(response?.headers.get("location")).toBe("/impressum?x=1");
  });

  it("drops a trailing slash", () => {
    expect(canonicalRedirect(visit("/de/"))?.headers.get("location")).toBe("/de");
    expect(canonicalRedirect(visit("/impressum//"))?.headers.get("location")).toBe("/impressum");
  });

  it("leaves canonical paths alone", () => {
    expect(canonicalRedirect(visit("/"))).toBeUndefined();
    expect(canonicalRedirect(visit("/de/impressum"))).toBeUndefined();
    expect(canonicalRedirect(visit("/english"))).toBeUndefined();
  });
});

describe("withLanguageVary", () => {
  it("marks unprefixed pages as depending on the language cookie", () => {
    const response = withLanguageVary(visit("/"), new Response("ok"));
    expect(response.headers.get("vary")).toBe("Cookie, Sec-Fetch-Site, Referer");
  });

  it("leaves prefixed pages alone", () => {
    const response = withLanguageVary(visit("/de"), new Response("ok"));
    expect(response.headers.get("vary")).toBeNull();
  });
});
