import { describe, it, expect } from "vitest";
import { catalogCountries, catalogCities } from "@/data/catalog/destinations";
import {
  countriesPath,
  countryPath,
  catalogCityPath,
  normalizeSearch,
} from "@/lib/catalog-paths";
describe("requested European catalog", () => {
  it("has the 13 explicitly listed countries and 25 unique cities", () => {
    expect(catalogCountries).toHaveLength(13);
    expect(catalogCities).toHaveLength(25);
    expect(new Set(catalogCities.map((c) => c.id)).size).toBe(25);
    expect(
      catalogCities.every((c) =>
        catalogCountries.some((country) => country.id === c.countryId),
      ),
    ).toBe(true);
  });
  it("activates only Milan and leaves pending coordinates unverified", () => {
    expect(
      catalogCities.filter((c) => c.status === "active").map((c) => c.id),
    ).toEqual(["milan"]);
    expect(
      catalogCities
        .filter((c) => c.status === "pending")
        .every(
          (c) =>
            c.latitude === null && c.longitude === null && c.bounds === null,
        ),
    ).toBe(true);
  });
  it("uses stable localized paths and reviewed names", () => {
    const italy = catalogCountries.find((c) => c.id === "italy")!,
      rome = catalogCities.find((c) => c.id === "rome")!;
    expect(countriesPath("es")).toBe("/es/paises");
    expect(countryPath("en", italy)).toBe("/en/italy");
    expect(catalogCityPath("es", italy, rome)).toBe("/es/italia/roma");
    expect(normalizeSearch("ESPAÑA")).toBe("espana");
    for (const locale of ["en", "es"] as const)
      expect(new Set(catalogCountries.map((c) => c.slug[locale])).size).toBe(
        13,
      );
  });
});
