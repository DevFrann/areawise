import {
  SafetyAssessmentSchema,
  type SafetyAssessment,
  type SafetyEvidence,
  type EvidenceSource,
} from "@/domain/schemas";
import { levelForScore } from "@/config/safety-levels.config";

/** Deliberately abstains: no validated automatic model exists in v1. */
export class SafetyScoringService {
  readonly methodologyVersion = "manual-reviewed-v1";
  readonly futureFactors = [
    "severity",
    "comparable-frequency",
    "evidence-age",
    "source-quality",
    "independent-corroboration",
    "tourist-relevance",
  ] as const;
  evaluate(
    candidate: SafetyAssessment | null,
    evidence: SafetyEvidence[],
    sources: EvidenceSource[],
  ): SafetyAssessment | null {
    const parsed = SafetyAssessmentSchema.safeParse(candidate);
    if (!parsed.success) return null;
    const a = parsed.data;
    const referenced = a.evidenceIds.map((id) =>
      evidence.find((e) => e.id === id),
    );
    if (
      referenced.some(
        (e) =>
          !e ||
          e.verificationStatus !== "verified" ||
          !e.zoneIds.includes(a.zoneId) ||
          !["zone", "place"].includes(e.geographicPrecision) ||
          e.sourceIds.some((id) => !sources.some((s) => s.id === id)),
      )
    )
      return null;
    if (a.score !== null && levelForScore(a.score) !== a.precautionLevel)
      return null;
    return a;
  }
}
