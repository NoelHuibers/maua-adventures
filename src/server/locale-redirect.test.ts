import { describe, expect, it } from "vitest";
import {
  browserLocale,
  canonicalRedirect,
  languageRedirect,
  localeOfRange,
  pickedLocale,
  withLanguageVary,
} from "./locale-redirect.ts";

const origin = "https://maua.test";

function visit(path: string, headers: Record<string, string> = {}, method = "GET"): Request {
  return new Request(`${origin}${path}`, { method, headers });
}

describe("localeOfRange", () => {
  it("maps a language range to a site locale", () => {
    expect(localeOfRange("de-AT")).toBe("de");
    expect(localeOfRange("pt-PT")).toBe("pt");
    expect(localeOfRange("EN-gb")).toBe("en");
    expect(localeOfRange("zh-Hant")).toBe("zh-Hant");
    expect(localeOfRange("zh-TW")).toBe("zh-Hant");
    expect(localeOfRange("zh-HK")).toBe("zh-Hant");
    expect(localeOfRange("zh-CN")).toBe("zh");
    expect(localeOfRange("zh")).toBe("zh");
  });

  it("finds nothing for languages the site does not have", () => {
    expect(localeOfRange("sw")).toBeUndefined();
    expect(localeOfRange("*")).toBeUndefined();
  });
});

describe("browserLocale", () => {
  it("takes the language rated highest", () => {
    expect(browserLocale("en;q=0.5, fr;q=0.9, de;q=0.7")).toBe("fr");
  });

  it("takes the first one on a tie", () => {
    expect(browserLocale("ja, ko")).toBe("ja");
  });

  it("skips languages the site does not have", () => {
    expect(browserLocale("sw, de;q=0.8")).toBe("de");
  });

  it("asks for nothing when nothing fits", () => {
    expect(browserLocale(null)).toBeUndefined();
    expect(browserLocale("*")).toBeUndefined();
    expect(browserLocale("sw, am")).toBeUndefined();
    expect(browserLocale("de;q=0")).toBeUndefined();
  });

  it("ignores entries with a malformed quality", () => {
    expect(browserLocale("de;q=2, it")).toBe("it");
  });
});

describe("pickedLocale", () => {
  it("reads the language cookie", () => {
    expect(pickedLocale("theme=x; maua-locale=ar; other=1")).toBe("ar");
  });

  it("ignores unknown values and other cookies", () => {
    expect(pickedLocale("maua-locale=xx")).toBeUndefined();
    expect(pickedLocale("not-maua-locale=de")).toBeUndefined();
    expect(pickedLocale(null)).toBeUndefined();
  });
});

describe("languageRedirect", () => {
  it("sends a visitor from outside to the page in their browser's language, query kept", () => {
    const response = languageRedirect(
      visit("/impressum?tab=1", { "accept-language": "de-DE,de;q=0.9,en;q=0.8" }),
    );
    expect(response?.status).toBe(302);
    expect(response?.headers.get("location")).toBe("/de/impressum?tab=1");
    expect(response?.headers.get("cache-control")).toBe("private, no-store");
  });

  it("prefers the language picked with the switch over the browser's", () => {
    const response = languageRedirect(
      visit("/", { cookie: "maua-locale=ja", "accept-language": "de" }),
    );
    expect(response?.headers.get("location")).toBe("/ja");
  });

  it("keeps a visitor who picked English on the English page", () => {
    expect(
      languageRedirect(visit("/", { cookie: "maua-locale=en", "accept-language": "de" })),
    ).toBeUndefined();
  });

  it("leaves visits from a page of this site alone", () => {
    expect(
      languageRedirect(visit("/", { "accept-language": "de", "sec-fetch-site": "same-origin" })),
    ).toBeUndefined();
    expect(
      languageRedirect(visit("/", { "accept-language": "de", referer: `${origin}/de` })),
    ).toBeUndefined();
  });

  it("redirects a visit that arrives from another site", () => {
    const response = languageRedirect(
      visit("/", { "accept-language": "fr", "sec-fetch-site": "cross-site" }),
    );
    expect(response?.headers.get("location")).toBe("/fr");
  });

  it("leaves prefixed pages, files, internal paths, non-documents and posts alone", () => {
    const french = { "accept-language": "fr" };
    expect(languageRedirect(visit("/de", french))).toBeUndefined();
    expect(languageRedirect(visit("/brand/maua-logo.webp", french))).toBeUndefined();
    expect(languageRedirect(visit("/_serverFn/abc", french))).toBeUndefined();
    expect(languageRedirect(visit("/", { ...french, "sec-fetch-dest": "image" }))).toBeUndefined();
    expect(languageRedirect(visit("/", french, "POST"))).toBeUndefined();
  });

  it("leaves crawlers, which send no language, on the English page", () => {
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
  it("marks unprefixed pages as depending on the language headers", () => {
    const response = withLanguageVary(visit("/"), new Response("ok"));
    expect(response.headers.get("vary")).toContain("Accept-Language");
  });

  it("leaves prefixed pages alone", () => {
    const response = withLanguageVary(visit("/de"), new Response("ok"));
    expect(response.headers.get("vary")).toBeNull();
  });
});
