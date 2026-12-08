import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductIntro } from '../src/components/ProductIntro';
import { getMessage, type AppLocale } from '../src/i18n/messages';
import { tokens } from '../src/theme/tokens';

/**
 * Public landing route (Phase 0).
 * Owns the locale state and passes handlers down. Until the invitation
 * flow has its own plan, pressing the CTA shows an accessible,
 * local-only message; it submits no data and calls no external service.
 */
export default function Index() {
  const [locale, setLocale] = useState<AppLocale>('es');
  const [notice, setNotice] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ProductIntro
        locale={locale}
        onLocaleChange={setLocale}
        onRequestInvite={() => setNotice(true)}
      />
      {notice ? (
        <View accessibilityLiveRegion="polite" style={styles.notice}>
          <Text style={styles.noticeText}>{getMessage(locale, 'inviteComingSoon')}</Text>
        </View>
      ) : null}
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
    color: tokens.color.mutedText,
    fontSize: 16,
    textAlign: 'center',
  },
});
