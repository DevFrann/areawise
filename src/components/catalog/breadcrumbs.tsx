import Link from "next/link";
import { siteUrl } from "@/lib/seo";
import { t, type Locale } from "@/i18n";
export interface Crumb {
  label: string;
  href: string;
}
export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: Crumb[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${siteUrl}${item.href}`,
    })),
  };
  return (
    <>
      <nav
        className="breadcrumbs"
        aria-label={t(locale, "Breadcrumbs", "Ruta de navegación")}
      >
        <ol>
          {items.map((item, index) => (
            <li key={item.href}>
              {index === items.length - 1 ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
