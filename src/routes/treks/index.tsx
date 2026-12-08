import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadTour, loadTreks } from "#/content/load.ts";
import { treks } from "#/content/tours.ts";
import { TourCards } from "#/features/trips/tour-cards.tsx";
import { withTexts } from "#/features/trips/tour-texts.ts";
import { pageSeo } from "#/lib/seo.ts";
import { listGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/treks/")({
  loader: async () => {
    const locale = getLocale();
    const [page, texts] = await Promise.all([
      loadTreks(locale),
      Promise.all(treks.map((tour) => loadTour(locale, "treks", tour.slug))),
    ]);
    return { page, texts };
  },
  head: ({ loaderData }) =>
    pageSeo(
      "/treks",
      listGraph(
        withTexts(treks, loaderData?.texts ?? []).map(({ tour, text }) => ({
          name: text.title,
          path: `/treks/${tour.slug}`,
        })),
      ),
    ),
  component: TreksPage,
});

const groups = ["meru", "lengai", "ngorongoro"] as const;

/** Other treks, grouped by mountain: a short text about each, then its trips. */
function TreksPage() {
  const { page, texts } = Route.useLoaderData();
  const items = withTexts(treks, texts);
  return (
    <>
      <PageHeader image="meru-summit-group" lead={page.intro} title={m.treks_title()} />
      {groups.map((group) => (
        <PageSection key={group} title={page[group].title}>
          <Prose text={page[group].text} />
          <TourCards items={items.filter(({ tour }) => tour.group === group)} />
        </PageSection>
      ))}
    </>
  );
}
