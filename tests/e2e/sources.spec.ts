import { expect, test } from "@playwright/test";

test("the source register shows local coverage, original links and dates in both languages", async ({
  page,
}) => {
  await page.goto("/es/italia");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Fuentes" })
    .click();
  await expect(page.getByRole("main")).toContainText("4 de los 88 barrios");
  const source = page
    .getByRole("article")
    .filter({ hasText: "Nuovo servizio straordinario" });
  await expect(source.getByRole("link")).toHaveAttribute(
    "href",
    /^https:\/\/prefettura\.interno\.gov\.it\//,
  );
  await expect(source.locator("time").first()).toHaveAttribute(
    "datetime",
    "2026-09-09",
  );
  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/sources$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sources and coverage",
  );
});
