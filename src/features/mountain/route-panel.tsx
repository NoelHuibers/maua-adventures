import type { ReactNode } from "react";
import { ToggleGroup, ToggleGroupItem } from "#/components/ui/toggle-group.tsx";
import { designHref, useDesign } from "#/lib/design.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { familyName, primaryVariant, type RouteFamily, routeFamilies } from "./route-index.ts";
import { daysText } from "./route-text.ts";
import type { SceneStatus } from "./scene-types.ts";

type RoutePanelProps = {
  readonly heading?: ReactNode;
  /** The route the card shows: selected, pointed at, or drawing. */
  readonly focus: string | null;
  readonly selected: string | null;
  readonly onSelect: (family: string | null) => void;
  readonly status: SceneStatus;
  /** The 3D scene is running; the hint changes with it. */
  readonly live: boolean;
  readonly className?: string;
  /** Replaces the route card, for a page that shows more about each route. */
  readonly card?: ((family: RouteFamily, status: SceneStatus) => ReactNode) | undefined;
  /** Replaces the text shown before a route is in front. */
  readonly overview?: ReactNode;
};

const action =
  "focus-visible:focus-ring inline-flex min-h-11 items-center justify-center rounded-[3px] px-4 text-sm font-semibold";

function RouteCard({
  family,
  status,
}: {
  readonly family: RouteFamily;
  readonly status: SceneStatus;
}) {
  const stop = status.active === family.id ? status.stop : null;
  const altitude = new Intl.NumberFormat(getLocale(), { maximumFractionDigits: 0 });
  const { prefix } = useDesign();
  return (
    <div className="flex flex-col gap-2">
      <h3 className="heading text-[clamp(1.6rem,1.1rem+2.2vw,2.6rem)]">{familyName(family)}</h3>
      <p className="text-mtn-muted-fg text-sm">
        {daysText(family)}
        {stop === null ? null : (
          <>
            <span aria-hidden="true" className="mx-1.5 before:content-['·']" />
            {m.mountain_stop({
              stop: stop.name,
              altitude: altitude.format(stop.altitude),
            })}
          </>
        )}
      </p>
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <a
          className={cn(action, "bg-mtn-route text-mtn-route-fg hover:brightness-110")}
          href={designHref(primaryVariant(family).href, prefix)}
        >
          {m.mountain_open_route()}
        </a>
        {family.variants.length > 1
          ? family.variants.map((variant) => (
              <a
                aria-label={m.mountain_variant_label({
                  route: familyName(family),
                  days: variant.days,
                })}
                className={cn(
                  action,
                  "border-mtn-border hover:bg-mtn-fg/8 border px-3 font-medium",
                )}
                href={designHref(variant.href, prefix)}
                key={variant.slug}
              >
                {m.mountain_days({ days: variant.days })}
              </a>
            ))
          : null}
      </div>
    </div>
  );
}

function Overview({ live }: { readonly live: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="heading text-[clamp(1.4rem,1rem+1.8vw,2.2rem)]">
        {m.mountain_overview({ count: routeFamilies.length })}
      </h3>
      <p className="text-mtn-muted-fg max-w-[34ch] text-sm text-pretty">
        {live ? m.mountain_hint_live() : m.mountain_hint_still()}
      </p>
    </div>
  );
}

/**
 * The routes as a Base UI toggle group: real buttons in a list, for keyboards and screen readers.
 * Pressing one highlights its 3D line; pressing it again lets go.
 */
function RouteList({ selected, onSelect }: Pick<RoutePanelProps, "selected" | "onSelect">) {
  return (
    <ToggleGroup
      aria-label={m.mountain_routes_label()}
      className="block w-full shrink-0"
      onValueChange={([family]) => onSelect(family ?? null)}
      value={selected === null ? [] : [selected]}
    >
      <ul className="mtn-route-list mtn-wide:mx-0 mtn-wide:grid mtn-wide:grid-cols-2 mtn-wide:overflow-visible mtn-wide:px-0 -mx-4 flex snap-x [scrollbar-width:none] gap-1.5 overflow-x-auto px-4 pb-1">
        {routeFamilies.map((family) => (
          <li className="mtn-wide:last:odd:col-span-2 shrink-0 snap-start" key={family.id}>
            <ToggleGroupItem
              className="group focus-visible:focus-ring border-mtn-border/40 hover:border-mtn-border aria-pressed:bg-mtn-route aria-pressed:text-mtn-route-fg h-auto min-h-11 w-full justify-start gap-2 rounded-[3px] border px-3 text-start font-semibold transition-colors hover:bg-transparent hover:text-current aria-pressed:border-transparent"
              value={family.id}
            >
              <span
                aria-hidden="true"
                className="bg-mtn-route group-aria-pressed:bg-mtn-route-fg h-0.75 w-4 rounded-full"
              />
              {familyName(family)}
            </ToggleGroupItem>
          </li>
        ))}
      </ul>
    </ToggleGroup>
  );
}

/**
 * The data credits. Phones scrolling the routes show them under the section instead
 * (mountain.css).
 */
export function Attribution({ className }: { readonly className: string }) {
  return (
    <p className={cn("text-[11px] leading-snug", className)}>
      <span className="me-[0.3em]">{m.mountain_attribution_elevation()}</span>
      <span className="me-[0.3em]">{m.mountain_attribution_trails()}</span>
      <a
        className="focus-visible:focus-ring underline underline-offset-2"
        href="https://www.openstreetmap.org/copyright"
        rel="noopener"
      >
        {m.mountain_attribution_osm()}
      </a>
    </p>
  );
}

/**
 * The panel beside (wide screens) or below (phones) the mountain: the route card, the list and
 * the credits.
 */
export function RoutePanel(props: RoutePanelProps) {
  const family = routeFamilies.find((candidate) => candidate.id === props.focus);
  return (
    <div className={cn("pointer-events-none flex flex-col", props.className)}>
      <div className="mtn-card bg-mtn-card text-mtn-card-fg mtn-wide:m-4 mtn-wide:h-auto mtn-wide:max-h-[calc(100%-2rem)] mtn-wide:gap-4 mtn-wide:overflow-y-auto mtn-wide:rounded-[3px] mtn-wide:border mtn-wide:border-mtn-border mtn-wide:p-6 pointer-events-auto flex h-full flex-col gap-3 overflow-hidden px-4 pt-4 pb-3">
        {props.heading}
        <div className="mtn-wide:min-h-[7.5rem] mtn-wide:flex-none mtn-wide:overflow-visible min-h-0 flex-1 overflow-y-auto">
          {family === undefined
            ? (props.overview ?? <Overview live={props.live} />)
            : (props.card?.(family, props.status) ?? (
                <RouteCard family={family} status={props.status} />
              ))}
        </div>
        <RouteList onSelect={props.onSelect} selected={props.selected} />
        <Attribution className="mtn-credit-in text-mtn-muted-fg" />
      </div>
    </div>
  );
}
