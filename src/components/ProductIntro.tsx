import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { getMessage, type AppLocale } from '../i18n/messages';
import { tokens } from '../theme/tokens';
import { brandType } from '../theme/type';
import { LanguageToggle } from './LanguageToggle';

export type ProductIntroProps = {
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  onRequestInvite: () => void;
  onExploreSounds?: () => void;
};

/**
 * Trilingual public landing shell (Phase 0).
 * Access to the sounds lesson and a separate demo
 * invitation. Fonny uses the existing project mascot artwork.
 * No AI-tutor, pricing, or Premium claims.
 */
export function ProductIntro({ locale, onLocaleChange, onRequestInvite, onExploreSounds }: ProductIntroProps) {
  return (
    <View style={styles.container}>
      <LanguageToggle locale={locale} onChange={onLocaleChange} />
      <Image
        testID="brand-mascot"
        accessible
        accessibilityRole="image"
        accessibilityLabel={getMessage(locale, 'mascotLabel')}
        source={require('../../assets/brand/fonny.webp')}
        resizeMode="cover"
        style={styles.mascot}
      />
      <View accessible accessibilityRole="header" accessibilityLabel={getMessage(locale, 'brand')} style={styles.brand}>
        <Image
          testID="brand-wordmark"
          source={require('../../assets/brand/fonolingua-oficial.png')}
          accessible={false}
          resizeMode="contain"
          style={styles.wordmark}
        />
      </View>
      <Text style={styles.tagline}>{getMessage(locale, 'tagline')}</Text>
      <Text style={styles.mission}>{getMessage(locale, 'mission')}</Text>
      <Text style={styles.free}>{getMessage(locale, 'freeForLearners')}</Text>
      {onExploreSounds ? (
        <Pressable accessibilityRole="button" onPress={onExploreSounds} style={styles.cta}>
          <Text style={styles.ctaText}>{getMessage(locale, 'exploreSounds')}</Text>
        </Pressable>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={onRequestInvite}
        style={onExploreSounds ? styles.secondaryCta : styles.cta}
      >
        <Text style={onExploreSounds ? styles.secondaryCtaText : styles.ctaText}>{getMessage(locale, 'requestInvite')}</Text>
      </Pressable>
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
  mascot: {
    backgroundColor: tokens.color.border,
    borderRadius: 18,
    height: 122,
    width: 132,
  },
  brand: {
    width: '100%',
    maxWidth: 300,
  },
  wordmark: {
    width: '100%',
    height: 114,
  },
  tagline: {
    fontFamily: brandType.heading,
    color: tokens.color.text,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  mission: {
    fontFamily: brandType.body,
    color: tokens.color.mutedText,
    fontSize: 16,
    lineHeight: 24,
    maxWidth: 560,
    textAlign: 'center',
  },
  free: {
    fontFamily: brandType.body,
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
  secondaryCta: {
    justifyContent: 'center',
    minHeight: tokens.touchTarget.minimum,
    paddingHorizontal: tokens.space.lg,
  },
  secondaryCtaText: {
    fontFamily: brandType.body,
    color: tokens.color.text,
    fontSize: 16,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  ctaText: {
    fontFamily: brandType.heading,
    color: tokens.color.accentText,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
