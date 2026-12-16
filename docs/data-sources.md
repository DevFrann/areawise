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

Los relatos puntuales revisados no ofrecen series comparables suficientes para clasificar la seguridad de un barrio. No se usan referencias de prensa sin revisión, recuentos de noticias como tasas, ni inferencias basadas en características de las personas.

## Cartografía base

OpenStreetMap requiere [atribución](https://www.openstreetmap.org/copyright) y cumplimiento de la [política del servidor de teselas](https://operations.osmfoundation.org/policies/tiles/). La aplicación no debe descargar mapas masivamente ni ocultar la atribución. Para tráfico relevante deberá contratarse un proveedor o alojar teselas propias.

## Mantenimiento

Cada fuente debe registrar URL, editor, fecha publicada o `null`, fecha de acceso, licencia, alcance y fiabilidad. Cada evidencia debe registrar fecha del hecho si se conoce, precisión geográfica, categorías, verificación y limitaciones. Una revisión de vigencia será necesaria antes de la publicación del MVP: la fecha de consulta no equivale a la de un incidente.

## Módulo de datos publicado · 14 de diciembre de 2026

`src/data/milan/index.ts` reúne las geometrías oficiales, 5 fuentes registradas y 4 evidencias validadas con Zod. Dos describen actuaciones institucionales fechadas en Centrale (`milan-nil-10`); las otras dos son consejos nacionales sin asociación a NIL. ISTAT figura como fuente de investigación, sin indicadores importados. La lista de evaluaciones permanece vacía.

El repositorio asíncrono `src/services/bundled-city.repository.ts` permite consultar estos datos sin depender de React, Next.js ni una base de datos. Las pruebas comprueban referencias, separación del contexto nacional y aislamiento de ciudades desconocidas. La integración con el explorador y la persistencia se publicarán después.

## Registros revisados el 14 de diciembre · entrega del 16

El módulo incorpora seis registros a los cuatro anteriores: **11 fuentes, 10 registros, 88 NIL oficiales y cero evaluaciones**. Se conservan las fechas originales de publicación y de consulta; publicar este código el 16 no significa que las fuentes se hayan revisado de nuevo ese día. El registro institucional de octubre de 2025 permanece como contexto histórico anterior a los últimos doce meses.

| Registro incorporado | Fecha del hecho / publicación | Asignación y fuente |
| --- | --- | --- |
| Operativo en Centrale | 09/12/2026 / 10/12/2026 | NIL 10, limitado a Piazza Duca d’Aosta. [Prefettura](https://prefettura.interno.gov.it/it/prefetture/milano/comunicazioni/azione-interforze-ad-alto-impatto-area-stazione-centrale-milano). |
| Sustracción en Piazza Diaz | Día sin confirmar / 04/09/2026 | NIL 1, Duomo. [Corriere Milano](https://milano.corriere.it/notizie/cronaca/26_settembre_04/milano-passante-rapinata-dell-orologio-da-70-mila-euro-e-dell-anello-a-porta-venezia-l-aggressore-fugge-in-monopattino-0fecfa50-a970-4709-88ff-0d5c12343xlk_amp.shtml). El otro episodio del artículo no se asigna automáticamente. |
| Hecho en via Hayez | 23/09/2026, deducido del miércoles anterior / 26/09/2026 | NIL 21, Buenos Aires–Porta Venezia–Porta Monforte. [Corriere Milano](https://milano.corriere.it/notizie/cronaca/26_settembre_26/scippato-in-porta-venezia-il-vice-di-confcommercio-a-milano-la-situazione-e-degenerata-ma-non-cambio-vita-a5ef296d-760b-4499-86ed-7f3d29b46xlk_amp.shtml). |
| Hecho en via Fiori Chiari | 13/06/2026, deducido del sábado anterior / 16/06/2026 | NIL 2, Brera. [Il Giorno](https://www.ilgiorno.it/milano/cronaca/ladri-orologio-un-milione-euro-kbas77te). La persecución posterior no genera otros registros. |
| Controles Darsena/Navigli | 05/12/2026, deducido de la noche anterior / 06/12/2026 | Contexto de ciudad, sin perímetro que permita asignar un NIL. [Rai TGR / ANSA](https://www.rainews.it/tgr/lombardia/articoli/2026/12/a-milano-controlli-tra-la-darsena-e-i-navigli-164-persone-identificate-31615983-14af-494c-b5c2-b8ed131f6e7c.html). |
| Información de transporte nocturno | Servicio general / publicación sin fecha visible | Sin NIL asignado. [ATM](https://www.atm.it/IT/ALTRISERVIZI/TRASPORTO/Pagine/rete_notturna.aspx). Horarios e incidencias deben volver a consultarse antes del viaje. |

Se almacenan resúmenes originales, URLs, fechas conocidas, tipo, precisión y limitaciones. Las fechas relativas se señalan como deducidas; las desconocidas permanecen en null. No se guardan artículos completos ni datos personales de víctimas. La lectura de una crónica no acredita una resolución judicial ni una estimación de riesgo.

Las claves estables identifican hechos, no URLs. Los incidentes, operativos, avisos y consejos se distinguen mediante el tipo de registro. Las geometrías de lugares públicos de OpenStreetMap (atribución ODbL) están en location-references.json. La validación Turf exige una única intersección con el NIL declarado. Un tramo de calle indica un ámbito aproximado, nunca el punto exacto del incidente. Los otros 84 NIL no tienen registros locales revisados.

Prefettura se comprobó mediante HTTP directo con respuesta 200 cuando falló el lector web. Questura devolvió acceso denegado y Comune/Fare Impresa devolvió 403: sus titulares no se incorporaron como evidencias verificadas. No se confirmó un aviso vigente suficientemente delimitado para añadirlo. La información de ATM es servicio de transporte, no una alerta de seguridad.

Esta entrega publica los datos y su validación, sin modificar los límites oficiales ni incorporar el explorador, el catálogo europeo, la demo o una base de datos. No hay scraping recurrente ni nuevas evaluaciones.
