export function sanitizeKey(segment: string): string {
  return segment.trim().replace(/\s+/g, "-") || "unnamed";
}

export function pathFromName(name: string): string[] {
  return name
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function nameFromPath(path: string[]): string {
  return path.join("/");
}

export function slug(name: string): string {
  return name.trim().replace(/\s+/g, "-").toLowerCase() || "tokens";
}
