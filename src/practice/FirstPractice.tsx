import { useEffect, useRef, useState } from 'react';
import { Modal, ScrollView, Text, View } from 'react-native';

import { LanguageToggle } from '../components/LanguageToggle';
import { languageTags, type AppLocale } from '../i18n/messages';
import { Button, styles } from './ui';
import { extra } from './extraCopy';
import { accents, newProfile, reviewOrder, type Profile } from './profile';
import { ProfilePanel } from './ProfilePanel';
import type { Account } from './storage';
import { AudioPractice } from './AudioPractice';
import { StepZero } from '../components/StepZero';
import { StudioScene } from './StudioScene';
import { VoiceMirror } from './VoiceMirror';

import { copy, tips } from './copy';
import {
  languages,
  practiceOptions,
  targets,
  type Language,
  type Target,
  type Lesson,
  lessons,
} from './lesson';

type Step = 'profile' | 'guide' | 'setup' | 'sound' | 'order' | 'reply' | 'done';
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

// A guest starts fresh. Explicit saves are restored only on request.
function Session({ locale, close }: { locale: AppLocale; close: () => void }) {
  const [profile, setProfile] = useState(() => newProfile(locale));
  const { support, target, known } = profile;
  const [account, setAccount] = useState<Account | null>(null);
  const activeAccount = useRef<Account | null>(null);
  useEffect(
    () => () => {
      void activeAccount.current?.leave().catch(() => {});
    },
    [],
  );
  const [options, setOptions] = useState<Lesson[]>(() => practiceOptions(target, known));
  const x = extra[support];
  const setSupport = (support: AppLocale) => setProfile((old) => ({ ...old, support }));
  const setTarget = (target: Target) => setProfile((old) => ({ ...old, target }));
  function record(patch: NonNullable<Profile['progress'][Lesson]>) {
    setProfile((old) => ({
      ...old,
      progress: { ...old.progress, [key]: { ...old.progress[key], ...patch } },
    }));
  }
  function begin(next: 'sound' | 'order') {
    setProfile((old) => ({ ...old, goal: next }));
    setOptions(reviewOrder(practiceOptions(target, known), profile.progress));
    setIndex(0);
    go(next);
  }
  const [step, setStep] = useState<Step>('setup');
  const [index, setIndex] = useState(0);
  const [example, setExample] = useState(false);
  const t = copy[support];

  const key = options[index];
  const item = lessons[key];

  function go(next: Step) {
    setExample(false);
    setStep(next);
    if (next === 'setup') setIndex(0);
  }

  function toggle(language: Language) {
    setProfile((old) => ({
      ...old,
      known: old.known.includes(language)
        ? old.known.filter((id) => id !== language)
        : [...old.known, language],
    }));
  }

  function nextSound() {
    setIndex((index + 1) % options.length);
    go('sound');
  }

  if (step === 'guide')
    return <StepZero locale={support} onBack={() => go('sound')} returnLabel={x.back} openGuide />;
  const title =
    step === 'profile'
      ? x.profile
      : step === 'setup'
        ? t.setup
        : step === 'done'
          ? t.finish
          : t.with + ' ' + item.partner;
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
        {step === 'profile' ? (
          <ProfilePanel
            profile={profile}
            account={account}
            connect={(user) => {
              activeAccount.current = user;
              setAccount(user);
            }}
            restore={setProfile}
            back={() => go('setup')}
            close={close}
          />
        ) : step === 'setup' ? (
          <>
            <Text style={styles.body}>{account ? x.signed : x.guest}</Text>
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
            <Text style={styles.heading}>{x.accent}</Text>
            <View role="group" accessibilityLabel={x.accent} style={styles.row}>
              {['', ...accents[target]].map((code) => (
                <Button
                  key={code}
                  label={code ? x.regions[code as keyof typeof x.regions] : x.other}
                  selected={(profile.preferences[target] ?? '') === code}
                  onPress={() =>
                    setProfile((old) => ({
                      ...old,
                      preferences: { ...old.preferences, [target]: code || undefined },
                    }))
                  }
                />
              ))}
            </View>
            <Text style={styles.body}>{x.current}</Text>
            <Text style={styles.heading}>{x.goal}</Text>
            <Button label={t.next} primary={profile.goal === 'sound'} onPress={() => begin('sound')} />
            <Button label={t.skip} primary={profile.goal === 'order'} onPress={() => begin('order')} />
            <Button label={x.profile} onPress={() => go('profile')} />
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
                {target === 'en' && (
                  <AudioPractice
                    key={key}
                    id={key}
                    locale={support}
                    onScore={(listening) => record({ listening })}
                    onGuide={() => go('guide')}
                  />
                )}
                <Button label={t.scene} primary onPress={() => go('order')} />
                <Button label={t.alternate} onPress={nextSound} />
              </>
            )}
            {step === 'order' && (
              <>
                <StudioScene id={key} locale={support} />
                <Text style={styles.body}>{t.rehearse}</Text>
                <Text style={styles.sampleText} accessibilityLanguage={languageTags[target]}>
                  {item.question}
                </Text>
                <VoiceMirror locale={support} />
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
                <Button
                  label={t.done}
                  primary
                  onPress={() => {
                    record({ dialogue: 'answered' });
                    go('done');
                  }}
                />
                <Button
                  label={t.retry}
                  onPress={() => {
                    record({ dialogue: 'review' });
                    go('sound');
                  }}
                />
              </>
            )}
            {step === 'done' && (
              <>
                <Text style={styles.body}>{t.recap}</Text>
                <Button label={x.profile} onPress={() => go('profile')} />
                <Button label={t.again} primary onPress={() => go('order')} />
                <Button label={t.alternate} onPress={nextSound} />
              </>
            )}
            {step === 'sound' && <Button label={x.profile} onPress={() => go('profile')} />}
            <Button label={t.edit} onPress={() => go('setup')} />
          </>
        )}
      </View>
    </ScrollView>
  );
}
