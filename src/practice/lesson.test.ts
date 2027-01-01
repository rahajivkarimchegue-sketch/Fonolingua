import { languages, lessons, practiceOptions, targets } from './lesson';

test('French transfers the onset, Spanish can practise it, either way the task is shared', () => {
  expect(practiceOptions('en', ['es'])[0]).toBe('start');
  expect(practiceOptions('en', ['fr'])[0]).toBe('middle');
  expect(lessons.start.question).toBe(lessons.middle.question);
  expect(practiceOptions('en', ['fr', 'es'])).toEqual(practiceOptions('en', ['es', 'fr']));
  expect(practiceOptions('en', ['es', 'fr']).slice(0, 2)).toEqual(['middle', 'start']);
});

test('each target offers its complete set even if the learner skips the profile', () => {
  for (const target of targets) {
    const expected = Object.keys(lessons).filter(
      (key) => lessons[key as keyof typeof lessons].target === target,
    );
    for (const known of [[], ...languages.map((language) => [language]), languages]) {
      expect(practiceOptions(target, known).sort()).toEqual(expected.sort());
    }
  }
});

test('other language pairs start from the relevant example', () => {
  expect(practiceOptions('en', ['ja'])[0]).toBe('liquids');
  expect(practiceOptions('en', ['zh'])[0]).toBe('final');
  expect(practiceOptions('es', ['fr'])[0]).toBe('bread');
  expect(practiceOptions('fr', ['es'])[0]).toBe('nasal');
});
