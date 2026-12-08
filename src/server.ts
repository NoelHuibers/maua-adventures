import handler from "@tanstack/react-start/server-entry";
import { recordMergesIn } from "#/lib/class-merge.ts";
import { getServerAsyncLocalStorage } from "#/paraglide/runtime.js";
import { paraglideMiddleware } from "#/paraglide/server.js";
import { legacyRedirect } from "#/server/legacy-redirect.ts";
import { canonicalRedirect, languageRedirect, withLanguageVary } from "#/server/locale-redirect.ts";

/** The class merges of each page being rendered, by Paraglide's store for its request. */
const pageMerges = new WeakMap<object, Map<string, string>>();
recordMergesIn(() => {
  const request = getServerAsyncLocalStorage()?.getStore();
  if (request === undefined) {
    return;
  }
  const merges = pageMerges.get(request) ?? new Map<string, string>();
  pageMerges.set(request, merges);
  return merges;
});

/**
 * The server entry. On Vercel it only sees what the static files do not answer (see
 * `src/build/vercel-routes.ts`); locally and in the e2e tests it answers every request.
 */
export default {
  async fetch(request: Request): Promise<Response> {
    const redirect =
      legacyRedirect(request) ?? canonicalRedirect(request) ?? languageRedirect(request);
    if (redirect !== undefined) {
      return redirect;
    }
    const response = await paraglideMiddleware(request, () => handler.fetch(request));
    return withLanguageVary(request, response);
  },
};
