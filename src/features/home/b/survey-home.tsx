import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { MountainSection } from "#/features/mountain/mountain-section.tsx";
import { IncludeLists } from "#/features/trips/include-lists.tsx";
import { formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { sayings } from "../a/sayings.ts";
import { HomeEnquiry, PlanIndex, TeamSection, TripRows } from "../home-blocks.tsx";
import { motto } from "../home-format.ts";
import type { HomeText } from "../home-text.ts";
import { RouteLedger } from "../route-ledger.tsx";
import { CrossSection } from "./cross-section.tsx";
import { SurveyDecor, SurveyMargin, SurveyOverview } from "./survey-hero.tsx";
import { surveyChoreography } from "./survey-motion.ts";

type Zone = "forest" | "moorland" | "desert" | "ice";

const zoneNames: Readonly<Record<Zone, { readonly name: () => string; readonly from: number }>> = {
  forest: { name: () => m.survey_zone_forest(), from: 1800 },
  moorland: { name: () => m.survey_zone_moorland(), from: 2800 },
  desert: { name: () => m.survey_zone_desert(), from: 4000 },
  ice: { name: () => m.survey_zone_ice(), from: 5000 },
};

const headingClass = "heading text-[clamp(1.6rem,1.1rem+2vw,2.6rem)]";

/**
 * A section of the sheet below the stage, tinted with the climate zone it stands for (direction
 * B, section 8): the page climbs from forest to ice as it scrolls, and the margin says where.
 */
function ZoneSection({
  zone,
  title,
  children,
}: {
  readonly zone: Zone;
  readonly title: ReactNode;
  readonly children: ReactNode;
}) {
  const { name, from } = zoneNames[zone];
  return (
    <section className="survey-zone-section render-near-view" data-zone={zone}>
      <div className="survey-sheet">
        <div className="survey-zone-margin">
          <p className="eyebrow text-xs">
            {name()}
            <span aria-hidden="true" className="mx-1.5 before:content-['·']" />
            <span className="figures">{formatMetres(getLocale(), from)}</span>
          </p>
          {title}
        </div>
        <div className="flex min-w-0 flex-col gap-6">{children}</div>
      </div>
    </section>
  );
}

const steps = [
  () => m.survey_step_message(),
  () => m.survey_step_agree(),
  () => m.survey_step_deposit(),
  () => m.survey_step_arrive(),
] as const;

/** Direction B, Survey sheet: the home page as one map sheet (docs/design/direction-b.md). */
export function SurveyHome({ text }: { readonly text: HomeText }) {
  return (
    <div className="survey">
      <MountainSection
        card={(family) => <RouteLedger family={family} text={text.kilimanjaro} />}
        choreography={surveyChoreography}
        decor={(status) => <SurveyDecor status={status} />}
        heading={<h2 className="sr-only">{m.mountain_section_title()}</h2>}
        hero={<SurveyMargin />}
        overview={<SurveyOverview />}
        preset="b"
      />
      <section className="survey-cut render-near-view">
        <div className="survey-sheet">
          <div className="survey-zone-margin">
            <h2 className={headingClass}>{m.survey_section_title()}</h2>
            <p className="text-pretty">{m.survey_section_body()}</p>
            <blockquote className="survey-saying">
              <p className="heading text-xl" lang="sw">
                {sayings.hero}
              </p>
              <p className="text-sm">{m.kanga_hero_gloss()}</p>
            </blockquote>
          </div>
          <CrossSection />
        </div>
      </section>
      <ZoneSection
        title={
          <h2 className={headingClass} lang="en">
            {motto}
          </h2>
        }
        zone="forest"
      >
        <TeamSection
          heading={<p className="eyebrow text-xs">{m.home_guides_heading()}</p>}
          team={text.about.team}
        />
      </ZoneSection>
      <ZoneSection
        title={<h2 className={headingClass}>{m.survey_price_heading()}</h2>}
        zone="moorland"
      >
        <IncludeLists
          exclusions={text.kilimanjaro.exclusions}
          inclusions={text.kilimanjaro.inclusions}
        />
      </ZoneSection>
      <ZoneSection
        title={<h2 className={headingClass}>{m.survey_booking_heading()}</h2>}
        zone="desert"
      >
        <ol className="survey-steps">
          {steps.map((step, index) => (
            <li key={step()}>
              <span aria-hidden="true" className="survey-step-number figures">
                {index + 1}
              </span>
              <p className="text-pretty">{step()}</p>
            </li>
          ))}
        </ol>
        <Link
          className="focus-visible:focus-ring inline-flex min-h-11 items-center self-start font-semibold underline underline-offset-4"
          to="/terms"
        >
          {m.survey_terms_link()}
        </Link>
      </ZoneSection>
      <ZoneSection title={<h2 className={headingClass}>{m.home_trips_heading()}</h2>} zone="ice">
        <TripRows sizes="(min-width: 48rem) 12rem, 6.5rem" />
        <h3 className="heading pt-4 text-xl">{m.home_plan_heading()}</h3>
        <PlanIndex />
      </ZoneSection>
      <section className="survey-ask render-near-view">
        <HomeEnquiry
          className="survey-sheet"
          heading={<h2 className={headingClass}>{m.home_ask_heading()}</h2>}
          whatsappClass="home-button home-primary"
        />
      </section>
    </div>
  );
}
