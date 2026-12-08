import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadPreparation } from "#/content/load.ts";
import { preparationTopics } from "#/content/preparation.ts";
import { cardLink } from "#/features/trips/card-link.ts";
import { CardGrid, TripCard } from "#/features/trips/trip-card.tsx";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/preparation/")({
  loader: () => loadPreparation(getLocale()),
  head: () => pageHead(m.preparation_title(), m.preparation_teaser()),
  component: PreparationHub,
});

/** The preparation hub: general advice and a card per topic page. */
function PreparationHub() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader
        lead={m.preparation_teaser()}
        title={m.preparation_title()}
        trail={[{ label: m.nav_kilimanjaro(), to: "/kilimanjaro" }]}
      />
      <PageSection title={m.preparation_topics()}>
        <CardGrid>
          {preparationTopics.map((topic) => (
            <TripCard
              image={topic.image}
              key={topic.slug}
              summary={text.pages[topic.slug].summary}
              title={
                <Link
                  className={cardLink}
                  params={{ topic: topic.slug }}
                  to="/kilimanjaro/preparation/$topic"
                >
                  {text.pages[topic.slug].title}
                </Link>
              }
            />
          ))}
        </CardGrid>
      </PageSection>
      <PageSection title={m.preparation_before()}>
        <Prose text={text.intro} />
      </PageSection>
    </>
  );
}
