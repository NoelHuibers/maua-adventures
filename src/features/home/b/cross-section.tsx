import { formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import profiles from "../profiles.json" with { type: "json" };

/** The vertical extent of the drawing, in metres. */
const floor = 1000;
const ceiling = 6200;
const width = 1000;
const height = 300;

/** Kilimanjaro's climate zones by their lower edge, as the sheet's key names them. */
const zones = [
  { id: "cultivation", from: 1000, to: 1800, label: () => m.survey_zone_cultivation() },
  { id: "forest", from: 1800, to: 2800, label: () => m.survey_zone_forest() },
  { id: "moorland", from: 2800, to: 4000, label: () => m.survey_zone_moorland() },
  { id: "desert", from: 4000, to: 5000, label: () => m.survey_zone_desert() },
  { id: "ice", from: 5000, to: ceiling, label: () => m.survey_zone_ice() },
] as const;

function y(metres: number): number {
  return ((ceiling - metres) / (ceiling - floor)) * height;
}

const { section } = profiles;
const last = Math.max(1, section.length - 1);
const outline = section
  .map(
    (metres, index) =>
      `${index === 0 ? "M" : "L"}${((index / last) * width).toFixed(1)} ${y(metres).toFixed(1)}`,
  )
  .join("");
const ground = `${outline}L${width} ${height}L0 ${height}Z`;
/** Uhuru Peak, the top the cut passes beside. */
const uhuruM = 5895;

/**
 * The cross-section of the sheet (direction B, section 8.3): a west to east cut through Shira,
 * Kibo and Mawenzi from the elevation data, the five climate zones as bands inside the ground
 * and a key under it. The drawing is one image with a text alternative; the key says the rest.
 */
export function CrossSection() {
  const locale = getLocale();
  return (
    <figure className="survey-section">
      <div className="survey-section-plot">
        <svg
          aria-label={m.survey_section_label({
            high: new Intl.NumberFormat(locale).format(uhuruM),
          })}
          className="size-full"
          preserveAspectRatio="none"
          role="img"
          viewBox={`0 0 ${width} ${height}`}
        >
          <defs>
            <clipPath id="survey-ground">
              <path d={ground} />
            </clipPath>
          </defs>
          <g clipPath="url(#survey-ground)">
            {zones.map((zone) => (
              <rect
                className="survey-zone"
                data-zone={zone.id}
                height={y(zone.from) - y(zone.to)}
                key={zone.id}
                width={width}
                x={0}
                y={y(zone.to)}
              />
            ))}
          </g>
          {[2000, 3000, 4000, 5000].map((metres) => (
            <line
              className="survey-grid"
              key={metres}
              x1={0}
              x2={width}
              y1={y(metres)}
              y2={y(metres)}
            />
          ))}
          <path className="survey-outline" d={outline} fill="none" pathLength={1} />
        </svg>
        <ul aria-hidden="true" className="survey-ticks">
          {[2000, 3000, 4000, 5000].map((metres) => (
            <li data-tick={metres} key={metres}>
              {formatMetres(locale, metres)}
            </li>
          ))}
        </ul>
      </div>
      <figcaption>
        <ul className="survey-key">
          {zones.map((zone) => (
            <li key={zone.id}>
              <span aria-hidden="true" className="survey-swatch" data-zone={zone.id} />
              {zone.label()}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
