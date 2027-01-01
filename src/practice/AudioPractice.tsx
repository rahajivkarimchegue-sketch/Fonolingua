import { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';

import { ipa, type Word } from '../audio/examples';
import { playClip } from '../audio/playClip';
import { lesson } from '../i18n/stepZero';
import type { AppLocale } from '../i18n/messages';
import type { Lesson } from './lesson';
import { Button, styles } from './ui';
import { extra } from './extraCopy';

// Reference words illustrate initial sounds, not recordings of the entire café order.
const pairs: Partial<Record<Lesson, readonly [Word, Word]>> = {
  start: ['see', 'shoe'],
  middle: ['shoe', 'see'],
  liquids: ['light', 'red'],
  final: ['pop', 'ball'],
};

export function questions(pair: readonly [Word, Word]) {
  const list = [...pair, ...pair];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

type Props = { id: Lesson; locale: AppLocale; onScore: (result: number) => void; onGuide: () => void };

export function AudioPractice({ id, locale, onScore, onGuide }: Props) {
  const t = extra[locale];
  const l = lesson[locale];
  const pair = pairs[id];
  const [round, setRound] = useState<Word[]>([]);
  const [position, setPosition] = useState(0);
  const [picked, setPicked] = useState<Word>();
  const [score, setScore] = useState(0);
  const [failed, setFailed] = useState(false);
  const [heard, setHeard] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);
  const generation = useRef(0);

  function cancel() {
    generation.current++;
    stop.current?.();
    stop.current = undefined;
  }
  useEffect(() => () => cancel(), []);
  function play(word: Word) {
    cancel();
    const ticket = generation.current;
    setFailed(false);
    setHeard(false);
    const fail = () => {
      if (ticket === generation.current) {
        setFailed(true);
        setHeard(false);
      }
    };
    try {
      stop.current = playClip(word, fail, () => {
        if (ticket === generation.current) setHeard(true);
      });
    } catch {
      fail();
    }
  }
  if (!pair) return null;
  const word = round[position];
  const complete = round.length > 0 && position === round.length;

  function advance() {
    cancel();
    setFailed(false);
    setHeard(false);
    setPicked(undefined);
    if (position + 1 === round.length) onScore(score);
    setPosition(position + 1);
  }
  return (
    <>
      <Text style={styles.heading}>{t.practice}</Text>
      {!word ? (
        <>
          <View style={styles.row}>
            {pair.map((sample) => (
              <Button
                key={sample}
                label={l.listen + ' ' + sample + ' /' + ipa[sample] + '/'}
                onPress={() => play(sample)}
              />
            ))}
          </View>
          <Text style={styles.body}>{t.note}</Text>
          <Text style={styles.body}>{l.voice}</Text>
          {complete && (
            <Text accessibilityLiveRegion="polite" style={styles.heading}>
              {t.score} {score}/4. {score < 3 ? t.advice : t.go}
            </Text>
          )}
          <Button
            label={complete ? t.again : t.check}
            onPress={() => {
              cancel();
              setHeard(false);
              setFailed(false);
              setScore(0);
              setPosition(0);
              setRound(questions(pair));
            }}
          />
        </>
      ) : (
        <>
          <Text accessibilityLiveRegion="polite" style={styles.body}>
            {position + 1}/4 — {t.task}
          </Text>
          <Button label={t.listen} onPress={() => play(word)} />
          {heard && !picked && !failed && (
            <View style={styles.row}>
              {pair.map((choice) => (
                <Button
                  key={choice}
                  label={'/' + ipa[choice] + '/'}
                  onPress={() => {
                    setPicked(choice);
                    if (choice === word) setScore((n) => n + 1);
                  }}
                />
              ))}
            </View>
          )}
          {picked && (
            <>
              <Text accessibilityLiveRegion="polite" style={styles.heading}>
                {picked === word ? t.correct : t.answer} /{ipa[word]}/ — {word}
              </Text>
              <Button
                label={position === round.length - 1 ? t.finish : t.next}
                primary
                onPress={advance}
              />
            </>
          )}
        </>
      )}
      {failed && (
        <Text accessibilityRole="alert" style={styles.body}>
          {l.audioError}
        </Text>
      )}
      <Button label={t.guide} onPress={onGuide} />
    </>
  );
}
