/**
 * Design Tokens Manager — Figma plugin sandbox
 */

import { loadTokenGraph } from "./core/graph";
import {
  bindVariableToSelection,
  buildSelectionSummary,
  findUsagesOnPage,
  linkAliasVariables,
  selectNodesByIds,
  unbindPaintField,
} from "./crud/bind";
import {
  createCollection,
  createMode,
  createVariable,
  deleteCollection,
  deleteMode,
  deleteVariable,
  getTokenDetail,
  listTokenItems,
  renameCollection,
  renameMode,
  setVariableValue,
  updateVariableMeta,
} from "./crud/variables";
import { exportFormats } from "./export/adapters";
import { runImportApply, runImportDiff } from "./import/apply";
import { DEFAULT_SETTINGS, type PluginSettings } from "./types/domain";
import type { PluginToUi, ScanSummary, UiToPlugin } from "./types/messages";

declare const __html__: string;

figma.showUI(__html__, { width: 760, height: 640, themeColors: true });

let settings: PluginSettings = { ...DEFAULT_SETTINGS };

function post(msg: PluginToUi) {
  figma.ui.postMessage(msg);
}

function postError(err: unknown) {
  const message = err instanceof Error ? err.message : String(err);
  figma.notify(`Error: ${message}`, { error: true });
  post({ type: "error", message });
}

async function scanSummary(): Promise<ScanSummary> {
  try {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    const vars = await figma.variables.getLocalVariablesAsync();
    const summary: ScanSummary = {
      fileName: figma.root.name || "untitled",
      collectionCount: collections.length,
      variableCount: vars.length,
      collections: collections.map((c) => ({
        id: c.id,
        name: c.name,
        modes: c.modes.map((m) => ({ modeId: m.modeId, name: m.name })),
        variableCount: vars.filter((v) => v.variableCollectionId === c.id)
          .length,
      })),
      preflight: collections.length === 0 ? "empty" : "ok",
      preflightMessage:
        collections.length === 0
          ? "No local Variable Collections. Create one in Browse or in Figma Variables."
          : undefined,
    };
    return summary;
  } catch (err) {
    return {
      fileName: figma.root.name || "untitled",
      collectionCount: 0,
      variableCount: 0,
      collections: [],
      preflight: "error",
      preflightMessage:
        err instanceof Error ? err.message : "Variables API unavailable",
    };
  }
}

async function refreshTokens(collectionId?: string, query?: string) {
  const tokens = await listTokenItems(collectionId, query);
  const summary = await scanSummary();
  post({
    type: "tokens-result",
    tokens,
    collections: summary.collections,
  });
}

