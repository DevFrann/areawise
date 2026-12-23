import { describe, expect, it } from "vitest";
import { assessments, evidence, milan, sources, zones } from "@/data/milan";
import { cityRepository } from "@/services/bundled-city.repository";
import { BundledCatalogRepository } from "@/services/bundled-catalog.repository";

describe("Milan evidence and source integrity", () => {
  it("keeps stable, unique evidence and source identifiers with valid references", () => {
    expect(new Set(sources.map((source) => source.id)).size).toBe(
      sources.length,
    );
    expect(new Set(evidence.map((item) => item.id)).size).toBe(evidence.length);
    for (const item of evidence) {
      expect(item.cityId).toBe(milan.id);
      expect(item.sourceIds.length).toBeGreaterThan(0);
      for (const sourceId of item.sourceIds)
        expect(sources.some((source) => source.id === sourceId)).toBe(true);
      for (const zoneId of item.zoneIds)
        expect(zones.some((zone) => zone.id === zoneId)).toBe(true);
    }
  });

  it("keeps national advice separate from dated local context and assessments", () => {
    const national = evidence.filter(
      (item) => item.geographicPrecision === "country",
    );
    const local = evidence.filter((item) => item.zoneIds.length > 0);
    expect(national).toHaveLength(2);
    expect(national.every((item) => item.zoneIds.length === 0)).toBe(true);
    expect(new Set(local.flatMap((item) => item.zoneIds))).toEqual(
      new Set(["milan-nil-10", "milan-nil-1", "milan-nil-21", "milan-nil-2"]),
    );
    expect(
      local
        .filter((item) => item.eventDate === null)
        .every((item) => item.datePrecision === "unknown"),
    ).toBe(true);
    expect(
      evidence.find(
        (item) => item.id === "darsena-navigli-operation-2026-12-05",
      )?.zoneIds,
    ).toEqual([]);
    expect(
      evidence.find((item) => item.id === "atm-night-network-advice")?.zoneIds,
    ).toEqual([]);
    expect(new Set(evidence.map((item) => item.eventKey)).size).toBe(
      evidence.length,
    );
    expect(assessments).toEqual([]);
  });

  it("serves Milan through the repository without leaking it to unknown cities", async () => {
    expect(await cityRepository.getCity("milan")).toEqual(milan);
    expect(await cityRepository.getZones("milan")).toHaveLength(88);
    expect(await cityRepository.getEvidence("milan")).toEqual(evidence);
    expect(await cityRepository.getSources()).toEqual(sources);
    expect(await cityRepository.getAssessments("milan")).toEqual([]);
    expect(await cityRepository.getCity("unknown-city")).toBeNull();
    expect(await cityRepository.getZones("unknown-city")).toEqual([]);
    expect(await cityRepository.getEvidence("unknown-city")).toEqual([]);
    expect(await cityRepository.getAssessments("unknown-city")).toEqual([]);
  });
  it("rejects a proposed Centrale score at both bundled read boundaries", async () => {
    const originalCount = assessments.length;
    assessments.push({
      zoneId: "milan-nil-10",
      precautionLevel: "elevated",
      score: 60,
      confidenceLevel: "high",
      methodologyVersion: "manual-reviewed-v1",
      assessedAt: "2026-12-14",
      evidenceIds: ["centrale-operation-2026"],
      limitations: ["Test only; never saved"],
      justification:
        "A synthetic proposal supported solely by the Centrale police operation",
      reviewer: "test-reviewer",
    });
    try {
      expect(await cityRepository.getAssessments("milan")).toEqual([]);
      expect(
        await new BundledCatalogRepository().getAssessment("milan-nil-10"),
      ).toBeNull();
    } finally {
      assessments.splice(originalCount);
    }
  });
});
