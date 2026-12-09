import { test, expect } from "@playwright/test";
test("the initial presentation explains the product", async ({ page }) => { await page.goto("/"); await expect(page.getByRole("heading", { level: 1 })).toContainText("Explore your destination"); await expect(page.getByRole("link", { name: "Follow the development on GitHub" })).toHaveAttribute("href", "https://github.com/DevFrann/areawise"); });
