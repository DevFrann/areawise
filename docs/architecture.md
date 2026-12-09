# Arquitectura de AreaWise

## Decisiones iniciales

Next.js App Router, React, TypeScript estricto y Tailwind permiten generar contenido indexable y cargar MapLibre solo en el cliente. Las rutas públicas tendrán versiones independientes en español e inglés. Los nombres oficiales de los NIL se conservarán.

El MVP será frontend-first: datos versionados en el repositorio y análisis de selecciones en memoria del navegador. La lógica de dominio no dependerá de React. Los adaptadores implementarán contratos asíncronos para sustituir los archivos por una API .NET sin cambiar el panel de análisis. PostGIS podrá implementar el mismo contrato de entrada y salida.

## Separación de responsabilidades

| Capa | Responsabilidad |
|---|---|
| `app` | Rutas localizadas, SSR, metadata, sitemap y robots |
| `components` | Interfaz accesible y componentes de presentación |
| `features` | Explorador y flujo de selección |
| `domain` | Entidades Zod, contratos y reglas independientes de React |
| `services` | Validación, intersecciones y evaluación |
| `data/milan` | Geometrías, evidencias, fuentes y procedencia por separado |
| `config` | Colores y umbrales configurables |
| `i18n` | Traducciones y rutas |

## Análisis geográfico

Entrada: Polygon o MultiPolygon EPSG:4326 e identificador de ciudad. Salida: barrios intersectados, evidencias locales, contexto general separado, evaluaciones existentes y limitaciones de cobertura. Las comprobaciones de tamaño y complejidad deben preceder a las operaciones costosas. Se utilizará un filtro por bounding box antes de Turf.

Los datos generales de Italia no se convertirán en evidencias específicas de un NIL. Tampoco se promediarán puntuaciones de distintos barrios. El mapa y el análisis deben admitir datos ausentes.

## Extensiones

La ingesta futura producirá metadatos y resúmenes pendientes de revisión. No publicará evaluaciones automáticamente. La segunda fase comunitaria tendrá contratos para usuarios verificados, reportes, pruebas, validaciones y moderación, sin endpoints ni autenticación en este MVP. La monetización deberá permanecer separada de las evaluaciones.

## Despliegue

El objetivo inicial es un despliegue Next.js estándar con `npm ci`, `npm run build` y `npm run start`. Debe configurarse el dominio canónico antes de publicar, usar HTTPS y revisar los registros del proveedor. No se configura alojamiento ni se publica un servicio en esta entrega inicial.
