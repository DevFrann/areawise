"use client";
import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import {
  type Map as MapInstance,
  type GeoJSONSource,
  type ExpressionSpecification,
} from "maplibre-gl";
import bbox from "@turf/bbox";
import { featureCollection, feature } from "@turf/helpers";
import type {
  GeographicZone,
  AreaGeometry,
  PrecautionLevel,
  City,
} from "@/domain/schemas";
import { safetyLevels } from "@/config/safety-levels.config";
import { mapConfig } from "@/config/map.config";
import { t, type Locale } from "@/i18n";
import "maplibre-gl/dist/maplibre-gl.css";
import "./city-map.css";
export type DrawMode = "browse" | "circle" | "polygon";
type Point = [number, number];
interface Props {
  city: City;
  locale: Locale;
  zones: GeographicZone[];
  selectedId: string | null;
  geometry: AreaGeometry | null;
  points: Point[];
  mode: DrawMode;
  levels: PrecautionLevel[];
  visibleIds: string[];
  zoneLevels: Record<string, PrecautionLevel>;
  demo?: boolean;
  onPoint: (p: Point) => void;
  onZone: (id: string) => void;
  onEdit: (i: number, p: Point) => void;
}
export default function CityMap(props: Props) {
  const container = useRef<HTMLDivElement>(null),
    map = useRef<MapInstance | null>(null),
    latest = useRef(props);
  const [ready, setReady] = useState(false),
    [error, setError] = useState(false);
  useEffect(() => {
    latest.current = props;
  }, [props]);
  useEffect(() => {
    if (!container.current) return;
    let m: MapInstance;
    maplibregl.setWorkerUrl("/workers/maplibre-gl-worker.mjs");
    const city = latest.current.city;
    try {
      m = new maplibregl.Map({
        container: container.current,
        center: city.center,
        zoom: mapConfig.zoom,
        minZoom: 10,
        maxZoom: 18,
        maxBounds: [
          [city.bounds[0] - 0.1, city.bounds[1] - 0.1],
          [city.bounds[2] + 0.1, city.bounds[3] + 0.1],
        ],
        attributionControl: false,
        style: {
          version: 8,
          sources: {
            osm: {
              type: "raster",
              tiles: [mapConfig.tiles],
              tileSize: 256,
              maxzoom: 19,
              attribution:
                mapConfig.attribution +
                (latest.current.demo
                  ? t(
                      latest.current.locale,
                      " · Demo: simulated colors",
                      " · Demo: colores simulados",
                    )
                  : ""),
            },
          },
          layers: [
            {
              id: "base",
              type: "raster",
              source: "osm",
              paint: { "raster-saturation": -0.8, "raster-opacity": 0.87 },
            },
          ],
        },
      });
    } catch {
      setTimeout(() => setError(true), 0);
      return;
    }
    map.current = m;
    m.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );
    m.addControl(
      new maplibregl.AttributionControl({ compact: false }),
      "bottom-right",
    );
    m.on("error", () => setError(true));
    m.on("load", () => {
      const current = latest.current;
      m.addSource("zones", {
        type: "geojson",
        data: featureCollection(
          current.zones.map((z) =>
            feature(z.geometry, {
              id: z.id,
              level: current.zoneLevels[z.id] ?? "unknown",
              name: z.name,
              dataKind: current.demo ? "fictional-demo" : "official-context",
            }),
          ),
        ),
      });
      const color = [
        "match",
        ["get", "level"],
        ...Object.entries(safetyLevels).flatMap(([k, v]) => [k, v.color]),
        safetyLevels.unknown.color,
      ] as unknown as ExpressionSpecification;
      m.addLayer({
        id: "zone-fill",
        type: "fill",
        source: "zones",
        paint: {
          "fill-color": color,
          "fill-opacity": current.demo ? 0.36 : 0.15,
        },
      });
      m.addLayer({
        id: "zone-lines",
        type: "line",
        source: "zones",
        paint: {
          "line-color": color,
          "line-width": 1.3,
          "line-dasharray": [3, 2],
          "line-opacity": 0.7,
        },
      });
      m.addLayer({
        id: "zone-selected",
        type: "line",
        source: "zones",
        filter: ["==", ["get", "id"], ""],
        paint: { "line-color": "#08685d", "line-width": 3 },
      });
      m.addSource("selection", {
        type: "geojson",
        data: featureCollection([]),
      });
      m.addLayer({
        id: "selection-fill",
        type: "fill",
        source: "selection",
        paint: { "fill-color": "#0a8c76", "fill-opacity": 0.2 },
      });
      m.addLayer({
        id: "selection-line",
        type: "line",
        source: "selection",
        paint: {
          "line-color": "#08685d",
          "line-width": 3,
          "line-dasharray": [3, 2],
        },
      });
      m.on("click", (e) => {
        const p = latest.current;
        if (p.mode !== "browse") {
          p.onPoint([e.lngLat.lng, e.lngLat.lat]);
          return;
        }
        const f = m.queryRenderedFeatures(e.point, {
          layers: ["zone-fill"],
        })[0];
        if (f?.properties?.id) p.onZone(f.properties.id);
      });
      m.getCanvas().setAttribute(
        "aria-label",
        current.locale === "es"
          ? "Mapa interactivo de los barrios de Milán"
          : "Interactive map of Milan neighborhoods",
      );
      setReady(true);
    });
    const observer = new ResizeObserver(() => m.resize());
    observer.observe(container.current);
    return () => {
      observer.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    if (!ready || !map.current) return;
    (map.current.getSource("zones") as GeoJSONSource).setData(
      featureCollection(
        props.zones.map((z) =>
          feature(z.geometry, {
            id: z.id,
            name: z.name,
            level: props.zoneLevels[z.id] ?? "unknown",
            dataKind: props.demo ? "fictional-demo" : "official-context",
          }),
        ),
      ),
    );
    map.current.setPaintProperty(
      "zone-fill",
      "fill-opacity",
      props.demo ? 0.36 : 0.15,
    );
  }, [ready, props.zones, props.zoneLevels, props.demo]);
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    const filter: ExpressionSpecification = [
      "all",
      ["in", ["get", "level"], ["literal", props.levels]],
      ["in", ["get", "id"], ["literal", props.visibleIds]],
    ];
    m.setFilter("zone-fill", filter);
    m.setFilter("zone-lines", filter);
    m.setFilter("zone-selected", [
      "all",
      filter,
      ["==", ["get", "id"], props.selectedId || ""],
    ]);
  }, [ready, props.levels, props.visibleIds, props.selectedId]);
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    const zone = props.zones.find((z) => z.id === props.selectedId);
    if (zone) {
      const b = bbox(zone.geometry);
      m.fitBounds(
        [
          [b[0], b[1]],
          [b[2], b[3]],
        ],
        { padding: 65, maxZoom: 14.5, duration: 600 },
      );
    }
  }, [ready, props.selectedId, props.zones]);
  useEffect(() => {
    if (!ready || !map.current) return;
    (map.current.getSource("selection") as GeoJSONSource).setData(
      props.geometry ? feature(props.geometry) : featureCollection([]),
    );
  }, [ready, props.geometry]);
  useEffect(() => {
    const m = map.current;
    if (!ready || !m) return;
    m.getCanvas().style.cursor = props.mode === "browse" ? "grab" : "crosshair";
    m.doubleClickZoom[props.mode === "browse" ? "enable" : "disable"]();
    const markers = props.points.map((p, i) => {
      const el = document.createElement("button");
      el.className = "vertex";
      el.setAttribute(
        "aria-label",
        `${t(props.locale, "Drag point", "Mover punto")} ${i + 1}`,
      );
      const marker = new maplibregl.Marker({ element: el, draggable: true })
        .setLngLat(p)
        .addTo(m);
      marker.on("dragend", () => {
        const q = marker.getLngLat();
        latest.current.onEdit(i, [q.lng, q.lat]);
      });
      return marker;
    });
    return () => markers.forEach((m) => m.remove());
  }, [ready, props.points, props.mode, props.locale]);
  return (
    <div className="map-frame">
      <div
        ref={container}
        className="map-canvas"
        data-testid="city-map"
        data-ready={ready}
      />
      {error && (
        <div className="map-warning" role="status">
          {t(
            props.locale,
            "Map tiles may be unavailable. Local boundaries and area analysis remain available.",
            "La cartografía puede no estar disponible. Los límites y el análisis local siguen disponibles.",
          )}
        </div>
      )}
      {props.mode !== "browse" && (
        <button
          className="button center-map"
          onClick={() => {
            const c = map.current?.getCenter();
            if (c) props.onPoint([c.lng, c.lat]);
          }}
          disabled={!ready}
        >
          {t(
            props.locale,
            "Place point at map center",
            "Colocar punto en el centro del mapa",
          )}
        </button>
      )}
      <a
        className="map-issue"
        href="https://www.openstreetmap.org/fixthemap"
        target="_blank"
        rel="noreferrer"
      >
        {t(props.locale, "Report a map issue", "Informar de un error del mapa")}
      </a>
    </div>
  );
}
