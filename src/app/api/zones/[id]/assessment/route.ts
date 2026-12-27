import { api, repositories, missing } from "@/server/api";
import { SafetyScoringService } from "@/services/safety-scoring.service";
export const runtime = "nodejs";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return api(async () => {
    const { id } = await params;
    const { catalog, city } = repositories();
    const zone = await catalog.getZone(id);
    if (!zone) return missing();
    const [assessment, evidence, sources] = await Promise.all([
      catalog.getAssessment(id),
      city.getEvidence(zone.cityId),
      city.getSources(),
    ]);
    const valid = new SafetyScoringService().evaluate(
      assessment,
      evidence,
      sources,
    );
    return {
      zoneId: id,
      assessment: valid,
      dataStatus: valid ? "reviewed" : "insufficient",
    };
  });
}
