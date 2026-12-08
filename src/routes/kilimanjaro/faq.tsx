import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadFaq } from "#/content/load.ts";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/faq")({
  loader: () => loadFaq(getLocale()),
  head: () => pageHead(m.faq_title(), m.faq_teaser()),
  component: FaqPage,
});

/** Questions grouped by their category, each answer folded under its question. */
function FaqPage() {
  const { items } = Route.useLoaderData();
  const categories = [...new Set(items.map((item) => item.category))];
  return (
    <>
      <PageHeader
        lead={m.faq_teaser()}
        title={m.faq_title()}
        trail={[{ label: m.nav_kilimanjaro(), to: "/kilimanjaro" }]}
      />
      {categories.map((category) => (
        <PageSection key={category} title={category}>
          <div className="flex flex-col">
            {items
              .filter((item) => item.category === category)
              .map((item) => (
                <details className="group border-t py-1 last:border-b" key={item.question}>
                  <summary className="flex min-h-12 cursor-pointer items-center py-2 font-semibold">
                    {item.question}
                  </summary>
                  <Prose className="pb-4" text={item.answer} />
                </details>
              ))}
          </div>
        </PageSection>
      ))}
    </>
  );
}
