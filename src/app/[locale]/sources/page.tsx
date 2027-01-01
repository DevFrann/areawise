import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/ui/header";
import { date, isLocale, t } from "@/i18n";
import { metadata } from "@/lib/seo";
import { evidence, sources, zones } from "@/data/milan";

type Props = { params: Promise<{ locale: string }> };
const paths = { en: "/en/sources", es: "/es/sources" };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return metadata(
    locale,
    t(locale, "Sources and coverage", "Fuentes y cobertura"),
    t(
      locale,
      "Original sources and neighborhood coverage for Milan.",
      "Fuentes originales y cobertura por barrio de Milán.",
    ),
    paths,
  );
}

export default async function SourcesPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const reviewed = evidence.filter(
    (record) => record.verificationStatus === "verified",
  );
  const covered = new Set(reviewed.flatMap((record) => record.zoneIds)).size;
  const other = locale === "es" ? "en" : "es";
  return (
    <>
      <Header locale={locale} languageHref={paths[other]} />
      <main id="main" tabIndex={-1} className="prose-page">
        <p className="eyebrow">{t(locale, "Milan", "Milán")}</p>
        <h1>{t(locale, "Sources and coverage", "Fuentes y cobertura")}</h1>
        <p className="lead">
          {t(
            locale,
            `The collection contains ${reviewed.length} reviewed records. Local records cover ${covered} of Milan’s ${zones.length} official neighborhoods (NIL).`,
            `La colección contiene ${reviewed.length} registros revisados. Los registros locales cubren ${covered} de los ${zones.length} barrios oficiales (NIL) de Milán.`,
          )}
        </p>
        <p>
          {t(
            locale,
            "Citywide transport information and national travel advice are listed at their original geographic scale. A gap in local coverage leaves the neighborhood’s risk unknown.",
            "La información de transporte de la ciudad y los consejos de viaje para Italia conservan su alcance geográfico original. Cuando faltan datos locales, el riesgo del barrio sigue siendo desconocido.",
          )}
        </p>
        <Link href={`/${locale}/methodology`}>
          {t(locale, "How neighborhoods are assessed", "Cómo se evalúan los barrios")}
        </Link>
        {sources.map((source) => (
          <article className="source-card" key={source.id}>
            <p className="eyebrow">{source.publisher}</p>
            <h2>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            </h2>
            <p>{source.geography}</p>
            <p>
              {t(locale, "Published", "Publicado")}
              {" · "}
              {source.publishedAt ? (
                <time dateTime={source.publishedAt}>
                  {date(locale, source.publishedAt)}
                </time>
              ) : (
                t(locale, "Date unconfirmed", "Fecha sin confirmar")
              )}
              <br />
              {t(locale, "Accessed", "Consultado")}
              {" · "}
              <time dateTime={source.accessedAt}>
                {date(locale, source.accessedAt)}
              </time>
            </p>
            <small>{source.license}</small>
          </article>
        ))}
      </main>
      <Footer locale={locale} />
    </>
  );
}
