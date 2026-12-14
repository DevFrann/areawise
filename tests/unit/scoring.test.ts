import { describe, it, expect } from "vitest";
import { levelForScore } from "@/config/safety-levels.config";
import { SafetyScoringService } from "@/services/safety-scoring.service";
import { SafetyAssessmentSchema } from "@/domain/schemas";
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
