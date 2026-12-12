/** Semantic colors for the approved Fonolingua brand identity.
 * Copper is a display accent; body text uses the verified ink/slate colors.
 * Component and text contrast are covered in tokens.test.ts.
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
    canvas: '#F5F9FC',
    surface: '#FFFFFF',
    text: '#182F3C',
    mutedText: '#515F65',
    accent: '#0B6FA4',
    accentText: '#FFFFFF',
    border: '#B5E3F2',
    focus: '#0B6FA4',
    warm: '#B9582D',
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
