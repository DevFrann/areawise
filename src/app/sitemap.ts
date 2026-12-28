import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${siteUrl}/en`, es: `${siteUrl}/es` };
  return locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
  }));
}
