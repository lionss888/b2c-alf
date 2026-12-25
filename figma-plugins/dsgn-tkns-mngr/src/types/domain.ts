/** Shared domain model — Design Tokens Manager */

export type TokenType =
  | "color"
  | "number"
  | "string"
  | "boolean"
  | "dimension"
  | "fontFamily"
  | "fontWeight"
  | "opacity";

export type LayerTag = "primitive" | "semantic" | "component" | "untagged";

export type FormatId =
  | "dtcg"
  | "tokens-studio"
  | "style-dictionary"
  | "css-vars"
  | "tailwind-v3"
  | "tailwind-v4"
  | "scss-map";

export type DescriptionFormatId = "dtcg" | "tokens-studio" | "style-dictionary";

export type PackingMode = "single" | "per-mode";

export type FigmaResolvedType =
  | "COLOR"
  | "FLOAT"
  | "STRING"
  | "BOOLEAN"
  | "EASING"
  | "TIMING";

/** Narrow Figma's VariableResolvedDataType to our supported set */
export function normalizeResolvedType(
  type: string
): FigmaResolvedType {
  switch (type) {
    case "COLOR":
    case "FLOAT":
    case "STRING":
    case "BOOLEAN":
    case "EASING":
    case "TIMING":
      return type;
    default:
      return "STRING";
  }
}

export interface TokenLeaf {
  $type: TokenType;
  $value: string | number | boolean;
  $description?: string;
  $extensions?: {
    "com.figma"?: {
      scopes?: string[];
      variableId?: string;
      collectionId?: string;
      modeId?: string;
      layer?: LayerTag;
      aliasTo?: string;
    };
  };
}

export type TokenTree = { [key: string]: TokenLeaf | TokenTree };

/** Internal representation used by adapters */
export interface IrToken {
  id: string;
  name: string;
  path: string[];
  collectionId: string;
  collectionName: string;
  resolvedType: FigmaResolvedType;
  scopes: string[];
  description: string;
  layer: LayerTag;
  /** modeId → raw or alias */
  valuesByMode: Record<string, IrValue>;
}

export type IrValue =
  | { kind: "color"; r: number; g: number; b: number; a: number }
  | { kind: "float"; value: number }
  | { kind: "string"; value: string }
  | { kind: "boolean"; value: boolean }
  | { kind: "alias"; variableId: string; variableName?: string };

export interface IrMode {
  modeId: string;
  name: string;
}

export interface IrCollection {
  id: string;
  name: string;
  modes: IrMode[];
  variableIds: string[];
}

export interface TokenGraph {
  fileName: string;
  fileKey: string | null;
  collections: IrCollection[];
  tokens: IrToken[];
  exportedAt?: string;
}

export interface CollectionExport {
  collectionId: string;
  collectionName: string;
  modes: { modeId: string; name: string }[];
  tokensByMode: Record<string, TokenTree>;
  variableCount: number;
}

export interface ExportPayload {
  fileName: string;
  fileKey: string | null;
  exportedAt: string;
  collections: CollectionExport[];
  combined: TokenTree;
}

export interface ExportFile {
  name: string;
  content: string;
  mime?: string;
}

export interface PluginSettings {
  defaultDescriptionFormat: DescriptionFormatId;
  defaultExportFormats: FormatId[];
  packing: PackingMode;
  colorOutput: "hex" | "rgba";
  dimensionUnit: "px" | "raw";
  layerConvention: "prefix" | "manual";
  cssPrefix: string;
}

export const DEFAULT_SETTINGS: PluginSettings = {
  defaultDescriptionFormat: "dtcg",
  defaultExportFormats: ["dtcg", "css-vars"],
  packing: "single",
  colorOutput: "hex",
  dimensionUnit: "px",
  layerConvention: "prefix",
  cssPrefix: "",
};
