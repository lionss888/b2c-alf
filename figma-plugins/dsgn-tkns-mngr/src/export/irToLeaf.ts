import { rgbaToCss } from "../converter/color";
import { formatFloatValue, inferTokenType } from "../converter/infer";
import type {
  IrToken,
  IrValue,
  LayerTag,
  TokenLeaf,
  TokenTree,
} from "../types/domain";
import { setPath } from "../core/tree";
import { sanitizeKey } from "../core/path";

export interface LeafOptions {
  colorOutput?: "hex" | "rgba";
  dimensionUnit?: "px" | "raw";
  /** Keep alias as reference string instead of resolved value */
  preferAliasRef?: boolean;
}

export function irValueToDisplay(
  value: IrValue,
  token: IrToken,
  opts: LeafOptions = {}
): string {
  const colorOutput = opts.colorOutput ?? "hex";
  const dimensionUnit = opts.dimensionUnit ?? "px";
  switch (value.kind) {
    case "color":
      return rgbaToCss(value, colorOutput);
    case "boolean":
      return String(value.value);
    case "string":
      return value.value;
    case "float": {
      const t = inferTokenType(token.name, token.resolvedType, token.scopes);
      return String(formatFloatValue(value.value, t, dimensionUnit));
    }
    case "alias":
      return value.variableName
        ? `{${value.variableName}}`
        : `{alias:${value.variableId}}`;
  }
}

export function toTokenLeaf(
  token: IrToken,
  value: IrValue,
  modeId: string,
  opts: LeafOptions = {}
): TokenLeaf {
  const colorOutput = opts.colorOutput ?? "hex";
  const dimensionUnit = opts.dimensionUnit ?? "px";
  const tokenType = inferTokenType(
    token.name,
    token.resolvedType,
    token.scopes
  );

  let $value: string | number | boolean;
  let aliasTo: string | undefined;

  if (value.kind === "alias") {
    $value = value.variableName
      ? `{${value.variableName.replace(/\//g, ".")}}`
      : `{alias:${value.variableId}}`;
    aliasTo = value.variableId;
  } else if (value.kind === "color") {
    $value = rgbaToCss(value, colorOutput);
  } else if (value.kind === "boolean") {
    $value = value.value;
  } else if (value.kind === "string") {
    $value = value.value;
  } else {
    $value = formatFloatValue(value.value, tokenType, dimensionUnit);
  }

  const leaf: TokenLeaf = {
    $type: value.kind === "alias" ? "string" : tokenType,
    $value,
    ...(token.description ? { $description: token.description } : {}),
    $extensions: {
      "com.figma": {
        variableId: token.id,
        collectionId: token.collectionId,
        modeId,
        scopes: [...token.scopes],
        layer: token.layer,
        ...(aliasTo ? { aliasTo } : {}),
      },
    },
  };
  return leaf;
}

/** Build mode trees for a collection from IR tokens */
export function buildCollectionModeTrees(
  tokens: IrToken[],
  modes: { modeId: string; name: string }[],
  opts: LeafOptions = {}
): Record<string, TokenTree> {
  const tokensByMode: Record<string, TokenTree> = {};
  for (const mode of modes) {
    const tree: TokenTree = {};
    for (const token of tokens) {
      const value = token.valuesByMode[mode.modeId];
      if (!value) continue;
      const leaf = toTokenLeaf(token, value, mode.modeId, opts);
      setPath(tree, token.path.length ? token.path : [token.name], leaf);
    }
    tokensByMode[mode.name] = tree;
  }
  return tokensByMode;
}

export function buildCombinedTree(
  collections: Array<{
    name: string;
    modes: { modeId: string; name: string }[];
    tokens: IrToken[];
  }>,
  opts: LeafOptions = {}
): TokenTree {
  const combined: TokenTree = {};
  for (const c of collections) {
    const collKey = sanitizeKey(c.name);
    const byMode = buildCollectionModeTrees(c.tokens, c.modes, opts);
    combined[collKey] = {};
    for (const [modeName, tree] of Object.entries(byMode)) {
      (combined[collKey] as TokenTree)[sanitizeKey(modeName)] = tree;
    }
  }
  return combined;
}

export function groupTokensByLayer(
  tokens: IrToken[]
): Record<LayerTag, IrToken[]> {
  const groups: Record<LayerTag, IrToken[]> = {
    primitive: [],
    semantic: [],
    component: [],
    untagged: [],
  };
  for (const t of tokens) {
    groups[t.layer].push(t);
  }
  return groups;
}
