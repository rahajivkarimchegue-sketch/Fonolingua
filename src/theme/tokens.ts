/**
 * Semantic design tokens for Fonolingua (Phase 0).
 *
 * Palette taken from the collaborators brief (Fonolingua brief, light
 * mode): white and pale blue surfaces, deep navy ink, blue accent.
 * The official terracotta (`warm`, Burnt Copper #B95B2D, brand board
 * 2026-12-09) is a small highlight colour: it meets the 3:1
 * large-text bar on canvas (4.31:1) and 4.5:1 on white (4.57:1), so it
 * is used for display text only, never for body text. No purple and no
 * AI-product aesthetic. Colors are semantic, not component-specific, so
 * the exact brand colors can be adjusted later without changing
 * component APIs.
 * Every text pair below is verified against WCAG AA (4.5:1) in
 * tokens.test.ts; `warm` is verified against the 3:1 large-text bar.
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
    warm: string;
  };
  space: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
  radius: Record<'sm' | 'md' | 'pill', number>;
  touchTarget: { minimum: number };
} = {
  color: {
    canvas: '#F4F9FC',
    surface: '#FFFFFF',
    text: '#16303F',
    mutedText: '#4C6879',
    accent: '#0B6FA4',
    accentText: '#FFFFFF',
    border: '#D7E6EF',
    focus: '#0B6FA4',
    warm: '#B95B2D',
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
