import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion.tsx";
import { loadFaq } from "#/content/load.ts";
import { pageSeo } from "#/lib/seo.ts";
import { faqPage } from "#/lib/structured-data.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/faq")({
  loader: () => loadFaq(getLocale()),
  head: ({ loaderData }) =>
    pageSeo("/kilimanjaro/faq", () =>
      loaderData === undefined ? [] : [faqPage(loaderData.items)],
    ),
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
          <Accordion className="border-y" hiddenUntilFound={true} multiple={true}>
            {items
              .filter((item) => item.category === category)
              .map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="min-h-12 items-center py-3 text-base font-semibold hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-base">
                    <Prose text={item.answer} />
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </PageSection>
      ))}
    </>
  );
}
