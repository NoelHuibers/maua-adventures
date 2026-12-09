import { useId, useState } from "react";
import type { ProfilePoint } from "#/content/kilimanjaro/climbs.ts";
import { campName } from "#/content/kilimanjaro/place-names.ts";
import { formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

const width = 720;
const height = 280;
const pad = { top: 28, end: 16, bottom: 32, start: 68 };
const floorM = 1000;
const ceilingM = 6000;
const gridM = [2000, 3000, 4000, 5000, 6000];

const plotW = width - pad.start - pad.end;
const plotH = height - pad.top - pad.bottom;
const yOf = (metres: number) => pad.top + plotH * (1 - (metres - floorM) / (ceilingM - floorM));

/** The index of the highest point: the reading the chart starts on. */
function peakIndex(points: readonly ProfilePoint[]): number {
  return points.reduce(
    (best, point, index) => (point.altM > (points[best]?.altM ?? 0) ? index : best),
    0,
  );
}

/**
 * The altitude of a climb day by day: an area under a 2px line through every camp and landmark,
 * from Maua's itinerary. Pointer, touch and arrow keys move a readout along the points; the same
 * numbers are in the table under the chart.
 */
export function AltitudeProfile({ points }: { readonly points: readonly ProfilePoint[] }) {
  const locale = getLocale();
  const readoutId = useId();
  const [active, setActive] = useState(() => peakIndex(points));
  const days = Math.max(1, Math.ceil(points.at(-1)?.x ?? 1));
  const xOf = (x: number) => pad.start + (plotW * x) / days;
  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.x).toFixed(1)},${yOf(p.altM).toFixed(1)}`)
    .join("");
  const baseline = yOf(floorM).toFixed(1);
  const area = `${line}L${xOf(points.at(-1)?.x ?? 0).toFixed(1)},${baseline}L${xOf(0).toFixed(1)},${baseline}Z`;
  const peak = points[peakIndex(points)];
  const current = points[active];
  const firstDay = points[0]?.day ?? 1;
  const readout =
    current === undefined
      ? ""
      : m.profile_readout({
          altitude: formatMetres(locale, current.altM),
          day: String(current.day),
          place: campName(locale, current.id),
        });

  const nearest = (clientX: number, box: DOMRect) => {
    const x = ((clientX - box.left) / box.width) * width;
    let best = 0;
    for (const [index, point] of points.entries()) {
      if (Math.abs(xOf(point.x) - x) < Math.abs(xOf(points[best]?.x ?? 0) - x)) {
        best = index;
      }
    }
    return best;
  };

  return (
    <figure className="bg-card flex flex-col gap-3 rounded-lg border p-3 sm:p-5">
      <div className="has-[input:focus-visible]:focus-ring relative rounded-md">
        <svg
          aria-hidden="true"
          className="block h-auto w-full [direction:ltr]"
          viewBox={`0 0 ${width} ${height}`}
        >
          {gridM.map((alt) => (
            <g key={alt}>
              <line
                className="stroke-border"
                strokeWidth={1}
                x1={pad.start}
                x2={width - pad.end}
                y1={yOf(alt)}
                y2={yOf(alt)}
              />
              <text
                className="fill-muted-foreground text-[13px]"
                dominantBaseline="middle"
                textAnchor="end"
                x={pad.start - 8}
                y={yOf(alt)}
              >
                {formatMetres(locale, alt)}
              </text>
            </g>
          ))}
          {Array.from({ length: days }, (_, i) => (
            <text
              className="fill-muted-foreground text-[13px]"
              key={i}
              textAnchor="middle"
              x={xOf(i + 0.5)}
              y={height - 10}
            >
              {firstDay + i}
            </text>
          ))}
          <path className="fill-primary/10" d={area} />
          <path
            className="stroke-primary"
            d={line}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
          {current === undefined ? null : (
            <line
              className="stroke-foreground/40"
              strokeWidth={1}
              x1={xOf(current.x)}
              x2={xOf(current.x)}
              y1={pad.top}
              y2={baseline}
            />
          )}
          {points.map((p, i) => (
            <circle
              className={i === active ? "fill-foreground stroke-card" : "fill-primary stroke-card"}
              cx={xOf(p.x)}
              cy={yOf(p.altM)}
              key={`${p.x}-${p.id}`}
              r={i === active ? 6 : 4}
              strokeWidth={2}
            />
          ))}
          {peak === undefined ? null : (
            <text
              className="fill-foreground text-[13px] font-semibold"
              textAnchor="middle"
              x={xOf(peak.x)}
              y={yOf(peak.altM) - 12}
            >
              <tspan>{campName(locale, peak.id)}</tspan>
              <tspan dx={6}>{formatMetres(locale, peak.altM)}</tspan>
            </text>
          )}
        </svg>
        {/* The chart's control: a range over the points, stretched invisibly across the plot,
            so a tap, a drag, the pointer or the arrow keys move the readout. */}
        <input
          aria-describedby={readoutId}
          aria-label={m.profile_label()}
          aria-valuetext={readout}
          className="absolute inset-0 size-full cursor-crosshair opacity-0"
          dir="ltr"
          max={points.length - 1}
          min={0}
          onChange={(event) => setActive(Number(event.target.value))}
          onPointerMove={(event) =>
            setActive(nearest(event.clientX, event.currentTarget.getBoundingClientRect()))
          }
          step={1}
          type="range"
          value={active}
        />
      </div>
      <figcaption className="flex flex-col gap-1 text-sm">
        <p aria-live="polite" className="min-h-6 font-medium" id={readoutId}>
          {readout}
        </p>
        <p className="text-muted-foreground">{m.profile_caption()}</p>
      </figcaption>
      <details className="text-sm">
        <summary className="text-primary inline-flex min-h-11 cursor-pointer items-center font-medium">
          {m.profile_table()}
        </summary>
        <table className="mt-2 w-full tabular-nums">
          <thead>
            <tr className="border-b">
              <th className="py-1.5 text-start font-semibold" scope="col">
                {m.itinerary_day_heading()}
              </th>
              <th className="py-1.5 text-start font-semibold" scope="col">
                {m.profile_place_heading()}
              </th>
              <th className="py-1.5 text-end font-semibold" scope="col">
                {m.profile_altitude_heading()}
              </th>
            </tr>
          </thead>
          <tbody>
            {points.map((p) => (
              <tr className="border-b last:border-0" key={`${p.x}-${p.id}`}>
                <td className="py-1.5">{p.day}</td>
                <th className="py-1.5 text-start font-normal" scope="row">
                  {campName(locale, p.id)}
                </th>
                <td className="py-1.5 text-end">{formatMetres(locale, p.altM)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
