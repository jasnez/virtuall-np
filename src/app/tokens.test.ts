import fs from "node:fs";
import path from "node:path";

const css = fs.readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`));
  if (!match) throw new Error(`Token --color-${name} is missing from globals.css`);
  return match[1];
}

// sRGB channel (0-255) to linear light, per WCAG 2.x.
function linear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const value = Number.parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 0xff;
  const g = (value >> 8) & 0xff;
  const b = value & 0xff;
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

// WCAG 2.x contrast ratio of two hex colours.
function contrast(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  const [lighter, darker] = a > b ? [a, b] : [b, a];
  return (lighter + 0.05) / (darker + 0.05);
}

const textPairs = [
  ["ink", "paper"], ["ink", "paper-alt"], ["muted", "paper"], ["muted", "paper-alt"],
  ["teal", "paper"], ["teal", "paper-alt"], ["paper", "teal"], ["paper", "teal-deep"],
  ["teal-light", "navy"], ["teal-light", "ink"], ["on-dark-muted", "ink"], ["paper", "ink"],
  ["ink", "marker"], ["danger", "paper"], ["danger", "paper-alt"],
  ["success", "paper"], ["success", "paper-alt"],
] as const;

describe("design tokens", () => {
  it("computes the WCAG ratio of black on white as 21:1", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
  });

  it.each(textPairs)("%s on %s is at least 4.5:1", (foreground, background) => {
    expect(contrast(token(foreground), token(background))).toBeGreaterThanOrEqual(4.5);
  });

  it.each([["rule-strong", "paper"], ["rule-strong", "paper-alt"]] as const)(
    "%s on %s is at least 3:1",
    (foreground, background) => {
      expect(contrast(token(foreground), token(background))).toBeGreaterThanOrEqual(3);
    },
  );
});
