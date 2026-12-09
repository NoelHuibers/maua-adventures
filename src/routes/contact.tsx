import { EnvelopeIcon } from "@phosphor-icons/react/dist/ssr/Envelope";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { createFileRoute } from "@tanstack/react-router";
import { container } from "#/components/layout.ts";
import { PageHeader } from "#/components/page-header.tsx";
import { whatsappUrl } from "#/features/booking/message.ts";
import { pageSeo } from "#/lib/seo.ts";
import { company, socialUrl } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/contact")({
  head: () => pageSeo("/contact"),
  component: ContactPage,
});

const cardClass = "bg-card flex flex-col gap-2 rounded-lg border p-5";
const linkClass =
  "text-primary inline-flex min-h-11 items-center font-semibold break-all underline underline-offset-4";

/** How to reach Maua: WhatsApp, e-mail and the office in Moshi. Nothing goes through our server. */
function ContactPage() {
  const whatsapp = `${m.contact_whatsapp()} `;
  return (
    <>
      <PageHeader lead={m.contact_intro()} title={m.contact_title()} />
      <div className={`${container} grid gap-4 pb-12 md:grid-cols-3`}>
        <section className={cardClass}>
          <WhatsappLogoIcon aria-hidden="true" className="text-primary size-7" />
          <h2 className="text-lg font-semibold">{m.contact_whatsapp()}</h2>
          <p className="text-muted-foreground text-sm">{m.contact_whatsapp_body()}</p>
          <a
            className={linkClass}
            href={whatsappUrl(company.whatsapp, m.contact_whatsapp_text())}
            rel="noopener"
            target="_blank"
          >
            <span className="sr-only">{whatsapp}</span>
            <span dir="ltr">{company.whatsappDisplay}</span>
          </a>
        </section>
        <section className={cardClass}>
          <EnvelopeIcon aria-hidden="true" className="text-primary size-7" />
          <h2 className="text-lg font-semibold">{m.contact_email()}</h2>
          <p className="text-muted-foreground text-sm">{m.contact_email_body()}</p>
          <a className={linkClass} href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </section>
        <section className={cardClass}>
          <MapPinIcon aria-hidden="true" className="text-primary size-7" />
          <h2 className="text-lg font-semibold">{m.contact_office()}</h2>
          <p className="text-muted-foreground text-sm">{company.legalName}</p>
          <p className="font-medium">{m.company_address()}</p>
          <div className="flex flex-wrap gap-x-4">
            <a className={linkClass} href={socialUrl("instagram")} rel="noopener">
              {m.social_instagram()}
            </a>
            <a className={linkClass} href={socialUrl("facebook")} rel="noopener">
              {m.social_facebook()}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
