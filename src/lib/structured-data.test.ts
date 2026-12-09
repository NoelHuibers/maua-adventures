import { describe, expect, it } from "vitest";
import { climbBySlug } from "#/content/kilimanjaro/climbs.ts";
import type { PageMeta, TourText } from "#/content/text.ts";
import { safaris, tourBySlug } from "#/content/tours.ts";
import companyJson from "../../content/data/company.json" with { type: "json" };
import { siteOrigin } from "./site.ts";
import {
  breadcrumbList,
  faqPage,
  itemList,
  type JsonLd,
  plainText,
  siteGraph,
  touristTrip,
  travelAgency,
} from "./structured-data.ts";
import { climbGraph, climbPlaces, tourGraph } from "./trip-graph.ts";

const meta: PageMeta = { title: "A title", description: "A description." };

/**
 * What keeps a node from being valid, useful schema.org: another type, a missing property, or
 * a value that does not survive JSON.
 */
function shapeProblems(node: JsonLd, type: string, required: readonly string[]): string[] {
  return [
    ...(node["@type"] === type ? [] : [`@type is ${String(node["@type"])}`]),
    ...required.filter((key) => node[key] === undefined).map((key) => `${type}.${key} missing`),
    ...(JSON.stringify(JSON.parse(JSON.stringify(node))) === JSON.stringify(node)
      ? []
      : ["not plain JSON"]),
  ];
}

describe("travelAgency", () => {
  const agency = travelAgency("en");

  it("is a LocalBusiness with the address, contact and profiles Maua publishes", () => {
    expect(
      shapeProblems(agency, "TravelAgency", [
        "@id",
        "name",
        "url",
        "address",
        "telephone",
        "email",
      ]),
    ).toEqual([]);
    expect(agency["address"]).toEqual({
      "@type": "PostalAddress",
      streetAddress: companyJson.address.street,
      addressLocality: companyJson.address.city,
      addressRegion: companyJson.address.region,
      addressCountry: "TZ",
    });
    expect(agency["geo"]).toEqual({
      "@type": "GeoCoordinates",
      latitude: companyJson.address.geo.lat,
      longitude: companyJson.address.geo.lon,
    });
    expect(agency["telephone"]).toBe(companyJson.phones[1]?.e164);
    expect(agency["email"]).toBe(companyJson.emails[0]?.address);
    expect(agency["foundingDate"]).toBe(companyJson.registration.date);
    expect(agency["legalName"]).toBe(companyJson.legal_name);
    expect(agency["sameAs"]).toEqual([
      companyJson.social.instagram,
      companyJson.social.facebook,
      companyJson.reviews.tripadvisor.url,
    ]);
  });

  it("claims nothing the site cannot back: no ratings, reviews or opening hours", () => {
    for (const key of ["aggregateRating", "review", "openingHours", "priceRange"]) {
      expect(agency[key]).toBeUndefined();
    }
  });
});

describe("siteGraph", () => {
  it("holds the website in the page's language, published by the agency", () => {
    const [site, agency] = siteGraph("ja");
    expect(shapeProblems(site!, "WebSite", ["@id", "name", "url"])).toEqual([]);
    expect(site!["url"]).toBe(`${siteOrigin}/ja`);
    expect(site!["inLanguage"]).toBe("ja");
    expect(site!["publisher"]).toEqual({ "@id": agency!["@id"] });
  });
});

describe("breadcrumbList", () => {
  it("numbers the trail from 1 with absolute URLs in the page's language", () => {
    const list = breadcrumbList(
      [
        { name: "Start", path: "/" },
        { name: "Safaris", path: "/safaris" },
      ],
      "fr",
    );
    expect(shapeProblems(list, "BreadcrumbList", ["itemListElement"])).toEqual([]);
    expect(list["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Start", item: `${siteOrigin}/fr` },
      { "@type": "ListItem", position: 2, name: "Safaris", item: `${siteOrigin}/fr/safaris` },
    ]);
  });
});

describe("itemList", () => {
  it("lists the linked pages in order", () => {
    const list = itemList([{ name: "Treks", path: "/treks" }], "en");
    expect(shapeProblems(list, "ItemList", ["itemListElement", "numberOfItems"])).toEqual([]);
    expect(list["itemListElement"]).toEqual([
      { "@type": "ListItem", position: 1, name: "Treks", url: `${siteOrigin}/treks` },
    ]);
  });
});

describe("touristTrip", () => {
  it("describes a climb with the places it passes and its price range", () => {
    const climb = climbBySlug("lemosho-8-days")!;
    const [trip] = climbGraph(climb, "Lemosho Route, 8 days")(meta, "de");
    expect(
      shapeProblems(trip!, "TouristTrip", ["name", "description", "url", "itinerary", "provider"]),
    ).toEqual([]);
    expect(trip!["url"]).toBe(`${siteOrigin}/de/kilimanjaro/lemosho-8-days`);
    expect(trip!["image"]).toBe(`${siteOrigin}/og/kilimanjaro/lemosho-8-days.jpg`);
    const prices = climb.prices.flatMap((tier) => (tier.usd === null ? [] : [tier.usd]));
    expect(trip!["offers"]).toEqual({
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      url: `${siteOrigin}/de/kilimanjaro/lemosho-8-days`,
    });
    const places = climbPlaces(climb, "de");
    expect(places[0]).toBe("Lemosho Glades");
    expect(places).toContain("Uhuru Peak");
    expect(places.filter((place, index) => places[index - 1] === place)).toEqual([]);
  });

  it("names the places of a climb in Cyrillic on Russian and Ukrainian pages", () => {
    const climb = climbBySlug("lemosho-8-days")!;
    expect(climbPlaces(climb, "ru")).toContain("Пик Ухуру");
    expect(climbPlaces(climb, "uk")[0]).toBe("Галявина Лемошо");
  });

  it("describes a safari by its day titles", () => {
    const tour = tourBySlug(safaris, "tarangire-ngorongoro-2-days")!;
    const text: TourText = {
      title: "Tarangire and Ngorongoro safari, 2 days",
      summary: "",
      overview: "",
      days: { "1": { title: "Arrival", text: "" }, "2": { title: "Tarangire", text: "" } },
    };
    const [trip] = tourGraph("/safaris/tarangire-ngorongoro-2-days", tour, text)(meta, "en");
    expect(trip!["name"]).toBe(text.title);
    expect(trip!["itinerary"]).toMatchObject({
      numberOfItems: 2,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Arrival" },
        { "@type": "ListItem", position: 2, name: "Tarangire" },
      ],
    });
  });

  it("leaves out offers and itinerary that are not known", () => {
    const trip = touristTrip(
      { path: "/treks/x", name: "X", description: "Y", prices: [], itinerary: [] },
      "en",
    );
    expect(trip["offers"]).toBeUndefined();
    expect(trip["itinerary"]).toBeUndefined();
  });
});

describe("faqPage", () => {
  it("turns each question into a Question with its answer as plain text", () => {
    const page = faqPage([
      {
        question: "Visa?",
        answer: "See [the e-visa site](https://example.com).\n\n- Passport\n- Visa",
      },
    ]);
    expect(shapeProblems(page, "FAQPage", ["mainEntity"])).toEqual([]);
    expect(page["mainEntity"]).toEqual([
      {
        "@type": "Question",
        name: "Visa?",
        acceptedAnswer: { "@type": "Answer", text: "See the e-visa site. Passport Visa" },
      },
    ]);
  });

  it("keeps plain prose as it is", () => {
    expect(plainText("Just text.")).toBe("Just text.");
  });
});
