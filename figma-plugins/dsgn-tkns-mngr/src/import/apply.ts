import { parseCssColor } from "../converter/color";
import { flattenLeaves, isLeaf } from "../core/tree";
import type { DescriptionFormatId, TokenLeaf, TokenTree } from "../types/domain";
import { diffTokenTrees, type DiffReport } from "./diff";
import { parseDescriptionJson } from "./parse";
import { graphToCurrentTree, loadTokenGraph } from "../core/graph";
import {
  createCollection,
  createVariable,
  setVariableValue,
  updateVariableMeta,
} from "../crud/variables";

function findVariableByName(
  vars: Variable[],
  name: string
): Variable | undefined {
  return vars.find((v) => v.name === name);
}

function leafToSetValue(
  leaf: TokenLeaf,
  resolvedType: VariableResolvedDataType
):
  | { kind: "color"; r: number; g: number; b: number; a: number }
  | { kind: "float"; value: number }
  | { kind: "string"; value: string }
  | { kind: "boolean"; value: boolean }
  | null {
  if (typeof leaf.$value === "string" && leaf.$value.startsWith("{")) {
    return null; // alias handled separately
  }
  if (resolvedType === "COLOR" && typeof leaf.$value === "string") {
    const c = parseCssColor(leaf.$value);
    if (!c) return null;
    return { kind: "color", r: c.r, g: c.g, b: c.b, a: c.a ?? 1 };
  }
  if (resolvedType === "BOOLEAN") {
    return { kind: "boolean", value: Boolean(leaf.$value) };
  }
  if (resolvedType === "FLOAT") {
    const n =
      typeof leaf.$value === "number"
        ? leaf.$value
        : Number(String(leaf.$value).replace(/px$/i, ""));
    if (Number.isNaN(n)) return null;
    return { kind: "float", value: n };
  }
  return { kind: "string", value: String(leaf.$value) };
}

function guessResolvedType(leaf: TokenLeaf): VariableResolvedDataType {
  switch (leaf.$type) {
    case "color":
      return "COLOR";
    case "boolean":
      return "BOOLEAN";
    case "string":
    case "fontFamily":
      return "STRING";
    default:
      return "FLOAT";
  }
}

/** Flatten combined collection/mode trees into name → leaf using deepest leaf paths */
export function extractImportLeaves(tree: TokenTree): Array<{
  name: string;
  leaf: TokenLeaf;
}> {
  const flat = flattenLeaves(tree);
  // If paths look like Collection/Mode/token..., strip first two segments when middle looks like mode group
  return flat.map(({ path, leaf }) => {
    let namePath = path;
    if (path.length >= 3) {
      // Heuristic: drop collection + mode for combined exports
      namePath = path.slice(2);
    }
    return { name: namePath.join("/"), leaf };
  });
}

export async function runImportDiff(
  json: string,
  descriptionFormat: DescriptionFormatId
): Promise<DiffReport> {
  const incoming = parseDescriptionJson(json, descriptionFormat);
  const graph = await loadTokenGraph();
  const current = graphToCurrentTree(graph);
  return diffTokenTrees(current, incoming);
}

export async function runImportApply(
  json: string,
  descriptionFormat: DescriptionFormatId,
  skipConflicts: boolean
): Promise<{ applied: number; skipped: number; message: string }> {
  const incoming = parseDescriptionJson(json, descriptionFormat);
  const report = await runImportDiff(json, descriptionFormat);

  let collections = await figma.variables.getLocalVariableCollectionsAsync();
  let allVars = await figma.variables.getLocalVariablesAsync();

  let collection = collections[0];
  if (!collection) {
    collection = await createCollection("Imported", "Default");
    collections = await figma.variables.getLocalVariableCollectionsAsync();
    collection = collections[0];
  }

  const modeId = collection.modes[0]?.modeId;
  if (!modeId) throw new Error("Collection has no modes");

  const leaves = extractImportLeaves(incoming);
  let applied = 0;
  let skipped = 0;

  const conflictPaths = new Set(
    report.items.filter((i) => i.status === "conflict").map((i) => i.path)
  );

  for (const { name, leaf } of leaves) {
    if (!name) {
      skipped++;
      continue;
    }
    if (skipConflicts && conflictPaths.has(name)) {
      skipped++;
      continue;
    }
    // Also skip if full path conflict in combined tree
    const conflictHit = report.items.some(
      (i) =>
        i.status === "conflict" &&
        (i.path === name || i.path.endsWith("/" + name) || i.path.endsWith(name))
    );
    if (skipConflicts && conflictHit) {
      skipped++;
      continue;
    }
    if (report.items.some((i) => i.status === "broken-alias" && i.path.includes(name))) {
      skipped++;
      continue;
    }

    let variable = findVariableByName(allVars, name);
    const resolvedType = guessResolvedType(leaf);

    if (!variable) {
      variable = await createVariable(
        collection.id,
        name,
        resolvedType === "COLOR" ||
          resolvedType === "FLOAT" ||
          resolvedType === "STRING" ||
          resolvedType === "BOOLEAN"
          ? resolvedType
          : "STRING",
        leaf.$description || ""
      );
      allVars = await figma.variables.getLocalVariablesAsync();
    } else if (leaf.$description) {
      await updateVariableMeta(variable.id, {
        description: leaf.$description,
      });
    }

    const setVal = leafToSetValue(leaf, variable.resolvedType);
    if (setVal) {
      await setVariableValue(variable.id, modeId, setVal);
      applied++;
    } else if (
      typeof leaf.$value === "string" &&
      leaf.$value.startsWith("{") &&
      leaf.$value.endsWith("}")
    ) {
      const ref = leaf.$value.slice(1, -1).replace(/\./g, "/");
      const target =
        findVariableByName(allVars, ref) ||
        findVariableByName(allVars, ref.replace(/\./g, "/"));
      if (target) {
        await setVariableValue(variable.id, modeId, {
          kind: "alias",
          variableId: target.id,
        });
        applied++;
      } else {
        skipped++;
      }
    } else {
      skipped++;
    }
  }

  return {
    applied,
    skipped,
    message: `Applied ${applied}, skipped ${skipped}`,
  };
}

export { isLeaf };
