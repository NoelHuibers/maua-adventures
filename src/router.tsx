import { createRouter } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "#/components/default-catch-boundary.tsx";
import { NotFound } from "#/components/not-found.tsx";
import { routeTree } from "./routeTree.gen.ts";

/** The router of one request on the server or of the page in the browser. */
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: NotFound,
  });
}

declare module "@tanstack/react-router" {
  // biome-ignore lint/style/useConsistentTypeDefinitions: module augmentation requires an interface
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
