import area from "@turf/area";
import bbox from "@turf/bbox";
import booleanValid from "@turf/boolean-valid";
import kinks from "@turf/kinks";
import intersect from "@turf/intersect";
import { feature, featureCollection } from "@turf/helpers";
import { GeometrySchema, type AreaGeometry } from "@/domain/schemas";
import type {
  AreaAnalysis,
  AreaAnalysisService,
  CityDataRepository,
} from "@/domain/contracts";
import { SafetyScoringService } from "./safety-scoring.service";

export const SELECTION_LIMITS = {
  maxAreaKm2: 25,
  maxVertices: 256,
  maxBytes: 24000,
  minAreaKm2: 0.0001,
};
export class AnalysisError extends Error {
  constructor(
    public code:
      | "INVALID_GEOMETRY"
      | "TOO_COMPLEX"
      | "TOO_LARGE"
      | "TOO_SMALL"
      | "UNKNOWN_CITY",
  ) {
    super(code);
  }
}
export function validateSelection(input: unknown): AreaGeometry {
  try {
    if (JSON.stringify(input).length > SELECTION_LIMITS.maxBytes)
      throw new AnalysisError("TOO_COMPLEX");
  } catch (e) {
    if (e instanceof AnalysisError) throw e;
    throw new AnalysisError("INVALID_GEOMETRY");
  }
  const parsed = GeometrySchema.safeParse(input);
  if (!parsed.success) throw new AnalysisError("INVALID_GEOMETRY");
  const g = parsed.data;
  const rings = g.type === "Polygon" ? g.coordinates : g.coordinates.flat();
  if (
    rings.reduce((sum, r) => sum + r.length, 0) > SELECTION_LIMITS.maxVertices
  )
    throw new AnalysisError("TOO_COMPLEX");
  if (!booleanValid(feature(g)) || kinks(feature(g)).features.length)
    throw new AnalysisError("INVALID_GEOMETRY");
  const size = area(g) / 1e6;
  if (size > SELECTION_LIMITS.maxAreaKm2) throw new AnalysisError("TOO_LARGE");
  if (size < SELECTION_LIMITS.minAreaKm2) throw new AnalysisError("TOO_SMALL");
  return g;
}
export class LocalAreaAnalysisService implements AreaAnalysisService {
  constructor(private repository: CityDataRepository) {}
  async analyze(input: AreaGeometry, cityId: string): Promise<AreaAnalysis> {
    const geometry = validateSelection(input);
    if (!(await this.repository.getCity(cityId)))
      throw new AnalysisError("UNKNOWN_CITY");
    const [zones, evidence, candidates, sources] = await Promise.all([
      this.repository.getZones(cityId),
      this.repository.getEvidence(cityId),
      this.repository.getAssessments(cityId),
      this.repository.getSources(),
    ]);
    const selection = feature(geometry),
      bounds = bbox(selection),
      scoring = new SafetyScoringService();
    let coveredArea = 0;
    const results = zones
      .filter((zone) => {
        const b = bbox(zone.geometry);
        return (
          b[0] <= bounds[2] &&
          b[2] >= bounds[0] &&
          b[1] <= bounds[3] &&
          b[3] >= bounds[1]
        );
      })
      .flatMap((zone) => {
        const overlap = intersect(
          featureCollection([selection, feature(zone.geometry)]),
        );
        if (!overlap) return [];
        const overlapArea = area(overlap);
        if (overlapArea <= 0) return [];
        coveredArea += overlapArea;
        const local = evidence.filter(
          (e) =>
            e.verificationStatus === "verified" && e.zoneIds.includes(zone.id),
        );
        return [
          {
            zone,
            evidence: local,
            assessment: scoring.evaluate(
              candidates.find((a) => a.zoneId === zone.id) ?? null,
              evidence,
              sources,
            ),
            categories: [...new Set(local.map((e) => e.category))],
          },
        ];
      });
    const selectedArea = area(selection);
    const coverage = !results.length
      ? "none"
      : coveredArea / selectedArea < 0.995
        ? "partial"
        : "covered";
    return {
      cityId,
      areaKm2: selectedArea / 1e6,
      zones: results,
      contextualEvidence: evidence.filter(
        (e) => e.verificationStatus === "verified" && e.zoneIds.length === 0,
      ),
      coverage,
      assessedZoneCount: results.filter(
        (r) => r.assessment && r.assessment.precautionLevel !== "unknown",
      ).length,
      updatedAt: "2026-12-09",
      limitations: [
        "no-comparable-neighborhood-rates",
        "general-advice-not-zone-evidence",
        ...(coverage !== "covered" ? ["outside-geographic-coverage"] : []),
        ...(results.some((r) => !r.assessment) ? ["missing-assessments"] : []),
      ],
    };
  }
}
