import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EvidenceCard, EvidenceList } from "@/components/safety/evidence-card";
import { evidence, sources } from "@/data/milan";
import { date } from "@/i18n";

describe("verified travel records", () => {
  it("shows Centrale's event date, publication date, source and limitations", () => {
    const item = evidence.find(
      (record) => record.id === "centrale-operation-2026",
    )!;
    const source = sources.find((record) => record.id === item.sourceIds[0])!;
    const html = renderToStaticMarkup(
      createElement(EvidenceCard, {
        locale: "es",
        item,
        sourceCatalog: sources,
      }),
    );

    expect(html).toContain(
      `<time dateTime="2026-09-08">${date("es", "2026-09-08")}</time>`,
    );
    expect(html).toContain('dateTime="2026-09-09"');
    expect(html).toContain("fecha deducida");
    expect(html).toContain(`href="${source.url}"`);
    expect(html).toContain(item.limitations.es);
  });

  it("groups incidents, operations, notices and transport in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      const html = renderToStaticMarkup(
        createElement(EvidenceList, {
          locale,
          items: evidence,
          sourceCatalog: sources,
        }),
      );
      const headings =
        locale === "en"
          ? [
              "Reported incidents",
              "Police operations",
              "Notices",
              "Transport information",
            ]
          : [
              "Incidentes documentados",
              "Operativos policiales",
              "Avisos",
              "Información de transporte",
            ];

      for (const heading of headings)
        expect(html).toContain(`<h3>${heading}</h3>`);
      expect(html).toContain(
        locale === "en" ? "Validity unconfirmed" : "Vigencia no confirmada",
      );
    }
  });
});
