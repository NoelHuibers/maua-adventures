/**
 * Facts about the site and the company that more than one page needs. Maua's details come from
 * content/data/company.json (a test keeps them in step); the operator is who runs this website
 * and answers for it in the Impressum.
 */

/** The person who runs the website, as named in the Impressum and the Datenschutz. */
export const operator = {
  name: "Noel Huibers",
  careOf: "c/o Impressumservice Dein-Impressum",
  street: "Stettiner Str. 41",
  city: "35410 Hungen",
  phone: { national: "0157 9234 1658", international: "+49 157 9234 1658" },
  email: "maua@huibers.io",
} as const;

/** The tour operator, who receives every enquiry. */
export const company = {
  name: "Maua Adventures",
  legalName: "Maua Adventures Limited",
  address: "Shanti Town, Moshi, Tanzania",
  addressDe: "Shanti Town, Moshi, Tansania",
  email: "info@mauaadventures.com",
  // biome-ignore lint/security/noSecrets: a public phone number, not a secret
  whatsapp: "+255764572961",
  /** The WhatsApp number as people dial it. */
  whatsappDisplay: "+255 764 572 961",
  /** Profile names; `socialUrl` makes the links. */
  instagram: "mauaadventurestz",
  facebook: "mauaadventures",
} as const;

/** The link to one of Maua's social media profiles. */
export function socialUrl(network: "instagram" | "facebook"): string {
  return `https://www.${network}.com/${company[network]}/`;
}

/** The day the legal texts were last changed, as an ISO date. */
export const legalUpdated = "2026-12-08";

/** Days Vercel keeps the access logs. */
export const logRetentionDays = 30;
