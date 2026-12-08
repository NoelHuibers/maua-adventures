import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { company, socialUrl } from "#/lib/site.ts";

const scraped = JSON.parse(
  readFileSync(new URL("../content/data/company.json", import.meta.url), "utf8"),
) as {
  readonly name: string;
  readonly legal_name: string;
  readonly address: { readonly street: string; readonly city: string; readonly country: string };
  readonly emails: readonly { readonly address: string }[];
  readonly whatsapp: { readonly number: string };
  readonly social: { readonly facebook: string; readonly instagram: string };
};

describe("company", () => {
  it("matches the company data of the current site", () => {
    expect(company.name).toBe(scraped.name);
    expect(company.legalName).toBe(scraped.legal_name);
    const { street, city, country } = scraped.address;
    expect(company.address).toBe(`${street}, ${city}, ${country}`);
    expect(company.email).toBe(scraped.emails[0]?.address);
    expect(company.whatsapp).toBe(scraped.whatsapp.number);
    expect(socialUrl("instagram")).toBe(scraped.social.instagram);
    expect(socialUrl("facebook")).toBe(scraped.social.facebook);
  });
});
