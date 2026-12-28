import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StructuredData } from "@/components/ui/structured-data";
import { isLocale, locales, t } from "@/i18n";
import { siteUrl } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "AreaWise",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">
          {t(locale, "Skip to content", "Saltar al contenido")}
        </a>
        {children}
        <StructuredData />
      </body>
    </html>
  );
}
