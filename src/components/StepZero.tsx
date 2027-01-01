import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { BackHandler, Image, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { examples, groups, ipa, vowelPairs, type Clip, type Word } from '../audio/examples';
import { playClip } from '../audio/playClip';
import { languageTags, type AppLocale } from '../i18n/messages';
import { lesson, sounds } from '../i18n/stepZero';
import { tokens } from '../theme/tokens';
import { brandType } from '../theme/type';

const steps = ['sound', 'mouth', 'repeat', 'word', 'phrase'] as const;
const total = steps.length * sounds.length;

function language(tag: string) {
  return Platform.OS === 'web' ? { lang: tag } : { accessibilityLanguage: tag };
}
const english = language('en-US');

function Button({ label, onPress, primary = false }: {
  label: string;
  onPress: () => void;
  primary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [s.button, primary && s.primary, pressed && s.pressed]}
    >
      <Text style={[s.buttonText, primary && s.onPrimary]}>{label}</Text>
    </Pressable>
  );
}

function Mouth({ glide, description }: { glide: boolean; description: string }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={description} style={s.figures}>
      {glide && <>
        <Image accessible={false} source={require('../../assets/lesson/open.png')} style={s.diagram} />
        <Text style={s.arrow}>→</Text>
      </>}
      <Image accessible={false} source={require('../../assets/lesson/steady.png')} style={s.diagram} />
    </View>
  );
}

function Introduction({ locale, openGuide }: { locale: AppLocale; openGuide?: boolean }) {
  const t = lesson[locale];
  const [panel, setPanel] = useState<'letters' | 'guide' | null>(openGuide ? 'guide' : null);
  return <>
    <View style={s.pair}>
      {sounds.map((sound, i) => (
        <View key={sound.ipa} style={s.tile}>
          <Text {...english} style={s.symbol}>{sound.ipa}</Text>
          <Text style={s.strong}>{t.names[i]}</Text>
        </View>
      ))}
    </View>
    <Text style={s.body}>{t.intro}</Text>
    <Text style={s.body}>{t.distinction}</Text>
    {(['letters', 'guide'] as const).map((key) => {
      const expanded = panel === key;
      return (
        <View key={key} style={s.panel}>
          <Pressable
            accessibilityRole="button" accessibilityLabel={t[key]}
            {...(Platform.OS === 'web' ? { 'aria-expanded': expanded } : { accessibilityState: { expanded } })}
            onPress={() => setPanel(expanded ? null : key)} style={s.guide}
          >
            <Text style={s.guideText}>{t[key]}</Text>
            <Text style={s.strong}>{expanded ? '−' : '+'}</Text>
          </Pressable>
          {expanded && <SoundGuide locale={locale} letters={key === 'letters'} />}
        </View>
      );
    })}
    {!panel && <Listen locale={locale} clip="guide" />}
  </>;
}

function SoundGuide({ locale, letters }: { locale: AppLocale; letters: boolean }) {
  const t = lesson[locale];
  const { play, selected, failed } = usePlayback();

  function wordButton(word: Word) {
    const symbol = '/' + ipa[word] + '/';
    const active = selected === word;
    return (
      <Pressable
        key={word} accessibilityRole="button" accessibilityLabel={t.listen + ' ' + word + ' ' + symbol}
        onPress={() => play(word)}
        style={({ pressed }) => [s.wordTile, active && s.highlight, pressed && s.pressed]}
      >
        <Text {...english} style={s.transcription}>{symbol}</Text>
        <View style={s.caption}>
          <Text aria-hidden style={s.triangle}>▶</Text>
          <Text {...english} style={s.strong}>{word}</Text>
        </View>
        {failed && active && <Text accessibilityRole="alert" style={s.body}>{t.audioError}</Text>}
      </Pressable>
    );
  }

  if (letters) return <>
    <Text style={s.body}>{t.contrast}</Text>
    <View style={s.letterRow}>
      <View style={s.letter} />
      {t.columns.map((label) => <Text key={label} style={[s.strong, s.column]}>{label}</Text>)}
    </View>
    {vowelPairs.map(([letter, short, long]) => (
      <View key={letter} style={s.letterRow}>
        <Text {...english} style={[s.strong, s.letter]}>{letter}</Text>
        {wordButton(short)}
        {wordButton(long)}
      </View>
    ))}
    <Text style={s.body}>{t.extra}</Text>
    {wordButton('machine')}
  </>;

  return <>
    <Text style={s.body}>{t.ipa}</Text>
    <Text style={s.body}>{t.hint}</Text>
    {Object.values(groups).map((words, i) => (
      <View key={t.groups[i]} style={s.panel}>
        <Text accessibilityRole="header" style={s.strong}>{t.groups[i]}</Text>
        <View style={s.pair}>{words.map(wordButton)}</View>
      </View>
    ))}
  </>;
}

