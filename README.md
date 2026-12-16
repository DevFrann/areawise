<div align="center">

![AreaWise — Explore with confidence](public/brand/banner.svg)

# 🧭 AreaWise

### Conoce mejor la zona antes de viajar.

Información de seguridad turística con **mapas, fuentes y contexto**.  
Para decidir dónde alojarte y cómo moverte con más información.

![Estado: en desarrollo](https://img.shields.io/badge/estado-en_desarrollo-0F766E?style=flat-square)
![Primera ciudad: Milán](https://img.shields.io/badge/primera_ciudad-Milán-2563EB?style=flat-square)
![Idiomas: español e inglés](https://img.shields.io/badge/idiomas-ES_%7C_EN-7C3AED?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-171717?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)

[La idea](#-qué-es-areawise) · [Cómo funcionará](#-cómo-funcionará) · [Datos](#-datos-con-contexto) · [Desarrollo](#-desarrollo-progresivo) · [Documentación](#-documentación)

</div>

## 🌍 ¿Qué es AreaWise?

Encontrar un alojamiento es fácil. Entender lo que conviene saber de su entorno requiere más contexto.

AreaWise nace para responder a una pregunta concreta:

> **¿Qué debería saber sobre la seguridad de la zona donde voy a alojarme o moverme?**

La primera ciudad será **Milán, Italia**. El objetivo es reunir información documentada y mostrar con claridad qué sabemos, de dónde procede y qué todavía no podemos evaluar.

## ✨ Cómo funcionará

| | Experiencia prevista en el MVP |
|---|---|
| 🗺️ **Explora** | Navega por zonas reales de la ciudad en un mapa interactivo. |
| ⭕ **Dibuja tu zona** | Marca un área aproximada sin escribir la dirección de tu alojamiento. |
| 🔎 **Consulta el contexto** | Revisa riesgos documentados, recomendaciones y fuentes. |
| 📚 **Comprueba la evidencia** | Consulta la fecha, el alcance geográfico y las limitaciones de cada fuente. |
| 🌐 **Elige tu idioma** | Interfaz en español e inglés desde el inicio. |

## 🎨 Una leyenda que también explica lo que falta

🟢 Bajo · 🟡 Moderado · 🟠 Elevado · 🔴 Muy elevado · ⚪ Información insuficiente

Los niveles necesitan evidencias suficientes. **Una zona sin datos no equivale a una zona segura**, y una noticia aislada no permite clasificar un barrio entero. La puntuación de riesgo y la confianza en la evaluación se tratarán por separado.

## 🔐 Tu zona aproximada, bajo tu control

El diseño del MVP contempla análisis geográfico en el navegador, sin cuentas, sin pedir GPS y sin guardar las áreas dibujadas. El mapa utilizará proveedores externos: sus conexiones y las del alojamiento web se explicarán en la documentación de privacidad.

## 📚 Datos con contexto

Priorizamos fuentes institucionales, límites geográficos oficiales y resúmenes propios enlazados a su origen. No se utilizarán noticias como si fueran tasas de criminalidad ni se inventarán puntuaciones para colorear el mapa.

La investigación inicial incluye el [portal de datos abiertos de Milán](https://dati.comune.milano.it/dataset/e8e765fc-d882-40b8-95d8-16ff3d39eb7c) y las [recomendaciones del Gobierno británico para Italia](https://www.gov.uk/foreign-travel-advice/italy/safety-and-security). Su alcance y condiciones de uso están en el [registro de fuentes](docs/data-sources.md).

## 🛠️ Tecnología

**Next.js · React · TypeScript · Tailwind CSS · MapLibre · OpenStreetMap · Turf.js · Zod · Vitest · Playwright**

Arquitectura orientada al frontend, con lógica geoespacial separada de React y contratos preparados para una futura API .NET y PostGIS.

## 🚧 Desarrollo progresivo

Este repositorio está en construcción. Las funcionalidades anteriores describen el objetivo del MVP; su incorporación se publicará en cambios pequeños y revisables. Consulta el [plan de entregas](docs/development-plan.md) para seguir el avance.

Las entregas publicadas incluyen la base técnica, los contratos de seguridad, el buscador reutilizable y los 88 NIL oficiales de Milán. El módulo de datos reúne 11 fuentes y 10 registros con resúmenes propios ES/EN, fechas, tipo y limitaciones. Se incorporan contextos localizados en Centrale, Duomo, Porta Venezia y Brera; el operativo amplio de Darsena/Navigli y la información nocturna de ATM permanecen como contexto de ciudad sin NIL asignado. El servicio de scoring exige datos comparables del NIL con fuentes estadísticas oficiales primarias y valida también las evaluaciones al leer el repositorio de archivos; no hay evaluaciones ni puntuaciones validadas. El mapa, las fichas y la herramienta de análisis llegarán en las siguientes entregas.

### Arranque de la base técnica

Requiere Node.js 24 LTS y npm.

```bash
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para comprobar la base:

```bash
npm run lint
npm run typecheck
npm run data:validate
npm test
npm run build
```

## 📖 Documentación

- [Arquitectura y decisiones técnicas](docs/architecture.md)
- [Fuentes, licencias y cobertura](docs/data-sources.md)
- [Metodología de seguridad](docs/safety-methodology.md)
- [Privacidad y flujos de datos](docs/privacy.md)
- [Plan de desarrollo de una semana](docs/development-plan.md)
- [Roadmap posterior al MVP](docs/roadmap.md)

---

<div align="center">

**🧭 Explore your destination with confidence.**  
Contexto útil. Fuentes visibles. Decisiones mejor informadas.

</div>
