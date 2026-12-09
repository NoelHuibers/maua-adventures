import { createFileRoute, notFound } from "@tanstack/react-router";
import { climbBySlug } from "#/content/kilimanjaro/climbs.ts";
import { loadClimb, loadKilimanjaro } from "#/content/load.ts";
import { ClimbPage } from "#/features/kilimanjaro/climb-page.tsx";
import { climbLabel } from "#/features/kilimanjaro/labels.ts";
import { bookSearch } from "#/lib/book-search.ts";
import { pageSeo } from "#/lib/seo.ts";
import { climbGraph } from "#/lib/trip-graph.ts";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/$slug")({
  validateSearch: bookSearch,
  loader: async ({ params }) => {
    const climb = climbBySlug(params.slug);
    if (climb === undefined) {
      throw notFound();
    }
    const locale = getLocale();
    const [text, shared] = await Promise.all([
      loadClimb(locale, climb.slug),
      loadKilimanjaro(locale),
    ]);
    return { slug: climb.slug, text, shared };
  },
  head: ({ params }) => {
    const climb = climbBySlug(params.slug);
    return climb === undefined
      ? {}
      : pageSeo(`/kilimanjaro/${climb.slug}`, climbGraph(climb, climbLabel(getLocale(), climb)));
  },
  component: ClimbRoute,
});

function ClimbRoute() {
  const { slug, text, shared } = Route.useLoaderData();
  const { book } = Route.useSearch();
  const climb = climbBySlug(slug);
  return climb === undefined ? null : (
    <ClimbPage book={book === 1} climb={climb} shared={shared} text={text} />
  );
}
