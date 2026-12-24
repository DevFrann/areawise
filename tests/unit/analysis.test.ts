import { describe, it, expect } from "vitest";
import circle from "@turf/circle";
import {
  validateSelection,
  LocalAreaAnalysisService,
  AnalysisError,
} from "@/services/area-analysis.service";
import { cityRepository } from "@/services/bundled-city.repository";
import { zones } from "@/data/milan";
import type { AreaGeometry } from "@/domain/schemas";
const service = new LocalAreaAnalysisService(cityRepository);
const selection = (point: [number, number], radius = 0.1) =>
  circle(point, radius, { steps: 32, units: "kilometers" })
    .geometry as AreaGeometry;
describe("selection validation", () => {
  it("rejects malformed, open and self-crossing geometry", () => {
    for (const g of [
      { type: "Point", coordinates: [9.19, 45.46] },
      {
        type: "Polygon",
        coordinates: [
          [
            [9, 45],
            [9.1, 45],
            [9.1, 45.1],
            [9, 45.1],
          ],
        ],
      },
      {
        type: "Polygon",
        coordinates: [
          [
            [9, 45],
            [9.01, 45.01],
            [9, 45.01],
            [9.01, 45],
            [9, 45],
          ],
        ],
      },
    ])
      expect(() => validateSelection(g)).toThrow(AnalysisError);
  });
  it("rejects oversized, degenerate, excessive and nonfinite coordinates", () => {
    expect(() => validateSelection(selection([9.19, 45.46], 4))).toThrow(
      "TOO_LARGE",
    );
    expect(() => validateSelection(selection([9.19, 45.46], 0.001))).toThrow(
      "TOO_SMALL",
    );
    expect(() =>
      validateSelection(circle([9.19, 45.46], 0.1, { steps: 300 }).geometry),
    ).toThrow("TOO_COMPLEX");
    expect(() =>
      validateSelection({
        type: "Polygon",
        coordinates: [
          [
            [NaN, 45],
            [9, 45],
            [9, 46],
            [NaN, 45],
          ],
        ],
      }),
    ).toThrow();
  });
  it("accepts valid Polygon and MultiPolygon", () => {
    const p = selection([9.19, 45.46]);
    expect(validateSelection(p)).toEqual(p);
    if (p.type === "Polygon")
      expect(
        validateSelection({
          type: "MultiPolygon",
          coordinates: [p.coordinates],
        }).type,
      ).toBe("MultiPolygon");
  });
});
describe("real Milan analysis", () => {
  it("finds Duomo with no invented assessment", async () => {
    const r = await service.analyze(selection([9.1919, 45.4641]), "milan");
    expect(r.zones.map((r) => r.zone.slug)).toContain("duomo");
    expect(r.zones.every((z) => z.assessment === null)).toBe(true);
    expect(r.assessedZoneCount).toBe(0);
    expect(r.coverage).toBe("covered");
  });
  it("breaks down an area crossing multiple zones", async () => {
    const r = await service.analyze(selection([9.19, 45.47], 0.8), "milan");
    expect(r.zones.length).toBeGreaterThan(1);
    expect(r).not.toHaveProperty("averageScore");
    expect(r.contextualEvidence.every((e) => e.zoneIds.length === 0)).toBe(
      true,
    );
  });
  it("returns localized Centrale context without moving national evidence into zones", async () => {
    const r = await service.analyze(selection([9.204, 45.487]), "milan");
    const z = r.zones.find((z) => z.zone.id === "milan-nil-10");
    expect(z?.evidence.map((e) => e.id)).toEqual(
      expect.arrayContaining([
        "centrale-operation-2026",
        "centrale-operation-2026-12-09",
      ]),
    );
    expect(z?.assessment).toBeNull();
    expect(z?.evidence.every((e) => e.geographicPrecision === "place")).toBe(
      true,
    );
  });
  it("reports no geographic coverage outside Milan", async () => {
    const r = await service.analyze(selection([9.4, 45.6]), "milan");
    expect(r.coverage).toBe("none");
    expect(r.zones).toHaveLength(0);
    expect(r.limitations).toContain("outside-geographic-coverage");
  });
  it("detects partial coverage on a real municipal boundary", async () => {
    const vertices = zones.flatMap((z) =>
      z.geometry.type === "Polygon"
        ? z.geometry.coordinates.flat()
        : z.geometry.coordinates.flat(2),
    );
    const p = vertices.reduce((a, b) => (a[0] < b[0] ? a : b));
    const r = await service.analyze(selection(p), "milan");
    expect(r.coverage).toBe("partial");
  });
  it("rejects unknown cities", async () => {
    await expect(
      service.analyze(selection([9.19, 45.46]), "rome"),
    ).rejects.toThrow("UNKNOWN_CITY");
  });
});

it("reports no coverage when a selection only touches a neighborhood edge", async () => {
  const rectangle = (west: number, east: number): AreaGeometry => ({
    type: "Polygon",
    coordinates: [
      [
        [west, 45.46],
        [east, 45.46],
        [east, 45.461],
        [west, 45.461],
        [west, 45.46],
      ],
    ],
  });
  const adjacent = new LocalAreaAnalysisService({
    ...cityRepository,
    async getZones() {
      return [{ ...zones[0], geometry: rectangle(9.19, 9.191) }];
    },
  });

  const result = await adjacent.analyze(rectangle(9.191, 9.192), "milan");
  expect(result.coverage).toBe("none");
  expect(result.zones).toEqual([]);
});
