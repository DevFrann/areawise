import type { Metadata } from "next";
import { cityPath, type Locale } from "@/i18n";
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");
export function metadata(
  locale: Locale,
  title: string,
  description: string,
  paths: { en: string; es: string },
): Metadata {
  return {
    title: `${title} | AreaWise`,
    description,
    alternates: {
      canonical: paths[locale],
      languages: { en: paths.en, es: paths.es, "x-default": paths.en },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: paths[locale],
      siteName: "AreaWise",
      locale: locale === "es" ? "es_ES" : "en_GB",
      alternateLocale: locale === "es" ? "en_GB" : "es_ES",
    },
  };
}
export const cityPaths = { en: cityPath("en"), es: cityPath("es") };
