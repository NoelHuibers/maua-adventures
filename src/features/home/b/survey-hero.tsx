import { Link } from "@tanstack/react-router";
import { familyName, primaryVariant, routeFamilies } from "#/features/mountain/route-index.ts";
import type { SceneStatus } from "#/features/mountain/scene-types.ts";
import { formatKm } from "#/lib/format.ts";
import { company } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { WhatsappLink } from "../home-actions.tsx";

/** The route legend of the sheet's margin: a red line and the name, linking to the route. */
function Legend() {
  return (
    <div className="survey-legend">
      <p className="eyebrow text-xs">{m.survey_legend()}</p>
      <ul>
        {routeFamilies.map((family) => {
          const variant = primaryVariant(family);
          return (
            <li key={family.id}>
              <Link
                className="focus-visible:focus-ring survey-legend-link"
                params={{ slug: variant.slug }}
                to="/kilimanjaro/$slug"
              >
                <span aria-hidden="true" className="survey-legend-line" />
                {familyName(family)}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * The sheet's margin column (direction B, section 8.2): title, lede, the two ways to write,
 * the legend and the map notes, set beside the map face.
 */
export function SurveyMargin() {
  return (
    <div className="survey-margin">
      <div className="flex flex-col gap-3">
        <p className="eyebrow text-xs">{m.nav_kilimanjaro()}</p>
        <h1 className="heading text-[clamp(1.75rem,1.2rem+2.2vw,3rem)]">{m.survey_title()}</h1>
        <p className="max-w-[46ch] text-pretty">{m.survey_lede()}</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <WhatsappLink className="home-button home-primary">{m.home_ask_dates()}</WhatsappLink>
        <a
          className="focus-visible:focus-ring inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          href={`mailto:${company.email}`}
        >
          {m.home_email_instead({ email: company.email })}
        </a>
      </div>
      <Legend />
      <p className="survey-notes text-xs">{m.survey_map_notes()}</p>
    </div>
  );
}

/** Degrees and minutes of the map's edges (poster-data bbox), as a sheet prints them. */
const edges = { north: "2°55′", south: "3°17′", west: "37°05′", east: "37°34′" } as const;

/** The neatline round the map face, its edge coordinates and the scale bar. */
export function SurveyDecor(_props: { readonly status: SceneStatus }) {
  return (
    <div aria-hidden="true" className="survey-neatline">
      <span className="survey-edge" data-edge="north">
        {edges.north}
      </span>
      <span className="survey-edge" data-edge="south">
        {edges.south}
      </span>
      <span className="survey-edge" data-edge="west">
        {edges.west}
      </span>
      <span className="survey-edge" data-edge="east">
        {edges.east}
      </span>
      <span className="survey-scale">
        <span className="survey-scale-bar" />
        {formatKm(getLocale(), 5)}
      </span>
    </div>
  );
}

/** Before the first route: how to read the map. */
export function SurveyOverview() {
  return (
    <div className="flex flex-col gap-2">
      <p className="heading text-[clamp(1.4rem,1rem+1.8vw,2.2rem)]">{m.mountain_section_title()}</p>
      <p className="max-w-[36ch] text-sm text-pretty opacity-85">{m.mountain_hint_live()}</p>
    </div>
  );
}
