import { createFileRoute } from "@tanstack/react-router";
import { container } from "#/components/layout.ts";
import { PageHeader } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadTravelDocuments } from "#/content/load.ts";
import { pageHead } from "#/lib/page-head.ts";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/travel-documents")({
  loader: () => loadTravelDocuments(getLocale()),
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.title, loaderData.summary),
  component: TravelDocumentsPage,
});

function TravelDocumentsPage() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader image="gate-registration" lead={text.summary} title={text.title} />
      <div className={`${container} pb-12`}>
        <Prose text={text.text} />
      </div>
    </>
  );
}
