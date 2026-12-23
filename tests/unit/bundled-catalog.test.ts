import { describe, expect, it } from "vitest";
import { BundledCatalogRepository } from "@/services/bundled-catalog.repository";
const catalog = new BundledCatalogRepository();
describe("read-only catalog without a database", () => {
  it("paginates and searches localized names without case or accent sensitivity", async () => {
    expect(await catalog.listCountries({ page: 1, pageSize: 2 })).toMatchObject(
      { total: 13, items: expect.any(Array) },
    );
    expect(
      (
        await catalog.listCities("spain", {
          page: 1,
          pageSize: 10,
          q: "MALAGA",
        })
      ).items.map((c) => c.id),
    ).toEqual(["malaga"]);
    expect(
      (await catalog.listCities("italy", { page: 2, pageSize: 2 })).items,
    ).toHaveLength(2);
  });
  it("resolves localized slugs, pending destinations, unknown resources and zone metadata", async () => {
    expect((await catalog.getCountryBySlug("italia", "es"))?.id).toBe("italy");
    expect((await catalog.getCityBySlug("italy", "roma", "es"))?.status).toBe(
      "pending",
    );
    expect(await catalog.getZone("missing")).toBeNull();
    const result = await catalog.listZones("milan", {
      page: 1,
      pageSize: 100,
      q: "centrale",
    });
    expect(result.items.map((z) => z.id)).toContain("milan-nil-10");
    expect(result.items[0]).not.toHaveProperty("geometry");
    expect(
      (await catalog.getZoneBySlug("milan", "brera"))?.geometry,
    ).toBeDefined();
    expect(await catalog.getAssessment("milan-nil-10")).toBeNull();
  });
});
