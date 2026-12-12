"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { GeographicZone, PrecautionLevel } from "@/domain/schemas";
import { safetyLevels } from "@/config/safety-levels.config";
import { t, type Locale } from "@/i18n";
import "./neighborhood-combobox.css";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
interface Props {
  locale: Locale;
  zones: GeographicZone[];
  selectedId: string | null;
  query: string;
  onQueryChange: (value: string) => void;
  onSelect: (id: string | null) => void;
  onOpen?: () => void;
  zoneLevels?: Record<string, PrecautionLevel>;
}

/** Local, searchable listbox. Coordinates and search text never leave the browser. */
export function NeighborhoodCombobox({
  locale,
  zones,
  selectedId,
  query,
  onQueryChange,
  onSelect,
  onOpen,
  zoneLevels = {},
}: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const suppressFocusOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const matches = zones.filter((zone) =>
    normalize(zone.name).includes(normalize(query)),
  );
  const selected = zones.find((zone) => zone.id === selectedId);
  const activeOption =
    open && active >= 0 && active < matches.length
      ? `${id}-option-${matches[active].id}`
      : undefined;
  const choose = (zone: GeographicZone) => {
    onSelect(zone.id);
    onQueryChange("");
    setOpen(false);
    setActive(-1);
  };
  const clear = () => {
    onSelect(null);
    onQueryChange("");
    setOpen(false);
    setActive(-1);
    // Returning keyboard focus after clearing must not reopen suggestions.
    suppressFocusOpen.current = true;
    inputRef.current?.focus({ preventScroll: true });
    suppressFocusOpen.current = false;
  };
  const openSuggestions = () => {
    onQueryChange(selected?.name ?? query);
    setOpen(true);
    setActive(-1);
    onOpen?.();
  };

  useEffect(() => {
    const dismissOutside = (event: Event) => {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target)
      )
        return;
      setOpen(false);
      setActive(-1);
    };
    // Blur alone misses interactions with non-focusable map and panel elements.
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside, true);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside, true);
    };
  }, []);

  useEffect(() => {
    if (open && active >= 0)
      listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  return (
    <div
      ref={rootRef}
      className="neighborhood-combobox"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
          setActive(-1);
        }
      }}
    >
      <label className="field-label" htmlFor={id}>
        {t(locale, "Find a neighborhood", "Busca un barrio")}
      </label>
      <div className="combobox-input-wrap">
        <span aria-hidden="true">⌕</span>
        <input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={activeOption}
          autoComplete="off"
          placeholder={t(
            locale,
            "Search or choose a neighborhood…",
            "Busca o elige un barrio…",
          )}
          value={open ? query : (selected?.name ?? query)}
          onFocus={() => {
            if (!suppressFocusOpen.current) openSuggestions();
          }}
          onClick={() => {
            // After clear/Escape the input can still be focused. A deliberate
            // click should reopen it even when no new focus event is emitted.
            if (!open) openSuggestions();
          }}
          onChange={(event) => {
            // Editing invalidates the previously confirmed selection. Clear it
            // before updating the query because the parent resets query too.
            if (selectedId !== null) onSelect(null);
            const nextQuery = event.target.value;
            onQueryChange(nextQuery);
            setOpen(nextQuery.length > 0);
            setActive(nextQuery.length > 0 ? 0 : -1);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!open) {
                const nextQuery = selected?.name ?? query;
                onQueryChange(nextQuery);
                const nextCount = zones.filter((zone) =>
                  normalize(zone.name).includes(normalize(nextQuery)),
                ).length;
                setActive(
                  nextCount
                    ? event.key === "ArrowUp"
                      ? nextCount - 1
                      : 0
                    : -1,
                );
                setOpen(true);
                return;
              }
              setOpen(true);
              setActive((current) =>
                matches.length
                  ? event.key === "ArrowDown"
                    ? (current + 1) % matches.length
                    : current <= 0
                      ? matches.length - 1
                      : current - 1
                  : -1,
              );
            } else if (event.key === "Enter" && open && matches[active]) {
              event.preventDefault();
              choose(matches[active]);
            } else if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
              onQueryChange("");
              setActive(-1);
            } else if (event.key === "Tab") setOpen(false);
          }}
        />
        {selectedId !== null || query.length > 0 ? (
          <button
            type="button"
            className="combobox-clear"
            aria-label={t(
              locale,
              "Clear neighborhood selection",
              "Limpiar selección de barrio",
            )}
            onMouseDown={(event) => event.preventDefault()}
            onClick={clear}
          >
            <span aria-hidden="true">×</span>
          </button>
        ) : (
          <span aria-hidden="true" className="combobox-chevron">
            ⌄
          </span>
        )}
      </div>
      {open && (
        <div className="combobox-dropdown">
          <div className="combobox-count" aria-live="polite">
            {matches.length}{" "}
            {t(locale, "matching neighborhoods", "barrios encontrados")}
          </div>
          <div
            role="listbox"
            aria-label={t(
              locale,
              "Neighborhood suggestions",
              "Sugerencias de barrios",
            )}
            id={`${id}-list`}
            ref={listRef}
            className="combobox-options"
          >
            {matches.map((zone, index) => {
              const level = safetyLevels[zoneLevels[zone.id] ?? "unknown"];
              return (
                <button
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={zone.id === selectedId}
                  id={`${id}-option-${zone.id}`}
                  key={zone.id}
                  className={
                    index === active
                      ? "combobox-option active"
                      : "combobox-option"
                  }
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(zone)}
                >
                  <span
                    className="level-symbol"
                    style={{ background: level.color }}
                  >
                    {level.symbol}
                  </span>
                  <span>{zone.name}</span>
                  {zone.id === selectedId && <span aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
          {!matches.length && (
            <p className="combobox-empty">
              {t(
                locale,
                "No matching neighborhoods. Try another name or reset the map filters.",
                "No hay coincidencias. Prueba otro nombre o restablece los filtros del mapa.",
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
