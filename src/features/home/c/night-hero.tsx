import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { familyName, routeFamilies } from "#/features/mountain/route-index.ts";
import type { SceneStatus } from "#/features/mountain/scene-types.ts";
import { formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { WhatsappLink } from "../home-actions.tsx";

/** The title over the night mountain, the one sentence and the two actions. */
export function NightHero({ waysId }: { readonly waysId: string }) {
  return (
    <div className="night-hero">
      <div className="night-title">
        <h1 className="heading text-[clamp(2.2rem,1.1rem+4.6vw,5.2rem)]">{m.night_title()}</h1>
        <p className="max-w-[46ch] text-pretty">{m.night_lede()}</p>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <WhatsappLink className="home-button home-primary">{m.home_ask_heading()}</WhatsappLink>
          <a className="home-button" href={`#${waysId}`}>
            <ArrowDownIcon aria-hidden="true" className="size-5" weight="bold" />
            {m.home_choose_route()}
          </a>
        </div>
      </div>
    </div>
  );
}

const time = (locale: string, minutes: number) =>
  new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(
    new Date(2000, 0, 1, 0, minutes),
  );

/** The four corner readouts: the clock of summit night, the route, the altitude and the count. */
export function NightDecor({ status }: { readonly status: SceneStatus }) {
  const locale = getLocale();
  const index = routeFamilies.findIndex((candidate) => candidate.id === status.active);
  const family = routeFamilies[index];
  // 23:40 before the first route; then about forty minutes a route, up to first light.
  const minutes = index < 0 ? -20 : 30 + index * 39;
  const altitude = status.stop?.altitude ?? 4640;
  return (
    <div aria-hidden="true" className="night-readouts">
      <p data-corner="top-start">
        <span>{m.night_readout_time()}</span>
        {time(locale, minutes < 0 ? minutes + 24 * 60 : minutes)}
      </p>
      <p data-corner="top-end">
        <span>{m.night_readout_route()}</span>
        {family === undefined ? m.night_readout_summit_night() : familyName(family)}
      </p>
      <p data-corner="bottom-start">
        <span>{m.night_readout_altitude()}</span>
        {formatMetres(locale, altitude)}
      </p>
      <p data-corner="bottom-end">
        <span>{family === undefined ? m.night_readout_scroll() : m.night_readout_route()}</span>
        {family === undefined
          ? formatMetres(locale, 5895)
          : `${index + 1} / ${routeFamilies.length}`}
      </p>
    </div>
  );
}

/** Before the first route and after the last: first light on the crater rim. */
export function NightOverview() {
  return (
    <div className="flex flex-col gap-2">
      <p className="heading text-[clamp(1.3rem,1rem+1.6vw,2rem)]">{m.night_dawn_title()}</p>
      <p className="max-w-[36ch] text-sm text-pretty opacity-85">{m.night_dawn_body()}</p>
    </div>
  );
}
