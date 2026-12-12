import raw from "./zones.geojson.json";
import { CitySchema, GeographicZoneSchema } from "@/domain/schemas";

export const milan = CitySchema.parse({
  id: "milan",
  slug: "milan",
  name: "Milano",
  country: "Italy",
  center: [9.19, 45.4642],
  bounds: [9.04, 45.38, 9.3, 45.54],
  description: {
    en: "Explore Milan through official neighborhood boundaries and clearly sourced travel advice.",
    es: "Explora Milán con límites oficiales de barrios y recomendaciones de viaje con fuentes visibles.",
  },
});

export const zones = raw.features.map((feature) =>
  GeographicZoneSchema.parse({
    ...feature.properties,
    geometry: feature.geometry,
  }),
);
