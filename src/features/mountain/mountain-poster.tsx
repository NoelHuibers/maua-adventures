import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import poster from "./poster-data.json" with { type: "json" };
import { familyName, familyOfVariant, primaryVariant, routeFamilies } from "./route-index.ts";

type MountainPosterProps = {
  /** Only this variant's line, for a route page. */
  readonly route?: string | undefined;
  /** The family to show in front, the others faded. */
  readonly focus?: string | null | undefined;
  readonly className?: string;
};

function posterRoutes(route: string | undefined) {
  if (route !== undefined) {
    return poster.routes.filter((line) => line.slug === route);
  }
  const lines = routeFamilies.map((family) => primaryVariant(family).slug);
  return poster.routes.filter((line) => lines.includes(line.slug));
}

/**
 * The server-rendered still of the mountain: contours every 100 m and the walked routes, coloured
 * by the preset's tokens. It is the first paint and the fallback when there is no 3D scene. The
 * contours are static SVG files painted through CSS masks; only the routes are inline.
 */
export function MountainPoster({ route, focus, className }: MountainPosterProps) {
  const lines = posterRoutes(route);
  const shown = route === undefined ? routeFamilies : [familyOfVariant(route)];
  const names = new Intl.ListFormat(getLocale(), { type: "conjunction" }).format(
    shown.map((family) => (family === undefined ? (route ?? "") : familyName(family))),
  );
  return (
    <div
      aria-label={m.mountain_poster_label({ routes: names })}
      className={`mtn-poster ${className ?? ""}`}
      data-focus={focus ?? undefined}
      role="img"
    >
      <div className="relative size-full">
        <span className="mtn-contours minor" />
        <span className="mtn-contours index" />
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox={`0 0 ${poster.width} ${poster.height}`}
        >
          {lines.map((line) => (
            <path
              className="route"
              d={line.path}
              data-focus={line.family === focus ? "" : undefined}
              key={line.slug}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
