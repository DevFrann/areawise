import { expect, test } from "@playwright/test";

test("the methodology explains the unscored state and links to the source register", async ({
  page,
}) => {
  await page.goto("/es/sources");
  await page
    .getByRole("link", { name: "Cómo se evalúan los barrios" })
    .click();
  const main = page.getByRole("main");
  await expect(
    main.getByText("Información insuficiente", { exact: true }),
  ).toBeVisible();
  await expect(main.getByText("Sin puntuación", { exact: true })).toBeVisible();
  await expect(main).toContainText("Centrale permanece en gris");
  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/methodology$/);
  await page.getByRole("link", { name: "See the source register" }).click();
  await expect(page).toHaveURL(/\/en\/sources$/);
});
