import { createRouter } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "#/components/default-catch-boundary.tsx";
import { NotFound } from "#/components/not-found.tsx";
import { type Design, splitDesign, withDesign } from "#/lib/design.ts";
import { deLocalizeUrl, localizeUrl } from "#/paraglide/runtime.js";
import { routeTree } from "./routeTree.gen.ts";

/**
 * Routes see every path without its language and design prefixes (`/de/survey/impressum` is
 * `/impressum`), and every link the router writes gets both back, so a visitor stays in the
 * language and the design they are in. Each router (one per request on the server) keeps the
 * design prefix of the last address it read.
 */
function prefixRewrite() {
  let prefix: Design | undefined;
  return {
    input: ({ url }: { readonly url: URL }) => {
      const local = deLocalizeUrl(url);
      const { prefix: named, path } = splitDesign(local.pathname);
      prefix = named;
      local.pathname = path;
      return local;
    },
    output: ({ url }: { readonly url: URL }) => {
      const prefixed = new URL(url);
      prefixed.pathname = withDesign(url.pathname, prefix);
      return localizeUrl(prefixed);
    },
  };
}

/** The router of one request on the server or of the page in the browser. */
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: NotFound,
    rewrite: prefixRewrite(),
  });
}

declare module "@tanstack/react-router" {
  // biome-ignore lint/style/useConsistentTypeDefinitions: module augmentation requires an interface
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
