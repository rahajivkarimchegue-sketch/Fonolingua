import { useRef, useState, type ComponentRef } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { getMessage, languageTags, type AppLocale } from '../i18n/messages';
import { tokens } from '../theme/tokens';
import { brandType } from '../theme/type';

export type LanguageToggleProps = {
  locale: AppLocale;
  onChange: (locale: AppLocale) => void;
};

const options: { locale: AppLocale; label: string }[] = [
  { locale: 'fr', label: 'Français' },
  { locale: 'es', label: 'Español' },
  { locale: 'en', label: 'English' },
];

/**
 * Language selector for the public landing shell.
 * The group carries the accessible label; each option reports its
 * selected state so assistive technology announces the active language.
 */
export function LanguageToggle({ locale, onChange }: LanguageToggleProps) {
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef<ComponentRef<typeof Pressable>>(null);
  const languageLabel = getMessage(locale, 'languageLabel');
  const activeLabel = options.find((option) => option.locale === locale)?.label ?? locale;
  const triggerLabel = locale === 'fr' ? `${languageLabel} : ${activeLabel}` : `${languageLabel}: ${activeLabel}`;

  return (
    <View style={styles.selector}>
      <Pressable
        ref={triggerRef}
        accessibilityRole="button"
        accessibilityLabel={triggerLabel}
        {...(Platform.OS === 'web'
          ? { 'aria-expanded': expanded }
          : { accessibilityState: { expanded } })}
        onPress={() => setExpanded(!expanded)}
        style={styles.option}
      >
        <Text style={styles.optionText}>{triggerLabel} ▾</Text>
      </Pressable>
      {expanded && (
        <View accessibilityLabel={languageLabel} role="group" style={styles.group}>
          {options.map((option) => {
            const selected = locale === option.locale;
            return (
              <Pressable
                key={option.locale}
                accessibilityRole="button"
                accessibilityLanguage={languageTags[option.locale]}
                {...(Platform.OS === 'web'
                  ? { 'aria-pressed': selected }
                  : { accessibilityState: { selected } })}
                onPress={() => {
                  setExpanded(false);
                  onChange(option.locale);
                  if (Platform.OS === 'web') triggerRef.current?.focus();
                }}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  selector: { alignItems: 'center', gap: tokens.space.sm },
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: tokens.space.sm,
  },
  option: {
    alignItems: 'center',
    borderColor: tokens.color.border,
    borderRadius: tokens.radius.pill,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: tokens.touchTarget.minimum,
    paddingHorizontal: tokens.space.sm,
  },
  optionSelected: {
    backgroundColor: tokens.color.accent,
    borderColor: tokens.color.accent,
  },
  optionText: {
    fontFamily: brandType.heading,
    color: tokens.color.text,
    fontSize: 16,
  },
  optionTextSelected: {
    color: tokens.color.accentText,
  },
});
