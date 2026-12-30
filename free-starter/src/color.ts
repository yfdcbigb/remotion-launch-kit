type Channels = [number, number, number];

export const INK = "#17191E";
export const PAPER = "#FFFFFF";

const channels = (hex: string): Channels => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const luminance = (hex: string) => {
  const [r, g, b] = channels(hex).map((value) => {
    const unit = value / 255;
    return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
};

export const contrast = (a: string, b: string) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

export const mix = (from: string, to: string, amount: number) => {
  const target = channels(to);
  return `#${channels(from)
    .map((value, i) => Math.round(value + (target[i] - value) * amount))
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("")}`;
};

/** Ink or white, whichever reads better on the given color. */
export const textOn = (surface: string) =>
  contrast(INK, surface) >= contrast(PAPER, surface) ? INK : PAPER;

/** Moves a color toward ink or white until it reads on the surface. */
export const legible = (color: string, surface: string, target = 4.5) => {
  const goal = textOn(surface);
  for (let amount = 0; amount < 1; amount += 0.05) {
    const candidate = mix(color, goal, amount);
    if (contrast(candidate, surface) >= target) return candidate;
  }
  return goal;
};
