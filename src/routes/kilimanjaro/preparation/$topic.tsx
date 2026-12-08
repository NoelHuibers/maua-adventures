import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { container } from "#/components/layout.ts";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadPreparation } from "#/content/load.ts";
import { preparationTopics } from "#/content/preparation.ts";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/preparation/$topic")({
  loader: async ({ params }) => {
    const topic = preparationTopics.find((t) => t.slug === params.topic);
    if (topic === undefined) {
      throw notFound();
    }
    const text = await loadPreparation(getLocale());
    return {
      topic,
      page: text.pages[topic.slug],
      titles: preparationTopics.map((t) => ({ slug: t.slug, title: text.pages[t.slug].title })),
    };
  },
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.page.title, loaderData.page.summary),
  component: TopicPage,
});

/** One preparation topic, with links to the others underneath. */
function TopicPage() {
  const { topic, page, titles } = Route.useLoaderData();
  return (
    <>
      <PageHeader
        image={topic.image}
        lead={page.summary}
        title={page.title}
        trail={[
          { label: m.nav_kilimanjaro(), to: "/kilimanjaro" },
          { label: m.nav_preparation(), to: "/kilimanjaro/preparation" },
        ]}
      />
      <div className={`${container} pb-4`}>
        <Prose text={page.text} />
      </div>
      <PageSection title={m.preparation_more()}>
        <ul className="flex flex-col">
          {titles
            .filter((t) => t.slug !== topic.slug)
            .map((t) => (
              <li className="border-t" key={t.slug}>
                <Link
                  className="text-primary flex min-h-12 items-center font-medium underline-offset-4 hover:underline"
                  params={{ topic: t.slug }}
                  to="/kilimanjaro/preparation/$topic"
                >
                  {t.title}
                </Link>
              </li>
            ))}
        </ul>
      </PageSection>
    </>
  );
}
