import { createFileRoute } from "@tanstack/react-router";
import { container } from "#/components/layout.ts";
import { PageHeader } from "#/components/page-header.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadCommunity } from "#/content/load.ts";
import { pageHead } from "#/lib/page-head.ts";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/community")({
  loader: () => loadCommunity(getLocale()),
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.title, loaderData.summary),
  component: CommunityPage,
});

function CommunityPage() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader lead={text.summary} title={text.title} />
      <div className={`${container} pb-12`}>
        <Prose text={text.text} />
      </div>
    </>
  );
}
