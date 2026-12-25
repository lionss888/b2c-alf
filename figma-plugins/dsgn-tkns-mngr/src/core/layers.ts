import type { LayerTag } from "../types/domain";

const LAYER_ORDER: Record<LayerTag, number> = {
  primitive: 0,
  semantic: 1,
  component: 2,
  untagged: -1,
};

const PREFIXES: Array<{ tag: LayerTag; re: RegExp }> = [
  { tag: "primitive", re: /^(primitive|primitives|base|foundation)\b/i },
  { tag: "semantic", re: /^(semantic|semantics|alias|theme)\b/i },
  { tag: "component", re: /^(component|components|comp)\b/i },
];

/** Infer layer from path segments or explicit extension tag */
export function inferLayerTag(
  path: string[],
  explicit?: LayerTag | null
): LayerTag {
  if (explicit && explicit !== "untagged") return explicit;
  if (path.length === 0) return "untagged";
  const head = path[0];
  for (const { tag, re } of PREFIXES) {
    if (re.test(head)) return tag;
  }
  return "untagged";
}

/**
 * Soft validation for Structured mode.
 * Returns warning message or null if OK.
 * Does not hard-block Free mode.
 */
export function validateAliasLayers(
  sourceLayer: LayerTag,
  targetLayer: LayerTag
): string | null {
  if (sourceLayer === "untagged" || targetLayer === "untagged") return null;

  if (sourceLayer === "primitive" && targetLayer !== "primitive") {
    return "Primitive tokens should not alias Semantic or Component tokens.";
  }

  if (
    sourceLayer === "semantic" &&
    LAYER_ORDER[targetLayer] > LAYER_ORDER.semantic
  ) {
    return "Semantic tokens should alias Primitive (or Semantic), not Component.";
  }

  if (
    sourceLayer === "component" &&
    targetLayer === "primitive"
  ) {
    return "Prefer Component → Semantic rather than Component → Primitive.";
  }

  return null;
}

export function layerRank(tag: LayerTag): number {
  return LAYER_ORDER[tag];
}
