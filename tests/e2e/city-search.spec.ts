import { expect, test } from "@playwright/test";

test("finds destinations by either language and links to the available pilot", async ({
  page,
}) => {
  await page.goto("/es");
  const search = page.getByLabel("¿Cuál es tu próximo destino?");
  await search.fill("Rome");
  await expect(page.getByText("Roma, Italia")).toBeVisible();
  await expect(page.getByText("Próximamente")).toBeVisible();
  await expect(page.getByRole("link", { name: /Roma, Italia/ })).toHaveCount(0);

  await search.fill("destino inexistente");
  await expect(page.getByText("No hay ciudades que coincidan.")).toBeVisible();
  await search.fill("Milan");
  await page.getByRole("link", { name: /Milán, Italia/ }).click();
  await expect(page).toHaveURL(/\/es\/italia(?:\/milan)?$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
