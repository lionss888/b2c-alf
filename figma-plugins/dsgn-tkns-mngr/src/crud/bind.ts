import {
  extractBindingsFromNodes,
  type NodeBoundSnapshot,
} from "../core/selection";
import type { SelectionSummary } from "../types/messages";
import { inferLayerTag, validateAliasLayers } from "../core/layers";
import { pathFromName } from "../core/path";
import { setVariableValue } from "./variables";

function paintSnapshot(
  paints: readonly Paint[] | typeof figma.mixed | undefined
): NodeBoundSnapshot["fills"] {
  if (!paints || paints === figma.mixed) return undefined;
  return paints.map((p) => ({
    type: p.type,
    boundVariables:
      "boundVariables" in p && p.boundVariables
        ? (p.boundVariables as Record<string, { id?: string }>)
        : undefined,
  }));
}

export function nodeToSnapshot(node: SceneNode): NodeBoundSnapshot {
  const snap: NodeBoundSnapshot = {
    id: node.id,
    name: node.name,
  };
  if ("boundVariables" in node && node.boundVariables) {
    snap.boundVariables = node.boundVariables as Record<
      string,
      { id?: string; type?: string } | unknown
    >;
  }
  if ("fills" in node) {
    snap.fills = paintSnapshot(node.fills as Paint[] | typeof figma.mixed);
  }
  if ("strokes" in node) {
    snap.strokes = paintSnapshot(node.strokes as Paint[] | typeof figma.mixed);
  }
  return snap;
}

export async function buildSelectionSummary(): Promise<SelectionSummary> {
  const selection = figma.currentPage.selection;
  if (selection.length === 0) {
    return {
      nodeCount: 0,
      nodeNames: [],
      bindings: [],
      message: "Select a layer on the canvas to inspect bound tokens.",
    };
  }

  const snapshots = selection.map(nodeToSnapshot);
  const raw = extractBindingsFromNodes(snapshots);
  const nameById = new Map<string, string>();
  const vars = await figma.variables.getLocalVariablesAsync();
  for (const v of vars) nameById.set(v.id, v.name);

  return {
    nodeCount: selection.length,
    nodeNames: selection.map((n) => n.name),
    bindings: raw.map((b) => ({
      ...b,
      variableName: nameById.get(b.variableId),
    })),
  };
}

export async function bindVariableToSelection(
  variableId: string,
  target: "fill" | "stroke"
): Promise<string> {
  const variable = await figma.variables.getVariableByIdAsync(variableId);
  if (!variable) throw new Error("Variable not found");
  if (variable.resolvedType !== "COLOR") {
    throw new Error("Only COLOR variables can bind to fill/stroke.");
  }

  const selection = figma.currentPage.selection;
  if (selection.length === 0) {
    throw new Error("Select at least one layer on the canvas.");
  }

  let applied = 0;
  for (const node of selection) {
    const key = target === "fill" ? "fills" : "strokes";
    if (!(key in node)) continue;
    const paints = (node as GeometryMixin)[key];
    if (!paints || paints === figma.mixed) continue;

    const next = paints.map((paint) => {
      if (paint.type !== "SOLID") return paint;
      return figma.variables.setBoundVariableForPaint(paint, "color", variable);
    });
    (node as GeometryMixin)[key] = next;
    applied += 1;
  }

  if (applied === 0) {
    throw new Error(
      "No compatible layers (need solid fill/stroke) in the selection."
    );
  }
  return `Bound ${variable.name} to ${target} on ${applied} layer(s).`;
}

export async function unbindPaintField(
  nodeId: string,
  field: string
): Promise<string> {
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node || !("fills" in node || "strokes" in node)) {
    throw new Error("Node not found or has no paints.");
  }

  const fillMatch = field.match(/^fills\[(\d+)\]\.color$/);
  const strokeMatch = field.match(/^strokes\[(\d+)\]\.color$/);
  if (!fillMatch && !strokeMatch) {
    throw new Error(
      `Unbind supports fill/stroke color fields only (got “${field}”).`
    );
  }

  const isFill = Boolean(fillMatch);
  const index = Number((fillMatch || strokeMatch)![1]);
  const key = isFill ? "fills" : "strokes";
  const paints = (node as GeometryMixin)[key];
  if (!paints || paints === figma.mixed || !paints[index]) {
    throw new Error("Paint index not found.");
  }
  const paint = paints[index];
  if (paint.type !== "SOLID") {
    throw new Error("Only solid paints can be unbound here.");
  }
  const nextPaint = figma.variables.setBoundVariableForPaint(
    paint,
    "color",
    null
  );
  const copy = [...paints];
  copy[index] = nextPaint;
  (node as GeometryMixin)[key] = copy;
  return `Unbound ${field} on “${node.name}”.`;
}

export async function findUsagesOnPage(variableId: string) {
  const maxDepth = 8;
  const maxNodes = 2000;
  const matches: string[] = [];
  const stack: Array<{ node: SceneNode; depth: number }> =
    figma.currentPage.children.map((node) => ({ node, depth: 0 }));
  let scanned = 0;
  let truncated = false;

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) break;
    scanned += 1;
    if (scanned > maxNodes) {
      truncated = true;
      break;
    }
    const bindings = extractBindingsFromNodes([nodeToSnapshot(current.node)]);
    if (bindings.some((b) => b.variableId === variableId)) {
      matches.push(current.node.id);
    }
    if (current.depth >= maxDepth) continue;
    if ("children" in current.node) {
      const kids = current.node.children;
      for (let i = kids.length - 1; i >= 0; i--) {
        stack.push({ node: kids[i], depth: current.depth + 1 });
      }
    }
  }

  return { nodeIds: matches, scanned, truncated };
}

export async function selectNodesByIds(nodeIds: string[]): Promise<number> {
  const nodes: SceneNode[] = [];
  for (const id of nodeIds) {
    const n = await figma.getNodeByIdAsync(id);
    if (n && n.type !== "DOCUMENT" && n.type !== "PAGE") {
      nodes.push(n as SceneNode);
    }
  }
  figma.currentPage.selection = nodes;
  if (nodes.length > 0) {
    figma.viewport.scrollAndZoomIntoView(nodes);
  }
  return nodes.length;
}

export async function linkAliasVariables(
  fromId: string,
  toId: string,
  modeId?: string
): Promise<{ warning: string | null }> {
  const from = await figma.variables.getVariableByIdAsync(fromId);
  const to = await figma.variables.getVariableByIdAsync(toId);
  if (!from || !to) throw new Error("Variable not found");
  if (from.resolvedType !== to.resolvedType) {
    throw new Error("Alias target must have the same type");
  }

  const collection = await figma.variables.getVariableCollectionByIdAsync(
    from.variableCollectionId
  );
  if (!collection) throw new Error("Collection not found");
  const targetMode =
    modeId ||
    collection.modes[0]?.modeId ||
    Object.keys(from.valuesByMode)[0];
  if (!targetMode) throw new Error("No mode available");

  const warning = validateAliasLayers(
    inferLayerTag(pathFromName(from.name), null),
    inferLayerTag(pathFromName(to.name), null)
  );

  await setVariableValue(fromId, targetMode, {
    kind: "alias",
    variableId: toId,
  });

  return { warning };
}
