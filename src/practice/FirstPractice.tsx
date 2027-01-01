import { useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { LanguageToggle } from '../components/LanguageToggle';
import { languageTags, type AppLocale } from '../i18n/messages';
import { tokens } from '../theme/tokens';
import { brandType } from '../theme/type';
import { copy, tips } from './copy';
import { languages, practiceOptions, targets, type Language, type Target, lessons } from './lesson';

type Step = 'setup' | 'sound' | 'order' | 'reply' | 'done';
type ButtonProps = {
  label: string;
  onPress: () => void;
  primary?: boolean;
  selected?: boolean;
};

function Button({ label, onPress, primary, selected }: ButtonProps) {
  const filled = primary || selected;
  return (
    <Pressable
      accessibilityRole="button"
      {...(selected === undefined
        ? {}
        : Platform.OS === 'web'
          ? { 'aria-pressed': selected }
          : { accessibilityState: { selected } })}
      onPress={onPress}
      style={({ pressed }) => [styles.button, filled && styles.filled, pressed && styles.pressed]}
    >
      <Text style={[styles.label, filled && styles.inverse]}>{label}</Text>
    </Pressable>
  );
}

export function FirstPractice({ locale }: { locale: AppLocale }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <View style={styles.launcher}>
      <Button label={copy[locale].open} onPress={() => setOpen(true)} />
      {open && (
        <Modal visible onRequestClose={close}>
          <Session locale={locale} close={close} />
        </Modal>
      )}
    </View>
  );
}

// Closing the modal unmounts the whole session, including language preferences.
function Session({ locale, close }: { locale: AppLocale; close: () => void }) {
  const [support, setSupport] = useState(locale);
  const [target, setTarget] = useState<Target>('en');
  const [known, setKnown] = useState<Language[]>([]);
  const [step, setStep] = useState<Step>('setup');
  const [index, setIndex] = useState(0);
  const [example, setExample] = useState(false);
  const t = copy[support];
  const options = practiceOptions(target, known);
  const key = options[index];
  const item = lessons[key];

  function go(next: Step) {
    setExample(false);
    setStep(next);
    if (next === 'setup') setIndex(0);
  }

  function toggle(language: Language) {
    setKnown((old) =>
      old.includes(language) ? old.filter((id) => id !== language) : [...old, language],
    );
  }

  function nextSound() {
    setIndex((index + 1) % options.length);
    go('sound');
  }

  const title = step === 'setup' ? t.setup : step === 'done' ? t.finish : t.with + ' ' + item.partner;
  return (
    <ScrollView
      key={step}
      contentContainerStyle={styles.page}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={styles.sheet} accessibilityLanguage={languageTags[support]}>
        <View style={styles.top}>
          <Text style={styles.brand}>Fonny</Text>
          <Button label={t.close} onPress={close} />
        </View>
        <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={styles.title}>
          {title}
        </Text>
        {step === 'setup' ? (
          <>
            <Text style={styles.body}>{t.intro}</Text>
            <Text style={styles.heading}>{t.target}</Text>
            <View role="group" accessibilityLabel={t.target} style={styles.row}>
              {targets.map((id) => (
                <Button key={id} label={t[id]} selected={target === id} onPress={() => setTarget(id)} />
              ))}
            </View>
            <Text style={styles.heading}>{t.known}</Text>
            <Text style={styles.body}>{t.optional}</Text>
            <View role="group" accessibilityLabel={t.known} style={styles.row}>
              {languages.map((id) => (
                <Button
                  key={id}
                  label={t[id]}
                  selected={known.includes(id)}
                  onPress={() => toggle(id)}
                />
              ))}
            </View>
            <Text style={styles.heading}>{t.support}</Text>
            <LanguageToggle locale={support} onChange={setSupport} />
            <Button label={t.next} primary onPress={() => go('sound')} />
            <Button label={t.skip} onPress={() => go('order')} />
          </>
        ) : (
          <>
            {step === 'sound' && (
              <>
                <View style={styles.sample} accessibilityLiveRegion="polite">
                  <Text style={styles.title} accessibilityLanguage={languageTags[target]}>
                    {item.word}
                  </Text>
                  <Text style={styles.ipa}>{item.ipa}</Text>
                  <Text style={styles.body}>{tips[support][key]}</Text>
                </View>
                <Button label={t.scene} primary onPress={() => go('order')} />
                <Button label={t.alternate} onPress={nextSound} />
              </>
            )}
            {step === 'order' && (
              <>
                <Text style={styles.body}>{t.rehearse}</Text>
                <Text style={styles.sampleText} accessibilityLanguage={languageTags[target]}>
                  {item.question}
                </Text>
                <Button label={t.reply} primary onPress={() => go('reply')} />
              </>
            )}
            {step === 'reply' && (
              <>
                <Text style={styles.sampleText} accessibilityLanguage={languageTags[target]}>
                  {item.reply}
                </Text>
                <Text style={styles.heading}>{t.turn}</Text>
                {example ? (
                  <Text
                    accessibilityLiveRegion="polite"
                    accessibilityLanguage={languageTags[target]}
                    style={styles.ipa}
                  >
                    {item.answer}
                  </Text>
                ) : (
                  <Button label={t.example} onPress={() => setExample(true)} />
                )}
                <Text style={styles.body}>{t.own}</Text>
                <Button label={t.done} primary onPress={() => go('done')} />
                <Button label={t.retry} onPress={() => go('sound')} />
              </>
            )}
            {step === 'done' && (
              <>
                <Text style={styles.body}>{t.recap}</Text>
                <Button label={t.again} primary onPress={() => go('order')} />
                <Button label={t.alternate} onPress={nextSound} />
              </>
            )}
            <Button label={t.edit} onPress={() => go('setup')} />
          </>
        )}
      </View>
    </ScrollView>
  );
}

const { color, space, radius, touchTarget } = tokens;
const styles = StyleSheet.create({
  launcher: { alignItems: 'center', paddingHorizontal: space.md, paddingBottom: space.xl },
  page: { flexGrow: 1, backgroundColor: color.canvas, padding: space.md, alignItems: 'center' },
  sheet: { width: '100%', maxWidth: 580, gap: space.md, paddingVertical: space.md },
  top: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' },
  brand: { fontFamily: brandType.heading, color: color.warm, fontSize: 23, fontWeight: '700' },
  title: { fontFamily: brandType.heading, fontWeight: '700', color: color.text, fontSize: 27 },
  heading: { fontFamily: brandType.heading, fontWeight: '600', fontSize: 18, color: color.text },
  body: { fontFamily: brandType.body, fontSize: 17, lineHeight: 25, color: color.mutedText },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  button: {
    borderWidth: 1,
    borderColor: color.accent,
    borderRadius: radius.pill,
    maxWidth: '100%',
    justifyContent: 'center',
    minHeight: touchTarget.minimum,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    backgroundColor: color.surface,
  },
  label: {
    fontFamily: brandType.body,
    fontWeight: '600',
    color: color.text,
    textAlign: 'center',
    fontSize: 16,
  },
  filled: { backgroundColor: color.accent },
  inverse: { color: color.accentText },
  pressed: { opacity: 0.8 },
  sample: {
    borderLeftColor: color.warm,
    borderLeftWidth: 3,
    padding: space.md,
    gap: space.sm,
    backgroundColor: color.surface,
  },
  ipa: { color: color.text, fontSize: 21 },
  sampleText: { fontSize: 23, fontWeight: '600', paddingVertical: space.md, color: color.text },
});
