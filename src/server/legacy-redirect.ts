import { legacyTarget } from "#/lib/legacy-redirects.ts";
import { sitePages } from "#/lib/site-pages.ts";

/** A 301 from an old mauaadventures.com URL to its new page, like Vercel's routes do. */
export function legacyRedirect(request: Request): Response | undefined {
  const url = new URL(request.url);
  const target = legacyTarget(url.pathname, sitePages);
  if (target === undefined) {
    return undefined;
  }
  return new Response(null, { status: 301, headers: { Location: new URL(target, url).href } });
}
