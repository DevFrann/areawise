import type {
  AreaGeometry,
  City,
  GeographicZone,
  SafetyEvidence,
  EvidenceSource,
  SafetyAssessment,
  RiskCategory,
} from "./schemas";

/** Async port: replace the bundled adapter with a .NET API/PostGIS adapter. */
export interface CityDataRepository {
  getCity(cityId: string): Promise<City | null>;
  getZones(cityId: string): Promise<GeographicZone[]>;
  getEvidence(cityId: string): Promise<SafetyEvidence[]>;
  getSources(): Promise<EvidenceSource[]>;
  getAssessments(cityId: string): Promise<SafetyAssessment[]>;
}
export interface ZoneAnalysis {
  zone: GeographicZone;
  evidence: SafetyEvidence[];
  assessment: SafetyAssessment | null;
  categories: RiskCategory[];
}
export interface AreaAnalysis {
  cityId: string;
  areaKm2: number;
  zones: ZoneAnalysis[];
  contextualEvidence: SafetyEvidence[];
  coverage: "none" | "partial" | "covered";
  assessedZoneCount: number;
  updatedAt: string;
  limitations: string[];
}
export interface AreaAnalysisService {
  analyze(geometry: AreaGeometry, cityId: string): Promise<AreaAnalysis>;
}

/** Future ingestion produces drafts; it never publishes assessments. */
export interface EvidenceIngestionAdapter {
  readonly sourceId: string;
  fetchMetadata(
    signal?: AbortSignal,
  ): Promise<
    Array<{
      url: string;
      title: string;
      publishedAt: string | null;
      summary: string;
      reuseTerms: string;
      status: "pending-review";
    }>
  >;
}
