import { cache, Suspense } from "react";
import { notFound } from "next/navigation";
import { CatalogLoading } from "@/components/catalog/catalog-loading";
import { CountriesPage, CountryPage } from "@/components/catalog/catalog-pages";
import { isLocale, t } from "@/i18n";
import { countriesPath, countryPath } from "@/lib/catalog-paths";
import { metadata } from "@/lib/seo";
import { repositories } from "@/server/repositories";

type Props = { params: Promise<{ locale: string; country: string }> };

const resolvePage = cache(async (locale: string, slug: string) => {
  if (!isLocale(locale)) notFound();
  if (`/${locale}/${slug}` === countriesPath(locale)) {
    return { locale, country: null };
  }
  const country = await repositories().catalog.getCountryBySlug(slug, locale);
  if (!country) notFound();
  return { locale, country };
});

export async function generateMetadata({ params }: Props) {
  const { locale: language, country: slug } = await params;
  const { locale, country } = await resolvePage(language, slug);
  const description = t(
    locale,
    "Browse destinations and check their geographic and evidence coverage.",
    "Consulta los destinos y su cobertura geográfica y de evidencias.",
  );
  if (!country) {
    return metadata(
      locale,
      t(locale, "European destinations", "Destinos europeos"),
      description,
      {
        en: countriesPath("en"),
        es: countriesPath("es"),
      },
    );
  }
  return {
    ...metadata(locale, country.name[locale], description, {
      en: countryPath("en", country),
      es: countryPath("es", country),
    }),
    robots: { index: country.activeCityCount > 0, follow: true },
  };
}

export default async function CatalogPage({ params }: Props) {
  const { locale: language, country: slug } = await params;
  const { locale, country } = await resolvePage(language, slug);
  return (
    <Suspense fallback={<CatalogLoading />}>
      {country ? (
        <CountryPage locale={locale} country={country} />
      ) : (
        <CountriesPage locale={locale} />
      )}
    </Suspense>
  );
}
