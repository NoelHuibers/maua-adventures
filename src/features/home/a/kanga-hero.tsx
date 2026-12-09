import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { Pindo } from "#/components/pindo.tsx";
import { familyName, routeFamilies } from "#/features/mountain/route-index.ts";
import type { SceneStatus } from "#/features/mountain/scene-types.ts";
import { formatMetres } from "#/lib/format.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { WhatsappLink } from "../home-actions.tsx";
import { sayings } from "./sayings.ts";

/** Uhuru Peak, for the name plate in the border. */
const summitM = 5895;

/** The jina: the saying across the lower field, the offer and the two actions. */
export function KangaJina({ routesId }: { readonly routesId: string }) {
  return (
    <div className="kanga-jina">
      <h1 className="kanga-saying">
        <span className="heading" lang="sw">
          {sayings.hero}
        </span>
        <span className="kanga-gloss">{m.kanga_hero_gloss()}</span>
      </h1>
      <div className="flex flex-col gap-4">
        <p className="max-w-[40ch] text-[clamp(1rem,0.95rem+0.3vw,1.2rem)] text-pretty">
          {m.kanga_offer()}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <WhatsappLink className="home-button home-primary" namesWhatsapp={true}>
            {m.home_plan_whatsapp()}
          </WhatsappLink>
          <a className="home-button" href={`#${routesId}`}>
            <ArrowDownIcon aria-hidden="true" className="size-5" weight="bold" />
            {m.home_choose_route()}
          </a>
        </div>
      </div>
    </div>
  );
}

/** The printed border round the pinned cloth, with the name plate of what the field shows. */
export function KangaDecor({ status }: { readonly status: SceneStatus }) {
  const locale = getLocale();
  const index = routeFamilies.findIndex((candidate) => candidate.id === status.active);
  const family = routeFamilies[index];
  return (
    <>
      <Pindo edge="start" />
      <Pindo edge="end" />
      <Pindo edge="bottom" />
      <p aria-hidden="true" className="kanga-plate">
        <span className="bg-route size-2.5 rounded-full" />
        {family === undefined
          ? `${m.nav_kilimanjaro()} · ${formatMetres(locale, summitM)}`
          : `${familyName(family)} · ${index + 1}/${routeFamilies.length}`}
      </p>
    </>
  );
}

/** The ledger before the first route: how many routes there are and how to pick one. */
export function KangaOverview() {
  return (
    <div className="flex flex-col gap-2">
      <p className="heading text-[clamp(1.4rem,1rem+1.8vw,2.2rem)]">
        {m.mountain_overview({ count: routeFamilies.length })}
      </p>
      <p className="max-w-[36ch] text-sm text-pretty opacity-85">{m.mountain_hint_still()}</p>
    </div>
  );
}
