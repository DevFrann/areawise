import Link from "next/link";
import { notFound } from "next/navigation";
import { catalogData } from "@/components/catalog/catalog-pages";
import { CitySearch } from "@/components/city/city-search";
import { isLocale, t } from "@/i18n";
import { metadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return metadata(
    locale,
    t(
      locale,
      "Explore your destination with confidence",
      "Conoce tu destino con confianza",
    ),
    t(
      locale,
      "Travel safety information with maps, evidence and context. Starting in Milan.",
      "Información de seguridad para viajeros, con mapas, fuentes y contexto. Empezamos en Milán.",
    ),
    { en: "/en", es: "/es" },
  );
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const destinations = await catalogData();
  const other = locale === "en" ? "es" : "en";

  return (
    <main id="main" className="foundation" tabIndex={-1}>
      <span className="brand">
        AreaWise<span>.</span>
      </span>
      <nav aria-label={t(locale, "Language", "Idioma")}>
        <Link href={`/${other}`} hrefLang={other} lang={other}>
          {other === "en" ? "English" : "Español"}
        </Link>
      </nav>
      <h1>
        {t(locale, "Explore your destination", "Conoce tu destino")}
        <br />
        {t(locale, "with confidence.", "con confianza.")}
      </h1>
      <p>
        {t(
          locale,
          "Useful safety information about the areas where you plan to stay.",
          "Información de seguridad sobre las zonas donde piensas alojarte.",
        )}
      </p>
      <div className="foundation-note">
        <strong>
          {t(locale, "Our journey starts in Milan.", "Empezamos en Milán.")}
        </strong>
        <p>
          {t(
            locale,
            "We are building a city explorer with official boundaries and documented sources.",
            "Estamos preparando un explorador de ciudades con límites oficiales y fuentes documentadas.",
          )}
        </p>
        <Link href={`/${locale}/methodology`}>
          {t(locale, "How neighborhoods are assessed", "Cómo se evalúan los barrios")}
        </Link>
      </div>
      <CitySearch locale={locale} {...destinations} showCityLinks={false} />
      <a href="https://github.com/DevFrann/areawise">
        {t(
          locale,
          "Follow the development on GitHub",
          "Sigue el desarrollo en GitHub",
        )}
      </a>
    </main>
  );
}
