import { rgbaToCss } from "../converter/color";
import { inferLayerTag } from "./layers";
import { pathFromName } from "./path";
import type {
  FigmaResolvedType,
  IrToken,
  IrValue,
  LayerTag,
  TokenGraph,
  TokenLeaf,
  TokenTree,
} from "../types/domain";
import { normalizeResolvedType } from "../types/domain";
import { buildCombinedTree, toTokenLeaf } from "../export/irToLeaf";
import { flattenLeaves, setPath } from "./tree";

function isAlias(value: VariableValue): value is VariableAlias {
  return (
    typeof value === "object" &&
    value !== null &&
    "type" in value &&
    (value as VariableAlias).type === "VARIABLE_ALIAS"
  );
}

export async function resolveAliasValue(
  value: VariableValue,
  modeId: string,
  depth = 0
): Promise<VariableValue> {
  if (depth > 20) return value;
  if (!isAlias(value)) return value;
  const target = await figma.variables.getVariableByIdAsync(value.id);
  if (!target) return value;
  const nested = target.valuesByMode[modeId];
  if (nested === undefined) {
    const firstMode = Object.keys(target.valuesByMode)[0];
    if (!firstMode) return value;
    return resolveAliasValue(target.valuesByMode[firstMode], firstMode, depth + 1);
  }
  return resolveAliasValue(nested, modeId, depth + 1);
}

export function figmaValueToIr(
  raw: VariableValue,
  resolvedType: FigmaResolvedType,
  nameById?: Map<string, string>
): IrValue {
  if (isAlias(raw)) {
    return {
      kind: "alias",
      variableId: raw.id,
      variableName: nameById?.get(raw.id),
    };
  }
  switch (resolvedType) {
    case "COLOR": {
      const c = raw as RGB | RGBA;
      return {
        kind: "color",
        r: c.r,
        g: c.g,
        b: c.b,
        a: "a" in c ? c.a : 1,
      };
    }
    case "BOOLEAN":
      return { kind: "boolean", value: Boolean(raw) };
    case "STRING":
    case "EASING":
    case "TIMING":
      return { kind: "string", value: String(raw) };
    case "FLOAT":
      return { kind: "float", value: Number(raw) };
  }
}

export function displayIrValue(value: IrValue): string {
  switch (value.kind) {
    case "color":
      return rgbaToCss(value);
    case "boolean":
      return String(value.value);
    case "string":
      return value.value;
    case "float":
      return String(value.value);
    case "alias":
      return value.variableName
        ? `→ ${value.variableName}`
        : `→ ${value.variableId}`;
  }
}

function readLayerFromDescription(description: string): LayerTag | null {
  const m = description.match(/\[layer:(primitive|semantic|component)\]/i);
  if (!m) return null;
  return m[1].toLowerCase() as LayerTag;
}

export function encodeLayerInDescription(
  description: string,
  layer: LayerTag
): string {
  const cleaned = description.replace(/\s*\[layer:(primitive|semantic|component)\]\s*/gi, "").trim();
  if (layer === "untagged") return cleaned;
  return cleaned ? `${cleaned} [layer:${layer}]` : `[layer:${layer}]`;
}

export async function loadTokenGraph(): Promise<TokenGraph> {
  const collections = await figma.variables.getLocalVariableCollectionsAsync();
  const allVars = await figma.variables.getLocalVariablesAsync();
  const nameById = new Map(allVars.map((v) => [v.id, v.name]));

  const tokens: IrToken[] = [];

  for (const variable of allVars) {
    const collection = collections.find(
      (c) => c.id === variable.variableCollectionId
    );
    if (!collection) continue;

    const path = pathFromName(variable.name);
    const explicit = readLayerFromDescription(variable.description);
    const layer = inferLayerTag(path, explicit);

    const valuesByMode: Record<string, IrValue> = {};
    for (const mode of collection.modes) {
      const raw = variable.valuesByMode[mode.modeId];
      if (raw === undefined) continue;
      valuesByMode[mode.modeId] = figmaValueToIr(
        raw,
        normalizeResolvedType(variable.resolvedType),
        nameById
      );
    }

    tokens.push({
      id: variable.id,
      name: variable.name,
      path,
      collectionId: collection.id,
      collectionName: collection.name,
      resolvedType: normalizeResolvedType(variable.resolvedType),
      scopes: [...variable.scopes],
      description: variable.description,
      layer,
      valuesByMode,
    });
  }

  return {
    fileName: figma.root.name || "untitled",
    fileKey: figma.fileKey ?? null,
    exportedAt: new Date().toISOString(),
    collections: collections.map((c) => ({
      id: c.id,
      name: c.name,
      modes: c.modes.map((m) => ({ modeId: m.modeId, name: m.name })),
      variableIds: allVars
        .filter((v) => v.variableCollectionId === c.id)
        .map((v) => v.id),
    })),
    tokens,
  };
}

export function graphToCurrentTree(graph: TokenGraph): TokenTree {
  const collections = graph.collections.map((c) => ({
    name: c.name,
    modes: c.modes,
    tokens: graph.tokens.filter((t) => t.collectionId === c.id),
  }));
  return buildCombinedTree(collections);
}

export async function buildAliasChain(
  variableId: string,
  modeId: string
): Promise<{ id: string; name: string }[]> {
  const chain: { id: string; name: string }[] = [];
  let currentId: string | null = variableId;
  let guard = 0;
  while (currentId && guard++ < 20) {
    const v = await figma.variables.getVariableByIdAsync(currentId);
    if (!v) break;
    chain.push({ id: v.id, name: v.name });
    const raw = v.valuesByMode[modeId];
    if (!raw || !isAlias(raw)) break;
    currentId = raw.id;
  }
  return chain;
}

export function leavesToFlatTree(leaves: Array<{ path: string[]; leaf: TokenLeaf }>): TokenTree {
  const tree: TokenTree = {};
  for (const { path, leaf } of leaves) {
    setPath(tree, path, leaf);
  }
  return tree;
}

/** Pure helper for tests: IR graph from fixture-like data */
export function makeGraphFromLeaves(
  fileName: string,
  tokens: IrToken[],
  collectionName = "Tokens"
): TokenGraph {
  const collectionId = "col-1";
  const modeId = "mode-1";
  return {
    fileName,
    fileKey: null,
    exportedAt: "2026-01-01T00:00:00.000Z",
    collections: [
      {
        id: collectionId,
        name: collectionName,
        modes: [{ modeId, name: "Default" }],
        variableIds: tokens.map((t) => t.id),
      },
    ],
    tokens: tokens.map((t) => ({
      ...t,
      collectionId,
      collectionName,
      valuesByMode: t.valuesByMode,
    })),
  };
}

export { toTokenLeaf, flattenLeaves };
