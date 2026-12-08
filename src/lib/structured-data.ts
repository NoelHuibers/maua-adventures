import { ogImagePath, pageUrl } from "#/lib/page-urls.ts";
import { company, siteOrigin, socialUrl } from "#/lib/site.ts";
import type { Locale } from "#/paraglide/runtime.js";

/**
 * Builders for the schema.org nodes of the site's JSON-LD graph. Every node holds only facts the
 * site states elsewhere: the company data in `site.ts`, the prices and itineraries of the
 * content, the page's own title and description.
 */

/** One node of a page's JSON-LD graph. */
export type JsonLd = Readonly<Record<string, unknown>>;

const organizationId = `${siteOrigin}/#organization`;
const websiteId = `${siteOrigin}/#website`;

/** A page as a link: its name and its path in the base locale. */
export type Linked = { readonly name: string; readonly path: string };

/** Maua as a travel agency, a kind of LocalBusiness: the office in Moshi and how to reach it. */
export function travelAgency(locale: Locale): JsonLd {
  return {
    "@type": "TravelAgency",
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    url: pageUrl("/", locale),
    logo: `${siteOrigin}/brand/maua-logo.webp`,
    image: `${siteOrigin}${ogImagePath("/")}`,
    email: company.email,
    telephone: company.whatsapp,
    foundingDate: company.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      addressLocality: company.locality,
      addressRegion: company.region,
      addressCountry: company.countryCode,
    },
    geo: { "@type": "GeoCoordinates", ...company.geo },
    areaServed: { "@type": "Country", name: "Tanzania" },
    sameAs: [socialUrl("instagram"), socialUrl("facebook"), company.tripadvisor],
  };
}

/** The website, in the language of the page. */
export function website(locale: Locale): JsonLd {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: company.name,
    url: pageUrl("/", locale),
    inLanguage: locale,
    publisher: { "@id": organizationId },
  };
}

/** The nodes every page carries: the website and the company behind it. */
export function siteGraph(locale: Locale): JsonLd[] {
  return [website(locale), travelAgency(locale)];
}

/** The trail from the home page to the current page, which is the last item. */
export function breadcrumbList(trail: readonly Linked[], locale: Locale): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: pageUrl(crumb.path, locale),
    })),
  };
}

/** The pages an overview lists, in order. */
export function itemList(items: readonly Linked[], locale: Locale): JsonLd {
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: pageUrl(item.path, locale),
    })),
  };
}

/** A climb, trek, safari or day trip as sold on its page. */
export type Trip = {
  readonly path: string;
  readonly name: string;
  readonly description: string;
  /** Per-person prices in US dollars across group sizes and comfort levels; may be empty. */
  readonly prices: readonly number[];
  /** What happens in order: the places of a climb, the day titles of a safari. */
  readonly itinerary: readonly string[];
};

function offers(trip: Trip, locale: Locale): JsonLd | undefined {
  if (trip.prices.length === 0) {
    return undefined;
  }
  return {
    "@type": "AggregateOffer",
    priceCurrency: "USD",
    lowPrice: Math.min(...trip.prices),
    highPrice: Math.max(...trip.prices),
    offerCount: trip.prices.length,
    url: pageUrl(trip.path, locale),
  };
}

/** A trip with its itinerary and, where the prices are known, its price range. */
export function touristTrip(trip: Trip, locale: Locale): JsonLd {
  const offer = offers(trip, locale);
  return {
    "@type": "TouristTrip",
    name: trip.name,
    description: trip.description,
    url: pageUrl(trip.path, locale),
    image: `${siteOrigin}${ogImagePath(trip.path)}`,
    inLanguage: locale,
    provider: { "@id": organizationId },
    ...(trip.itinerary.length === 0
      ? {}
      : {
          itinerary: {
            "@type": "ItemList",
            numberOfItems: trip.itinerary.length,
            itemListElement: trip.itinerary.map((name, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name,
            })),
          },
        }),
    ...(offer === undefined ? {} : { offers: offer }),
  };
}

const markdownLink = /\[(?<label>[^\]]+)\]\([^)]+\)/gu;
const listDash = /^- /u;

/** Prose as plain text: `[label](url)` becomes `label`, list dashes and blank lines go. */
export function plainText(prose: string): string {
  return prose
    .replaceAll(markdownLink, "$<label>")
    .split("\n")
    .map((line) => line.replace(listDash, "").trim())
    .filter((line) => line !== "")
    .join(" ");
}

/** Questions and their answers, as on the FAQ page. */
export function faqPage(
  items: readonly { readonly question: string; readonly answer: string }[],
): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
    })),
  };
}
