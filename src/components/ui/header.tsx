import Link from "next/link";
import { t, type Locale } from "@/i18n";
import { countriesPath } from "@/lib/catalog-paths";
export function Header({
  locale,
  languageHref,
}: {
  locale: Locale;
  languageHref?: string;
}) {
  const other = locale === "en" ? "es" : "en";
  return (
    <header className="site-header">
      <Link className="brand" href={`/${locale}`}>
        <span className="brand-mark" aria-hidden="true">
          ◈
        </span>
        AreaWise
      </Link>
      <nav aria-label={t(locale, "Main navigation", "Navegación principal")}>
        <Link href={countriesPath(locale)}>
          {t(locale, "Destinations", "Destinos")}
        </Link>
        <Link
          className="language"
          href={languageHref ?? `/${other}`}
          hrefLang={other}
          aria-label={t(locale, "Cambiar a español", "Switch to English")}
        >
          {other.toUpperCase()}
        </Link>
      </nav>
    </header>
  );
}
export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer">
      <Link className="brand" href={`/${locale}`}>
        <span className="brand-mark" aria-hidden="true">
          ◈
        </span>
        AreaWise
      </Link>
      <p>
        {t(
          locale,
          "Context for your travels. Evidence you can inspect.",
          "Contexto para tu viaje. Fuentes que puedes consultar.",
        )}
      </p>
      <nav>
        <Link href={`/${locale}/sources`}>
          {t(locale, "Sources", "Fuentes")}
        </Link>
        <a href="https://github.com/DevFrann/areawise">GitHub</a>
      </nav>
    </footer>
  );
}
