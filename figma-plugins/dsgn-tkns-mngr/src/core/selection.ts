/** Pure helpers for reading variable bindings from node-like structures */

export interface BoundVariableRef {
  nodeId: string;
  nodeName: string;
  field: string;
  variableId: string;
}

export interface NodeBoundSnapshot {
  id: string;
  name: string;
  /** Flat field → alias id (node-level boundVariables) */
  boundVariables?: Record<string, { id?: string; type?: string } | unknown>;
  fills?: ReadonlyArray<{
    type?: string;
    boundVariables?: Record<string, { id?: string }>;
  }>;
  strokes?: ReadonlyArray<{
    type?: string;
    boundVariables?: Record<string, { id?: string }>;
  }>;
}

function aliasId(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  const v = value as { id?: string; type?: string };
  if (typeof v.id === "string" && v.id.length > 0) return v.id;
  return null;
}

/**
 * Extract variable bindings from a node snapshot (fills/strokes color + node fields).
 */
export function extractBindingsFromNode(
  node: NodeBoundSnapshot
): BoundVariableRef[] {
  const out: BoundVariableRef[] = [];
  const seen = new Set<string>();

  const push = (field: string, variableId: string) => {
    const key = `${node.id}:${field}:${variableId}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      nodeId: node.id,
      nodeName: node.name,
      field,
      variableId,
    });
  };

  if (node.boundVariables) {
    for (const [field, raw] of Object.entries(node.boundVariables)) {
      if (Array.isArray(raw)) {
        for (const item of raw) {
          const id = aliasId(item);
          if (id) push(field, id);
        }
      } else {
        const id = aliasId(raw);
        if (id) push(field, id);
      }
    }
  }

  const paintLists: Array<{ kind: string; paints?: NodeBoundSnapshot["fills"] }> =
    [
      { kind: "fills", paints: node.fills },
      { kind: "strokes", paints: node.strokes },
    ];

  for (const { kind, paints } of paintLists) {
    if (!paints) continue;
    paints.forEach((paint, index) => {
      if (!paint?.boundVariables) return;
      for (const [field, raw] of Object.entries(paint.boundVariables)) {
        const id = aliasId(raw);
        if (id) push(`${kind}[${index}].${field}`, id);
      }
    });
  }

  return out;
}

export function extractBindingsFromNodes(
  nodes: NodeBoundSnapshot[]
): BoundVariableRef[] {
  return nodes.flatMap(extractBindingsFromNode);
}

export function uniqueVariableIds(bindings: BoundVariableRef[]): string[] {
  return [...new Set(bindings.map((b) => b.variableId))];
}
