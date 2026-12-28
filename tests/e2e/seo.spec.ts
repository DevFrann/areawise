import { expect, test } from "@playwright/test";

test("publishes both language versions in the sitemap", async ({ request }) => {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, "");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toMatch(/xml/);
  const xml = await sitemap.text();
  for (const locale of ["en", "es"])
    expect(xml).toContain(`<loc>${siteUrl}/${locale}</loc>`);
  expect(xml).not.toContain("/api/");
  expect(xml).not.toContain("/demo");
});
