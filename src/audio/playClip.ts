import { createAudioPlayer } from 'expo-audio';

import type { Clip } from './examples';

const files: Record<Clip, number> = {
  about: require('../../public/lesson-audio/about.wav'),
  ball: require('../../public/lesson-audio/ball.wav'),
  bed: require('../../public/lesson-audio/bed.wav'),
  bird: require('../../public/lesson-audio/bird.wav'),
  bit: require('../../public/lesson-audio/bit.wav'),
  book: require('../../public/lesson-audio/book.wav'),
  boy: require('../../public/lesson-audio/boy.wav'),
  cake: require('../../public/lesson-audio/cake.wav'),
  cat: require('../../public/lesson-audio/cat.wav'),
  chair: require('../../public/lesson-audio/chair.wav'),
  cube: require('../../public/lesson-audio/cube.wav'),
  dog: require('../../public/lesson-audio/dog.wav'),
  eye: require('../../public/lesson-audio/eye.wav'),
  fan: require('../../public/lesson-audio/fan.wav'),
  food: require('../../public/lesson-audio/food.wav'),
  game: require('../../public/lesson-audio/game.wav'),
  go: require('../../public/lesson-audio/go.wav'),
  guide: require('../../public/lesson-audio/guide.wav'),
  hat: require('../../public/lesson-audio/hat.wav'),
  home: require('../../public/lesson-audio/home.wav'),
  hot: require('../../public/lesson-audio/hot.wav'),
  ih: require('../../public/lesson-audio/ih.wav'),
  jam: require('../../public/lesson-audio/jam.wav'),
  key: require('../../public/lesson-audio/key.wav'),
  law: require('../../public/lesson-audio/law.wav'),
  light: require('../../public/lesson-audio/light.wav'),
  little: require('../../public/lesson-audio/little.wav'),
  machine: require('../../public/lesson-audio/machine.wav'),
  me: require('../../public/lesson-audio/me.wav'),
  moon: require('../../public/lesson-audio/moon.wav'),
  nose: require('../../public/lesson-audio/nose.wav'),
  now: require('../../public/lesson-audio/now.wav'),
  pop: require('../../public/lesson-audio/pop.wav'),
  red: require('../../public/lesson-audio/red.wav'),
  see: require('../../public/lesson-audio/see.wav'),
  shoe: require('../../public/lesson-audio/shoe.wav'),
  sing: require('../../public/lesson-audio/sing.wav'),
  sun: require('../../public/lesson-audio/sun.wav'),
  teacher: require('../../public/lesson-audio/teacher.wav'),
  ten: require('../../public/lesson-audio/ten.wav'),
  thin: require('../../public/lesson-audio/thin.wav'),
  this: require('../../public/lesson-audio/this.wav'),
  time: require('../../public/lesson-audio/time.wav'),
  van: require('../../public/lesson-audio/van.wav'),
  vision: require('../../public/lesson-audio/vision.wav'),
  wet: require('../../public/lesson-audio/wet.wav'),
  yes: require('../../public/lesson-audio/yes.wav'),
  zoo: require('../../public/lesson-audio/zoo.wav'),
};

export function playClip(clip: Clip, onError: () => void, onStarted?: () => void) {
  const player = createAudioPlayer(files[clip]);
  const listener = player.addListener('playbackStatusUpdate', (status) => {
    if (status.error) onError();
    else if (status.playing || status.didJustFinish) onStarted?.();
  });
  const stop = () => {
    listener.remove();
    player.pause();
    player.remove();
  };
  try {
    player.play();
  } catch {
    stop();
    throw new Error('Audio playback failed');
  }
  return stop;
}
