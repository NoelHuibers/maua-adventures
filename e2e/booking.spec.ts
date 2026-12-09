import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, waitForHydration } from "./helpers.ts";

it.use({ viewport: { width: 360, height: 740 } });

it("the booking sheet opens on a phone and builds the WhatsApp and e-mail messages", async ({
  page,
}) => {
  await page.goto("/kilimanjaro/lemosho-8-days");
  await waitForHydration(page);
  await page.getByRole("button", { name: "Book this trip" }).first().click();
  const sheet = page.getByRole("dialog", { name: "Book your trip" });
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("combobox", { name: "Trip" })).toHaveText("Lemosho Route, 8 days");
  await sheet.getByLabel("Preferred start date").fill("2027-03-10");
  await sheet.getByRole("button", { name: "One person more" }).click();
  await sheet.getByRole("button", { name: "One person more" }).click();
  await expect(sheet.getByLabel("Group size")).toHaveValue("4");
  await expect(sheet).toContainText("USD 1,855 per person for a group size of 4");
  await sheet.getByLabel("Your name (optional)").fill("Zoë Ångström");
  await sheet.getByLabel("Message (optional)").fill("Vegetarian, please & thanks");

  const whatsapp = sheet.getByRole("link", { name: "Send via WhatsApp" });
  const href = await whatsapp.getAttribute("href");
  expect(href).toMatch(/^https:\/\/wa\.me\/255764572961\?text=/u);
  const text = new URL(href ?? "").searchParams.get("text") ?? "";
  expect(text).toContain("Trip: Lemosho Route, 8 days");
  expect(text).toContain("Preferred start date: 10 March 2027");
  expect(text).toContain("Group size: 4");
  // Intl puts a no-break space between the currency code and the amount.
  expect(text).toMatch(/Price shown: USD\s1,855 per person/u);
  expect(text).toContain("Name: Zoë Ångström");
  expect(text).toContain("Vegetarian, please & thanks");
  expect(text).toMatch(/Page: http:\/\/127\.0\.0\.1:\d+\/kilimanjaro\/lemosho-8-days$/u);

  const mail = await sheet.getByRole("link", { name: "Send by e-mail" }).getAttribute("href");
  expect(mail).toMatch(
    /^mailto:info@mauaadventures\.com\?subject=Booking%20request%3A%20Lemosho%20Route%2C%208%20days&body=/u,
  );
  expect(mail).toContain("%0D%0A");
  await expectNoA11yViolations(page);

  await sheet.getByRole("button", { name: "Close" }).click();
  await expect(sheet).toBeHidden();
});

it("?book=1 opens the sheet, and another length can be picked", async ({ page }) => {
  await page.goto("/kilimanjaro/machame-7-days?book=1");
  const sheet = page.getByRole("dialog", { name: "Book your trip" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("combobox", { name: "Trip" }).click();
  await page.getByRole("option", { name: "Machame Route, 6 days" }).click();
  await expect(sheet.getByRole("combobox", { name: "Trip" })).toHaveText("Machame Route, 6 days");
  const href =
    (await sheet.getByRole("link", { name: "Send via WhatsApp" }).getAttribute("href")) ?? "";
  expect(new URL(href).searchParams.get("text")).toContain("Trip: Machame Route, 6 days");
  expect(new URL(href).searchParams.get("text")).not.toContain("book=1");
});

it("the message is written in the visitor's language", async ({ page }) => {
  await page.goto("/ja/kilimanjaro/lemosho-8-days?book=1");
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  const href = (await sheet.locator('a[href^="https://wa.me/"]').getAttribute("href")) ?? "";
  const text = new URL(href).searchParams.get("text") ?? "";
  expect(text).toMatch(/[぀-ヿ一-鿿]/u);
  expect(text).toContain("/ja/kilimanjaro/lemosho-8-days");
});

it("a Russian message names the route in Cyrillic and in Latin for the staff", async ({ page }) => {
  await page.goto("/ru/kilimanjaro/lemosho-8-days?book=1");
  const sheet = page.getByRole("dialog");
  await expect(sheet).toBeVisible();
  await expect(sheet.getByRole("combobox")).toHaveText("Маршрут Лемошо, 8\u00a0дней");
  const href = (await sheet.locator('a[href^="https://wa.me/"]').getAttribute("href")) ?? "";
  const text = new URL(href).searchParams.get("text") ?? "";
  expect(text).toContain("Тур: Маршрут Лемошо (Lemosho), 8 дней");
});

it("a safari offers each comfort level with its own price", async ({ page }) => {
  await page.goto("/safaris/wildebeest-migration-8-days?book=1");
  const sheet = page.getByRole("dialog", { name: "Book your trip" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("combobox", { name: "Trip" }).click();
  await page.getByRole("option").nth(1).click();
  await expect(sheet).toContainText("USD 3,344 per person for a group size of 2");
});
