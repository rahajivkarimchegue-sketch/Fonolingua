import type { Clip } from './examples';

export function playClip(clip: Clip, onError: () => void, onStarted?: () => void) {
  const player = new Audio('/lesson-audio/' + clip + '.wav');
  let active = true;
  player.play().then(() => { if (active) onStarted?.(); }).catch(() => {
    if (active) onError();
  });
  return () => {
    active = false;
    player.pause();
    player.removeAttribute('src');
    player.load();
  };
}
