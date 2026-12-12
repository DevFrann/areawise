import { describe, expect, it } from "vitest";
import booleanValid from "@turf/boolean-valid";
import bbox from "@turf/bbox";
import { feature } from "@turf/helpers";
import { milan, zones } from "@/data/milan/geography";
import provenance from "@/data/milan/provenance.json";

describe("official Milan NIL geography", () => {
  it("keeps all 88 official areas with unique stable identifiers and slugs", () => {
    expect(zones).toHaveLength(88);
    expect(provenance.featureCount).toBe(zones.length);
    expect(new Set(zones.map((zone) => zone.id)).size).toBe(88);
    expect(new Set(zones.map((zone) => zone.slug)).size).toBe(88);
    for (const zone of zones) {
      expect(zone.id).toMatch(/^milan-nil-\d+$/);
      expect(zone.cityId).toBe(milan.id);
      expect(zone.zoneType).toBe("nil");
    }
  });

  it("contains valid geographic polygons around Milan in longitude/latitude order", () => {
    for (const zone of zones) {
      const polygon = feature(zone.geometry);
      expect(booleanValid(polygon), zone.name).toBe(true);
      const [west, south, east, north] = bbox(polygon);
      expect(west).toBeGreaterThan(8.9);
      expect(east).toBeLessThan(9.5);
      expect(south).toBeGreaterThan(45.2);
      expect(north).toBeLessThan(45.8);
    }
  });

  it("retains municipal attribution, the source checksum and import date", () => {
    expect(provenance.publisher).toBe("Comune di Milano");
    expect(new URL(provenance.url).hostname).toBe("dati.comune.milano.it");
    expect(provenance.originalSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(provenance.accessedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(provenance.license).toContain("CC BY");
  });
});