function Repetitions({ locale }: { locale: AppLocale }) {
  const [count, setCount] = useState(0);
  const t = lesson[locale];
  return <>
    <Text style={s.body}>{t.practice}</Text>
    <View style={s.row}>
      <Button label={count === 3 ? t.reset : t.repeat} onPress={() => setCount(count === 3 ? 0 : count + 1)} />
      <Text accessibilityLiveRegion="polite" style={s.strong}>{count} / 3</Text>
    </View>
  </>;
}

function usePlayback() {
  const [selected, setSelected] = useState<Clip>();
  const [failed, setFailed] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);

  useEffect(() => () => stop.current?.(), []);

  function play(clip: Clip) {
    stop.current?.();
    stop.current = undefined;
    setSelected(clip);
    setFailed(false);
    try {
      stop.current = playClip(clip, () => setFailed(true));
    } catch {
      setFailed(true);
    }
  }
  return { play, selected, failed };
}

function Listen({ locale, clip }: { locale: AppLocale; clip: Clip }) {
  const t = lesson[locale];
  const { play, selected, failed } = usePlayback();
  const label = selected && !failed ? t.replay : clip === 'guide' ? t.demo : t.listen;
  return (
    <View style={s.listener}>
      <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => play(clip)} style={s.play}>
        <Text aria-hidden style={s.triangle}>▶</Text>
        <Text style={s.buttonText}>{label}</Text>
      </Pressable>
      {failed && <Text accessibilityRole="alert" style={s.body}>{t.audioError}</Text>}
    </View>
  );
}

function Practice({ locale, index, stage }: {
  locale: AppLocale;
  index: number;
  stage: typeof steps[number];
}) {
  const t = lesson[locale];
  const sound = sounds[index];
  const example = examples[index];
  if (stage === 'mouth') {
    const cues = [t.jaw[index], t.lips[index], t.tongue[index]];
    return <>
      <Mouth glide={index === 0} description={t.tongue[index]} />
      <Listen locale={locale} clip={example.sound} />
      <Text style={s.body}>{t.mirror}</Text>
      {t.parts.map((part, i) => (
        <View key={part} style={s.cue}>
          <Text style={s.strong}>{part}</Text>
          <Text style={s.body}>{cues[i]}</Text>
        </View>
      ))}
    </>;
  }
  if (stage === 'word' || stage === 'phrase') {
    const isWord = stage === 'word';
    return <>
      <Text style={s.body}>{isWord ? t.word : t.situations[index]}</Text>
      <View style={s.example}>
        <Text {...english} style={s.sample}>{isWord ? sound.word : sound.phrase}</Text>
        <Text {...english} style={s.transcription}>{isWord ? sound.transcription : sound.ipa}</Text>
        <Listen locale={locale} clip={isWord ? example.word : example.phrase} />
      </View>
    </>;
  }
  return <>
    <View style={s.example}>
      <Text {...english} style={s.big}>{sound.ipa}</Text>
      <View aria-hidden style={index === 0 ? s.glide : s.tap} />
      <Listen locale={locale} clip={example.sound} />
    </View>
    <Text style={s.body}>{t.gesture[index]}</Text>
    {stage === 'repeat' && <Repetitions locale={locale} />}
  </>;
}

