"use client";
import { useState } from "react";
import Link from "next/link";
import { t, type Locale } from "@/i18n";
import type { Country, CatalogCity } from "@/domain/catalog";
import {
  countriesPath,
  countryPath,
  catalogCityPath,
  normalizeSearch,
} from "@/lib/catalog-paths";
import { CountryFlag } from "@/components/catalog/country-flag";
export function CitySearch({
  locale,
  countries,
  cities,
  showCityLinks = true,
}: {
  locale: Locale;
  countries: Country[];
  cities: CatalogCity[];
  showCityLinks?: boolean;
}) {
  const [query, setQuery] = useState("");
  const search = normalizeSearch(query);
  const matches = cities
    .filter((c) =>
      !search
        ? c.status === "active"
        : normalizeSearch(
            `${c.name.en} ${c.name.es} ${countries.find((country) => country.id === c.countryId)?.name[locale]}`,
          ).includes(search),
    )
    .slice(0, 5);
  return (
    <div className="city-search">
      <label htmlFor="city-search">
        {t(locale, "Where are you heading?", "¿Cuál es tu próximo destino?")}
      </label>
      <div className="search-row">
        <span aria-hidden>⌕</span>
        <input
          id="city-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(locale, "Search for a city", "Busca una ciudad")}
        />
      </div>
      <div className="search-result" aria-live="polite">
        {matches.length ? (
          matches.map((city) => {
            const country = countries.find((c) => c.id === city.countryId)!;
            const label = (
              <>
                <CountryFlag isoCode={country.isoCode} />{" "}
                <strong>
                  {city.name[locale]}, {country.name[locale]}
                </strong>
                <span>
                  {city.status === "active"
                    ? showCityLinks
                      ? t(locale, "Available now", "Disponible")
                      : t(locale, "Pilot city", "Ciudad piloto")
                    : t(locale, "Coming soon", "Próximamente")}
                </span>
              </>
            );
            return city.status === "active" ? (
              <Link
                key={city.id}
                href={
                  showCityLinks
                    ? catalogCityPath(locale, country, city)
                    : countryPath(locale, country)
                }
              >
                {label}
              </Link>
            ) : (
              <div className="search-pending" key={city.id}>
                {label}
              </div>
            );
          })
        ) : (
          <p>
            {t(
              locale,
              "No cities match this search.",
              "No hay ciudades que coincidan.",
            )}
          </p>
        )}
        <Link className="catalog-browse" href={countriesPath(locale)}>
          {t(
            locale,
            "Browse countries and cities",
            "Explorar países y ciudades",
          )}
        </Link>
      </div>
    </div>
  );
}
