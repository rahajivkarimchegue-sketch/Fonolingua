import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { AppLocale } from '../i18n/messages';
import { tokens } from '../theme/tokens';

export type LanguageToggleProps = {
  locale: AppLocale;
  onChange: (locale: AppLocale) => void;
};

const options: { locale: AppLocale; label: string }[] = [
  { locale: 'es', label: 'Español' },
  { locale: 'en', label: 'English' },
];

/**
 * Language selector for the public landing shell.
 * The group carries the accessible label; each option reports its
 * selected state so assistive technology announces the active language.
 */
export function LanguageToggle({ locale, onChange }: LanguageToggleProps) {
  return (
    <View accessibilityLabel="Language / Idioma" style={styles.group}>
      {options.map((option) => {
        const selected = locale === option.locale;
        return (
          <Pressable
            key={option.locale}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.locale)}
            style={[styles.option, selected && styles.optionSelected]}
          >
            <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    gap: tokens.space.sm,
  },
  option: {
    alignItems: 'center',
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: tokens.touchTarget.minimum,
    paddingHorizontal: tokens.space.md,
  },
  optionSelected: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  optionText: {
    color: tokens.color.text,
    fontSize: 16,
  },
  optionTextSelected: {
    color: tokens.color.accentText,
  },
});
