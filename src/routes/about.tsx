import { createFileRoute, Link } from "@tanstack/react-router";
import { container } from "#/components/layout.ts";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Picture } from "#/components/picture.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadAbout } from "#/content/load.ts";
import type { MediaName } from "#/content/types.ts";
import { pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/about")({
  loader: () => loadAbout(getLocale()),
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.title, loaderData.summary),
  component: AboutPage,
});

const teamImages: Readonly<Record<string, MediaName>> = {
  jackson: "team-jackson",
  lilian: "team-lilian",
  chrispin: "team-chrispin",
  justine: "team-justine",
  fadhir: "team-fadhir",
  emmanuel: "team-emmanuel",
};

/** Who Maua Adventures is, and the team. */
function AboutPage() {
  const text = Route.useLoaderData();
  return (
    <>
      <PageHeader image="guide-omary" lead={text.summary} title={text.title} />
      <div className={`${container} pb-4`}>
        <Prose text={text.text} />
      </div>
      <PageSection title={m.about_team()}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {text.team.map((person) => {
            const image = teamImages[person.id];
            return (
              <li
                className="bg-card flex flex-col overflow-hidden rounded-lg border"
                key={person.id}
              >
                {image === undefined ? null : (
                  <Picture
                    alt=""
                    className="aspect-square w-full"
                    name={image}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, calc(100vw - 2rem)"
                  />
                )}
                <div className="flex flex-col gap-1 p-4">
                  <h3 className="text-lg font-semibold">{person.name}</h3>
                  <p className="text-sm font-medium">{person.role}</p>
                  {person.bio === "" ? null : (
                    <p className="text-muted-foreground text-sm">{person.bio}</p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </PageSection>
      <PageSection title={m.nav_community()}>
        <p className="text-muted-foreground max-w-[68ch]">{m.community_teaser()}</p>
        <Link
          className="text-primary inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          to="/community"
        >
          {m.community_link()}
        </Link>
      </PageSection>
    </>
  );
}
