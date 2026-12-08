import { getMessage, messages, type AppLocale, type MessageKey } from './messages';

const locales: AppLocale[] = ['es', 'en'];

describe('bilingual message catalog', () => {
  test('both locales expose identical key sets', () => {
    expect(Object.keys(messages.es).sort()).toEqual(Object.keys(messages.en).sort());
  });

  test('every message is non-empty', () => {
    for (const locale of locales) {
      for (const value of Object.values(messages[locale])) {
        expect(value.length).toBeGreaterThan(0);
      }
    }
  });

  test('the tagline is exactly the approved one in both locales', () => {
    for (const locale of locales) {
      expect(messages[locale].tagline).toBe('Learn languages. Explore the world.');
    }
  });

  test('getMessage returns the catalog value for every key and locale', () => {
    for (const locale of locales) {
      for (const key of Object.keys(messages.es) as MessageKey[]) {
        expect(getMessage(locale, key)).toBe(messages[locale][key]);
      }
    }
  });
});
