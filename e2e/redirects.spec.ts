import { expect, test as it } from "@playwright/test";

const redirects: [string, string][] = [
  ["/index.php", "/"],
  ["/about-us.php", "/about"],
  ["/contact%20us.php", "/contact"],
  ["/eight-days-lemosho-route", "/kilimanjaro/lemosho-8-days"],
  ["/oldonyo-lengai-three-days-trek.html", "/treks/ol-doinyo-lengai-3-days"],
  ["/luxury-hotels.php", "/safaris"],
  ["/16-december-2026-route-machame.php", "/kilimanjaro/join-a-group"],
  ["/day-trips.php", "/day-trips"],
];

for (const [from, to] of redirects) {
  it(`${from} moves permanently to ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(new URL(response.headers()["location"] ?? "", "http://x").pathname).toBe(to);
  });
}

it("a new page that shares an old name is not redirected", async ({ request }) => {
  const response = await request.get("/day-trips", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
});

it("an old URL ends on the new page in the browser", async ({ page }) => {
  await page.goto("/faqs.php");
  await expect(page).toHaveURL(/\/kilimanjaro\/faq$/u);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Questions and answers");
});
