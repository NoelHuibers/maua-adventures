import { designPathPattern } from "#/lib/design-prefixes.ts";
import { joinDatePage, legacyPages } from "#/lib/legacy-redirects.ts";
import { localeCookie, unprefixedPagePath } from "#/lib/locale-routing.ts";
import { locales } from "#/paraglide/runtime.js";

/** A route of Vercel's Build Output API (config.json), the parts this site uses. */
export type VercelRoute = {
  readonly src: string;
  readonly dest?: string;
  readonly status?: number;
  readonly headers?: Readonly<Record<string, string>>;
  readonly check?: boolean;
  readonly continue?: boolean;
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
 * slashes like the server does, and send a visit from outside the site that carries the language
 * cookie to the server function, which redirects to the language picked with the switch.
 * Everyone else, crawlers included, gets the static file of the address they asked for; the
 * browser's language only ever leads to a suggestion on the page (`language-suggestion.tsx`).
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
  ];
}

/** Pages that are for the team, not for search: the 3D lab and the design prototypes. */
export const noindexPaths = `^/(?:(?:${locales.join("|")})/)?(?:lab|designs)(?:/.*)?$`;

const day = 86_400;

/** A week, with a day in which a stale copy may still be served while it refreshes. */
const assetCache = `public, max-age=${7 * day}, stale-while-revalidate=${day}`;

/**
 * Headers Vercel adds before it serves anything (`continue` lets the request go on to the file):
 * `noindex` for the lab, the design prototypes and the design-prefixed previews, the usual hardening for every response
 * (no MIME sniffing, no framing, a short referrer, no plugins, no base-tag hijacking), and a
 * week of caching for the photos, brand files and social images, whose names do not change with
 * their content. `/assets/` already gets a year (immutable) from nitro, as its names carry a hash.
 */
export function headerRoutes(): readonly VercelRoute[] {
  return [
    {
      src: "/(.*)",
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
        "Content-Security-Policy": "base-uri 'self'; object-src 'none'; frame-ancestors 'none'",
        "Cross-Origin-Opener-Policy": "same-origin",
      },
      continue: true,
    },
    { src: noindexPaths, headers: { "X-Robots-Tag": "noindex" }, continue: true },
    { src: designPathPattern, headers: { "X-Robots-Tag": "noindex" }, continue: true },
    {
      src: "^/(?:media|brand|og|terrain|mountain)/(.*)$",
      headers: { "Cache-Control": assetCache },
      continue: true,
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
