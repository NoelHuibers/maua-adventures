import { company, operator } from "#/lib/site.ts";
import type { LegalText } from "./section.ts";

/** The Impressum: Noel's details as on hashi.rs, and who the tours are booked with. */
export const impressum: LegalText = {
  de: [
    {
      heading: "Angaben gemäß § 5 DDG",
      blocks: [operator.name, operator.careOf, operator.street, operator.city, "Deutschland"],
    },
    {
      heading: "Kontakt",
      blocks: [`Telefon: ${operator.phone.national}`, `E-Mail: ${operator.email}`],
    },
    {
      heading: "Reiseanfragen",
      blocks: [
        `Die Touren und Safaris auf dieser Website bietet ${company.legalName}, ${company.addressDe}, an. Anfragen und Buchungen richten Sie bitte direkt an ${company.email} oder per WhatsApp an ${company.name}.`,
      ],
    },
  ],
  en: [
    {
      heading: "Information according to § 5 DDG (German Digital Services Act)",
      blocks: [operator.name, operator.careOf, operator.street, operator.city, "Germany"],
    },
    {
      heading: "Contact",
      blocks: [`Phone: ${operator.phone.international}`, `Email: ${operator.email}`],
    },
    {
      heading: "Tour enquiries",
      blocks: [
        `The tours and safaris on this website are offered by ${company.legalName}, ${company.address}. Please send enquiries and bookings directly to ${company.email} or to ${company.name} on WhatsApp.`,
      ],
    },
  ],
};
