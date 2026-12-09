import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadTour } from "#/content/load.ts";
import { tourBySlug, treks } from "#/content/tours.ts";
import { TourPage } from "#/features/trips/tour-page.tsx";
import { bookSearch } from "#/lib/book-search.ts";
import { pageSeo } from "#/lib/seo.ts";
import { tourGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/treks/$slug")({
  validateSearch: bookSearch,
  loader: async ({ params }) => {
    const tour = tourBySlug(treks, params.slug);
    if (tour === undefined) {
      throw notFound();
    }
    const locale = getLocale();
    const text = await loadTour(locale, "treks", tour.slug);
    return { slug: tour.slug, text, fallback: { inclusions: [], exclusions: [] } };
  },
  head: ({ loaderData }) => {
    const tour = loaderData === undefined ? undefined : tourBySlug(treks, loaderData.slug);
    if (tour === undefined || loaderData === undefined) {
      return {};
    }
    const path = `/treks/${tour.slug}`;
    return pageSeo(path, tourGraph(path, tour, loaderData.text));
  },
  component: TourRoute,
});

function TourRoute() {
  const { slug, text, fallback } = Route.useLoaderData();
  const { book } = Route.useSearch();
  const tour = tourBySlug(treks, slug);
  return tour === undefined ? null : (
    <TourPage
      book={book === 1}
      fallback={fallback}
      text={text}
      tour={tour}
      trail={[{ label: m.nav_treks(), to: "/treks" }]}
    />
  );
}
