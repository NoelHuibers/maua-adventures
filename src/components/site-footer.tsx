import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr/FacebookLogo";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { whatsappUrl } from "#/features/booking/message.ts";
import { company, socialUrl } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";
import type { NavLink } from "./nav-links.ts";
import { Pindo } from "./pindo.tsx";
import { Wordmark } from "./wordmark.tsx";

/** Maua's registration number (content/data/company.json). */
const registration = "131414";

const quickLinks: readonly NavLink[] = [
  { to: "/kilimanjaro", label: () => m.footer_all_routes() },
  { to: "/treks", label: () => m.nav_treks() },
  { to: "/safaris", label: () => m.nav_safaris() },
  { to: "/day-trips", label: () => m.nav_day_trips() },
  { to: "/kilimanjaro/join-a-group", label: () => m.nav_join() },
  { to: "/about", label: () => m.nav_about() },
  { to: "/contact", label: () => m.nav_contact() },
];

const legalLinks: readonly NavLink[] = [
  { to: "/impressum", label: () => m.legal_imprint() },
  { to: "/datenschutz", label: () => m.legal_privacy() },
  { to: "/terms", label: () => m.nav_terms() },
];

const link = "footer-link focus-visible:focus-ring";

function Contact({
  href,
  icon,
  children,
}: {
  readonly href?: string;
  readonly icon: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <li>
      {href === undefined ? (
        <span className="footer-contact">
          {icon}
          <span>{children}</span>
        </span>
      ) : (
        <a className={`${link} footer-contact`} href={href} rel="noopener">
          {icon}
          <span className="min-w-0 break-words">{children}</span>
        </a>
      )}
    </li>
  );
}

const iconClass = "footer-icon size-5 shrink-0";

/**
 * The footer on every page, compact and in each direction's colours (`--footer-*` tokens and
 * styles/footer.css): the wordmark and one line about Maua, the main links in two columns, how
 * to reach Maua, the social profiles, then the copyright and the legal pages.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer render-near-view relative mt-auto">
      <Pindo edge="top" />
      <div className="footer-grid mx-auto max-w-6xl px-4 sm:px-6">
        <div className="footer-brand">
          <Link
            aria-label={m.logo_alt()}
            className="focus-visible:focus-ring flex min-h-11 items-center self-start"
            to="/"
          >
            <Wordmark />
          </Link>
          <p className="footer-muted max-w-[36ch] text-sm text-pretty">{m.footer_about()}</p>
          <ul aria-label={m.footer_follow()} className="flex gap-2">
            <li>
              <a
                aria-label={m.social_instagram()}
                className={`${link} footer-social`}
                href={socialUrl("instagram")}
                rel="noopener"
              >
                <InstagramLogoIcon aria-hidden="true" className="size-5" weight="bold" />
              </a>
            </li>
            <li>
              <a
                aria-label={m.social_facebook()}
                className={`${link} footer-social`}
                href={socialUrl("facebook")}
                rel="noopener"
              >
                <FacebookLogoIcon aria-hidden="true" className="size-5" weight="bold" />
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label={m.footer_links()}>
          <h2 className="footer-heading">{m.footer_links()}</h2>
          <ul className="footer-links">
            {quickLinks.map((item) => (
              <li key={item.to}>
                <Link className={link} to={item.to}>
                  {item.label()}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="footer-heading">{m.nav_contact()}</h2>
          <ul className="flex flex-col">
            <Contact
              href={whatsappUrl(company.whatsapp, "")}
              icon={<WhatsappLogoIcon aria-hidden="true" className={iconClass} weight="bold" />}
            >
              <span className="flex flex-wrap gap-x-1.5">
                <span>{m.contact_whatsapp()}</span>
                <span dir="ltr">{company.whatsappDisplay}</span>
              </span>
            </Contact>
            <Contact
              href={`tel:${company.whatsapp}`}
              icon={<PhoneIcon aria-hidden="true" className={iconClass} weight="bold" />}
            >
              <span className="flex flex-wrap gap-x-1.5">
                <span>{m.footer_phone()}</span>
                <span dir="ltr">{company.whatsappDisplay}</span>
              </span>
            </Contact>
            <Contact
              href={`mailto:${company.email}`}
              icon={<EnvelopeSimpleIcon aria-hidden="true" className={iconClass} weight="bold" />}
            >
              {company.email}
            </Contact>
            <Contact icon={<MapPinIcon aria-hidden="true" className={iconClass} weight="bold" />}>
              {m.company_address()}
            </Contact>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3 text-sm sm:px-6">
          <span>{m.footer_copyright({ year: String(new Date().getFullYear()) })}</span>
          <span className="footer-muted">{m.footer_registration({ number: registration })}</span>
          <ul className="flex flex-wrap gap-x-4 sm:ms-auto">
            {legalLinks.map((item) => (
              <li key={item.to}>
                <Link className={link} to={item.to}>
                  {item.label()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
