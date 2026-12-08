/**
 * Semantic design tokens for Fonolingua (Phase 0, provisional).
 *
 * Editorial, warm, high-contrast palette. No purple and no AI-product
 * aesthetic. Colors are semantic, not component-specific, so the exact
 * brand colors can be adjusted later without changing component APIs.
 * Every text pair below is verified against WCAG AA (4.5:1) in
 * tokens.test.ts.
 */
export const tokens: {
  color: {
    canvas: string;
    surface: string;
    text: string;
    mutedText: string;
    accent: string;
    accentText: string;
    border: string;
    focus: string;
  };
  space: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
  radius: Record<'sm' | 'md' | 'pill', number>;
  touchTarget: { minimum: number };
} = {
  color: {
    canvas: '#FAF6F0',
    surface: '#FFFFFF',
    text: '#1F1B16',
    mutedText: '#6B5D4F',
    accent: '#C2410C',
    accentText: '#FFFFFF',
    border: '#E5DDD3',
    focus: '#9A3412',
  },
  space: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 4,
    md: 8,
    pill: 999,
  },
  touchTarget: {
    minimum: 44,
  },
};
