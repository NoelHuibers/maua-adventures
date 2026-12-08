import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { climbs } from "#/content/kilimanjaro/climbs.ts";
import { loadKilimanjaro } from "#/content/load.ts";
import { climbLabel } from "#/features/kilimanjaro/labels.ts";
import { MountainSlot } from "#/features/kilimanjaro/mountain-slot.tsx";
import { RouteComparison } from "#/features/kilimanjaro/route-comparison.tsx";
import { pageSeo } from "#/lib/seo.ts";
import { listGraph } from "#/lib/trip-graph.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/kilimanjaro/")({
  loader: () => loadKilimanjaro(getLocale()),
  head: () => {
    const locale = getLocale();
    return pageSeo(
      "/kilimanjaro",
      listGraph(
        climbs.map((climb) => ({
          name: climbLabel(locale, climb),
          path: `/kilimanjaro/${climb.slug}`,
        })),
      ),
    );
  },
  component: KilimanjaroPage,
});

const guideClass =
  "bg-card hover:border-primary flex min-h-11 flex-col gap-1 rounded-lg border p-4";

function KilimanjaroPage() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader lead={text.intro} title={m.kilimanjaro_title()} />
      <MountainSlot />
      <PageSection title={m.compare_heading()}>
        <RouteComparison text={text} />
      </PageSection>
      <PageSection title={m.plan_heading()}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <Link className={guideClass} to="/kilimanjaro/preparation">
              <span className="font-semibold">{m.nav_preparation()}</span>
              <span className="text-muted-foreground text-sm">{m.preparation_teaser()}</span>
            </Link>
          </li>
          <li>
            <Link className={guideClass} to="/kilimanjaro/packing-list">
              <span className="font-semibold">{m.nav_packing()}</span>
              <span className="text-muted-foreground text-sm">{m.packing_teaser()}</span>
            </Link>
          </li>
          <li>
            <Link className={guideClass} to="/kilimanjaro/faq">
              <span className="font-semibold">{m.nav_faq()}</span>
              <span className="text-muted-foreground text-sm">{m.faq_teaser()}</span>
            </Link>
          </li>
          <li>
            <Link className={guideClass} to="/kilimanjaro/join-a-group">
              <span className="font-semibold">{m.nav_join()}</span>
              <span className="text-muted-foreground text-sm">{m.join_teaser()}</span>
            </Link>
          </li>
        </ul>
      </PageSection>
    </>
  );
}
