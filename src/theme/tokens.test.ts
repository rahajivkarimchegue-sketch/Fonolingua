import { tokens } from './tokens';

// Tiny contrast helpers kept inside the test on purpose: no design-system
// dependency is introduced for Phase 0.
function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace('#', '');
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(foreground: string, background: string): number {
  const lighter = Math.max(
    relativeLuminance(foreground),
    relativeLuminance(background),
  );
  const darker = Math.min(
    relativeLuminance(foreground),
    relativeLuminance(background),
  );
  return (lighter + 0.05) / (darker + 0.05);
}

function hueOf(hex: string): number | null {
  const [r, g, b] = hexToRgb(hex).map((channel) => channel / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0) {
    return null; // Achromatic: no hue.
  }
  let hue: number;
  if (max === r) {
    hue = ((g - b) / delta) % 6;
  } else if (max === g) {
    hue = (b - r) / delta + 2;
  } else {
    hue = (r - g) / delta + 4;
  }
  hue *= 60;
  if (hue < 0) {
    hue += 360;
  }
  return hue;
}

describe('theme tokens', () => {
  test('every color is a six-digit hexadecimal string', () => {
    for (const value of Object.values(tokens.color)) {
      expect(value).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  test('touch target meets the 44pt minimum', () => {
    expect(tokens.touchTarget.minimum).toBeGreaterThanOrEqual(44);
  });

  test('text pairs meet WCAG AA contrast (4.5:1)', () => {
    const { color } = tokens;
    expect(contrastRatio(color.text, color.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color.text, color.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color.mutedText, color.canvas)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color.mutedText, color.surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color.accentText, color.accent)).toBeGreaterThanOrEqual(4.5);
  });

  test('warm accent meets large-text contrast (3:1)', () => {
    // `warm` is display text only (the brand wordmark at 32pt bold), so
    // the large-text bar applies instead of the 4.5:1 body-text bar.
    // Burnt Copper #B95B2D (official, brand board 2026-12-09): 4.31:1 on
    // canvas, 4.57:1 on surface — it passes 4.5:1 on white but stays
    // below 4.5:1 on canvas, so the display-only rule still applies.
    const { color } = tokens;
    expect(contrastRatio(color.warm, color.canvas)).toBeCloseTo(4.31, 2);
    expect(contrastRatio(color.warm, color.surface)).toBeCloseTo(4.57, 2);
    expect(contrastRatio(color.warm, color.canvas)).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(color.warm, color.surface)).toBeGreaterThanOrEqual(3);
  });

  test('no token uses a purple brand hue', () => {
    for (const value of Object.values(tokens.color)) {
      const hue = hueOf(value);
      // Purple/violet lives roughly between 260 and 300 degrees.
      // Achromatic colors (hue null) carry no brand hue.
      if (hue !== null) {
        expect(hue < 260 || hue > 300).toBe(true);
      }
    }
  });

  test('spacing and radii are positive', () => {
    for (const value of Object.values(tokens.space)) {
      expect(value).toBeGreaterThan(0);
    }
    for (const value of Object.values(tokens.radius)) {
      expect(value).toBeGreaterThan(0);
    }
  });
});
