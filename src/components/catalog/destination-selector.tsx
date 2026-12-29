"use client";
import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { CountryFlag } from "./country-flag";
import type { Country, CatalogCity } from "@/domain/catalog";
import { t, type Locale } from "@/i18n";
import {
  flagForIso,
  countryPath,
  catalogCityPath,
  normalizeSearch,
} from "@/lib/catalog-paths";

export function DestinationSelector({
  locale,
  countries,
  cities,
  initialCountryId,
  compact = false,
  showCityLinks = true,
}: {
  locale: Locale;
  countries: Country[];
  cities: CatalogCity[];
  initialCountryId?: string;
  compact?: boolean;
  showCityLinks?: boolean;
}) {
  const countrySelectId = useId();
  const [countryId, setCountryId] = useState(initialCountryId ?? ""),
    [countryQuery, setCountryQuery] = useState(""),
    [cityQuery, setCityQuery] = useState("");
  const visibleCountries = useMemo(
    () =>
      countries
        .filter((c) =>
          normalizeSearch(c.name[locale]).includes(
            normalizeSearch(countryQuery),
          ),
        )
        .sort((a, b) => a.name[locale].localeCompare(b.name[locale], locale)),
    [countries, countryQuery, locale],
  );
  const country = countries.find((c) => c.id === countryId);
  const visibleCities = cities
    .filter(
      (c) =>
        (!countryId || c.countryId === countryId) &&
        visibleCountries.some((country) => country.id === c.countryId) &&
        normalizeSearch(c.name[locale]).includes(normalizeSearch(cityQuery)),
    )
    .sort(
      (a, b) =>
        b.priority - a.priority ||
        a.name[locale].localeCompare(b.name[locale], locale),
    );
  return (
    <section
      className={`destination-selector${compact ? " compact" : ""}`}
      aria-label={t(
        locale,
        "Country and city selector",
        "Selector de país y ciudad",
      )}
    >
      <div className="destination-fields">
        <label>
          {t(locale, "Search countries", "Buscar países")}
          <input
            type="search"
            value={countryQuery}
            onChange={(e) => {
              const next = e.target.value;
              setCountryQuery(next);
              if (
                country &&
                !normalizeSearch(country.name[locale]).includes(
                  normalizeSearch(next),
                )
              ) {
                setCountryId("");
                setCityQuery("");
              }
            }}
            placeholder={t(locale, "Country name", "Nombre del país")}
          />
        </label>
        <div>
          <label htmlFor={countrySelectId}>
            {t(locale, "Country", "País")}
          </label>
          <select
            id={countrySelectId}
            value={countryId}
            onChange={(e) => {
              setCountryId(e.target.value);
              setCityQuery("");
            }}
          >
            <option value="">
              {t(locale, "All countries", "Todos los países")}
            </option>
            {visibleCountries.map((c) => (
              <option key={c.id} value={c.id}>
                {flagForIso(c.isoCode)} {c.name[locale]} · {c.activeCityCount}/
                {c.cityCount} {t(locale, "active", "activas")}
              </option>
            ))}
          </select>
        </div>
        <label>
          {t(locale, "Search cities", "Buscar ciudades")}
          <input
            type="search"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder={t(locale, "City name", "Nombre de la ciudad")}
          />
        </label>
      </div>
      {!visibleCountries.length && (
        <p role="status">
          {t(
            locale,
            "No countries match your search.",
            "No hay países que coincidan.",
          )}
        </p>
      )}
      {country && (
        <Link
          className="country-context-link"
          href={countryPath(locale, country)}
        >
          <CountryFlag isoCode={country.isoCode} />{" "}
          {t(locale, "Explore", "Explorar")} {country.name[locale]}
        </Link>
      )}
      <div className="destination-city-list" aria-live="polite">
        {visibleCities.map((city) => {
          const c = countries.find((c) => c.id === city.countryId)!;
          return (
            <article
              key={city.id}
              className={`destination-city ${city.status}`}
            >
              <div>
                <CountryFlag isoCode={c.isoCode} />
                <div>
                  <strong>{city.name[locale]}</strong>
                  <small>{c.name[locale]}</small>
                </div>
              </div>
              {city.status === "active" && showCityLinks ? (
                <Link
                  className="button primary"
                  href={catalogCityPath(locale, c, city)}
                >
                  {t(locale, "Explore", "Explorar")} {city.name[locale]}
                </Link>
              ) : (
                <span className="pending-badge">
                  {city.status === "active"
                    ? t(locale, "Pilot city", "Ciudad piloto")
                    : t(locale, "Coming soon", "Próximamente")}
                </span>
              )}
            </article>
          );
        })}
      </div>
      {!visibleCities.length && (
        <p className="notice" role="status">
          {t(
            locale,
            "No cities match this country and search.",
            "No hay ciudades que coincidan con el país y la búsqueda.",
          )}
        </p>
      )}
      {showCityLinks && (
        <p className="muted small">
          {t(
            locale,
            "Only active cities can be explored. Pending destinations have no safety classification.",
            "Solo se pueden explorar las ciudades activas. Los destinos pendientes no tienen clasificación de seguridad.",
          )}
        </p>
      )}
    </section>
  );
}
