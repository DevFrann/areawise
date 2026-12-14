import {
  milan,
  zones,
  evidence,
  sources,
  assessments,
} from "../src/data/milan/index";
import { SafetyScoringService } from "../src/services/safety-scoring.service";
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
for (const e of evidence) {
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
