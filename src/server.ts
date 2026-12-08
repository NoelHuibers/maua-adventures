import handler from "@tanstack/react-start/server-entry";
import { paraglideMiddleware } from "#/paraglide/server.js";
import { legacyRedirect } from "#/server/legacy-redirect.ts";
import { canonicalRedirect, languageRedirect, withLanguageVary } from "#/server/locale-redirect.ts";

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
