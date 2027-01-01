import { deviceStore } from './storage';
import { newProfile, parseProfile, reviewOrder, type Profile } from './profile';

const demo: Profile = {
  ...newProfile('fr'),
  known: ['fr', 'ja'],
  preferences: { en: 'CA', fr: 'QC' },
  progress: { start: { listening: 2, dialogue: 'answered' }, milk: { dialogue: 'review' } },
};
test('explicit device save is reversible and never contains extra fields', async () => {
  await deviceStore.clear();
  expect(await deviceStore.load()).toBeNull();
  const data = { ...demo, audio: 'not part of the profile', email: 'discard' };
  await deviceStore.save(data);
  expect(await deviceStore.load()).toEqual(demo);
  await deviceStore.clear();
  expect(await deviceStore.load()).toBeNull();
});
test('invalid data cannot become a score or a preferred language', () => {
  for (const invalid of [
    { known: ['ja', 'ja'] },
    { known: ['bad'] },
    { target: 'de' },
    { progress: { milk: { listening: 3 } } },
    { preferences: { fr: 'US' } },
    { progress: { start: { listening: 5 } } },
    { progress: { foo: {} } },
    { version: 2 },
  ])
    expect(() => parseProfile({ ...demo, ...invalid })).toThrow();
});
test('review is suggested before completed items without changing language', () => {
  const progress: Profile['progress'] = {
    ...demo.progress,
    middle: { dialogue: 'answered' },
    liquids: { dialogue: 'review' },
  };
  expect(reviewOrder(['middle', 'liquids', 'final', 'start'], progress)).toEqual([
    'liquids',
    'start',
    'final',
    'middle',
  ]);
});
