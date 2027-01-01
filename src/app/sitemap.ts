import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { countriesPath, countryPath } from "@/lib/catalog-paths";
import { siteUrl } from "@/lib/seo";
import { repositories } from "@/server/repositories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { items: countries } = await repositories().catalog.listCountries({
    page: 1,
    pageSize: 100,
  });
  const routePairs = [
    { en: "/en", es: "/es" },
    { en: countriesPath("en"), es: countriesPath("es") },
    { en: "/en/sources", es: "/es/sources" },
    { en: "/en/methodology", es: "/es/methodology" },
    ...countries
      .filter(({ activeCityCount }) => activeCityCount > 0)
      .map((country) => ({
        en: countryPath("en", country),
        es: countryPath("es", country),
      })),
  ];
  return routePairs.flatMap(({ en, es }) => {
    const languages = { en: `${siteUrl}${en}`, es: `${siteUrl}${es}` };
    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
