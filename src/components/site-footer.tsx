import { Link } from "@tanstack/react-router";
import { climbs } from "#/content/kilimanjaro/climbs.ts";
import { whatsappUrl } from "#/features/booking/message.ts";
import { climbLabel } from "#/features/kilimanjaro/labels.ts";
import { company, socialUrl } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { companyLinks, type NavLink, planLinks, primaryLinks } from "./nav-links.ts";

const linkClass =
  "hover:text-foreground inline-flex min-h-11 items-center underline-offset-4 hover:underline";
const headingClass = "text-foreground text-sm font-semibold";

function Column({ title, links }: { readonly title: string; readonly links: readonly NavLink[] }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className={headingClass}>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.to}>
            <Link className={linkClass} to={link.to}>
              {link.label()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The footer on every page: every Kilimanjaro climb, the other trips, planning and company
 * pages, how to reach Maua, then the copyright and the legal pages.
 */
export function SiteFooter() {
  const locale = getLocale();
  const trips = primaryLinks.filter(
    (link) => !["/kilimanjaro", "/about", "/contact"].includes(link.to),
  );
  return (
    <footer className="bg-card mt-auto border-t">
      <div className="text-muted-foreground mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
        <div className="flex flex-col gap-1 lg:col-span-1">
          <h2 className={headingClass}>{m.nav_kilimanjaro()}</h2>
          <ul>
            <li>
              <Link className={linkClass} to="/kilimanjaro">
                {m.footer_all_routes()}
              </Link>
            </li>
            {climbs.map((climb) => (
              <li key={climb.slug}>
                <Link className={linkClass} params={{ slug: climb.slug }} to="/kilimanjaro/$slug">
                  {climbLabel(locale, climb)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Column links={trips} title={m.footer_trips()} />
        <Column links={planLinks} title={m.nav_plan()} />
        <Column links={companyLinks} title={m.footer_company()} />
        <div className="flex flex-col gap-1">
          <h2 className={headingClass}>{m.nav_contact()}</h2>
          <p className="py-2">{company.address}</p>
          <a
            className={`${linkClass} gap-1.5`}
            href={whatsappUrl(company.whatsapp, "")}
            rel="noopener"
          >
            <span>{m.contact_whatsapp()}</span>
            <span>{company.whatsappDisplay}</span>
          </a>
          <a className={`${linkClass} break-all`} href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <a className={linkClass} href={socialUrl("instagram")} rel="noopener">
            {m.social_instagram()}
          </a>
          <a className={linkClass} href={socialUrl("facebook")} rel="noopener">
            {m.social_facebook()}
          </a>
        </div>
      </div>
      <div className="border-t">
        <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-x-4 px-4 py-4 text-sm sm:flex-row sm:items-center sm:px-6">
          <span>{m.footer_copyright({ year: String(new Date().getFullYear()) })}</span>
          <span className="flex items-center gap-x-4">
            <Link className={linkClass} to="/impressum">
              {m.legal_imprint()}
            </Link>
            <Link className={linkClass} to="/datenschutz">
              {m.legal_privacy()}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
