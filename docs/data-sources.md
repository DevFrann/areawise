# Registro inicial de fuentes

Verificadas el **9 de diciembre de 2026**. Las URLs se comprobaron mediante navegación web y, cuando fue necesario, mediante descarga HTTP directa. Las descripciones siguientes son resúmenes propios; no se incorporan artículos completos.

| Fuente | Fecha publicada | Cobertura | Uso y condiciones |
|---|---|---|---|
| [Comune di Milano — DS964, NIL vigenti PGT 2030](https://dati.comune.milano.it/dataset/e8e765fc-d882-40b8-95d8-16ff3d39eb7c) | No indicada; metadatos modificados el 12/02/2021; portal actualizado el 08/05/2026 | 88 NIL oficiales del municipio | Geometrías GeoJSON EPSG:4326. Licencia del dataset: CC BY; el portal indica CC BY 4.0 por defecto. Conservar atribución, URL y procedencia. No son datos de delincuencia. |
| [FCDO — Italy: safety and security](https://www.gov.uk/foreign-travel-advice/italy/safety-and-security) | Página viva; fecha de publicación de esta sección no confirmada | Italia | Consejo institucional general sobre carterismo, hurtos y transporte. Open Government Licence según el pie de GOV.UK, con sus excepciones. No permite comparar barrios de Milán. |
| [Prefettura di Milano — Alto Impatto, Stazione Centrale](https://prefettura.interno.gov.it/it/prefetture/milano/comunicazioni/nuovo-servizio-straordinario-ad-alto-impatto-stazione-centrale) | 09/09/2026; actualizado 16/09/2026 | Estación Centrale, Piazza Duca d'Aosta y alrededores | Operativo de vigilancia documentado, referido a la noche anterior. No constituye una tasa de riesgo ni se extrapola al NIL completo. Licencia específica no confirmada; enlazar y usar resumen propio. |
| [Prefettura — Patto Stazioni Sicure](https://prefettura.interno.gov.it/it/prefetture/milano/comunicazioni/cabina-regia-patto-stazioni-sicure-0) | 31/10/2025 | Centrale, Garibaldi, Cadorna, Rogoredo y Certosa | Contexto sobre actuaciones de seguridad en estaciones. Sin denominadores comparables. Licencia específica no confirmada; metadatos, enlace y resumen propio. |
| [Questura di Milano — dos arrestos por carterismo en Turati](https://questure.poliziadistato.it/it/Milano/articolo/11945db97f2e3c5e8427183118) | 30/10/2019; episodio referido al día anterior | Parada de metro Turati | Ejemplo histórico, demasiado antiguo para evaluar el riesgo actual. Sin incorporación al scoring. Licencia específica pendiente; no copiar el texto. |
| [ISTAT — Bes delle città metropolitane, 2024](https://www.istat.it/wp-content/uploads/2024/11/BesT_CM_2024_VSP.pdf) | Noviembre de 2024; día no confirmado | Ciudad metropolitana; indicadores de 2022 | Contexto estadístico. No confundir ciudad metropolitana con municipio ni barrios. No se importan cifras para puntuar NIL. Revisar licencia de la publicación antes de reutilizar tablas. |
| [Comune — delitos denunciados 2004–2023](https://dati.comune.milano.it/en/dataset/ds564-reati-denunciati-all-autorita-giudiziaria-dalla-forze-di-polizia-2004-avanti) | Pendiente de confirmar en el recurso original | Agregación municipal | Catálogo localizado; descarga, periodicidad y licencia del recurso pendientes. No se utiliza para evaluar barrios. |

## Cobertura y límites

La cobertura geográfica prevista incluye los 88 NIL del dataset oficial. Eso no significa que exista cobertura de seguridad para los 88. No se han verificado tasas comparables por NIL ni un modelo calibrado de riesgo para turistas. Por tanto, inicialmente los barrios deben mostrarse sin clasificación y sin puntuación.

Las actuaciones policiales se asociarán al NIL que contiene el lugar mencionado únicamente como contexto localizado. No se convertirán sus calles ni sus operativos en una clasificación de seguridad para todo el polígono. Las recomendaciones nacionales se mostrarán aparte.

No se han verificado todavía fuentes locales suficientes sobre estafas o robos con violencia para incorporar afirmaciones por barrio. No se usan referencias de prensa sin revisión, recuentos de noticias como tasas, ni inferencias basadas en características de las personas.

## Cartografía base

OpenStreetMap requiere [atribución](https://www.openstreetmap.org/copyright) y cumplimiento de la [política del servidor de teselas](https://operations.osmfoundation.org/policies/tiles/). La aplicación no debe descargar mapas masivamente ni ocultar la atribución. Para tráfico relevante deberá contratarse un proveedor o alojar teselas propias.

## Mantenimiento

Cada fuente debe registrar URL, editor, fecha publicada o `null`, fecha de acceso, licencia, alcance y fiabilidad. Cada evidencia debe registrar fecha del hecho si se conoce, precisión geográfica, categorías, verificación y limitaciones. Una revisión de vigencia será necesaria antes de la publicación del MVP: la fecha de consulta no equivale a la de un incidente.

## Módulo de datos publicado · 14 de diciembre de 2026

`src/data/milan/index.ts` reúne las geometrías oficiales, 5 fuentes registradas y 4 evidencias validadas con Zod. Dos describen actuaciones institucionales fechadas en Centrale (`milan-nil-10`); las otras dos son consejos nacionales sin asociación a NIL. ISTAT figura como fuente de investigación, sin indicadores importados. La lista de evaluaciones permanece vacía.

El repositorio asíncrono `src/services/bundled-city.repository.ts` permite consultar estos datos sin depender de React, Next.js ni una base de datos. Las pruebas comprueban referencias, separación del contexto nacional y aislamiento de ciudades desconocidas. La integración con el explorador y la persistencia se publicarán después.
