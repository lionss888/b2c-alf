import {
  extractBindingsFromNode,
  type NodeBoundSnapshot,
} from "./selection";

export interface WalkNode extends NodeBoundSnapshot {
  children?: WalkNode[];
}

export interface FindUsagesOptions {
  maxDepth?: number;
  maxNodes?: number;
}

export interface FindUsagesResult {
  nodeIds: string[];
  scanned: number;
  truncated: boolean;
}

/**
 * Iterative DFS over a node tree looking for a variableId in bindings.
 * Caps depth and node count to avoid runaway walks.
 */
export function findNodesUsingVariable(
  roots: WalkNode[],
  variableId: string,
  options: FindUsagesOptions = {}
): FindUsagesResult {
  const maxDepth = options.maxDepth ?? 8;
  const maxNodes = options.maxNodes ?? 2000;
  const matches: string[] = [];
  const stack: Array<{ node: WalkNode; depth: number }> = roots.map((node) => ({
    node,
    depth: 0,
  }));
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

    const bindings = extractBindingsFromNode(current.node);
    if (bindings.some((b) => b.variableId === variableId)) {
      matches.push(current.node.id);
    }

    if (current.depth >= maxDepth) continue;
    const children = current.node.children;
    if (!children || children.length === 0) continue;
    for (let i = children.length - 1; i >= 0; i--) {
      stack.push({ node: children[i], depth: current.depth + 1 });
    }
  }

  return { nodeIds: matches, scanned, truncated };
}
