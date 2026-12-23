import type { Country, CatalogCity } from "@/domain/catalog";
import type { Locale } from "@/i18n";
export const countriesPath = (locale: Locale) =>
  locale === "es" ? "/es/paises" : "/en/countries";
export const countryPath = (locale: Locale, country: Country) =>
  `/${locale}/${country.slug[locale]}`;
export const catalogCityPath = (
  locale: Locale,
  country: Country,
  city: CatalogCity,
) => `${countryPath(locale, country)}/${city.slug[locale]}`;
export const flagForIso = (iso: string) =>
  String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0)));
export const normalizeSearch = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
