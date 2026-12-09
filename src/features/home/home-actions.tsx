import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { altitudeProfile } from "#/content/kilimanjaro/climbs.ts";
import type { ClimbVariant } from "#/content/kilimanjaro/variants.ts";
import { BookingSheet } from "#/features/booking/booking-sheet.tsx";
import { familyName } from "#/features/mountain/route-index.ts";
import { formatDays } from "#/lib/format.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { climbOptions, homeWhatsappUrl, type RouteSummary } from "./home-data.ts";

/**
 * The home page's first action: a WhatsApp chat with a greeting already typed. When the text
 * does not name WhatsApp, the link's accessible name adds it, so screen readers know where it goes.
 */
export function WhatsappLink({
  className,
  children,
  namesWhatsapp = false,
}: {
  readonly className?: string;
  readonly children: ReactNode;
  /** The visible text already says WhatsApp. */
  readonly namesWhatsapp?: boolean;
}) {
  const named = ` (${m.contact_whatsapp()})`;
  return (
    <a className={className} href={homeWhatsappUrl()} rel="noopener" target="_blank">
      <WhatsappLogoIcon aria-hidden="true" className="size-5 shrink-0" weight="bold" />
      {children}
      {namesWhatsapp ? null : <span className="sr-only">{named}</span>}
    </a>
  );
}

/** The booking sheet with every Kilimanjaro climb, opened by its own button. */
export function HomeBooking() {
  return <BookingSheet options={climbOptions(getLocale())} />;
}

/** Links to each length of a route, as chips. */
export function LengthLinks({
  summary,
  className,
}: {
  readonly summary: RouteSummary;
  readonly className?: string;
}) {
  const locale = getLocale();
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {summary.climbs.map((climb) => (
        <li key={climb.slug}>
          <Link
            aria-label={m.mountain_variant_label({
              route: familyName(summary.family),
              days: climb.days,
            })}
            className="focus-visible:focus-ring hover:bg-muted inline-flex min-h-11 items-center rounded-(--control-radius) px-3 text-sm font-semibold shadow-[inset_0_0_0_1.5px_currentColor]"
            params={{ slug: climb.slug }}
            to="/kilimanjaro/$slug"
          >
            {formatDays(locale, climb.days)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const profileW = 240;
const profileH = 56;
/** The altitudes the line spans, from below the lowest gate to above Uhuru Peak. */
const profileFloorM = 1500;
const profileSpanM = 4500;

/**
 * A route's altitude against its days as a small line, the one measured graph of Summit night;
 * decorative, the numbers are in the text beside it.
 */
export function MiniProfile({
  climb,
  className,
}: {
  readonly climb: ClimbVariant;
  readonly className?: string;
}) {
  const points = altitudeProfile(climb);
  const days = Math.max(1, points.at(-1)?.x ?? 1);
  const path = points
    .map((point, index) => {
      const x = (point.x / days) * profileW;
      const y = profileH - 2 - ((point.altM - profileFloorM) / profileSpanM) * (profileH - 4);
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join("");
  return (
    <svg
      aria-hidden="true"
      className={cn("h-auto w-full overflow-visible", className)}
      fill="none"
      preserveAspectRatio="none"
      viewBox={`0 0 ${profileW} ${profileH}`}
    >
      <path
        d={path}
        pathLength={1}
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
