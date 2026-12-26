import { mkdir, copyFile } from "node:fs/promises";
const target = new URL("../public/workers/", import.meta.url);
await mkdir(target, { recursive: true });
for (const name of ["maplibre-gl-worker.mjs", "maplibre-gl-shared.mjs"])
  await copyFile(
    new URL(`../node_modules/maplibre-gl/dist/${name}`, import.meta.url),
    new URL(name, target),
  );
await copyFile(
  new URL("../node_modules/maplibre-gl/LICENSE.txt", import.meta.url),
  new URL("LICENSE.txt", target),
);
console.log("Prepared same-origin MapLibre module worker.");
