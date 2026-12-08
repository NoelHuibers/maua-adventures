import { joinDatePage, legacyPages } from "#/lib/legacy-redirects.ts";
import { localeCookie, otherLanguageHeader, unprefixedPagePath } from "#/lib/locale-routing.ts";

/** A route of Vercel's Build Output API (config.json), the parts this site uses. */
export type VercelRoute = {
  readonly src: string;
  readonly dest?: string;
  readonly status?: number;
  readonly headers?: Readonly<Record<string, string>>;
  readonly check?: boolean;
  readonly has?: readonly VercelCondition[];
  readonly missing?: readonly VercelCondition[];
};

type VercelCondition = {
  readonly type: "header" | "cookie";
  readonly key: string;
  readonly value?: string;
};

/** The function nitro's Vercel preset builds for everything that is not a static file. */
const serverFunction = "/__server";

const fromThisSite: VercelCondition = {
  type: "header",
  key: "sec-fetch-site",
  value: "same-origin",
};

/**
 * Routes Vercel checks before its static files. The pages are prerendered, so without these an
 * unprefixed page would always be the static English file. They redirect `/en/…` and trailing
 * slashes like the server does, and send a visit from outside the site to the server function
 * when it could need the language redirect: the visitor has a language cookie, or the browser
 * names one of the other 19 languages. Everyone else, crawlers included, gets the static file.
 */
export function localeRoutes(): readonly VercelRoute[] {
  return [
    { src: "^/en(?:/(.*))?$", status: 301, headers: { Location: "/$1" } },
    { src: "^/(.+?)/+$", status: 301, headers: { Location: "/$1" } },
    {
      src: unprefixedPagePath,
      has: [{ type: "cookie", key: localeCookie }],
      missing: [fromThisSite],
      dest: serverFunction,
      check: true,
    },
    {
      src: unprefixedPagePath,
      has: [{ type: "header", key: "accept-language", value: otherLanguageHeader }],
      missing: [fromThisSite],
      dest: serverFunction,
      check: true,
    },
  ];
}

function escapeRegex(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/gu, "\\$&").replaceAll(" ", "(?:%20| )");
}

/**
 * Permanent redirects from the old site's URLs, checked before the static files: each old page
 * with `.php`, `.html` or no extension (unless that path is a page of the new site, like
 * `/day-trips`), and the old join-a-group date pages. `src/server.ts` answers the same paths
 * through `legacyTarget`.
 */
export function legacyRoutes(newPages: readonly string[]): readonly VercelRoute[] {
  const pages = [...legacyPages].map(([name, target]): VercelRoute => {
    const extension = newPages.includes(`/${name}`) ? "(?:\\.php|\\.html)" : "(?:\\.php|\\.html)?";
    return {
      src: `^/${escapeRegex(name)}${extension}$`,
      status: 301,
      headers: { Location: target },
    };
  });
  return [
    ...pages,
    { src: joinDatePage, status: 301, headers: { Location: "/kilimanjaro/join-a-group" } },
  ];
}
