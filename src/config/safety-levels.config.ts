import type { PrecautionLevel } from "@/domain/schemas";
export const safetyLevels: Record<
  PrecautionLevel,
  {
    color: string;
    min: number | null;
    max: number | null;
    symbol: string;
    label: { en: string; es: string };
  }
> = {
  low: {
    color: "#23845b",
    min: 0,
    max: 24,
    symbol: "1",
    label: { en: "Low", es: "Bajo" },
  },
  moderate: {
    color: "#c39716",
    min: 25,
    max: 49,
    symbol: "2",
    label: { en: "Moderate", es: "Moderado" },
  },
  elevated: {
    color: "#dc702e",
    min: 50,
    max: 74,
    symbol: "3",
    label: { en: "Elevated", es: "Elevado" },
  },
  "very-high": {
    color: "#c44343",
    min: 75,
    max: 100,
    symbol: "4",
    label: { en: "Very high", es: "Muy elevado" },
  },
  unknown: {
    color: "#8c969c",
    min: null,
    max: null,
    symbol: "?",
    label: { en: "Insufficient data", es: "Información insuficiente" },
  },
};
export function levelForScore(score: number | null): PrecautionLevel {
  if (score === null || !Number.isFinite(score) || score < 0 || score > 100)
    return "unknown";
  return (
    (Object.entries(safetyLevels).find(
      ([, v]) =>
        v.min !== null && v.max !== null && score >= v.min && score < v.max + 1,
    )?.[0] as PrecautionLevel) ?? "unknown"
  );
}
