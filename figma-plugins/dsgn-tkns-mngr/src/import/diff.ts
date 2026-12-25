import type { TokenLeaf, TokenTree } from "../types/domain";
import { flattenLeaves, isLeaf } from "../core/tree";

export type DiffStatus =
  | "create"
  | "update"
  | "unchanged"
  | "conflict"
  | "broken-alias";

export interface DiffItem {
  path: string;
  status: DiffStatus;
  message?: string;
  incoming?: string;
  current?: string;
}

export interface DiffReport {
  items: DiffItem[];
  counts: Record<DiffStatus, number>;
}

function pathKey(path: string[]): string {
  return path.join("/");
}

function leafDisplay(leaf: TokenLeaf): string {
  return `${leaf.$type}:${JSON.stringify(leaf.$value)}`;
}

function isBrokenAlias(leaf: TokenLeaf): boolean {
  if (typeof leaf.$value !== "string") return false;
  return (
    leaf.$value.startsWith("{alias:") ||
    (leaf.$value.startsWith("{") &&
      leaf.$value.endsWith("}") &&
      Boolean(leaf.$extensions?.["com.figma"]?.aliasTo))
  );
}

/**
 * Compare incoming description tree against current tree (both DTCG-like).
 * Conflict = same path, both exist, values differ AND incoming has no clear win
 * (we treat value mismatch as update; conflict reserved for type mismatch).
 */
export function diffTokenTrees(
  current: TokenTree,
  incoming: TokenTree
): DiffReport {
  const cur = new Map(
    flattenLeaves(current).map((x) => [pathKey(x.path), x.leaf])
  );
  const inc = new Map(
    flattenLeaves(incoming).map((x) => [pathKey(x.path), x.leaf])
  );

  const items: DiffItem[] = [];
  const allKeys = new Set([...cur.keys(), ...inc.keys()]);

  for (const key of [...allKeys].sort()) {
    const a = cur.get(key);
    const b = inc.get(key);

    if (!a && b) {
      if (isBrokenAlias(b) && String(b.$value).includes("alias:")) {
        items.push({
          path: key,
          status: "broken-alias",
          message: "Incoming alias could not be resolved to a local variable",
          incoming: leafDisplay(b),
        });
      } else {
        items.push({
          path: key,
          status: "create",
          incoming: leafDisplay(b),
        });
      }
      continue;
    }

    if (a && !b) {
      // Present only in current — not deleted by import (skip)
      continue;
    }

    if (a && b) {
      if (isBrokenAlias(b) && String(b.$value).startsWith("{alias:")) {
        items.push({
          path: key,
          status: "broken-alias",
          incoming: leafDisplay(b),
          current: leafDisplay(a),
        });
        continue;
      }
      if (a.$type !== b.$type) {
        items.push({
          path: key,
          status: "conflict",
          message: `Type mismatch: ${a.$type} vs ${b.$type}`,
          current: leafDisplay(a),
          incoming: leafDisplay(b),
        });
        continue;
      }
      if (JSON.stringify(a.$value) === JSON.stringify(b.$value)) {
        items.push({
          path: key,
          status: "unchanged",
          current: leafDisplay(a),
        });
      } else {
        items.push({
          path: key,
          status: "update",
          current: leafDisplay(a),
          incoming: leafDisplay(b),
        });
      }
    }
  }

  const counts: Record<DiffStatus, number> = {
    create: 0,
    update: 0,
    unchanged: 0,
    conflict: 0,
    "broken-alias": 0,
  };
  for (const item of items) counts[item.status]++;

  return { items, counts };
}

/** Extract a mode tree from combined collection/mode nesting if needed */
export function normalizeIncomingTree(raw: unknown): TokenTree {
  if (!raw || typeof raw !== "object") return {};
  const obj = raw as Record<string, unknown>;

  // Tokens Studio: strip $themes and use first set
  if ("$themes" in obj) {
    const sets = Object.entries(obj).filter(([k]) => !k.startsWith("$"));
    if (sets.length === 0) return {};
    const merged: TokenTree = {};
    for (const [, value] of sets) {
      if (value && typeof value === "object") {
        Object.assign(merged, value as TokenTree);
      }
    }
    return merged;
  }

  return obj as TokenTree;
}

export function stripMetaModes(tree: TokenTree): TokenTree {
  // If tree looks like collection → mode → tokens, flatten first collection's first mode for simple diffs
  const keys = Object.keys(tree);
  if (keys.length === 0) return tree;
  const first = tree[keys[0]];
  if (!first || isLeaf(first)) return tree;
  const modeKeys = Object.keys(first);
  if (modeKeys.length === 0) return tree;
  const maybeMode = first[modeKeys[0]];
  if (maybeMode && typeof maybeMode === "object" && !isLeaf(maybeMode as TokenTree)) {
    // Heuristic: nested two levels of groups — keep as-is for path-aware diff
  }
  return tree;
}
