import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { loadDayTrips, loadTour } from "#/content/load.ts";
import { dayTrips } from "#/content/tours.ts";
import { IncludeLists } from "#/features/trips/include-lists.tsx";
import { TourCards } from "#/features/trips/tour-cards.tsx";
import { withTexts } from "#/features/trips/tour-texts.ts";
import { pageSeo } from "#/lib/seo.ts";
import { listGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/day-trips/")({
  loader: async () => {
    const locale = getLocale();
    const [page, texts] = await Promise.all([
      loadDayTrips(locale),
      Promise.all(dayTrips.map((tour) => loadTour(locale, "day-trips", tour.slug))),
    ]);
    return { page, texts };
  },
  head: ({ loaderData }) =>
    pageSeo(
      "/day-trips",
      listGraph(
        withTexts(dayTrips, loaderData?.texts ?? []).map(({ tour, text }) => ({
          name: text.title,
          path: `/day-trips/${tour.slug}`,
        })),
      ),
    ),
  component: DayTripsPage,
});

/** Day trips from Moshi, and what each of them includes. */
function DayTripsPage() {
  const { page, texts } = Route.useLoaderData();
  return (
    <>
      <PageHeader image="materuni-waterfall" lead={page.intro} title={m.day_trips_title()} />
      <PageSection title={m.day_trips_all()}>
        <TourCards items={withTexts(dayTrips, texts)} />
      </PageSection>
      <PageSection title={m.included_section()}>
        <IncludeLists exclusions={page.exclusions} inclusions={page.inclusions} />
      </PageSection>
    </>
  );
}
