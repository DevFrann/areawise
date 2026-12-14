import { describe, expect, it } from "vitest";
import { assessments, evidence, milan, sources, zones } from "@/data/milan";
import { cityRepository } from "@/services/bundled-city.repository";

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
    expect(local).toHaveLength(2);
    expect(local.every((item) => item.zoneIds.includes("milan-nil-10"))).toBe(
      true,
    );
    expect(local.every((item) => item.eventDate !== null)).toBe(true);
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
});
