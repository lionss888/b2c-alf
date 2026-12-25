/** Compatibility shim — re-exports graph/export helpers used by older entrypoints */
import { loadTokenGraph, graphToCurrentTree } from "../core/graph";
import { exportFormats } from "../export/adapters";
import type { ExportPayload, TokenTree } from "../types/domain";
import { buildCollectionModeTrees } from "../export/irToLeaf";
import { sanitizeKey } from "../core/path";

export async function exportAllVariables(): Promise<ExportPayload> {
  const graph = await loadTokenGraph();
  const collectionExports = graph.collections.map((c) => {
    const tokens = graph.tokens.filter((t) => t.collectionId === c.id);
    return {
      collectionId: c.id,
      collectionName: c.name,
      modes: c.modes,
      tokensByMode: buildCollectionModeTrees(tokens, c.modes),
      variableCount: tokens.length,
    };
  });
  return {
    fileName: graph.fileName,
    fileKey: graph.fileKey,
    exportedAt: graph.exportedAt || new Date().toISOString(),
    collections: collectionExports,
    combined: graphToCurrentTree(graph),
  };
}

export function buildModeFiles(
  payload: ExportPayload
): { name: string; json: string }[] {
  const files: { name: string; json: string }[] = [];
  for (const c of payload.collections) {
    for (const [modeName, tree] of Object.entries(c.tokensByMode)) {
      files.push({
        name: `${sanitizeKey(c.collectionName)}.${sanitizeKey(modeName)}.tokens.json`,
        json: JSON.stringify(tree, null, 2),
      });
    }
  }
  files.push({
    name: "all.tokens.json",
    json: JSON.stringify(payload.combined, null, 2),
  });
  files.push({
    name: "manifest.json",
    json: JSON.stringify(
      {
        fileName: payload.fileName,
        fileKey: payload.fileKey,
        exportedAt: payload.exportedAt,
        collections: payload.collections.map((c) => ({
          id: c.collectionId,
          name: c.collectionName,
          modes: c.modes,
          variableCount: c.variableCount,
        })),
      },
      null,
      2
    ),
  });
  return files;
}

export { loadTokenGraph, exportFormats };
export type { TokenTree };
