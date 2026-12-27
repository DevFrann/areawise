import "server-only";
import type { CatalogRepository } from "@/domain/catalog";
import type { CityDataRepository } from "@/domain/contracts";
import { BundledCatalogRepository } from "@/services/bundled-catalog.repository";
import { cityRepository } from "@/services/bundled-city.repository";

export function repositories(): {
  catalog: CatalogRepository;
  city: CityDataRepository;
} {
  return { catalog: new BundledCatalogRepository(), city: cityRepository };
}
