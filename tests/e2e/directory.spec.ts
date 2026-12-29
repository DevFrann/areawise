import { expect, test } from "@playwright/test";

test("filters the catalog and keeps the selected country when switching languages", async ({
  page,
}) => {
  await page.goto("/es/paises");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "próximo destino",
  );
  const rows = page.locator(".destination-city");
  await expect(rows).toHaveCount(25);
  await page.getByLabel("País", { exact: true }).selectOption("spain");
  await expect(rows).toHaveCount(5);
  await page.getByLabel("Buscar ciudades").fill("malaga");
  await expect(rows).toHaveCount(1);
  await expect(rows).toContainText("Málaga");
  await expect(rows).toContainText("Próximamente");
  await expect(rows.getByRole("link")).toHaveCount(0);

  await page.getByLabel("País", { exact: true }).selectOption("italy");
  await expect(rows).toHaveCount(5);
  await expect(page.locator(".destination-city.active")).toContainText("Milán");
  await page.getByRole("link", { name: "Explorar Italia" }).click();
  await expect(page).toHaveURL(/\/es\/italia$/);
  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/italy$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Italy");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", /\/es\/italia$/);
});
