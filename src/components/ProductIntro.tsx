import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getMessage, type AppLocale } from '../i18n/messages';
import { tokens } from '../theme/tokens';
import { LanguageToggle } from './LanguageToggle';

export type ProductIntroProps = {
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  onRequestInvite: () => void;
};

/**
 * Bilingual public landing shell (Phase 0).
 * One value proposition, the free-for-learners statement, and one
 * invitation CTA. Fonny is represented only by a reserved, accessible
 * placeholder; no mascot asset is created or imported in this phase.
 * No AI-tutor, pricing, or Premium claims.
 */
export function ProductIntro({ locale, onLocaleChange, onRequestInvite }: ProductIntroProps) {
  return (
    <View style={styles.container}>
      <View
        accessibilityLabel="Fonny, the Fonolingua mascot (coming soon)"
        style={styles.mascotPlaceholder}
      >
        <Text style={styles.mascotText}>Fonny</Text>
      </View>
      <Text accessibilityRole="header" style={styles.brand}>
        {getMessage(locale, 'brand')}
      </Text>
      <Text style={styles.tagline}>{getMessage(locale, 'tagline')}</Text>
      <Text style={styles.mission}>{getMessage(locale, 'mission')}</Text>
      <Text style={styles.free}>{getMessage(locale, 'freeForLearners')}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRequestInvite}
        style={styles.cta}
      >
        <Text style={styles.ctaText}>{getMessage(locale, 'requestInvite')}</Text>
      </Pressable>
      <LanguageToggle locale={locale} onChange={onLocaleChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: tokens.color.canvas,
    gap: tokens.space.md,
    padding: tokens.space.lg,
  },
  mascotPlaceholder: {
    alignItems: 'center',
    backgroundColor: tokens.color.surface,
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    height: 120,
    justifyContent: 'center',
    width: 120,
  },
  mascotText: {
    color: tokens.color.mutedText,
    fontSize: 16,
  },
  brand: {
    color: tokens.color.warm,
    fontSize: 32,
    fontWeight: '700',
  },
  tagline: {
    color: tokens.color.text,
    fontSize: 20,
    textAlign: 'center',
  },
  mission: {
    color: tokens.color.mutedText,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  free: {
    color: tokens.color.text,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  cta: {
    alignItems: 'center',
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.pill,
    justifyContent: 'center',
    minHeight: tokens.touchTarget.minimum,
    paddingHorizontal: tokens.space.lg,
  },
  ctaText: {
    color: tokens.color.accentText,
    fontSize: 16,
    fontWeight: '600',
  },
});
