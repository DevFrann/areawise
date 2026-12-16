# Metodología de seguridad · versión inicial

AreaWise distingue evidencia, riesgo y confianza. Una fuente fiable puede describir un solo hecho; eso no demuestra la frecuencia de ese hecho ni el riesgo de un barrio.

## Clasificación prevista

| Intervalo provisional | Nivel | Identificador accesible |
|---|---|---|
| 0–24 | Bajo | 1 + texto |
| 25–49 | Moderado | 2 + texto |
| 50–74 | Elevado | 3 + texto |
| 75–100 | Muy elevado | 4 + texto |
| Sin estimación válida | Información insuficiente | ? + texto |

0 significa menor riesgo estimado y 100 mayor riesgo. Los umbrales necesitan calibración; no son tasas ni probabilidades. Los colores y umbrales se centralizarán en `safety-levels.config.ts`.

## Requisitos para evaluar

Una evaluación manual necesita evidencias verificadas y geográficamente pertinentes, una justificación sustantiva, responsable de revisión, fecha, versión de metodología y limitaciones. Los datos nacionales o metropolitanos no bastan para clasificar un NIL. Un operativo policial o una noticia aislada tampoco bastan.

El algoritmo futuro deberá considerar categoría, gravedad, frecuencia comparable, antigüedad, calidad, corroboración independiente y relevancia turística. No se introduce una fórmula provisional que produzca cifras sin validación.

### Exclusiones del validador manual

Los operativos policiales y las evidencias marcadas como contexto se conservan para consulta, con su fecha, fuente y limitaciones, pero no cuentan como respaldo para clasificar un barrio. El servicio rechaza cualquier nivel distinto de desconocido si las referencias citadas no incluyen al menos dos evidencias directas distintas, ajenas a la categoría de operativos, con fuentes de al menos dos editores diferentes. Duplicar identificadores, añadir contexto o enlazar dos páginas del mismo editor no satisface estas guardas.

Son condiciones de exclusión, no una regla que declare suficientes dos hechos o dos editores. No sustituyen la revisión editorial, la comparabilidad de los datos ni la calibración pendiente. El servicio sigue sin generar puntuaciones automáticamente.

Caso de regresión: si el operativo de Centrale es la única evidencia, una evaluación manual propuesta se descarta, el barrio permanece gris, con «Información insuficiente» y sin puntuación, y el operativo sigue visible como contexto fechado con enlace a la Prefettura.

## Confianza

La confianza en la evaluación será insuficiente, baja, media o alta. Dependerá de la cobertura, actualidad, precisión y corroboración de las evidencias. No es el nivel de riesgo ni la fiabilidad de una sola institución. Ante evidencia insuficiente, el servicio se abstendrá de evaluar.

## Estado de Milán

No hay evaluaciones de riesgo por NIL validadas para esta versión. Los polígonos serán grises, con “información insuficiente” y sin score. Habrá evidencia contextual sobre estaciones y recomendaciones generales. No se calculará una media cuando una selección cruce varios barrios.

## Validación publicada · 14 de diciembre de 2026

`SafetyScoringService` valida las candidatas con el contrato Zod y comprueba que cada evidencia exista, esté verificada, pertenezca a la zona evaluada, tenga precisión de zona o lugar y cite fuentes registradas. Si hay score, debe coincidir con el nivel centralizado. Una candidatura inválida se descarta con `null`; el servicio no genera evaluaciones a partir de noticias ni consejos nacionales.

`npm run data:validate` comprueba los 88 NIL, identificadores y slugs únicos, referencias de ciudad, zona y fuente, la separación de los consejos nacionales y la validez de cualquier evaluación incluida. El módulo de Milán conserva cero evaluaciones. Esta validación técnica no sustituye la revisión editorial ni la calibración pendiente; la integración en el mapa y la persistencia se publicarán después.

## Datos comparables y validación de lecturas · 16 de diciembre de 2026

Esta entrega exige además que el respaldo tenga el tipo explícito `comparative-data`, precisión de NIL (`zone`) y una fuente estadística oficial primaria. Los incidentes, operativos, avisos y consejos no cuentan como datos comparables, aunque existan varias URLs o editores. Ninguno de los diez registros actuales cumple ese criterio; siguen existiendo cero evaluaciones y los 88 NIL permanecen grises.

El servicio aplica estas exclusiones antes de aceptar cualquier clasificación manual. Solo los editores de las fuentes estadísticas oficiales primarias citadas cuentan para comprobar la independencia; una crónica adicional no la aporta. Superar estas exclusiones sigue sin acreditar calibración ni sustituir la revisión editorial.

El repositorio de archivos vuelve a validar cada candidata antes de devolver las evaluaciones de una ciudad. Una propuesta respaldada únicamente por el operativo de Centrale se descarta también en esta lectura. Los contextos fechados y sus fuentes permanecen disponibles en los registros. La integración con las fichas y el mapa continúa en local para entregas posteriores.
