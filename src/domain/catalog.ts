import { z } from "zod";
import {
  LocalizedTextSchema,
  GeographicZoneSchema,
  type City,
  type EvidenceSource,
  type SafetyAssessment,
  type SafetyEvidence,
} from "./schemas";

export const LocalizedSlugSchema = z.object({
  en: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  es: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
});
export const CountrySchema = z.object({
  id: z.string(),
  isoCode: z.string().regex(/^[A-Z]{2}$/),
  name: LocalizedTextSchema,
  slug: LocalizedSlugSchema,
  isActive: z.boolean(),
  cityCount: z.number().int().nonnegative(),
  activeCityCount: z.number().int().nonnegative(),
});
export const CatalogCitySchema = z.object({
  id: z.string(),
  countryId: z.string(),
  name: LocalizedTextSchema,
  slug: LocalizedSlugSchema,
  latitude: z.number().min(-90).max(90).nullable(),
  longitude: z.number().min(-180).max(180).nullable(),
  bounds: z.tuple([z.number(), z.number(), z.number(), z.number()]).nullable(),
  status: z.enum(["active", "pending"]),
  priority: z.number().int(),
  description: LocalizedTextSchema,
});
export const ZoneSummarySchema = GeographicZoneSchema.omit({
  geometry: true,
}).extend({
  parentZoneId: z.string().nullable(),
  sourceId: z.string().nullable(),
});
export type Country = z.infer<typeof CountrySchema>;
export type CatalogCity = z.infer<typeof CatalogCitySchema>;
export type ZoneSummary = z.infer<typeof ZoneSummarySchema>;
export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
export interface PageQuery {
  page: number;
  pageSize: number;
  q?: string;
}
export interface CatalogRepository {
  listCountries(query: PageQuery): Promise<Page<Country>>;
  getCountry(id: string): Promise<Country | null>;
  getCountryBySlug(slug: string, locale: "en" | "es"): Promise<Country | null>;
  listCities(countryId: string, query: PageQuery): Promise<Page<CatalogCity>>;
  getCity(id: string): Promise<CatalogCity | null>;
  getCityBySlug(
    countryId: string,
    slug: string,
    locale: "en" | "es",
  ): Promise<CatalogCity | null>;
  listZones(cityId: string, query: PageQuery): Promise<Page<ZoneSummary>>;
  getZone(id: string): Promise<z.infer<typeof GeographicZoneSchema> | null>;
  getZoneBySlug(
    cityId: string,
    slug: string,
  ): Promise<z.infer<typeof GeographicZoneSchema> | null>;
  getAssessment(zoneId: string): Promise<SafetyAssessment | null>;
}
export interface CityExplorerData {
  city: City;
  zones: z.infer<typeof GeographicZoneSchema>[];
  sources: EvidenceSource[];
  evidence: SafetyEvidence[];
  assessments: SafetyAssessment[];
}
