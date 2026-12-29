import {
  IT,
  ES,
  FR,
  GB,
  PT,
  NL,
  CZ,
  AT,
  HU,
  GR,
  DE,
  TR,
  PL,
} from "country-flag-icons/react/3x2";

const flags: Record<string, typeof IT> = {
  IT,
  ES,
  FR,
  GB,
  PT,
  NL,
  CZ,
  AT,
  HU,
  GR,
  DE,
  TR,
  PL,
};

/** Local SVGs render flags consistently, including Windows without flag emoji. */
export function CountryFlag({ isoCode }: { isoCode: string }) {
  const Flag = flags[isoCode];
  return Flag ? (
    <Flag className="country-flag" aria-hidden="true" focusable="false" />
  ) : (
    <span aria-hidden="true">{isoCode}</span>
  );
}
