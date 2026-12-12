import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const url =
  "https://dati.comune.milano.it/dataset/e8e765fc-d882-40b8-95d8-16ff3d39eb7c/resource/9c4e0776-56fc-4f3d-8a90-f4992a3be426/download/ds964_nil_wm.geojson";
let raw;
try {
  raw = await readFile(
    new URL("../src/data/milan/nil-original.geojson", import.meta.url),
    "utf8",
  );
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(`Municipal download failed: ${response.status}`);
  raw = await response.text();
}
const original = JSON.parse(raw);
const slug = (name) =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const features = original.features
  .map((f) => ({
    type: "Feature",
    id: `milan-nil-${f.properties.ID_NIL}`,
    geometry: f.geometry,
    properties: {
      id: `milan-nil-${f.properties.ID_NIL}`,
      cityId: "milan",
      name: f.properties.NIL.toLowerCase().replace(/(^|[ -])\p{L}/gu, (s) =>
        s.toUpperCase(),
      ),
      slug: slug(f.properties.NIL),
      zoneType: "nil",
    },
  }))
  .sort((a, b) => a.properties.name.localeCompare(b.properties.name));
await writeFile(
  new URL("../src/data/milan/zones.geojson.json", import.meta.url),
  JSON.stringify({ type: "FeatureCollection", features }),
);
await writeFile(
  new URL("../src/data/milan/provenance.json", import.meta.url),
  JSON.stringify(
    {
      publisher: "Comune di Milano",
      dataset: "DS964 — NIL vigenti, PGT 2030",
      url,
      accessedAt: "2026-12-09",
      license: "CC BY (dataset); CC BY 4.0 site default",
      originalSha256: createHash("sha256").update(raw).digest("hex"),
      featureCount: features.length,
      transformation:
        "Metadata normalized; original EPSG:4326 coordinates preserved. No boundary simplification.",
    },
    null,
    2,
  ),
);
console.log(
  `Imported ${features.length} official NIL polygons without simplifying coordinates.`,
);
