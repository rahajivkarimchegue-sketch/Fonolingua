import { useEffect, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductIntro } from '../src/components/ProductIntro';
import { StepZero } from '../src/components/StepZero';
import { getMessage, languageTags, type AppLocale } from '../src/i18n/messages';
import { tokens } from '../src/theme/tokens';
import { brandType } from '../src/theme/type';
import { FirstPractice } from '../src/practice/FirstPractice';

/**
 * Public landing route (Phase 0).
 * Owns the locale state and passes handlers down. Until the invitation
 * flow has its own plan, pressing the CTA shows an accessible,
 * local-only message; it submits no data and calls no external service.
 */
export default function Index() {
  const [locale, setLocale] = useState<AppLocale>('fr');
  const [notice, setNotice] = useState(false);
  const [showSounds, setShowSounds] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'web') {
      document.documentElement.lang = languageTags[locale];
    }
  }, [locale]);

  if (showSounds) {
    return <StepZero locale={locale} onBack={() => setShowSounds(false)} />;
  }

  return (
    <ScrollView key="home" contentContainerStyle={styles.container}>
      <ProductIntro
        locale={locale}
        onLocaleChange={setLocale}
        onRequestInvite={() => setNotice(true)}
        onExploreSounds={() => setShowSounds(true)}
      />
      {notice ? (
        <View accessibilityLiveRegion="polite" style={styles.notice}>
          <Text style={styles.noticeText}>{getMessage(locale, 'inviteComingSoon')}</Text>
        </View>
      ) : null}
      <FirstPractice locale={locale} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.color.canvas,
    flexGrow: 1,
  },
  notice: {
    alignItems: 'center',
    paddingHorizontal: tokens.space.lg,
  },
  noticeText: {
    fontFamily: brandType.body,
    color: tokens.color.mutedText,
    fontSize: 16,
    textAlign: 'center',
  },
});
