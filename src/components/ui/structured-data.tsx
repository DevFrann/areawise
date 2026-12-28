import { siteUrl } from "@/lib/seo";
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "AreaWise",
          url: siteUrl,
          inLanguage: ["en", "es"],
          description:
            "Tourist safety context with official geography, documented sources and local area analysis.",
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
