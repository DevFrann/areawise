import type { CityDataRepository } from "@/domain/contracts";
import { milan, zones, sources, evidence, assessments } from "@/data/milan";
import { SafetyScoringService } from "./safety-scoring.service";
export const cityRepository: CityDataRepository = {
  async getCity(id) {
    return id === milan.id ? milan : null;
  },
  async getZones(id) {
    return zones.filter((z) => z.cityId === id);
  },
  async getEvidence(id) {
    return evidence.filter((e) => e.cityId === id);
  },
  async getSources() {
    return sources;
  },
  async getAssessments(id) {
    return assessments
      .filter((a) => zones.some((z) => z.id === a.zoneId && z.cityId === id))
      .flatMap((a) => {
        const valid = new SafetyScoringService().evaluate(a, evidence, sources);
        return valid ? [valid] : [];
      });
  },
};
