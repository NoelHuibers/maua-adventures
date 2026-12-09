import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadSafaris, loadTour } from "#/content/load.ts";
import { safaris, tourBySlug } from "#/content/tours.ts";
import { TourPage } from "#/features/trips/tour-page.tsx";
import { bookSearch } from "#/lib/book-search.ts";
import { pageSeo } from "#/lib/seo.ts";
import { tourGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/safaris/$slug")({
  validateSearch: bookSearch,
  loader: async ({ params }) => {
    const tour = tourBySlug(safaris, params.slug);
    if (tour === undefined) {
      throw notFound();
    }
    const locale = getLocale();
    const section = await loadSafaris(locale);
    const text = await loadTour(locale, "safaris", tour.slug);
    return {
      slug: tour.slug,
      text,
      fallback: { inclusions: section.inclusions, exclusions: section.exclusions },
    };
  },
  head: ({ loaderData }) => {
    const tour = loaderData === undefined ? undefined : tourBySlug(safaris, loaderData.slug);
    if (tour === undefined || loaderData === undefined) {
      return {};
    }
    const path = `/safaris/${tour.slug}`;
    return pageSeo(path, tourGraph(path, tour, loaderData.text));
  },
  component: TourRoute,
});

function TourRoute() {
  const { slug, text, fallback } = Route.useLoaderData();
  const { book } = Route.useSearch();
  const tour = tourBySlug(safaris, slug);
  return tour === undefined ? null : (
    <TourPage
      book={book === 1}
      fallback={fallback}
      text={text}
      tour={tour}
      trail={[{ label: m.nav_safaris(), to: "/safaris" }]}
    />
  );
}
