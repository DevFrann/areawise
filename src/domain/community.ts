/** Phase 2 contracts only. No account, storage, submission or moderation endpoints. */
export interface User {
  id: string;
  verifiedEmailAt: string;
  status: "active" | "suspended";
}
export interface IncidentReport {
  id: string;
  userId: string;
  cityId: string;
  approximateZoneIds: string[];
  category: import("./schemas").RiskCategory;
  occurredAt: string;
  status: "pending" | "approved" | "rejected";
  origin: "community-testimony";
}
export interface ReportEvidence {
  reportId: string;
  reference: string;
  visibility: "moderators-only";
}
export interface ReportValidation {
  reportId: string;
  reviewerId: string;
  reason: string;
  duplicateOf: string | null;
  independenceReviewed: boolean;
}
export interface UserReputation {
  userId: string;
  reviewedContributions: number;
  methodVersion: string | null;
}
export interface ModerationAction {
  reportId: string;
  actorId: string;
  action: "approve" | "reject" | "flag-abuse" | "suspend";
  reason: string;
  createdAt: string;
}
