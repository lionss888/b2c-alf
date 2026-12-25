import { encodeLayerInDescription, figmaValueToIr } from "../core/graph";
import { inferLayerTag, validateAliasLayers } from "../core/layers";
import { pathFromName } from "../core/path";
import { parseCssColor } from "../converter/color";
import type { FigmaResolvedType, LayerTag } from "../types/domain";
import { normalizeResolvedType } from "../types/domain";
import type { TokenDetail, TokenListItem } from "../types/messages";
import { buildAliasChain, displayIrValue } from "../core/graph";

export async function createCollection(
  name: string,
  initialModeName = "Mode 1"
): Promise<VariableCollection> {
  const collection = figma.variables.createVariableCollection(name);
  if (collection.modes[0]) {
    collection.renameMode(collection.modes[0].modeId, initialModeName);
  }
  return collection;
}

export async function renameCollection(
  collectionId: string,
  name: string
): Promise<void> {
  const c = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!c) throw new Error("Collection not found");
  c.name = name;
}

export async function deleteCollection(collectionId: string): Promise<void> {
  const c = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!c) throw new Error("Collection not found");
  c.remove();
}

export async function createMode(
  collectionId: string,
  name: string
): Promise<string> {
  const c = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!c) throw new Error("Collection not found");
  return c.addMode(name);
}

export async function renameMode(
  collectionId: string,
  modeId: string,
  name: string
): Promise<void> {
  const c = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!c) throw new Error("Collection not found");
  c.renameMode(modeId, name);
}

export async function deleteMode(
  collectionId: string,
  modeId: string
): Promise<void> {
  const c = await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!c) throw new Error("Collection not found");
  c.removeMode(modeId);
}

export async function createVariable(
  collectionId: string,
  name: string,
  resolvedType: FigmaResolvedType,
  description = "",
  layer: LayerTag = "untagged"
): Promise<Variable> {
  const collection =
    await figma.variables.getVariableCollectionByIdAsync(collectionId);
  if (!collection) throw new Error("Collection not found");
  const variable = figma.variables.createVariable(
    name,
    collection,
    resolvedType
  );
  const path = pathFromName(name);
  const effective = inferLayerTag(path, layer);
  variable.description = encodeLayerInDescription(description, effective);

  // Seed default value for first mode
  const modeId = collection.modes[0]?.modeId;
  if (modeId) {
    switch (resolvedType) {
      case "COLOR":
        variable.setValueForMode(modeId, { r: 0, g: 0, b: 0, a: 1 });
        break;
      case "FLOAT":
        variable.setValueForMode(modeId, 0);
        break;
      case "STRING":
        variable.setValueForMode(modeId, "");
        break;
      case "BOOLEAN":
        variable.setValueForMode(modeId, false);
        break;
    }
  }
  return variable;
}

export async function updateVariableMeta(
  variableId: string,
  patch: {
    name?: string;
    description?: string;
    layer?: LayerTag;
    scopes?: VariableScope[];
  }
): Promise<void> {
  const v = await figma.variables.getVariableByIdAsync(variableId);
  if (!v) throw new Error("Variable not found");
  if (patch.name !== undefined) v.name = patch.name;
  if (patch.scopes !== undefined) v.scopes = patch.scopes;
  if (patch.description !== undefined || patch.layer !== undefined) {
    const path = pathFromName(patch.name ?? v.name);
    const layer =
      patch.layer ??
      inferLayerTag(path, null);
    const base =
      patch.description !== undefined
        ? patch.description
        : v.description.replace(/\s*\[layer:(primitive|semantic|component)\]\s*/gi, "").trim();
    v.description = encodeLayerInDescription(base, layer);
  }
}

export async function deleteVariable(variableId: string): Promise<void> {
  const v = await figma.variables.getVariableByIdAsync(variableId);
  if (!v) throw new Error("Variable not found");
  v.remove();
}

export type SetValueInput =
  | { kind: "color"; r: number; g: number; b: number; a: number }
  | { kind: "float"; value: number }
  | { kind: "string"; value: string }
  | { kind: "boolean"; value: boolean }
  | { kind: "alias"; variableId: string };

