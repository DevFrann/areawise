export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (s: string): s is Locale =>
  locales.includes(s as Locale);
export const t = (locale: Locale, en: string, es: string) =>
  locale === "es" ? es : en;
export const cityPath = (locale: Locale) =>
  locale === "es" ? "/es/italia/milan" : "/en/italy/milan";
export const categoryName = (locale: Locale, category: string) =>
  ({
    pickpocketing: t(locale, "Pickpocketing", "Carterismo"),
    theft: t(locale, "Theft", "Hurtos"),
    robbery: t(locale, "Robbery", "Robo con violencia"),
    scams: t(locale, "Scams", "Estafas"),
    transport: t(locale, "Public transport", "Transporte público"),
    policing: t(locale, "Police measures", "Actuaciones policiales"),
  })[category] ?? category;
export const date = (locale: Locale, value: string) =>
  new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));

export const recordTypeName = (locale: Locale, type: string) =>
  ({
    incident: t(locale, "Reported incidents", "Incidentes documentados"),
    "police-operation": t(locale, "Police operations", "Operativos policiales"),
    notice: t(locale, "Notices", "Avisos"),
    "transport-advice": t(
      locale,
      "Transport information",
      "Información de transporte",
    ),
    "travel-advice": t(
      locale,
      "General travel advice",
      "Consejos generales de viaje",
    ),
    "comparative-data": t(locale, "Comparable data", "Datos comparables"),
  })[type] ?? type;
