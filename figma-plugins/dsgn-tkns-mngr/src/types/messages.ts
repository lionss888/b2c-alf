import type {
  DescriptionFormatId,
  FormatId,
  LayerTag,
  PackingMode,
  PluginSettings,
  FigmaResolvedType,
} from "./domain";

export type NavTab = "browse" | "canvas" | "import" | "export" | "settings";

export interface SelectionBinding {
  nodeId: string;
  nodeName: string;
  field: string;
  variableId: string;
  variableName?: string;
}

export interface SelectionSummary {
  nodeCount: number;
  nodeNames: string[];
  bindings: SelectionBinding[];
  message?: string;
}

export interface FindUsagesPayload {
  variableId: string;
  nodeIds: string[];
  truncated: boolean;
  scanned: number;
}

export type ViewMode = "free" | "structured";

export interface ModeInfo {
  modeId: string;
  name: string;
}

export interface CollectionSummary {
  id: string;
  name: string;
  modes: ModeInfo[];
  variableCount: number;
}

export interface TokenListItem {
  id: string;
  name: string;
  path: string[];
  collectionId: string;
  collectionName: string;
  resolvedType: FigmaResolvedType;
  scopes: string[];
  description: string;
  layer: LayerTag;
  valuesPreview: Record<string, string>;
  aliasToId: string | null;
  aliasToName: string | null;
}

export interface TokenDetail extends TokenListItem {
  valuesByMode: Record<
    string,
    | { kind: "raw"; display: string; raw: unknown }
    | { kind: "alias"; aliasId: string; aliasName: string; resolvedDisplay: string }
  >;
  aliasChain: { id: string; name: string }[];
}

export interface ScanSummary {
  fileName: string;
  collectionCount: number;
  variableCount: number;
  collections: CollectionSummary[];
  preflight: "ok" | "empty" | "error";
  preflightMessage?: string;
}

export interface DiffItem {
  path: string;
  status: "create" | "update" | "unchanged" | "conflict" | "broken-alias";
  message?: string;
  incoming?: string;
  current?: string;
}

export interface DiffReport {
  items: DiffItem[];
  counts: Record<DiffItem["status"], number>;
}

export interface ExportResultPayload {
  files: { name: string; content: string }[];
  preview: string;
  meta: {
    fileName: string;
    formats: FormatId[];
    tokenCount: number;
  };
}

/** UI → Plugin */
export type UiToPlugin =
  | { type: "ready" }
  | { type: "scan" }
  | { type: "list-tokens"; collectionId?: string; query?: string }
  | { type: "get-token"; variableId: string }
  | {
      type: "crud-create-collection";
      name: string;
      initialModeName?: string;
    }
  | { type: "crud-rename-collection"; collectionId: string; name: string }
  | { type: "crud-delete-collection"; collectionId: string }
  | {
      type: "crud-create-mode";
      collectionId: string;
      name: string;
    }
  | {
      type: "crud-rename-mode";
      collectionId: string;
      modeId: string;
      name: string;
    }
  | {
      type: "crud-delete-mode";
      collectionId: string;
      modeId: string;
    }
  | {
      type: "crud-create-variable";
      collectionId: string;
      name: string;
      resolvedType: FigmaResolvedType;
      description?: string;
      layer?: LayerTag;
    }
  | {
      type: "crud-update-variable";
      variableId: string;
      name?: string;
      description?: string;
      layer?: LayerTag;
      scopes?: string[];
    }
  | { type: "crud-delete-variable"; variableId: string }
  | {
      type: "crud-set-value";
      variableId: string;
      modeId: string;
      value:
        | { kind: "color"; r: number; g: number; b: number; a: number }
        | { kind: "float"; value: number }
        | { kind: "string"; value: string }
        | { kind: "boolean"; value: boolean }
        | { kind: "alias"; variableId: string };
    }
  | {
      type: "export";
      formats: FormatId[];
      packing: PackingMode;
      descriptionFormat: DescriptionFormatId;
      cssPrefix?: string;
      colorOutput?: "hex" | "rgba";
      dimensionUnit?: "px" | "raw";
    }
  | {
      type: "import-diff";
      json: string;
      descriptionFormat: DescriptionFormatId;
    }
  | {
      type: "import-apply";
      json: string;
      descriptionFormat: DescriptionFormatId;
      skipConflicts: boolean;
    }
  | { type: "get-settings" }
  | { type: "set-settings"; settings: PluginSettings }
  | { type: "get-selection" }
  | {
      type: "bind-variable";
      variableId: string;
      target: "fill" | "stroke";
    }
  | {
      type: "unbind-variable";
      nodeId: string;
      field: string;
    }
  | { type: "find-usages"; variableId: string }
  | {
      type: "link-alias";
      fromId: string;
      toId: string;
      modeId?: string;
    }
  | { type: "close" };

/** Plugin → UI */
export type PluginToUi =
  | { type: "scan-result"; summary: ScanSummary }
  | {
      type: "tokens-result";
      tokens: TokenListItem[];
      collections: CollectionSummary[];
    }
  | { type: "token-detail"; token: TokenDetail }
  | { type: "crud-ok"; message?: string }
  | { type: "import-diff-result"; report: DiffReport }
  | {
      type: "import-apply-result";
      applied: number;
      skipped: number;
      message: string;
    }
  | { type: "export-result"; payload: ExportResultPayload }
  | { type: "settings"; settings: PluginSettings }
  | { type: "progress"; phase: string }
  | { type: "error"; message: string }
  | { type: "layer-warning"; message: string }
  | { type: "selection-changed"; selection: SelectionSummary }
  | { type: "find-usages-result"; payload: FindUsagesPayload }
  | {
      type: "link-alias-ok";
      fromId: string;
      toId: string;
      warning?: string;
    };
