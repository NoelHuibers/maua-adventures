import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadDayTrips, loadTour } from "#/content/load.ts";
import { dayTrips, tourBySlug } from "#/content/tours.ts";
import { TourPage } from "#/features/trips/tour-page.tsx";
import { bookSearch } from "#/lib/book-search.ts";
import { pageSeo } from "#/lib/seo.ts";
import { tourGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/day-trips/$slug")({
  validateSearch: bookSearch,
  loader: async ({ params }) => {
    const tour = tourBySlug(dayTrips, params.slug);
    if (tour === undefined) {
      throw notFound();
    }
    const locale = getLocale();
    const section = await loadDayTrips(locale);
    const text = await loadTour(locale, "day-trips", tour.slug);
    return {
      slug: tour.slug,
      text,
      fallback: { inclusions: section.inclusions, exclusions: section.exclusions },
    };
  },
  head: ({ loaderData }) => {
    const tour = loaderData === undefined ? undefined : tourBySlug(dayTrips, loaderData.slug);
    if (tour === undefined || loaderData === undefined) {
      return {};
    }
    const path = `/day-trips/${tour.slug}`;
    return pageSeo(path, tourGraph(path, tour, loaderData.text));
  },
  component: TourRoute,
});

function TourRoute() {
  const { slug, text, fallback } = Route.useLoaderData();
  const { book } = Route.useSearch();
  const tour = tourBySlug(dayTrips, slug);
  return tour === undefined ? null : (
    <TourPage
      book={book === 1}
      fallback={fallback}
      text={text}
      tour={tour}
      trail={[{ label: m.nav_day_trips(), to: "/day-trips" }]}
    />
  );
}
