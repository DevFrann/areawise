import { repositories } from "@/server/repositories";
import Link from "next/link";
import { Header, Footer } from "@/components/ui/header";
import { DestinationSelector } from "./destination-selector";
import { Breadcrumbs } from "./breadcrumbs";
import type { Country } from "@/domain/catalog";
import { t, type Locale } from "@/i18n";
import { countriesPath, countryPath } from "@/lib/catalog-paths";
import { CountryFlag } from "./country-flag";
export async function catalogData() {
  const { catalog } = repositories();
  const countries = (await catalog.listCountries({ page: 1, pageSize: 100 }))
    .items;
  const cities = (
    await Promise.all(
      countries.map((c) =>
        catalog.listCities(c.id, { page: 1, pageSize: 100 }),
      ),
    )
  ).flatMap((p) => p.items);
  return { countries, cities };
}
export async function CountriesPage({ locale }: { locale: Locale }) {
  const data = await catalogData();
  const other = locale === "en" ? "es" : "en";
  return (
    <>
      <Header locale={locale} languageHref={countriesPath(other)} />
      <main id="main" className="catalog-page" tabIndex={-1}>
        <Breadcrumbs
          locale={locale}
          items={[
            { label: t(locale, "Home", "Inicio"), href: `/${locale}` },
            {
              label: t(locale, "Countries", "Países"),
              href: countriesPath(locale),
            },
          ]}
        />
        <p className="eyebrow">
          {t(locale, "ONE DESTINATION AT A TIME", "UN DESTINO CADA VEZ")}
        </p>
        <h1>
          {t(
            locale,
            "Where will you go next?",
            "¿Cuál será tu próximo destino?",
          )}
        </h1>
        <p className="lead">
          {data.countries.length} {t(locale, "countries", "países")} ·{" "}
          {data.cities.length}{" "}
          {t(locale, "cities in the catalog", "ciudades en el catálogo")} ·{" "}
          {data.cities.filter((c) => c.status === "active").length}{" "}
          {t(locale, "active pilot", "piloto activo")}
        </p>
        <DestinationSelector locale={locale} {...data} showCityLinks={false} />
        <div className="country-grid">
          {data.countries
            .sort((a, b) =>
              a.name[locale].localeCompare(b.name[locale], locale),
            )
            .map((c) => (
              <Link href={countryPath(locale, c)} key={c.id}>
                <CountryFlag isoCode={c.isoCode} />
                <strong>{c.name[locale]}</strong>
                <small>
                  {c.cityCount}{" "}
                  {t(
                    locale,
                    c.cityCount === 1 ? "city" : "cities",
                    c.cityCount === 1 ? "ciudad" : "ciudades",
                  )}{" "}
                  · {c.activeCityCount}{" "}
                  {t(
                    locale,
                    "active",
                    c.activeCityCount === 1 ? "activa" : "activas",
                  )}
                </small>
              </Link>
            ))}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
export async function CountryPage({
  locale,
  country,
}: {
  locale: Locale;
  country: Country;
}) {
  const other = locale === "en" ? "es" : "en";
  const cities = (
    await repositories().catalog.listCities(country.id, {
      page: 1,
      pageSize: 100,
    })
  ).items;
  return (
    <>
      <Header locale={locale} languageHref={countryPath(other, country)} />
      <main id="main" className="catalog-page" tabIndex={-1}>
        <Breadcrumbs
          locale={locale}
          items={[
            { label: t(locale, "Home", "Inicio"), href: `/${locale}` },
            {
              label: t(locale, "Countries", "Países"),
              href: countriesPath(locale),
            },
            { label: country.name[locale], href: countryPath(locale, country) },
          ]}
        />
        <p className="eyebrow">
          <CountryFlag isoCode={country.isoCode} />{" "}
          {t(locale, "DESTINATION CATALOG", "CATÁLOGO DE DESTINOS")}
        </p>
        <h1>{country.name[locale]}</h1>
        <p className="lead">
          {country.activeCityCount}{" "}
          {t(locale, "active cities", "ciudades activas")} ·{" "}
          {country.cityCount - country.activeCityCount}{" "}
          {t(
            locale,
            "awaiting verified coverage",
            "pendientes de cobertura verificada",
          )}
        </p>
        <DestinationSelector
          locale={locale}
          countries={[country]}
          cities={cities}
          initialCountryId={country.id}
          showCityLinks={false}
        />
      </main>
      <Footer locale={locale} />
    </>
  );
}
