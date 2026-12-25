/** Convert RGB(A) 0–1 channels to CSS hex / rgba */

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a?: number;
}

export function rgbaToCss(
  color: RgbaColor,
  prefer: "hex" | "rgba" = "hex"
): string {
  const r = Math.round(clamp01(color.r) * 255);
  const g = Math.round(clamp01(color.g) * 255);
  const b = Math.round(clamp01(color.b) * 255);
  const a = color.a !== undefined ? clamp01(color.a) : 1;

  if (prefer === "rgba" || a < 1) {
    const alpha = Math.round(a * 1000) / 1000;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function parseCssColor(input: string): RgbaColor | null {
  const hex = input.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) {
      h = h
        .split("")
        .map((c) => c + c)
        .join("");
    }
    return {
      r: parseInt(h.slice(0, 2), 16) / 255,
      g: parseInt(h.slice(2, 4), 16) / 255,
      b: parseInt(h.slice(4, 6), 16) / 255,
      a: 1,
    };
  }
  const rgba = input
    .trim()
    .match(
      /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i
    );
  if (rgba) {
    return {
      r: Number(rgba[1]) / 255,
      g: Number(rgba[2]) / 255,
      b: Number(rgba[3]) / 255,
      a: rgba[4] !== undefined ? Number(rgba[4]) : 1,
    };
  }
  return null;
}

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function toHex(n: number): string {
  return n.toString(16).padStart(2, "0");
}
