import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadTerms } from "#/content/load.ts";
import { pageHead } from "#/lib/page-head.ts";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/terms")({
  loader: () => loadTerms(getLocale()),
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.title, loaderData.summary),
  component: TermsPage,
});

function TermsPage() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader lead={text.summary} title={text.title} />
      {text.sections.map((section) => (
        <PageSection key={section.title} title={section.title}>
          <Prose text={section.text} />
        </PageSection>
      ))}
    </>
  );
}
