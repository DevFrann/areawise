import { expect, test } from "@playwright/test";

test("the entry defaults to English and lets readers choose Spanish", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Explore your destination",
  );
  await expect(
    page.getByRole("link", { name: "Follow the development on GitHub" }),
  ).toHaveAttribute("href", "https://github.com/DevFrann/areawise");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/en$/,
  );

  await page.getByRole("link", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Conoce tu destino",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/es$/,
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", /\/en$/);
  await expect(page.getByRole("link", { name: "English" })).toHaveAttribute(
    "href",
    "/en",
  );
});

test("unsupported locales return 404", async ({ request }) => {
  expect((await request.get("/fr")).status()).toBe(404);
});