export async function setVariableValue(
  variableId: string,
  modeId: string,
  value: SetValueInput
): Promise<string | null> {
  const v = await figma.variables.getVariableByIdAsync(variableId);
  if (!v) throw new Error("Variable not found");

  let warning: string | null = null;

  if (value.kind === "alias") {
    const target = await figma.variables.getVariableByIdAsync(value.variableId);
    if (!target) throw new Error("Alias target not found");
    if (target.resolvedType !== v.resolvedType) {
      throw new Error("Alias target must have the same type");
    }
    const sourceLayer = inferLayerTag(
      pathFromName(v.name),
      null
    );
    const targetLayer = inferLayerTag(pathFromName(target.name), null);
    warning = validateAliasLayers(sourceLayer, targetLayer);
    v.setValueForMode(modeId, figma.variables.createVariableAlias(target));
  } else if (value.kind === "color") {
    v.setValueForMode(modeId, {
      r: value.r,
      g: value.g,
      b: value.b,
      a: value.a,
    });
  } else if (value.kind === "float") {
    v.setValueForMode(modeId, value.value);
  } else if (value.kind === "string") {
    v.setValueForMode(modeId, value.value);
  } else {
    v.setValueForMode(modeId, value.value);
  }

  return warning;
}

export function parseValueInput(
  resolvedType: FigmaResolvedType,
  text: string
): SetValueInput {
  if (resolvedType === "COLOR") {
    const c = parseCssColor(text);
    if (!c) throw new Error("Invalid color (use #rrggbb or rgba())");
    return { kind: "color", r: c.r, g: c.g, b: c.b, a: c.a ?? 1 };
  }
  if (resolvedType === "BOOLEAN") {
    const lower = text.trim().toLowerCase();
    if (lower !== "true" && lower !== "false") {
      throw new Error("Boolean must be true or false");
    }
    return { kind: "boolean", value: lower === "true" };
  }
  if (resolvedType === "FLOAT") {
    const n = Number(text.replace(/px$/i, "").trim());
    if (Number.isNaN(n)) throw new Error("Invalid number");
    return { kind: "float", value: n };
  }
  return { kind: "string", value: text };
}

export async function listTokenItems(
  collectionId?: string,
  query?: string
): Promise<TokenListItem[]> {
  const graph = await import("../core/graph").then((m) => m.loadTokenGraph());
  let tokens = graph.tokens;
  if (collectionId) {
    tokens = tokens.filter((t) => t.collectionId === collectionId);
  }
  if (query) {
    const q = query.toLowerCase();
    tokens = tokens.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }

  return tokens.map((t) => {
    const valuesPreview: Record<string, string> = {};
    let aliasToId: string | null = null;
    let aliasToName: string | null = null;
    for (const [modeId, val] of Object.entries(t.valuesByMode)) {
      valuesPreview[modeId] = displayIrValue(val);
      if (val.kind === "alias") {
        aliasToId = val.variableId;
        aliasToName = val.variableName ?? null;
      }
    }
    return {
      id: t.id,
      name: t.name,
      path: t.path,
      collectionId: t.collectionId,
      collectionName: t.collectionName,
      resolvedType: t.resolvedType,
      scopes: t.scopes,
      description: t.description,
      layer: t.layer,
      valuesPreview,
      aliasToId,
      aliasToName,
    };
  });
}

export async function getTokenDetail(variableId: string): Promise<TokenDetail> {
  const items = await listTokenItems();
  const item = items.find((t) => t.id === variableId);
  if (!item) throw new Error("Variable not found");

  const v = await figma.variables.getVariableByIdAsync(variableId);
  if (!v) throw new Error("Variable not found");
  const collection = await figma.variables.getVariableCollectionByIdAsync(
    v.variableCollectionId
  );
  if (!collection) throw new Error("Collection not found");

  const allVars = await figma.variables.getLocalVariablesAsync();
  const nameById = new Map(allVars.map((x) => [x.id, x.name]));

  const valuesByMode: TokenDetail["valuesByMode"] = {};
  let aliasChain: { id: string; name: string }[] = [];

  for (const mode of collection.modes) {
    const raw = v.valuesByMode[mode.modeId];
    if (raw === undefined) continue;
    const resolvedType = normalizeResolvedType(v.resolvedType);
    const ir = figmaValueToIr(raw, resolvedType, nameById);
    if (ir.kind === "alias") {
      const resolved = await import("../core/graph").then((m) =>
        m.resolveAliasValue(raw, mode.modeId)
      );
      const resolvedIr = figmaValueToIr(resolved, resolvedType, nameById);
      valuesByMode[mode.modeId] = {
        kind: "alias",
        aliasId: ir.variableId,
        aliasName: ir.variableName || ir.variableId,
        resolvedDisplay: displayIrValue(resolvedIr),
      };
      if (aliasChain.length === 0) {
        aliasChain = await buildAliasChain(variableId, mode.modeId);
      }
    } else {
      valuesByMode[mode.modeId] = {
        kind: "raw",
        display: displayIrValue(ir),
        raw,
      };
    }
  }

  return { ...item, valuesByMode, aliasChain };
}