type Props = { locale: AppLocale; onBack: () => void; returnLabel?: string; openGuide?: boolean };

export function StepZero({ locale, onBack, returnLabel, openGuide }: Props) {
  const t = lesson[locale];
  // The intro and review bookend two passes through the same five activities.
  const [page, setPage] = useState(0);
  const intro = page === 0;
  const review = page === total + 1;
  const index = page > steps.length ? 1 : 0;
  const position = Math.max(0, page - 1) % steps.length;
  const title = intro ? t.title : review ? t.final : t.stages[position];
  const next = intro ? t.start : review ? t.restart : page === total ? t.summary
    : page === steps.length ? t.nextSound : t.next;
  const heading = useRef<ComponentRef<typeof Text>>(null);

  useEffect(() => {
    if (Platform.OS === 'web') heading.current?.focus();
    if (Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page > 0) setPage(page - 1);
      else onBack();
      return true;
    });
    return () => listener.remove();
  }, [page, onBack]);

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView key={page} contentContainerStyle={s.scroll}>
        <View style={s.shell} {...language(languageTags[locale])}>
          <View style={s.top}>
            <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel={returnLabel ?? t.back} style={s.back}>
              <Text style={s.link}>‹  {returnLabel ?? t.back}</Text>
            </Pressable>
            <Image accessible={false} source={require('../../assets/brand/fonny.webp')} style={s.fonny} />
          </View>
          <View style={s.card}>
            <View style={s.meta}>
              <Text style={s.kicker}>{intro || review ? t.label : t.names[index] + '  ·  ' + sounds[index].ipa}</Text>
              {!intro && !review && <Text style={s.kicker}>{page} / {total}</Text>}
            </View>
            {!intro && !review && <View style={s.track} aria-hidden>
              {sounds.map((sound, group) => (
                <View style={s.segment} key={sound.ipa}>
                  {steps.map((key, i) => <View key={key} style={[s.bar, group * steps.length + i < page && s.filled]} />)}
                </View>
              ))}
            </View>}
            <Text
              ref={heading}
              {...(Platform.OS === 'web' ? { tabIndex: -1 as const } : {})}
              accessibilityRole="header" accessibilityLiveRegion="polite" style={s.title}
            >{title}</Text>
            {intro ? <Introduction locale={locale} openGuide={openGuide} /> : review ? <>
              <Text style={s.body}>{t.review}</Text>
              {sounds.map((sound) => (
                <View key={sound.ipa} style={s.tile}>
                  <Text {...english} style={s.transcription}>{sound.word}  {sound.transcription}</Text>
                  <Text {...english} style={s.sentence}>{sound.phrase}</Text>
                </View>
              ))}
              <Listen locale={locale} clip="guide" />
            </> : <Practice locale={locale} index={index} stage={steps[position]} />}
            <Text style={s.voice}>{t.voice}</Text>
            <View style={s.nav}>
              {!intro && <Button label={t.previous} onPress={() => setPage(page - 1)} />}
              <Button primary label={next} onPress={() => setPage(review ? 1 : page + 1)} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const { color: c, space, radius, touchTarget } = tokens;
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.canvas },
  scroll: { alignItems: 'center', padding: space.md, paddingBottom: space.xl },
  shell: { width: '100%', maxWidth: 570, gap: space.md },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: space.sm },
  back: { minHeight: touchTarget.minimum, justifyContent: 'center', flexShrink: 1 },
  link: { fontFamily: brandType.body, color: c.accent, fontSize: 17, fontWeight: '600' },
  fonny: { width: 46, height: 44, borderRadius: radius.md },
  card: { borderWidth: 1, borderColor: c.border, borderRadius: 22, backgroundColor: c.surface, padding: space.md, gap: space.md },
  meta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: space.xs },
  kicker: { fontFamily: brandType.body, color: c.mutedText, fontWeight: '600', fontSize: 16, letterSpacing: 0.6 },
  track: { flexDirection: 'row', gap: space.sm },
  segment: { flex: 1, flexDirection: 'row', gap: 3 },
  bar: { flex: 1, height: 5, borderRadius: radius.pill, backgroundColor: c.border },
  filled: { backgroundColor: c.accent },
  title: { fontSize: 28, fontWeight: '700', fontFamily: brandType.heading, color: c.text },
  body: { fontFamily: brandType.body, fontSize: 18, lineHeight: 25, color: c.text },
  strong: { fontFamily: brandType.heading, fontSize: 16, fontWeight: '600', color: c.text },
  guide: { minHeight: touchTarget.minimum, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, borderTopWidth: 1, borderColor: c.border, paddingTop: space.sm },
  guideText: { flexShrink: 1, fontFamily: brandType.body, color: c.accent, fontWeight: '600', fontSize: 17 },
  panel: { gap: space.sm },
  letterRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  letter: { width: 24, textAlign: 'center', fontSize: 20 },
  column: { flex: 1, textAlign: 'center' },
  wordTile: { flexGrow: 1, flexShrink: 1, flexBasis: 108, alignItems: 'center', backgroundColor: c.canvas, borderRadius: radius.md, padding: space.sm, borderWidth: 1, borderColor: c.border },
  highlight: { borderColor: c.accent, backgroundColor: c.border },
  caption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: space.xs },
  pair: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  tile: { flexGrow: 1, alignItems: 'center', padding: space.md, gap: space.xs, backgroundColor: c.canvas, borderRadius: radius.md },
  symbol: { fontSize: 38, color: c.warm, fontFamily: brandType.body, fontWeight: '600' },
  example: { backgroundColor: c.canvas, borderRadius: radius.md, padding: space.lg, alignItems: 'center', gap: space.md },
  big: { fontSize: 68, color: c.text, fontFamily: brandType.body, fontWeight: '600' },
  glide: { width: 46, height: 8, backgroundColor: c.warm, borderRadius: radius.pill, transform: [{ rotate: '-25deg' }] },
  tap: { width: 15, height: 15, backgroundColor: c.warm, borderRadius: radius.pill },
  figures: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm },
  diagram: { width: '40%', maxWidth: 146, height: 124, resizeMode: 'contain' },
  arrow: { fontSize: 28, color: c.warm },
  cue: { gap: space.xs, borderTopWidth: 1, borderColor: c.border, paddingTop: space.sm },
  sample: { fontSize: 34, fontFamily: brandType.heading, color: c.text, fontWeight: '600', textAlign: 'center' },
  transcription: { fontSize: 24, fontFamily: brandType.body, color: c.warm, fontWeight: '600' },
  sentence: { fontSize: 21, fontFamily: brandType.body, color: c.text, textAlign: 'center' },
  listener: { alignItems: 'center', gap: space.sm, maxWidth: '100%' },
  play: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, flexWrap: 'wrap', minHeight: 48, backgroundColor: c.surface, borderRadius: radius.pill, borderColor: c.accent, borderWidth: 1, paddingHorizontal: space.md, paddingVertical: space.sm },
  triangle: { color: c.accent, fontSize: 16 },
  voice: { fontSize: 15, color: c.mutedText, fontFamily: brandType.body },
  nav: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, justifyContent: 'flex-end' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: space.md },
  button: { minHeight: 48, justifyContent: 'center', paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.pill, borderWidth: 1, borderColor: c.accent },
  primary: { backgroundColor: c.accent },
  pressed: { opacity: 0.78 },
  buttonText: { fontFamily: brandType.heading, color: c.accent, fontSize: 16, fontWeight: '600', textAlign: 'center' },
  onPrimary: { color: c.accentText },
});
