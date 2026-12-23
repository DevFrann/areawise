import type { CatalogRepository, Page, PageQuery } from "@/domain/catalog";
import { ZoneSummarySchema } from "@/domain/catalog";
import { catalogCountries, catalogCities } from "@/data/catalog/destinations";
import { zones, assessments, evidence, sources } from "@/data/milan";
import { SafetyScoringService } from "./safety-scoring.service";
import { normalizeSearch } from "@/lib/catalog-paths";

function page<T>(
  items: T[],
  query: PageQuery,
  text: (item: T) => string,
): Page<T> {
  const search = normalizeSearch(query.q ?? "");
  const filtered = items.filter((item) =>
    normalizeSearch(text(item)).includes(search),
  );
  const start = (query.page - 1) * query.pageSize;
  return {
    items: filtered.slice(start, start + query.pageSize),
    total: filtered.length,
    page: query.page,
    pageSize: query.pageSize,
  };
}

/** Read-only catalog using the same contracts as the optional Postgres adapter. */
export class BundledCatalogRepository implements CatalogRepository {
  async listCountries(query: PageQuery) {
    return page(
      catalogCountries.filter((c) => c.isActive),
      query,
      (c) => `${c.name.en} ${c.name.es}`,
    );
  }
  async getCountry(id: string) {
    return catalogCountries.find((c) => c.id === id && c.isActive) ?? null;
  }
  async getCountryBySlug(slug: string, locale: "en" | "es") {
    return (
      catalogCountries.find((c) => c.slug[locale] === slug && c.isActive) ??
      null
    );
  }
  async listCities(countryId: string, query: PageQuery) {
    return page(
      catalogCities.filter((c) => c.countryId === countryId),
      query,
      (c) => `${c.name.en} ${c.name.es}`,
    );
  }
  async getCity(id: string) {
    return catalogCities.find((c) => c.id === id) ?? null;
  }
  async getCityBySlug(countryId: string, slug: string, locale: "en" | "es") {
    return (
      catalogCities.find(
        (c) => c.countryId === countryId && c.slug[locale] === slug,
      ) ?? null
    );
  }
  async listZones(cityId: string, query: PageQuery) {
    const result = page(
      zones
        .filter((z) => z.cityId === cityId)
        .sort((a, b) => a.name.localeCompare(b.name)),
      query,
      (z) => z.name,
    );
    return {
      ...result,
      items: result.items.map((z) =>
        ZoneSummarySchema.parse({
          ...z,
          parentZoneId: z.parentZoneId ?? null,
          sourceId: z.sourceId ?? "milano-nil",
        }),
      ),
    };
  }
  async getZone(id: string) {
    return zones.find((z) => z.id === id) ?? null;
  }
  async getZoneBySlug(cityId: string, slug: string) {
    return zones.find((z) => z.cityId === cityId && z.slug === slug) ?? null;
  }
  async getAssessment(zoneId: string) {
    return new SafetyScoringService().evaluate(
      assessments.find((a) => a.zoneId === zoneId) ?? null,
      evidence,
      sources,
    );
  }
}
