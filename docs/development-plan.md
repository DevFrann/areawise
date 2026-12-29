# Plan de entregas · diciembre de 2026

Desarrollar el MVP completo en local y publicar unidades coherentes durante una semana. Las fechas son un plan de trabajo, no una automatización. Cada commit conserva la fecha real en que se crea. La publicación diaria será manual junto con la revisión de sus cambios.

## Entrega del martes 29

- `feat(catalog): publish bilingual destination directories` incorpora las rutas `/es/paises` y `/en/countries`, fichas por país y filtros para 13 países y 25 ciudades. El sitemap enlaza el catálogo y el país del piloto.
- `feat(search): add city search to localized landing pages` permite buscar ciudades con sus nombres en ambos idiomas desde la portada. El resultado de Milán enlaza a Italia mientras se prepara el acceso al explorador.

## Entrega del lunes 28

- `feat(i18n): publish English and Spanish landing pages` habilita las portadas `/en` y `/es` con cambio de idioma, metadatos canónicos y un enlace al contenido principal. La ruta `/` abre la versión en inglés.
- `feat(seo): expose sitemap and robots for localized pages` publica el sitemap de las dos portadas y el archivo que indica dónde encontrarlo. Configura `NEXT_PUBLIC_SITE_URL` con el dominio del despliegue antes de compilar.

## Entrega del domingo 27

- `feat(api): expose paginated country and city directories` publica `GET /api/countries` y `GET /api/countries/:id/cities`. La búsqueda admite nombres en ambos idiomas y los listados validan `q`, `page` y `pageSize` (máximo 100).
- `feat(api): expose neighborhood geometry and reviewed assessments` publica `GET /api/cities/:id/zones`, `GET /api/zones/:id` y `GET /api/zones/:id/assessment`. La geometría está disponible en el detalle. El endpoint de evaluación devuelve `assessment: null` y `dataStatus: "insufficient"` para los NIL de Milán.

Estas rutas funcionan con los archivos del repositorio. Las pruebas HTTP se ejecutan contra la app compilada.

## Entrega del sábado 26

- `chore(map): prepare same-origin MapLibre worker assets` prepara el worker modular, su módulo compartido y su licencia durante la instalación. Next.js los sirve desde el mismo origen que la aplicación.
- `feat(map): render neighborhood boundaries and drawn areas` incorpora el componente reutilizable de mapa con polígonos oficiales, filtros, selección de barrio y edición de puntos. El componente utiliza los niveles que recibe y muestra en gris los barrios sin evaluación. La integración con las rutas del explorador queda para otra entrega.

## Entrega del jueves 24

- `feat(analysis): analyze local selections against official boundaries` incorpora el servicio Turf para calcular superficie, barrios y cobertura a partir de un polígono o multipolígono. Las pruebas cubren selecciones de Milán, contactos sin superficie y resultados con información insuficiente.
- `feat(evidence): render travel records with dates and source links` incorpora las tarjetas reutilizables en español e inglés con enlaces al origen, fecha del hecho, fecha de publicación y limitaciones. Los registros se agrupan por tipo.

## Entrega del jueves 10 · orden ajustado

Se adelantan dos unidades independientes para incorporar el buscador sin publicar todavía el explorador completo:

- `feat(domain): define safety models and localized risk levels` — contratos, validación Zod, colores y textos que necesita el buscador.
- `feat(search): add neighborhood autocomplete with rounded focus styles` — componente reutilizable con listbox, navegación de teclado y foco verde redondeado.

El mapa, sus datos y la integración del componente en las páginas permanecen en local para las próximas entregas. La secuencia siguiente se mantiene como desglose orientativo y se ajustará a las dependencias de cada entrega.

## Entrega del sábado 12 · dos unidades

- `fix(search): allow clearing neighborhoods and dismiss outside suggestions` — borrar y deseleccionar, botón de limpieza y cierre al pulsar fuera sin reabrir el desplegable.
- `feat(data): add official Milan NIL geography with provenance` — 88 límites oficiales, procedencia, importador y pruebas de integridad; capa geográfica independiente de evidencias y evaluaciones.

Se publica primero la cartografía que necesita el mapa. El explorador, el catálogo europeo y PostgreSQL/PostGIS continúan en local para las siguientes entregas. Se mantienen fechas reales y dos commits, sin adelantar el resto del MVP.

