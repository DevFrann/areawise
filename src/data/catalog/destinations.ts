import {
  CatalogCitySchema,
  CountrySchema,
  type CatalogCity,
  type Country,
} from "@/domain/catalog";
const definitions: Array<
  [
    string,
    string,
    string,
    string,
    string,
    string,
    Array<[string, string, string, string, string]>,
  ]
> = [
  [
    "italy",
    "IT",
    "Italy",
    "Italia",
    "italy",
    "italia",
    [
      ["milan", "Milan", "Milán", "milan", "milan"],
      ["rome", "Rome", "Roma", "rome", "roma"],
      ["venice", "Venice", "Venecia", "venice", "venecia"],
      ["florence", "Florence", "Florencia", "florence", "florencia"],
      ["naples", "Naples", "Nápoles", "naples", "napoles"],
    ],
  ],
  [
    "spain",
    "ES",
    "Spain",
    "España",
    "spain",
    "espana",
    [
      ["barcelona", "Barcelona", "Barcelona", "barcelona", "barcelona"],
      ["madrid", "Madrid", "Madrid", "madrid", "madrid"],
      ["seville", "Seville", "Sevilla", "seville", "sevilla"],
      ["malaga", "Malaga", "Málaga", "malaga", "malaga"],
      ["valencia", "Valencia", "Valencia", "valencia", "valencia"],
    ],
  ],
  [
    "france",
    "FR",
    "France",
    "Francia",
    "france",
    "francia",
    [
      ["paris", "Paris", "París", "paris", "paris"],
      ["nice", "Nice", "Niza", "nice", "niza"],
    ],
  ],
  [
    "united-kingdom",
    "GB",
    "United Kingdom",
    "Reino Unido",
    "united-kingdom",
    "reino-unido",
    [
      ["london", "London", "Londres", "london", "londres"],
      ["edinburgh", "Edinburgh", "Edimburgo", "edinburgh", "edimburgo"],
    ],
  ],
  [
    "portugal",
    "PT",
    "Portugal",
    "Portugal",
    "portugal",
    "portugal",
    [
      ["lisbon", "Lisbon", "Lisboa", "lisbon", "lisboa"],
      ["porto", "Porto", "Oporto", "porto", "oporto"],
    ],
  ],
  [
    "netherlands",
    "NL",
    "Netherlands",
    "Países Bajos",
    "netherlands",
    "paises-bajos",
    [["amsterdam", "Amsterdam", "Ámsterdam", "amsterdam", "amsterdam"]],
  ],
  [
    "czechia",
    "CZ",
    "Czechia",
    "Chequia",
    "czechia",
    "chequia",
    [["prague", "Prague", "Praga", "prague", "praga"]],
  ],
  [
    "austria",
    "AT",
    "Austria",
    "Austria",
    "austria",
    "austria",
    [["vienna", "Vienna", "Viena", "vienna", "viena"]],
  ],
  [
    "hungary",
    "HU",
    "Hungary",
    "Hungría",
    "hungary",
    "hungria",
    [["budapest", "Budapest", "Budapest", "budapest", "budapest"]],
  ],
  [
    "greece",
    "GR",
    "Greece",
    "Grecia",
    "greece",
    "grecia",
    [["athens", "Athens", "Atenas", "athens", "atenas"]],
  ],
  [
    "germany",
    "DE",
    "Germany",
    "Alemania",
    "germany",
    "alemania",
    [
      ["berlin", "Berlin", "Berlín", "berlin", "berlin"],
      ["munich", "Munich", "Múnich", "munich", "munich"],
    ],
  ],
  [
    "turkiye",
    "TR",
    "Türkiye",
    "Turquía",
    "turkiye",
    "turquia",
    [["istanbul", "Istanbul", "Estambul", "istanbul", "estambul"]],
  ],
  [
    "poland",
    "PL",
    "Poland",
    "Polonia",
    "poland",
    "polonia",
    [["krakow", "Krakow", "Cracovia", "krakow", "cracovia"]],
  ],
];
export const catalogCountries: Country[] = definitions.map(
  ([id, isoCode, en, es, enSlug, esSlug, cities]) =>
    CountrySchema.parse({
      id,
      isoCode,
      name: { en, es },
      slug: { en: enSlug, es: esSlug },
      isActive: true,
      cityCount: cities.length,
      activeCityCount: id === "italy" ? 1 : 0,
    }),
);
export const catalogCities: CatalogCity[] = definitions.flatMap(
  ([countryId, , , , , , cities]) =>
    cities.map(([id, en, es, enSlug, esSlug]) =>
      CatalogCitySchema.parse({
        id,
        countryId,
        name: { en, es },
        slug: { en: enSlug, es: esSlug },
        latitude: id === "milan" ? 45.4642 : null,
        longitude: id === "milan" ? 9.19 : null,
        bounds: id === "milan" ? [9.04, 45.38, 9.3, 45.54] : null,
        status: id === "milan" ? "active" : "pending",
        priority: id === "milan" ? 100 : 10,
        description:
          id === "milan"
            ? {
                en: "Explore the pilot city with official NIL boundaries and documented context.",
                es: "Explora la ciudad piloto con límites NIL oficiales y contexto documentado.",
              }
            : {
                en: "In the catalog. Geographic coverage and sources are awaiting review.",
                es: "En el catálogo. La cobertura geográfica y las fuentes están pendientes de revisión.",
              },
      }),
    ),
);
