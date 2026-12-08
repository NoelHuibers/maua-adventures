import { m } from "#/paraglide/messages.js";

/** Pages the navigation links to. */
export type NavPath =
  | "/kilimanjaro"
  | "/kilimanjaro/preparation"
  | "/kilimanjaro/packing-list"
  | "/kilimanjaro/faq"
  | "/kilimanjaro/join-a-group"
  | "/treks"
  | "/safaris"
  | "/day-trips"
  | "/zanzibar"
  | "/about"
  | "/community"
  | "/travel-documents"
  | "/terms"
  | "/contact"
  | "/impressum"
  | "/datenschutz";

export type NavLink = { readonly to: NavPath; readonly label: () => string };

/** The main sections, in the header and at the top of the mobile menu. */
export const primaryLinks: readonly NavLink[] = [
  { to: "/kilimanjaro", label: () => m.nav_kilimanjaro() },
  { to: "/treks", label: () => m.nav_treks() },
  { to: "/safaris", label: () => m.nav_safaris() },
  { to: "/day-trips", label: () => m.nav_day_trips() },
  { to: "/zanzibar", label: () => m.nav_zanzibar() },
  { to: "/about", label: () => m.nav_about() },
  { to: "/contact", label: () => m.nav_contact() },
];

/** Planning a climb: in the mobile menu and the footer. */
export const planLinks: readonly NavLink[] = [
  { to: "/kilimanjaro/preparation", label: () => m.nav_preparation() },
  { to: "/kilimanjaro/packing-list", label: () => m.nav_packing() },
  { to: "/kilimanjaro/faq", label: () => m.nav_faq() },
  { to: "/kilimanjaro/join-a-group", label: () => m.nav_join() },
  { to: "/travel-documents", label: () => m.nav_travel_documents() },
];

/** About the company: in the footer. */
export const companyLinks: readonly NavLink[] = [
  { to: "/about", label: () => m.nav_about() },
  { to: "/community", label: () => m.nav_community() },
  { to: "/contact", label: () => m.nav_contact() },
  { to: "/terms", label: () => m.nav_terms() },
];