## Entrega del lunes 14 · dos unidades

Se continúa por las dependencias de la cartografía ya publicada:

- `feat(data): add institutional Milan evidence and bundled repository` — 5 fuentes, 2 evidencias locales fechadas en Centrale y 2 consejos nacionales separados, sin evaluaciones; repositorio asíncrono y pruebas de integridad.
- `feat(scoring): validate reviewed assessments and abstain without evidence` — validación de referencias, verificación y precisión local, coherencia entre nivel y score, pruebas y comando de validación de datos.

El mapa, las rutas de contenido, SEO, el catálogo europeo y PostgreSQL/PostGIS permanecen en local para próximas entregas. Se publican dos cambios reales con la fecha de creación, manteniendo el README acorde con el código entregado.

## Entrega del miércoles 16 · dos unidades

- `feat(data): add verified Milan travel records and spatial validation` — seis registros revisados el 14 de diciembre, metadatos de fechas y tipos, claves por hecho, referencias públicas de ubicación y validación de su asignación a los NIL. El módulo reúne 11 fuentes y 10 registros, sin evaluaciones.
- `fix(scoring): require comparable data and validate bundled assessments` — clasificaciones respaldadas por datos comparables de NIL con fuentes estadísticas oficiales primarias; validación también al leer las evaluaciones del repositorio de archivos y pruebas de regresión de Centrale.

La entrega conserva las fechas reales de revisión de fuentes y de creación de los commits. El mapa, sus fichas, el catálogo europeo, la demo y el adaptador PostgreSQL continúan en local; el README publicado describe únicamente los módulos entregados.

## Miércoles 9 · Presentación y base

1. `docs: introduce AreaWise and its traveler-first vision` — README visual e identidad.
2. `docs: document architecture, evidence policy and delivery plan` — arquitectura, fuentes, metodología, privacidad y roadmap.
3. `chore: scaffold Next.js with strict TypeScript and Tailwind` — base ejecutable y herramientas.

## Jueves 10 · Dominio y procedencia

4. `feat(domain): define cities, zones and evidence schemas`
5. `feat(data): import official Milan NIL boundaries with provenance`
6. `feat(data): add reviewed institutional evidence and sources`
7. `feat(scoring): centralize levels and abstain without sufficient evidence`

## Viernes 11 · Experiencia e idiomas

8. `feat(i18n): add English and Spanish routes and messages`
9. `feat(home): add city search and destination discovery`
10. `feat(explorer): add neighborhood search and evidence panels`

## Sábado 12 · Mapa

11. `feat(map): render official zones with MapLibre and OSM`
12. `feat(map): add selection, accessible legend and risk filters`
13. `feat(map): support circle drawing and radius adjustment`
14. `feat(map): support polygon editing and clearing selections`

## Domingo 13 · Análisis

15. `feat(analysis): validate geometry and enforce complexity limits`
16. `feat(analysis): intersect areas and separate contextual evidence`
17. `feat(analysis): show per-zone results and coverage limitations`
18. `feat(mobile): add an expandable explorer bottom panel`

## Lunes 14 · Contenido y calidad

19. `feat(content): add indexable neighborhood and travel guides`
20. `feat(seo): add metadata, alternate routes and sitemap`
21. `test: cover geometry validation, missing data and intersections`
22. `test: cover bilingual desktop and mobile user journeys`

## Martes 15 · Preparación de publicación

23. `chore: add data validation and continuous integration`
24. `docs: document privacy, deployment and verification results`
25. `docs: update README with the delivered MVP and its limitations`

## Reglas prácticas

- Cada commit debe representar un cambio real, comprensible y revisable. Si hay dependencias estrechas, ajustar el orden o agruparlas.
- Evitar `git add .` hasta revisar qué archivos corresponden a la entrega del día.
- Comprobar el árbol preparado con `git diff --cached` y ejecutar las verificaciones relevantes antes del push.
- El código local adelantado no equivale a una funcionalidad ya publicada en GitHub. Mantener el README de cada entrega fiel al estado de ese commit.
- No fragmentar un cambio en commits vacíos, no alterar fechas y no publicar puntuaciones o datos de ejemplo como reales.
