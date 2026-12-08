import { createRouter } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "#/components/default-catch-boundary.tsx";
import { NotFound } from "#/components/not-found.tsx";
import { deLocalizeUrl, localizeUrl } from "#/paraglide/runtime.js";
import { routeTree } from "./routeTree.gen.ts";

/**
 * Routes see every path without its language prefix (`/de/impressum` is `/impressum`), and
 * every link the router writes gets the prefix of the current language back.
 */
const localeRewrite = {
  input: ({ url }: { readonly url: URL }) => deLocalizeUrl(url),
  output: ({ url }: { readonly url: URL }) => localizeUrl(url),
};

/** The router of one request on the server or of the page in the browser. */
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: NotFound,
    rewrite: localeRewrite,
  });
}

declare module "@tanstack/react-router" {
  // biome-ignore lint/style/useConsistentTypeDefinitions: module augmentation requires an interface
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
