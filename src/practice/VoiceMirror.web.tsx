import { useEffect, useRef, useState } from 'react';
import { Text } from 'react-native';
import type { AppLocale } from '../i18n/messages';
import { Button, styles } from './ui';

const copy = {
  fr: [
    'Facultatif. Enregistre ta question pendant six secondes au maximum. Elle reste dans cet onglet et sera effacée en changeant d’étape.',
    'Enregistrer ma voix',
    'Arrêter',
    'Écouter ma voix',
    'Effacer',
    'Micro indisponible. Tu peux continuer sans enregistrement.',
    'Annuler',
  ],
  es: [
    'Opcional. Graba tu pregunta durante un máximo de seis segundos. Se queda en esta pestaña y se borra al cambiar de paso.',
    'Grabar mi voz',
    'Detener',
    'Escuchar mi voz',
    'Borrar',
    'Micrófono no disponible. Puedes continuar sin grabar.',
    'Cancelar',
  ],
  en: [
    'Optional. Record up to six seconds. Your voice stays in this tab and is discarded when you change steps.',
    'Record my voice',
    'Stop',
    'Play my voice',
    'Delete',
    'Microphone unavailable. Continue without recording.',
    'Cancel',
  ],
};

export function VoiceMirror({ locale }: { locale: AppLocale }) {
  const t = copy[locale];
  const [stage, setStage] = useState<'idle' | 'permission' | 'record' | 'ready' | 'error'>('idle');
  const release = useRef<() => void>(() => {});
  const finish = useRef<() => void>(() => {});
  const playback = useRef<HTMLAudioElement | null>(null);
  useEffect(() => () => release.current(), []);

  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices?.getUserMedia ||
    typeof MediaRecorder === 'undefined'
  )
    return null;
  function clear() {
    release.current();
    setStage('idle');
  }
  async function start() {
    release.current();
    let cancelled = false;
    let stream: MediaStream | undefined;
    let url: string | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let recorder: MediaRecorder | undefined;
    const stopTracks = () => stream?.getTracks().forEach((track) => track.stop());
    release.current = () => {
      if (cancelled) return;
      cancelled = true;
      clearTimeout(timeout);
      if (recorder?.state === 'recording') recorder.stop();
      stopTracks();
      playback.current?.pause();
      playback.current = null;
      if (url) URL.revokeObjectURL(url);
    };
    function fail() {
      if (cancelled) return;
      release.current();
      setStage('error');
    }
    setStage('permission');
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (cancelled) {
        stopTracks();
        return;
      }
      const mic = new MediaRecorder(stream);
      recorder = mic;
      const parts: Blob[] = [];
      mic.ondataavailable = (e) => {
        if (!cancelled && e.data.size) parts.push(e.data);
      };
      mic.onerror = fail;
      mic.onstop = () => {
        clearTimeout(timeout);
        stopTracks();
        if (cancelled) return;
        if (!parts.length) {
          fail();
          return;
        }
        url = URL.createObjectURL(new Blob(parts, { type: mic.mimeType }));
        playback.current = new Audio(url);
        setStage('ready');
      };
      mic.start();
      setStage('record');
      finish.current = () => {
        if (mic.state === 'recording') mic.stop();
        stopTracks();
      };
      timeout = setTimeout(finish.current, 6000);
    } catch {
      fail();
    }
  }
  function play() {
    const sound = playback.current;
    if (!sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => {
      if (playback.current === sound) setStage('error');
    });
  }
  return (
    <>
      <Text style={styles.body}>{t[0]}</Text>
      {stage === 'idle' && <Button label={t[1]} onPress={start} />}
      {stage === 'permission' && <Button label={t[6]} onPress={clear} />}
      {stage === 'record' && <Button label={t[2]} onPress={() => finish.current()} />}
      {stage === 'ready' && (
        <>
          <Button label={t[3]} onPress={play} />
          <Button label={t[4]} onPress={clear} />
        </>
      )}
      {stage === 'error' && (
        <Text accessibilityRole="alert" style={styles.body}>
          {t[5]}
        </Text>
      )}
    </>
  );
}
