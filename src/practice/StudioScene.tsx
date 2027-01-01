import { useState } from 'react';
import { Text } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';

import type { AppLocale } from '../i18n/messages';
import type { Lesson } from './lesson';
import { extra } from './extraCopy';
import { Button, styles } from './ui';

// Only reviewed, bundled exports. No URL, upload, remote manifest or Studio dependency.
type ApprovedExport = { video: number; transcript: string; approval: string };
const clips: Partial<Record<Lesson, ApprovedExport>> = {};

export function StudioScene({ id, locale }: { id: Lesson; locale: AppLocale }) {
  const [show, setShow] = useState(false);
  const clip = clips[id];
  if (!clip?.approval.trim() || !clip.transcript.trim()) return null;
  if (!show) return <Button label={extra[locale].video} onPress={() => setShow(true)} />;
  return <Player clip={clip} locale={locale} />;
}

function Player({ clip, locale }: { clip: ApprovedExport; locale: AppLocale }) {
  const player = useVideoPlayer(clip.video);
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  return (
    <>
      {status === 'error' ? (
        <Text accessibilityRole="alert" style={styles.body}>
          {extra[locale].noVideo}
        </Text>
      ) : (
        <VideoView nativeControls player={player} style={{ width: '100%', aspectRatio: 16 / 9 }} />
      )}
      <Text style={styles.body}>{clip.transcript}</Text>
    </>
  );
}