figma.ui.onmessage = async (msg: UiToPlugin) => {
  try {
    switch (msg.type) {
      case "close":
        figma.closePlugin();
        return;

      case "ready":
      case "scan": {
        const summary = await scanSummary();
        post({ type: "scan-result", summary });
        await refreshTokens();
        return;
      }

      case "list-tokens":
        await refreshTokens(msg.collectionId, msg.query);
        return;

      case "get-token": {
        const token = await getTokenDetail(msg.variableId);
        post({ type: "token-detail", token });
        return;
      }

      case "crud-create-collection": {
        await createCollection(msg.name, msg.initialModeName || "Mode 1");
        figma.notify(`Collection “${msg.name}” created`);
        post({ type: "crud-ok", message: "Collection created" });
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "crud-rename-collection": {
        await renameCollection(msg.collectionId, msg.name);
        post({ type: "crud-ok", message: "Collection renamed" });
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "crud-delete-collection": {
        await deleteCollection(msg.collectionId);
        post({ type: "crud-ok", message: "Collection deleted" });
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "crud-create-mode": {
        await createMode(msg.collectionId, msg.name);
        post({ type: "crud-ok", message: "Mode created" });
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "crud-rename-mode": {
        await renameMode(msg.collectionId, msg.modeId, msg.name);
        post({ type: "crud-ok", message: "Mode renamed" });
        post({ type: "scan-result", summary: await scanSummary() });
        return;
      }

      case "crud-delete-mode": {
        await deleteMode(msg.collectionId, msg.modeId);
        post({ type: "crud-ok", message: "Mode deleted" });
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "crud-create-variable": {
        await createVariable(
          msg.collectionId,
          msg.name,
          msg.resolvedType,
          msg.description || "",
          msg.layer || "untagged"
        );
        figma.notify(`Token “${msg.name}” created`);
        post({ type: "crud-ok", message: "Variable created" });
        await refreshTokens(msg.collectionId);
        return;
      }

      case "crud-update-variable": {
        await updateVariableMeta(msg.variableId, {
          name: msg.name,
          description: msg.description,
          layer: msg.layer,
          scopes: msg.scopes as VariableScope[] | undefined,
        });
        post({ type: "crud-ok", message: "Variable updated" });
        const token = await getTokenDetail(msg.variableId);
        post({ type: "token-detail", token });
        await refreshTokens();
        return;
      }

      case "crud-delete-variable": {
        await deleteVariable(msg.variableId);
        post({ type: "crud-ok", message: "Variable deleted" });
        await refreshTokens();
        return;
      }

      case "crud-set-value": {
        const warning = await setVariableValue(
          msg.variableId,
          msg.modeId,
          msg.value
        );
        if (warning) post({ type: "layer-warning", message: warning });
        post({ type: "crud-ok", message: "Value updated" });
        const token = await getTokenDetail(msg.variableId);
        post({ type: "token-detail", token });
        await refreshTokens();
        return;
      }

      case "export": {
        post({ type: "progress", phase: "reading" });
        const graph = await loadTokenGraph();
        if (graph.tokens.length === 0) {
          post({
            type: "error",
            message: "No local Variables to export.",
          });
          return;
        }
        post({ type: "progress", phase: "building" });
        const files = exportFormats(graph, {
          formats: msg.formats,
          packing: msg.packing,
          descriptionFormat: msg.descriptionFormat,
          cssPrefix: msg.cssPrefix ?? settings.cssPrefix,
          colorOutput: msg.colorOutput ?? settings.colorOutput,
          dimensionUnit: msg.dimensionUnit ?? settings.dimensionUnit,
        });
        post({
          type: "export-result",
          payload: {
            files: files.map((f) => ({ name: f.name, content: f.content })),
            preview: files[0]?.content.slice(0, 6000) || "",
            meta: {
              fileName: graph.fileName,
              formats: msg.formats,
              tokenCount: graph.tokens.length,
            },
          },
        });
        figma.notify(
          `Exported ${files.length} file(s), ${graph.tokens.length} tokens`
        );
        return;
      }

      case "import-diff": {
        post({ type: "progress", phase: "diffing" });
        const report = await runImportDiff(msg.json, msg.descriptionFormat);
        post({ type: "import-diff-result", report });
        return;
      }

      case "import-apply": {
        post({ type: "progress", phase: "applying" });
        const result = await runImportApply(
          msg.json,
          msg.descriptionFormat,
          msg.skipConflicts
        );
        post({ type: "import-apply-result", ...result });
        figma.notify(result.message);
        post({ type: "scan-result", summary: await scanSummary() });
        await refreshTokens();
        return;
      }

      case "get-settings":
        post({ type: "settings", settings });
        return;

      case "set-settings":
        settings = { ...msg.settings };
        post({ type: "settings", settings });
        post({ type: "crud-ok", message: "Settings saved" });
        return;

      case "get-selection": {
        post({
          type: "selection-changed",
          selection: await buildSelectionSummary(),
        });
        return;
      }

      case "bind-variable": {
        const message = await bindVariableToSelection(
          msg.variableId,
          msg.target
        );
        figma.notify(message);
        post({ type: "crud-ok", message });
        post({
          type: "selection-changed",
          selection: await buildSelectionSummary(),
        });
        return;
      }

      case "unbind-variable": {
        const message = await unbindPaintField(msg.nodeId, msg.field);
        figma.notify(message);
        post({ type: "crud-ok", message });
        post({
          type: "selection-changed",
          selection: await buildSelectionSummary(),
        });
        return;
      }

      case "find-usages": {
        post({ type: "progress", phase: "scanning canvas" });
        const result = await findUsagesOnPage(msg.variableId);
        const count = await selectNodesByIds(result.nodeIds);
        post({
          type: "find-usages-result",
          payload: {
            variableId: msg.variableId,
            nodeIds: result.nodeIds,
            truncated: result.truncated,
            scanned: result.scanned,
          },
        });
        const suffix = result.truncated ? " (scan truncated)" : "";
        figma.notify(
          count > 0
            ? `Found ${count} usage(s)${suffix}`
            : `No usages on this page${suffix}`
        );
        post({
          type: "selection-changed",
          selection: await buildSelectionSummary(),
        });
        return;
      }

      case "link-alias": {
        const { warning } = await linkAliasVariables(
          msg.fromId,
          msg.toId,
          msg.modeId
        );
        if (warning) post({ type: "layer-warning", message: warning });
        post({
          type: "link-alias-ok",
          fromId: msg.fromId,
          toId: msg.toId,
          warning: warning || undefined,
        });
        figma.notify("Alias linked");
        const token = await getTokenDetail(msg.fromId);
        post({ type: "token-detail", token });
        await refreshTokens();
        return;
      }

      default:
        return;
    }
  } catch (err) {
    postError(err);
  }
};

figma.on("selectionchange", () => {
  void buildSelectionSummary()
    .then((selection) => post({ type: "selection-changed", selection }))
    .catch((err) => postError(err));
});

// Initial preflight
void (async () => {
  const summary = await scanSummary();
  post({ type: "scan-result", summary });
  if (summary.preflight === "ok") {
    await refreshTokens();
  }
  post({
    type: "selection-changed",
    selection: await buildSelectionSummary(),
  });
})();
