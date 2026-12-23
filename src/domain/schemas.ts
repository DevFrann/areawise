import { z } from "zod";

export const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  es: z.string().min(1),
});
const PositionSchema = z.tuple([
  z.number().min(-180).max(180),
  z.number().min(-90).max(90),
]);
const RingSchema = z
  .array(PositionSchema)
  .min(4)
  .refine(
    (r) => r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1],
    "Polygon rings must be closed",
  );
export const GeometrySchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("Polygon"),
    coordinates: z.array(RingSchema).min(1),
  }),
  z.object({
    type: z.literal("MultiPolygon"),
    coordinates: z.array(z.array(RingSchema).min(1)).min(1),
  }),
]);
export const CitySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  country: z.string(),
  center: PositionSchema,
  bounds: z.tuple([z.number(), z.number(), z.number(), z.number()]),
  description: LocalizedTextSchema,
});
export const GeographicZoneSchema = z.object({
  id: z.string(),
  cityId: z.string(),
  name: z.string(),
  slug: z.string(),
  geometry: GeometrySchema,
  zoneType: z.enum(["nil", "neighborhood", "district"]),
  parentZoneId: z.string().nullable().optional(),
  sourceId: z.string().nullable().optional(),
});
export const EvidenceSourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.url(),
  publisher: z.string(),
  publishedAt: z.iso.date().nullable(),
  accessedAt: z.iso.date(),
  sourceType: z.enum([
    "official-advice",
    "official-release",
    "official-statistics",
    "geography",
    "press",
  ]),
  license: z.string(),
  reliability: z.enum(["primary", "secondary"]),
  geography: z.string(),
});
export const RiskCategorySchema = z.enum([
  "pickpocketing",
  "theft",
  "robbery",
  "scams",
  "transport",
  "policing",
]);
export const SafetyEvidenceSchema = z.object({
  id: z.string(),
  cityId: z.string(),
  zoneIds: z.array(z.string()),
  category: RiskCategorySchema,
  description: LocalizedTextSchema,
  eventDate: z.iso.date().nullable(),
  sourceIds: z.array(z.string()).min(1),
  geographicPrecision: z.enum([
    "country",
    "metropolitan",
    "city",
    "zone",
    "place",
  ]),
  verificationStatus: z.enum(["verified", "pending", "rejected"]),
  locationName: z.string(),
  recommendations: z.array(LocalizedTextSchema),
  limitations: LocalizedTextSchema,
  severity: z.enum(["unspecified", "minor", "serious"]),
  touristRelevance: z.enum(["direct", "contextual"]),
  recordType: z
    .enum([
      "incident",
      "police-operation",
      "notice",
      "transport-advice",
      "travel-advice",
      "comparative-data",
    ])
    .optional(),
  publishedAt: z.iso.date().nullable().optional(),
  reviewedAt: z.iso.date().optional(),
  eventKey: z.string().min(1).optional(),
  datePrecision: z
    .enum(["day", "relative-day", "unknown", "ongoing"])
    .optional(),
  validFrom: z.iso.date().nullable().optional(),
  validUntil: z.iso.date().nullable().optional(),
  locationReferenceId: z.string().optional(),
  assignmentNotes: LocalizedTextSchema.optional(),
});
export const PrecautionLevelSchema = z.enum([
  "low",
  "moderate",
  "elevated",
  "very-high",
  "unknown",
]);
export const SafetyAssessmentSchema = z
  .object({
    zoneId: z.string(),
    precautionLevel: PrecautionLevelSchema,
    score: z.number().min(0).max(100).nullable(),
    confidenceLevel: z.enum(["insufficient", "low", "medium", "high"]),
    methodologyVersion: z.string(),
    assessedAt: z.iso.date(),
    evidenceIds: z.array(z.string()),
    limitations: z.array(z.string()),
    justification: z.string(),
    reviewer: z.string(),
  })
  .superRefine((a, ctx) => {
    if (
      a.precautionLevel !== "unknown" &&
      (!a.evidenceIds.length ||
        a.confidenceLevel === "insufficient" ||
        a.justification.length < 30 ||
        !a.reviewer)
    )
      ctx.addIssue({
        code: "custom",
        message:
          "A classification requires evidence, confidence, a reviewer and a substantive justification",
      });
    if (a.precautionLevel === "unknown" && a.score !== null)
      ctx.addIssue({
        code: "custom",
        message: "Unknown risk cannot have a score",
      });
  });
export type City = z.infer<typeof CitySchema>;
export type GeographicZone = z.infer<typeof GeographicZoneSchema>;
export type EvidenceSource = z.infer<typeof EvidenceSourceSchema>;
export type SafetyEvidence = z.infer<typeof SafetyEvidenceSchema>;
export type SafetyAssessment = z.infer<typeof SafetyAssessmentSchema>;
export type PrecautionLevel = z.infer<typeof PrecautionLevelSchema>;
export type RiskCategory = z.infer<typeof RiskCategorySchema>;
export type AreaGeometry = z.infer<typeof GeometrySchema>;
