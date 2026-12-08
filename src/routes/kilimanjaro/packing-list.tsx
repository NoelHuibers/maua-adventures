import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { loadPacking } from "#/content/load.ts";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/packing-list")({
  loader: () => loadPacking(getLocale()),
  head: () => pageHead(m.packing_title(), m.packing_teaser()),
  component: PackingPage,
});

/** The packing list by category: item, how many, and whether it is required. */
function PackingPage() {
  const text = Route.useLoaderData();
  const number = new Intl.NumberFormat(getLocale());
  return (
    <>
      <PageHeader
        image="packing-gear"
        lead={text.intro}
        title={m.packing_title()}
        trail={[{ label: m.nav_kilimanjaro(), to: "/kilimanjaro" }]}
      />
      {text.categories.map((category) => (
        <PageSection key={category.title} title={category.title}>
          <table className="w-full max-w-3xl text-sm">
            <thead className="sr-only">
              <tr>
                <th scope="col">{m.packing_item()}</th>
                <th scope="col">{m.packing_quantity()}</th>
                <th scope="col">{m.packing_need()}</th>
              </tr>
            </thead>
            <tbody>
              {category.items.map((item) => (
                <tr className="border-t" key={item.name}>
                  <th className="py-2.5 pe-3 text-start font-normal" scope="row">
                    {item.name}
                  </th>
                  <td className="py-2.5 pe-3 text-end tabular-nums">{number.format(item.qty)}</td>
                  <td className="py-2.5 text-end">
                    <span className={item.required ? "font-medium" : "text-muted-foreground"}>
                      {item.required ? m.packing_required() : m.packing_optional()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </PageSection>
      ))}
    </>
  );
}
