import { describe, expect, it } from "vitest";
import { GeometrySchema, SafetyAssessmentSchema } from "@/domain/schemas";
import { levelForScore } from "@/config/safety-levels.config";

describe("public safety contracts", () => {
  it("rejects geographic rings that cannot enclose a valid selection", () => {
    expect(
      GeometrySchema.safeParse({
        type: "Polygon",
        coordinates: [
          [
            [9.1, 45.4],
            [9.2, 45.4],
            [9.2, 45.5],
            [9.1, 45.5],
          ],
        ],
      }).success,
    ).toBe(false);
    expect(
      GeometrySchema.safeParse({
        type: "Polygon",
        coordinates: [
          [
            [190, 45.4],
            [9.2, 45.4],
            [9.2, 45.5],
            [190, 45.4],
          ],
        ],
      }).success,
    ).toBe(false);
  });
  it("does not allow a numeric score without evidence or an unknown risk score", () => {
    const assessment = {
      zoneId: "example-zone",
      precautionLevel: "unknown",
      score: 30,
      confidenceLevel: "insufficient",
      methodologyVersion: "manual-v1",
      assessedAt: "2026-12-10",
      evidenceIds: [],
      limitations: [],
      justification: "",
      reviewer: "",
    };
    expect(SafetyAssessmentSchema.safeParse(assessment).success).toBe(false);
    expect(
      SafetyAssessmentSchema.safeParse({
        ...assessment,
        precautionLevel: "moderate",
        confidenceLevel: "high",
        justification:
          "A sufficiently detailed explanation without actual evidence",
        reviewer: "reviewer",
      }).success,
    ).toBe(false);
    expect(
      SafetyAssessmentSchema.safeParse({ ...assessment, score: null }).success,
    ).toBe(true);
  });
  it("keeps missing and out-of-range values separate from the four risk levels", () => {
    expect([0, 25, 50, 75].map(levelForScore)).toEqual([
      "low",
      "moderate",
      "elevated",
      "very-high",
    ]);
    for (const score of [null, NaN, -1, 101])
      expect(levelForScore(score)).toBe("unknown");
  });
});
