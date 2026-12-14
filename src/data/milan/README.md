# Geografía oficial de Milán

88 NIL administrativos del Comune di Milano, dataset **DS964 — NIL vigenti, PGT 2030**. [Consultar el origen y su licencia](https://dati.comune.milano.it/dataset/e8e765fc-d882-40b8-95d8-16ff3d39eb7c).

- `zones.geojson.json`: límites oficiales EPSG:4326, ids estables `milan-nil-{ID_NIL}` y slugs normalizados. Se conservan las coordenadas originales sin simplificar polígonos.
- `geography.ts`: ciudad y zonas validadas con los contratos Zod publicados.
- `provenance.json`: recurso municipal, fecha de consulta original, licencia, número de elementos y SHA-256 del archivo original.

La atribución del dataset es **Comune di Milano, CC BY**; el portal indica CC BY 4.0 como licencia predeterminada. Estos límites describen geografía administrativa: no son datos de delincuencia ni clasificaciones de seguridad. Las zonas turísticas sin límites verificables quedan pendientes.

## Reproducir la importación

Desde la raíz del repositorio, con Node.js 24:

```bash
node scripts/import-milan.mjs
npx vitest run tests/unit/milan-geography.test.ts
```

El script reutiliza `nil-original.geojson` si ya existe; si no, descarga el recurso municipal registrado. El original se conserva fuera de Git. La fecha de consulta corresponde a la descarga verificada del 9 de diciembre de 2026: al realizar una nueva descarga, revisar y actualizar esa fecha y la procedencia antes de aceptar cambios.

La capa publicada incluye también `index.ts`, con 5 fuentes, 2 evidencias locales fechadas sobre Centrale y 2 consejos nacionales sin asignación a NIL. No hay evaluaciones ni scores validados. El repositorio asíncrono permite consultar ciudad, geometrías, fuentes y evidencias. La integración con el mapa y la persistencia se publicará en unidades posteriores.
