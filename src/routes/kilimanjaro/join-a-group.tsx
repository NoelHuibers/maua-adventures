import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { departures, upcomingDepartures } from "#/content/kilimanjaro/departures.ts";
import { DepartureList } from "#/features/kilimanjaro/departure-list.tsx";
import { buildDate } from "#/lib/build-date.ts";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/kilimanjaro/join-a-group")({
  head: () => pageHead(m.join_title(), m.join_teaser()),
  component: JoinPage,
});

/** Scheduled group climbs after the build date; without any, the list is left out. */
function JoinPage() {
  const upcoming = upcomingDepartures(departures, buildDate);
  return (
    <>
      <PageHeader
        image="group-at-gate"
        lead={m.join_intro()}
        title={m.join_title()}
        trail={[{ label: m.nav_kilimanjaro(), to: "/kilimanjaro" }]}
      />
      {upcoming.length === 0 ? (
        <PageSection title={m.join_none_title()}>
          <p className="text-muted-foreground max-w-[68ch]">{m.join_none_body()}</p>
          <Link
            className="text-primary inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
            to="/contact"
          >
            {m.nav_contact()}
          </Link>
        </PageSection>
      ) : (
        <PageSection title={m.join_dates()}>
          <DepartureList departures={upcoming} />
        </PageSection>
      )}
    </>
  );
}
