import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { Link } from "@tanstack/react-router";
import { type ReactNode, useId } from "react";
import { Pindo } from "#/components/pindo.tsx";
import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import { familyName } from "#/features/mountain/route-index.ts";
import { m } from "#/paraglide/messages.js";
import { HomeEnquiry, PlanIndex, TeamSection, TripRows } from "../home-blocks.tsx";
import { routeSummaries } from "../home-data.ts";
import { fromPrice, motto, primaryClimb, summaryDays } from "../home-format.ts";
import type { HomeText } from "../home-text.ts";
import { RouteLedger } from "../route-ledger.tsx";
import { KangaDecor, KangaJina, KangaOverview } from "./kanga-hero.tsx";
import { kangaChoreography } from "./kanga-motion.ts";
import { sayings } from "./sayings.ts";

/**
 * One cloth: a Swahili saying printed in the turmeric field with its meaning under it, the
 * border along its foot, then the cloth-white reading surface.
 */
function Cloth({
  id,
  saying,
  gloss,
  children,
}: {
  readonly id?: string;
  readonly saying: string;
  readonly gloss: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="kanga-cloth render-near-view" id={id}>
      <header className="kanga-cloth-head">
        <h2 className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:px-6">
          <span className="heading text-[clamp(1.8rem,1.1rem+3vw,3.6rem)]" lang="sw">
            {saying}
          </span>
          <span className="kanga-gloss">{gloss}</span>
        </h2>
        <Pindo edge="bottom" />
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </div>
    </section>
  );
}

/** Every route as a printed index, the list the "Choose a route" button leads to. */
function RouteIndex() {
  return (
    <ol className="kanga-index">
      {routeSummaries.map((summary, index) => {
        const climb = primaryClimb(summary);
        return climb === undefined ? null : (
          <li key={summary.id}>
            <Link
              className="kanga-index-row focus-visible:focus-ring group"
              params={{ slug: climb.slug }}
              to="/kilimanjaro/$slug"
            >
              <span aria-hidden="true" className="kanga-index-number">
                {index + 1}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="heading text-[clamp(1.3rem,1.1rem+0.8vw,1.9rem)]">
                  {familyName(summary.family)}
                </span>
                <span className="text-sm font-medium opacity-85">
                  {summaryDays(summary)}
                  <span aria-hidden="true" className="mx-1.5 before:content-['·']" />
                  <span className="whitespace-nowrap">
                    {summary.sleep === "hut" ? m.home_sleep_hut() : m.home_sleep_tent()}
                  </span>
                </span>
              </span>
              <span className="figures ms-auto text-end text-sm font-semibold">
                {fromPrice(summary.from)}
              </span>
              <ArrowRightIcon
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform group-hover:translate-x-1 rtl:-scale-x-100"
                weight="bold"
              />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Direction A, Kanga: the home page as a run of printed cloths (docs/design/direction-a.md). */
export function KangaHome({ text }: { readonly text: HomeText }) {
  const routesId = useId();
  return (
    <div className="kanga">
      <MountainSection
        card={(family) => <RouteLedger family={family} text={text.kilimanjaro} />}
        choreography={kangaChoreography}
        decor={(status) => <KangaDecor status={status} />}
        heading={<h2 className="sr-only">{m.mountain_section_title()}</h2>}
        hero={<KangaJina routesId={routesId} />}
        overview={<KangaOverview />}
        preset="a"
      />
      <Cloth gloss={m.mountain_section_title()} id={routesId} saying={sayings.routes}>
        <p className="max-w-[60ch] text-pretty">{m.kanga_routes_intro()}</p>
        <RouteIndex />
      </Cloth>
      <Cloth gloss={m.kanga_together_gloss()} saying={sayings.together}>
        <TeamSection
          heading={
            <h3 className="heading text-[clamp(1.7rem,1.2rem+2vw,2.8rem)]" lang="en">
              {motto}
            </h3>
          }
          team={text.about.team}
        />
      </Cloth>
      <Cloth gloss={m.kanga_safaris_gloss()} saying={sayings.safaris}>
        <TripRows sizes="(min-width: 48rem) 12rem, 6.5rem" />
      </Cloth>
      <Cloth gloss={m.kanga_before_gloss()} saying={sayings.before}>
        <PlanIndex />
      </Cloth>
      <section className="kanga-ask render-near-view">
        <HomeEnquiry
          className="mx-auto max-w-6xl"
          heading={
            <h2 className="heading text-[clamp(1.8rem,1.2rem+2.4vw,3rem)]">
              {m.home_ask_heading()}
            </h2>
          }
          whatsappClass="home-button home-primary"
        />
      </section>
    </div>
  );
}
