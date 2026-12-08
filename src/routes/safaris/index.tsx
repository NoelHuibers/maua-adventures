import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { loadSafaris, loadTour } from "#/content/load.ts";
import { safaris } from "#/content/tours.ts";
import { IncludeLists } from "#/features/trips/include-lists.tsx";
import { TourCards } from "#/features/trips/tour-cards.tsx";
import { withTexts } from "#/features/trips/tour-texts.ts";
import { pageSeo } from "#/lib/seo.ts";
import { listGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/safaris/")({
  loader: async () => {
    const locale = getLocale();
    const [page, texts] = await Promise.all([
      loadSafaris(locale),
      Promise.all(safaris.map((tour) => loadTour(locale, "safaris", tour.slug))),
    ]);
    return { page, texts };
  },
  head: ({ loaderData }) =>
    pageSeo(
      "/safaris",
      listGraph(
        withTexts(safaris, loaderData?.texts ?? []).map(({ tour, text }) => ({
          name: text.title,
          path: `/safaris/${tour.slug}`,
        })),
      ),
    ),
  component: SafarisPage,
});

/** Every safari, then the comfort levels, the vehicles and guides, and what is included. */
function SafarisPage() {
  const { page, texts } = Route.useLoaderData();
  return (
    <>
      <PageHeader image="elephants-acacia" lead={page.intro} title={m.safaris_title()} />
      <PageSection title={m.safaris_all()}>
        <TourCards items={withTexts(safaris, texts)} />
      </PageSection>
      <PageSection title={m.safaris_comfort()}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {page.categories.map((category) => (
            <div className="bg-card flex flex-col gap-1 rounded-lg border p-4" key={category.name}>
              <dt className="font-semibold">{category.name}</dt>
              <dd className="text-muted-foreground text-sm">{category.description}</dd>
            </div>
          ))}
        </dl>
      </PageSection>
      <PageSection title={m.safaris_vehicles()}>
        <div className="text-muted-foreground flex max-w-[68ch] flex-col gap-3">
          <p>{page.vehicles.vehicle}</p>
          <p>{page.vehicles.guides}</p>
        </div>
      </PageSection>
      <PageSection title={m.included_section()}>
        <IncludeLists exclusions={page.exclusions} inclusions={page.inclusions} />
      </PageSection>
    </>
  );
}
