import { describe, it, expect } from "vitest";
import { levelForScore } from "@/config/safety-levels.config";
import { SafetyScoringService } from "@/services/safety-scoring.service";
import {
  SafetyAssessmentSchema,
  type SafetyAssessment,
  type SafetyEvidence,
} from "@/domain/schemas";
import { evidence, sources, zones } from "@/data/milan";
describe("scoring abstention and thresholds", () => {
  it.each([
    [0, "low"],
    [24, "low"],
    [25, "moderate"],
    [49, "moderate"],
    [50, "elevated"],
    [74, "elevated"],
    [75, "very-high"],
    [100, "very-high"],
    [null, "unknown"],
    [NaN, "unknown"],
    [-1, "unknown"],
    [101, "unknown"],
  ] as const)("maps %s to %s", (score, level) =>
    expect(levelForScore(score)).toBe(level),
  );
  it("does not manufacture assessments from contextual evidence", () => {
    const s = new SafetyScoringService();
    expect(zones.length).toBe(88);
    expect(s.evaluate(null, evidence, sources)).toBeNull();
  });
  it("requires justification and forbids a score for unknown risk", () => {
    expect(
      SafetyAssessmentSchema.safeParse({
        zoneId: "milan-nil-1",
        precautionLevel: "unknown",
        score: 20,
        confidenceLevel: "insufficient",
        methodologyVersion: "v1",
        assessedAt: "2026-12-09",
        evidenceIds: [],
        limitations: [],
        justification: "",
        reviewer: "",
      }).success,
    ).toBe(false);
  });
  it("rejects national evidence as support for a local manual score", () => {
    const s = new SafetyScoringService();
    expect(
      s.evaluate(
        {
          zoneId: "milan-nil-1",
          precautionLevel: "low",
          score: 10,
          confidenceLevel: "high",
          methodologyVersion: "v1",
          assessedAt: "2026-12-09",
          evidenceIds: ["italy-pickpocketing"],
          limitations: [],
          justification:
            "A fabricated test assessment with sufficient text length",
          reviewer: "test",
        },
        evidence,
        sources,
      ),
    ).toBeNull();
  });
});

describe("context cannot justify a neighborhood classification", () => {
  const service = new SafetyScoringService();
  const operation = evidence.find((e) => e.id === "centrale-operation-2026")!;
  const candidate: SafetyAssessment = {
    zoneId: "milan-nil-10",
    precautionLevel: "elevated",
    score: 60,
    confidenceLevel: "high",
    methodologyVersion: service.methodologyVersion,
    assessedAt: "2026-12-14",
    evidenceIds: [operation.id],
    limitations: ["Synthetic test candidate; not a published assessment"],
    justification:
      "Synthetic reviewed candidate used to test insufficient evidence",
    reviewer: "test-reviewer",
  };

  it.each([
    ["low", 10],
    ["moderate", 35],
    ["elevated", 60],
    ["very-high", 90],
    ["elevated", null],
  ] as const)(
    "rejects %s / %s backed only by the Centrale operation",
    (level, score) => {
      expect(SafetyAssessmentSchema.safeParse(candidate).success).toBe(true);
      expect(
        service.evaluate(
          { ...candidate, precautionLevel: level, score },
          [operation],
          sources,
        ),
      ).toBeNull();
    },
  );

  it("does not count duplicate references or multiple contextual records as corroboration", () => {
    for (const ids of [
      [operation.id, operation.id],
      [operation.id, "centrale-stations-2025"],
    ])
      expect(
        service.evaluate({ ...candidate, evidenceIds: ids }, evidence, sources),
      ).toBeNull();
  });

  // These synthetic fixtures test the manual validation path, not real safety data.
  const direct: SafetyEvidence[] = ["a", "b"].map((suffix) => ({
    ...operation,
    id: `test-direct-${suffix}`,
    sourceIds: [`test-source-${suffix}`],
    category: "theft",
    touristRelevance: "direct",
    recordType: "comparative-data",
    geographicPrecision: "zone",
  }));
  const independentSources = direct.map((e, index) => ({
    ...sources[0],
    id: e.sourceIds[0],
    publisher: `Test institution ${index}`,
    url: `https://institution-${index}.example.test/evidence`,
    sourceType: "official-statistics" as const,
  }));
  const directCandidate = {
    ...candidate,
    evidenceIds: direct.map((e) => e.id),
  };

  it("rejects one direct record even when contextual records or unrelated evidence are available", () => {
    for (const ids of [[direct[0].id], [direct[0].id, operation.id]])
      expect(
        service.evaluate(
          { ...candidate, evidenceIds: ids },
          [...direct, operation],
          [...independentSources, ...sources],
        ),
      ).toBeNull();
  });

  it("does not treat two URLs from the same publisher as independent support", () => {
    expect(
      service.evaluate(
        directCandidate,
        direct,
        independentSources.map((s) => ({
          ...s,
          publisher: "Same institution",
        })),
      ),
    ).toBeNull();
  });

  it("retains manual review validation when independent direct support passes the exclusions", () => {
    expect(
      service.evaluate(directCandidate, direct, independentSources),
    ).toEqual(directCandidate);
    expect(
      service.evaluate(
        { ...directCandidate, score: 10 },
        direct,
        independentSources,
      ),
    ).toBeNull();
    expect(
      service.evaluate(
        directCandidate,
        [{ ...direct[0], verificationStatus: "pending" }, direct[1]],
        independentSources,
      ),
    ).toBeNull();
  });

  it("allows explicit unknown risk with a null score while retaining its contextual reference", () => {
    const unknown: SafetyAssessment = {
      ...candidate,
      precautionLevel: "unknown",
      score: null,
      confidenceLevel: "insufficient",
    };
    expect(service.evaluate(unknown, [operation], sources)).toEqual(unknown);
  });
  it("rejects several independently published incidents without comparable neighborhood data", () => {
    expect(
      service.evaluate(
        directCandidate,
        direct.map((e) => ({ ...e, recordType: "incident" })),
        independentSources,
      ),
    ).toBeNull();
  });
});
