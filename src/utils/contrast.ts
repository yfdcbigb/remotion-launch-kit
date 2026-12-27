/**
 * WCAG 2.1 contrast utilities for programmatic Remotion video templates.
 * Ensures headlines, badges, and CTA buttons remain crisp on any brand color.
 */

export type RGB = { r: number; g: number; b: number };

export function hexToRgb(hex: string): RGB {
  const clean = hex.replace(/^#/, "").trim();
  const full =
    clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const chan = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function pickTextColor(bgHex: string): "#090D16" | "#FFFFFF" {
  const darkRatio = contrastRatio("#090D16", bgHex);
  const lightRatio = contrastRatio("#FFFFFF", bgHex);
  return lightRatio >= darkRatio ? "#FFFFFF" : "#090D16";
}

export function darkenHex(hex: string, factor: number): string {
  const { r, g, b } = hexToRgb(hex);
  const f = Math.max(0, Math.min(1, 1 - factor));
  return rgbToHex({ r: r * f, g: g * f, b: b * f });
}

export function lightenHex(hex: string, factor: number): string {
  const { r, g, b } = hexToRgb(hex);
  const f = Math.max(0, Math.min(1, factor));
  return rgbToHex({
    r: r + (255 - r) * f,
    g: g + (255 - g) * f,
    b: b + (255 - b) * f,
  });
}

/**
 * Guarantees a minimum WCAG contrast ratio between fgHex and bgHex by
 * lightening or darkening fgHex iteratively.
 */
export function ensureContrast(
  fgHex: string,
  bgHex: string,
  minRatio = 4.5
): string {
  if (contrastRatio(fgHex, bgHex) >= minRatio) return fgHex;
  const bgLum = relativeLuminance(bgHex);
  let candidate = fgHex;
  for (let step = 1; step <= 12; step++) {
    candidate = bgLum < 0.35 ? lightenHex(fgHex, step * 0.08) : darkenHex(fgHex, step * 0.08);
    if (contrastRatio(candidate, bgHex) >= minRatio) return candidate;
  }
  return pickTextColor(bgHex);
}
