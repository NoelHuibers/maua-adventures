import { describe, expect, it } from "vitest";
import { climbBySlug } from "#/content/kilimanjaro/climbs.ts";
import {
  type BookingLabels,
  bookingMessage,
  mailtoUrl,
  priceForGroup,
  whatsappUrl,
} from "./message.ts";

const labels: BookingLabels = {
  greeting: "Hello Maua Adventures, I would like to book a trip.",
  trip: (v) => `Trip: ${v}`,
  date: (v) => `Preferred start date: ${v}`,
  groupSize: (v) => `Group size: ${v}`,
  price: (v) => `Price: ${v} per person`,
  name: (v) => `Name: ${v}`,
  page: (v) => `Page: ${v}`,
  subject: (v) => `Booking request: ${v}`,
};

const request = {
  trip: "Lemosho Route, 8 days",
  date: "6 January 2027",
  groupSize: 4,
  price: "USD 1,855",
  name: " Ana ",
  message: "",
  pageUrl: "https://mauaadventures.com/kilimanjaro/lemosho-8-days",
};

describe("bookingMessage", () => {
  it("lists every filled-in field on its own line", () => {
    expect(bookingMessage(request, labels)).toBe(
      [
        "Hello Maua Adventures, I would like to book a trip.",
        "",
        "Trip: Lemosho Route, 8 days",
        "Preferred start date: 6 January 2027",
        "Group size: 4",
        "Price: USD 1,855 per person",
        "Name: Ana",
        "",
        "Page: https://mauaadventures.com/kilimanjaro/lemosho-8-days",
      ].join("\n"),
    );
  });

  it("leaves out empty fields and adds the visitor's note", () => {
    const text = bookingMessage(
      { ...request, date: "", price: "", name: "", message: "Vegetarian" },
      labels,
    );
    expect(text).not.toContain("Preferred start date");
    expect(text).not.toContain("Price");
    expect(text).not.toContain("Name");
    expect(text).toContain("\n\nVegetarian\n");
  });
});

describe("priceForGroup", () => {
  const lemosho = climbBySlug("lemosho-8-days")!;

  it("picks the tier the group size falls in", () => {
    expect(priceForGroup(lemosho.prices, 1)).toBe(2155);
    expect(priceForGroup(lemosho.prices, 3)).toBe(1955);
    expect(priceForGroup(lemosho.prices, 5)).toBe(1855);
    expect(priceForGroup(lemosho.prices, 12)).toBe(1805);
  });

  it("is undefined when no tier fits", () => {
    expect(priceForGroup([{ min: 2, max: 4, usd: 900 }], 1)).toBeUndefined();
    expect(priceForGroup([{ min: 1, max: 1, usd: null }], 1)).toBeUndefined();
  });
});

describe("whatsappUrl", () => {
  it("keeps only the digits of the number and encodes the text", () => {
    expect(whatsappUrl("+255 764 572 961", "Hi & bye?\nOK")).toBe(
      "https://wa.me/255764572961?text=Hi%20%26%20bye%3F%0AOK",
    );
  });

  it("encodes non-Latin text as UTF-8", () => {
    const url = whatsappUrl("+255764572961", "登山 7日間 · Восхождение · تسلق");
    expect(url).toBe(
      `https://wa.me/255764572961?text=${encodeURIComponent("登山 7日間 · Восхождение · تسلق")}`,
    );
    expect(decodeURIComponent(new URL(url).searchParams.get("text") ?? "")).toBe(
      "登山 7日間 · Восхождение · تسلق",
    );
    expect(url).toContain("%E7%99%BB%E5%B1%B1");
  });
});

describe("mailtoUrl", () => {
  it("encodes subject and body and uses CRLF line ends", () => {
    expect(mailtoUrl("info@mauaadventures.com", "Booking: Ä & Ö", "a\nb")).toBe(
      "mailto:info@mauaadventures.com?subject=Booking%3A%20%C3%84%20%26%20%C3%96&body=a%0D%0Ab",
    );
  });

  it("keeps non-Latin text intact", () => {
    const url = mailtoUrl("info@mauaadventures.com", "予約", "名前: 太郎\n人数: 2");
    const body = new URLSearchParams(url.split("?")[1]).get("body");
    expect(body).toBe("名前: 太郎\r\n人数: 2");
  });
});
