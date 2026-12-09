import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { Link } from "@tanstack/react-router";
import { useId } from "react";
import { Picture } from "#/components/picture.tsx";
import { campName } from "#/content/kilimanjaro/place-names.ts";
import type { MediaName } from "#/content/types.ts";
import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import { familyName } from "#/features/mountain/route-index.ts";
import { formatKm } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { sayings } from "../a/sayings.ts";
import { MiniProfile } from "../home-actions.tsx";
import { HomeEnquiry, PlanIndex, TeamSection, TripRows } from "../home-blocks.tsx";
import { routeSummaries } from "../home-data.ts";
import { fromPrice, motto, primaryClimb, summaryDays } from "../home-format.ts";
import type { HomeText } from "../home-text.ts";
import { RouteLedger } from "../route-ledger.tsx";
import { NightDecor, NightHero, NightOverview } from "./night-hero.tsx";
import { nightChoreography } from "./night-motion.ts";

const headingClass = "heading text-[clamp(1.7rem,1rem+2.8vw,3.2rem)]";

/** Every route as a row with its altitude line: the list of links that is the route picker. */
function WaysUp() {
  const locale = getLocale();
  return (
    <ul className="night-ways">
      {routeSummaries.map((summary) => {
        const climb = primaryClimb(summary);
        return climb === undefined ? null : (
          <li key={summary.id}>
            <Link
              className="night-way focus-visible:focus-ring group"
              params={{ slug: climb.slug }}
              to="/kilimanjaro/$slug"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="heading text-[clamp(1.2rem,1rem+0.8vw,1.6rem)]">
                  {familyName(summary.family)}
                </span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform group-hover:translate-x-1 rtl:-scale-x-100"
                  weight="bold"
                />
              </span>
              <span className="night-way-facts figures">
                <span>{summaryDays(summary)}</span>
                <span>{formatKm(locale, summary.walkedKm)}</span>
                <span>{summary.gate === undefined ? "" : campName(locale, summary.gate)}</span>
                <span>{fromPrice(summary.from)}</span>
              </span>
              <MiniProfile className="night-way-profile" climb={climb} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

const frames: readonly { readonly image: MediaName; readonly caption: () => string }[] = [
  { image: "guide-omary", caption: () => m.night_caption_omary() },
  { image: "climber-journal-tent", caption: () => m.night_caption_journal() },
  { image: "karanga-camp-sign", caption: () => m.night_caption_karanga() },
];

/** Direction C, Summit night: the home page as the last night (docs/design/direction-c.md). */
export function NightHome({ text }: { readonly text: HomeText }) {
  const waysId = useId();
  return (
    <div className="night">
      <MountainSection
        card={(family) => <RouteLedger family={family} profile={true} text={text.kilimanjaro} />}
        choreography={nightChoreography}
        decor={(status) => <NightDecor status={status} />}
        heading={<h2 className="sr-only">{m.mountain_section_title()}</h2>}
        hero={<NightHero waysId={waysId} />}
        overview={<NightOverview />}
        preset="c"
      />
      <section className="night-section render-near-view" id={waysId}>
        <div className="night-wrap">
          <div className="flex max-w-[60ch] flex-col gap-4">
            <h2 className={headingClass}>{m.night_ways_title()}</h2>
            <p className="text-pretty">{m.night_ways_body()}</p>
          </div>
          <WaysUp />
        </div>
      </section>
      <section className="night-section render-near-view">
        <div className="night-wrap">
          <div className="flex max-w-[60ch] flex-col gap-4">
            <p className="eyebrow text-xs">{m.night_days_title()}</p>
            <h2 className={headingClass} lang="sw">
              {sayings.hero}
            </h2>
            <p className="text-lg">{m.kanga_hero_gloss()}</p>
            <p className="text-pretty opacity-85">{m.night_days_body()}</p>
          </div>
          <div className="night-frames">
            {frames.map((frame, index) => (
              <figure data-index={index} key={frame.image}>
                <Picture
                  className="size-full"
                  name={frame.image}
                  sizes={
                    index === 0
                      ? "(min-width: 48rem) 36rem, 92vw"
                      : "(min-width: 48rem) 24rem, 92vw"
                  }
                />
                <figcaption>{frame.caption()}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="night-section render-near-view">
        <div className="night-wrap">
          <TeamSection
            heading={
              <h2 className={headingClass} lang="en">
                {motto}
              </h2>
            }
            team={text.about.team}
          />
        </div>
      </section>
      <section className="night-section night-dawn render-near-view">
        <div className="night-wrap">
          <h2 className={headingClass}>{m.home_trips_heading()}</h2>
          <TripRows className="night-trips" sizes="(min-width: 48rem) 22rem, 6.5rem" />
          <h3 className="heading pt-4 text-xl">{m.home_plan_heading()}</h3>
          <PlanIndex />
        </div>
      </section>
      <section className="night-section render-near-view">
        <HomeEnquiry
          className="night-wrap"
          heading={<h2 className={headingClass}>{m.home_ask_heading()}</h2>}
          whatsappClass="home-button home-primary"
        />
      </section>
    </div>
  );
}
