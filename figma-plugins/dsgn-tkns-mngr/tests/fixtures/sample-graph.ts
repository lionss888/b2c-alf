import type { IrToken, TokenGraph } from "../../src/types/domain";

const MODE = "mode-1";
const COL = "col-1";

function token(
  partial: Omit<IrToken, "collectionId" | "collectionName"> & {
    collectionId?: string;
    collectionName?: string;
  }
): IrToken {
  return {
    collectionId: COL,
    collectionName: "Tokens",
    ...partial,
  };
}

export const sampleTokens: IrToken[] = [
  token({
    id: "v-blue",
    name: "primitive/color/blue-500",
    path: ["primitive", "color", "blue-500"],
    resolvedType: "COLOR",
    scopes: ["ALL_FILLS"],
    description: "",
    layer: "primitive",
    valuesByMode: {
      [MODE]: { kind: "color", r: 0, g: 0.4, b: 1, a: 1 },
    },
  }),
  token({
    id: "v-bg",
    name: "semantic/color/bg-primary",
    path: ["semantic", "color", "bg-primary"],
    resolvedType: "COLOR",
    scopes: ["ALL_FILLS"],
    description: "",
    layer: "semantic",
    valuesByMode: {
      [MODE]: { kind: "alias", variableId: "v-blue", variableName: "primitive/color/blue-500" },
    },
  }),
  token({
    id: "v-space",
    name: "primitive/space/md",
    path: ["primitive", "space", "md"],
    resolvedType: "FLOAT",
    scopes: ["GAP"],
    description: "Medium spacing",
    layer: "primitive",
    valuesByMode: {
      [MODE]: { kind: "float", value: 16 },
    },
  }),
];

export const sampleGraph: TokenGraph = {
  fileName: "Demo",
  fileKey: null,
  exportedAt: "2026-01-01T00:00:00.000Z",
  collections: [
    {
      id: COL,
      name: "Tokens",
      modes: [{ modeId: MODE, name: "Default" }],
      variableIds: sampleTokens.map((t) => t.id),
    },
  ],
  tokens: sampleTokens,
};
