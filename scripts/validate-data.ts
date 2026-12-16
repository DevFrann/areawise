import {
  milan,
  zones,
  evidence,
  sources,
  assessments,
} from "../src/data/milan/index";
import { SafetyScoringService } from "../src/services/safety-scoring.service";
import locationReferences from "../src/data/milan/location-references.json";
import booleanIntersects from "@turf/boolean-intersects";
import { feature } from "@turf/helpers";
import type { Geometry } from "geojson";
const assert = (condition: unknown, message: string) => {
  if (!condition) throw new Error(message);
};
assert(zones.length === 88, "Expected 88 official NIL");
assert(
  new Set(zones.map((z) => z.id)).size === zones.length,
  "Duplicate zone IDs",
);
assert(
  new Set(zones.map((z) => z.slug)).size === zones.length,
  "Duplicate slugs",
);
for (const z of zones) assert(z.cityId === milan.id, "Invalid city reference");
assert(
  new Set(sources.map((s) => s.id)).size === sources.length,
  "Duplicate source IDs",
);
assert(
  new Set(evidence.map((e) => e.id)).size === evidence.length,
  "Duplicate evidence IDs",
);
assert(
  evidence.every((e) => e.eventKey),
  "Missing event deduplication key",
);
assert(
  new Set(evidence.map((e) => e.eventKey)).size === evidence.length,
  "Duplicate event keys; deduplicate events, not URLs",
);
for (const e of evidence) {
  assert(e.cityId === milan.id, "Invalid evidence city reference");
  assert(e.recordType && e.reviewedAt, "Missing record type or review date");
  if (e.eventDate && e.publishedAt)
    assert(e.eventDate <= e.publishedAt, "Event occurs after its publication");
  if (e.publishedAt && e.reviewedAt)
    assert(e.publishedAt <= e.reviewedAt, "Unreviewable future publication");
  assert(
    e.eventDate !== null ||
      ["unknown", "ongoing"].includes(e.datePrecision ?? ""),
    "Unknown date requires explicit precision",
  );
  if (e.locationReferenceId) {
    const location = locationReferences.find(
      (p) => p.id === e.locationReferenceId,
    );
    assert(location, "Missing public-place geographic reference");
    if (location) {
      const matches = zones
        .filter((z) =>
          booleanIntersects(
            feature(location.geometry as Geometry),
            feature(z.geometry),
          ),
        )
        .map((z) => z.id);
      assert(
        matches.length === 1 &&
          e.zoneIds.length === 1 &&
          e.zoneIds[0] === matches[0],
        "Location does not map unambiguously to its official NIL",
      );
    }
  }
  if (e.publishedAt)
    assert(
      e.sourceIds.some((id) =>
        sources.some((s) => s.id === id && s.publishedAt === e.publishedAt),
      ),
      "Publication date disagrees with source",
    );
  assert(
    e.zoneIds.every((id) => zones.some((z) => z.id === id)),
    "Invalid evidence zone reference",
  );
  assert(
    e.sourceIds.every((id) => sources.some((s) => s.id === id)),
    "Invalid source reference",
  );
  assert(
    e.geographicPrecision !== "country" || !e.zoneIds.length,
    "National advice linked to local zones",
  );
}
const service = new SafetyScoringService();
for (const a of assessments)
  assert(service.evaluate(a, evidence, sources), "Invalid assessment");
console.log(
  `Validated ${zones.length} zones, ${sources.length} sources, ${evidence.length} evidence items, ${assessments.length} assessments.`,
);
