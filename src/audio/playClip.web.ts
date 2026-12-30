import type { Clip } from './examples';

export function playClip(clip: Clip, onError: () => void) {
  const player = new Audio('/lesson-audio/' + clip + '.wav');
  let active = true;
  player.play().catch(() => {
    if (active) onError();
  });
  return () => {
    active = false;
    player.pause();
    player.removeAttribute('src');
    player.load();
  };
}
