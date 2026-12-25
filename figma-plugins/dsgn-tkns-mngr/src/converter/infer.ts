import type { FigmaResolvedType, TokenType } from "../types/domain";

function hasScope(scopes: readonly string[], ...names: string[]): boolean {
  return names.some((n) => scopes.includes(n));
}

/** Infer DTCG $type from variable name + resolved type + scopes */
export function inferTokenType(
  name: string,
  resolvedType: FigmaResolvedType,
  scopes: readonly string[]
): TokenType {
  const lower = name.toLowerCase();

  if (resolvedType === "COLOR") return "color";
  if (resolvedType === "BOOLEAN") return "boolean";
  if (resolvedType === "EASING" || resolvedType === "TIMING") return "string";
  if (resolvedType === "STRING") {
    if (
      hasScope(scopes, "FONT_FAMILY") ||
      /font[-_/]?family|typeface|typography.*family/.test(lower)
    ) {
      return "fontFamily";
    }
    return "string";
  }

  if (hasScope(scopes, "OPACITY") || /opacity|alpha/.test(lower)) {
    return "opacity";
  }
  if (
    hasScope(scopes, "FONT_WEIGHT") ||
    /font[-_/]?weight|weight$/.test(lower)
  ) {
    return "fontWeight";
  }
  if (
    hasScope(
      scopes,
      "WIDTH_HEIGHT",
      "GAP",
      "CORNER_RADIUS",
      "STROKE_FLOAT",
      "EFFECT_FLOAT"
    ) ||
    /spacing|gap|radius|size|padding|margin|width|height|border/.test(lower)
  ) {
    return "dimension";
  }

  return "number";
}

export function formatFloatValue(
  value: number,
  tokenType: TokenType,
  dimensionUnit: "px" | "raw" = "px"
): string | number {
  if (tokenType === "opacity") {
    return Math.round(value * 1000) / 1000;
  }
  if (tokenType === "fontWeight") {
    return Math.round(value);
  }
  if (tokenType === "dimension") {
    if (dimensionUnit === "raw") return roundSmart(value);
    return `${roundSmart(value)}px`;
  }
  return roundSmart(value);
}

function roundSmart(n: number): number {
  return Math.round(n * 1000) / 1000;
}
