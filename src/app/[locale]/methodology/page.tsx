import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/ui/header";
import { safetyLevels } from "@/config/safety-levels.config";
import { isLocale, t } from "@/i18n";
import { metadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };
const paths = { en: "/en/methodology", es: "/es/methodology" };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return metadata(
    locale,
    t(locale, "Safety methodology", "Metodología de seguridad"),
    t(
      locale,
      "How AreaWise reviews local evidence before assigning a score.",
      "Cómo revisa AreaWise la evidencia local antes de asignar una puntuación.",
    ),
    paths,
  );
}

export default async function MethodologyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const other = locale === "es" ? "en" : "es";
  return (
    <>
      <Header locale={locale} languageHref={paths[other]} />
      <main id="main" tabIndex={-1} className="prose-page">
        <h1>{t(locale, "Safety methodology", "Metodología de seguridad")}</h1>
        <p className="lead">
          {t(
            locale,
            "A neighborhood stays gray when comparable local data are missing. You can still read dated records and check the original sources.",
            "Un barrio permanece en gris cuando faltan datos locales comparables. Los registros fechados y sus fuentes siguen disponibles para consulta.",
          )}
        </p>
        <h2>
          {t(locale, "What the colors mean", "Qué significan los colores")}
        </h2>
        <p>
          {t(
            locale,
            "The four score ranges are provisional. Confidence describes how well the evidence supports an assessment. Each neighborhood is assessed separately.",
            "Los cuatro intervalos de puntuación son provisionales. La confianza indica cuánto respaldo tiene una evaluación. Cada barrio se evalúa por separado.",
          )}
        </p>
        <div className="method-levels">
          {Object.entries(safetyLevels).map(([id, level]) => (
            <div key={id}>
              <span
                className="level-symbol"
                aria-hidden="true"
                style={{ backgroundColor: level.color }}
              >
                {level.symbol}
              </span>
              <strong>{level.label[locale]}</strong>
              <span>
                {level.min === null
                  ? t(locale, "Unscored", "Sin puntuación")
                  : `${level.min}–${level.max}`}
              </span>
            </div>
          ))}
        </div>
        <h2>
          {t(
            locale,
            "When a neighborhood can be assessed",
            "Cuándo se puede evaluar un barrio",
          )}
        </h2>
        <p>
          {t(
            locale,
            "A manual assessment needs at least two distinct, verified records with comparable data for the neighborhood itself and direct relevance to travelers. They must cite primary official statistics from at least two different publishers. The reviewer documents the justification, date and limitations.",
            "Una evaluación manual requiere al menos dos registros distintos y verificados con datos comparables del propio barrio y relevancia directa para viajeros. Deben citar estadísticas oficiales primarias de al menos dos organismos editores distintos. Quien revisa la evaluación documenta la justificación, la fecha y las limitaciones.",
          )}
        </p>
        <h2>{t(locale, "The Centrale example", "El ejemplo de Centrale")}</h2>
        <p>
          {t(
            locale,
            "The Prefettura records when and where a police operation took place at the station. Several articles about that operation still describe a single event. Its date and source provide context. Centrale remains gray and unscored.",
            "La Prefettura documenta cuándo y dónde tuvo lugar un operativo en la estación. Varias crónicas del operativo siguen describiendo un único hecho. Su fecha y su fuente aportan contexto. Centrale permanece en gris y sin puntuación.",
          )}
        </p>
        <Link href={`/${locale}/sources`}>
          {t(
            locale,
            "See the source register",
            "Consultar el registro de fuentes",
          )}
        </Link>
      </main>
      <Footer locale={locale} />
    </>
  );
}
