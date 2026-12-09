import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Picture } from "#/components/picture.tsx";
import type { AboutText } from "#/content/text.ts";
import { company } from "#/lib/site.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { HomeBooking, WhatsappLink } from "./home-actions.tsx";
import { homeTeam, tripTeasers } from "./home-data.ts";
import { tripFigures } from "./home-format.ts";

/** Safaris, other treks and day trips as rows: photo, name, one line and the figures. */
export function TripRows({
  className,
  sizes,
}: {
  readonly className?: string;
  /** The photo's `sizes`, which depends on each direction's layout. */
  readonly sizes: string;
}) {
  return (
    <ul className={cn("trip-rows", className)}>
      {tripTeasers.map((trip) => (
        <li className="trip-row" key={trip.to}>
          <div className="trip-photo">
            <Picture alt="" className="size-full" name={trip.image} sizes={sizes} />
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="heading text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)]">
              <Link className="focus-visible:focus-ring trip-link" to={trip.to}>
                {trip.title()}
              </Link>
            </h3>
            <p className="text-pretty">{trip.line()}</p>
            <p className="figures text-sm font-semibold">{tripFigures(trip)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const planLinks = [
  {
    to: "/kilimanjaro/preparation",
    title: () => m.nav_preparation(),
    line: () => m.preparation_teaser(),
  },
  { to: "/kilimanjaro/packing-list", title: () => m.nav_packing(), line: () => m.packing_teaser() },
  { to: "/kilimanjaro/faq", title: () => m.nav_faq(), line: () => m.faq_teaser() },
  { to: "/kilimanjaro/join-a-group", title: () => m.nav_join(), line: () => m.join_teaser() },
] as const;

/** Preparation, packing, questions and group climbs as a compact index. */
export function PlanIndex({ className }: { readonly className?: string }) {
  return (
    <ul className={cn("plan-index", className)}>
      {planLinks.map((link) => (
        <li key={link.to}>
          <Link className="plan-link focus-visible:focus-ring group" to={link.to}>
            <span className="flex items-center justify-between gap-3 font-semibold">
              {link.title()}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                weight="bold"
              />
            </span>
            <span className="text-sm opacity-85">{link.line()}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * The team section of every home: the six portraits (a swipeable row on phones, a staggered
 * collage on the inline start from tablets), the motto, one line and the link to the team.
 */
export function TeamSection({
  team,
  className,
  heading,
}: {
  readonly team: AboutText["team"];
  readonly className?: string;
  /** The motto as the direction sets it; an `<h2>`. */
  readonly heading: ReactNode;
}) {
  return (
    <div className={cn("team", className)}>
      <ul aria-label={m.about_team()} className="team-photos">
        {homeTeam.flatMap((member, index) => {
          const person = team.find((candidate) => candidate.id === member.id);
          return person === undefined
            ? []
            : [
                <li className="team-member" data-index={index} key={member.id}>
                  <div className="team-photo">
                    <Picture
                      alt=""
                      className="size-full"
                      name={member.image}
                      sizes="(min-width: 48rem) 13rem, 30vw"
                    />
                  </div>
                  <p className="team-name">{person.name}</p>
                  <p className="team-role">{person.role}</p>
                </li>,
              ];
        })}
      </ul>
      <div className="team-text">
        {heading}
        <p className="max-w-[40ch] text-lg text-pretty">{m.team_dream()}</p>
        <p className="max-w-[48ch] text-pretty opacity-85">{m.home_story()}</p>
        <TeamLink />
      </div>
    </div>
  );
}

/** The link to the about page under the team. */
export function TeamLink({ className }: { readonly className?: string }) {
  return (
    <Link
      className={cn(
        "focus-visible:focus-ring inline-flex min-h-11 items-center gap-2 self-start font-semibold underline underline-offset-4",
        className,
      )}
      to="/about"
    >
      {m.home_meet_team()}
      <ArrowRightIcon aria-hidden="true" className="size-4 rtl:-scale-x-100" weight="bold" />
    </Link>
  );
}

/** The closing enquiry: what happens when you write, the booking sheet and WhatsApp. */
export function HomeEnquiry({
  className,
  heading,
  whatsappClass,
}: {
  readonly className?: string;
  /** The direction's own heading element. */
  readonly heading: ReactNode;
  readonly whatsappClass: string;
}) {
  return (
    <div className={cn("home-enquiry", className)}>
      <div className="flex flex-col gap-3">
        {heading}
        <p className="max-w-[52ch] text-pretty">{m.home_ask_body()}</p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2.5">
          <WhatsappLink className={whatsappClass} namesWhatsapp={true}>
            {m.home_plan_whatsapp()}
          </WhatsappLink>
          <HomeBooking />
        </div>
        <a
          className="focus-visible:focus-ring inline-flex min-h-11 items-center self-start text-sm underline underline-offset-4"
          href={`mailto:${company.email}`}
        >
          {m.home_email_instead({ email: company.email })}
        </a>
      </div>
    </div>
  );
}
