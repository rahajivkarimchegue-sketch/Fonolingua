import { getMessage, messages, type AppLocale, type MessageKey } from './messages';

const locales: AppLocale[] = ['fr', 'es', 'en'];

describe('trilingual message catalog', () => {
  test('all locales expose identical key sets', () => {
    for (const locale of locales) {
      expect(Object.keys(messages[locale]).sort()).toEqual(Object.keys(messages.es).sort());
    }
  });

  test('every message is non-empty', () => {
    for (const locale of locales) {
      for (const value of Object.values(messages[locale])) {
        expect(value.length).toBeGreaterThan(0);
      }
    }
  });

  test('localizes the tagline without changing the English original', () => {
    expect(messages.fr.tagline).toBe('Apprenez des langues. Explorez le monde.');
    expect(messages.es.tagline).toBe('Aprende idiomas. Explora el mundo.');
    expect(messages.en.tagline).toBe('Learn languages. Explore the world.');
  });

  test('getMessage returns the catalog value for every key and locale', () => {
    for (const locale of locales) {
      for (const key of Object.keys(messages.es) as MessageKey[]) {
        expect(getMessage(locale, key)).toBe(messages[locale][key]);
      }
    }
  });
});
