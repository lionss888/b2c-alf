import type { TokenLeaf, TokenTree } from "../types/domain";
import { sanitizeKey } from "./path";

export function isLeaf(node: TokenLeaf | TokenTree): node is TokenLeaf {
  return "$value" in node;
}

export function setPath(tree: TokenTree, path: string[], leaf: TokenLeaf): void {
  let cursor: TokenTree = tree;
  for (let i = 0; i < path.length - 1; i++) {
    const key = sanitizeKey(path[i]);
    const next = cursor[key];
    if (!next || isLeaf(next)) {
      cursor[key] = {};
    }
    cursor = cursor[key] as TokenTree;
  }
  cursor[sanitizeKey(path[path.length - 1])] = leaf;
}

export function getPath(
  tree: TokenTree,
  path: string[]
): TokenLeaf | TokenTree | undefined {
  let cursor: TokenLeaf | TokenTree = tree;
  for (const segment of path) {
    if (isLeaf(cursor)) return undefined;
    cursor = cursor[sanitizeKey(segment)];
    if (cursor === undefined) return undefined;
  }
  return cursor;
}

/** Flatten token tree to path → leaf map */
export function flattenLeaves(
  tree: TokenTree,
  prefix: string[] = []
): Array<{ path: string[]; leaf: TokenLeaf }> {
  const out: Array<{ path: string[]; leaf: TokenLeaf }> = [];
  for (const [key, node] of Object.entries(tree)) {
    const next = [...prefix, key];
    if (isLeaf(node)) {
      out.push({ path: next, leaf: node });
    } else {
      out.push(...flattenLeaves(node, next));
    }
  }
  return out;
}
