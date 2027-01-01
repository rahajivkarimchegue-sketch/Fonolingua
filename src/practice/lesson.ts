import type { AppLocale } from '../i18n/messages';

export const languages = ['fr', 'es', 'en', 'ja', 'zh', 'other'] as const;
export type Language = (typeof languages)[number];
export const targets = ['en', 'es', 'fr'] as const;
export type Target = (typeof targets)[number];

// The teaching language is independent of the sounds the learner already uses.
const special = {
  target: 'en',
  word: 'special',
  ipa: '/ˈspɛʃəl/',
  question: 'What’s today’s special?',
  reply: 'It’s a maple latte. Would you like one?',
  answer: 'Yes, please.',
} as const;

export const lessons = {
  start: { ...special, partner: 'Betty' },
  middle: { ...special, partner: 'Camille' },
  liquids: {
    target: 'en',
    partner: 'Yuki',
    word: 'light roast',
    ipa: '/laɪt ɹoʊst/',
    question: 'Do you have a light roast?',
    reply: 'Yes. Small or large?',
    answer: 'Small, please.',
  },
  final: {
    target: 'en',
    partner: 'Lin',
    word: 'cup',
    ipa: '/kʌp/',
    question: 'Can I have a cup of tea?',
    reply: 'Of course. Green tea or black tea?',
    answer: 'Green tea, please.',
  },
  bread: {
    target: 'es',
    partner: 'Camille',
    word: 'pan',
    ipa: '/pan/',
    question: '¿Me da un poco de pan?',
    reply: 'Claro. ¿Quiere mantequilla?',
    answer: 'Sí, gracias.',
  },
  milk: {
    target: 'es',
    partner: 'Noah',
    word: 'leche',
    ipa: '/ˈletʃe/',
    question: '¿Me da un café con leche?',
    reply: '¿Para aquí o para llevar?',
    answer: 'Para llevar, por favor.',
  },
  nasal: {
    target: 'fr',
    partner: 'Betty',
    word: 'pain',
    ipa: '/pɛ̃/',
    question: 'Je pourrais avoir du pain, s’il vous plaît?',
    reply: 'Bien sûr. Avec du beurre?',
    answer: 'Oui, merci.',
  },
  tea: {
    target: 'fr',
    partner: 'Steve',
    word: 'du thé',
    ipa: '/dy te/',
    question: 'Vous avez du thé?',
    reply: 'Oui. Du thé vert ou du thé noir?',
    answer: 'Du thé noir, merci.',
  },
} as const;

export type Lesson = keyof typeof lessons;
export type Explanation = Record<AppLocale, Record<Lesson, string>>;

// These are suggestions to try, never predictions or scores. Keep every alternative
// available, even when no background languages were selected.
export function practiceOptions(target: Target, known: readonly Language[]): Lesson[] {
  if (target === 'es') return known.includes('fr') ? ['bread', 'milk'] : ['milk', 'bread'];
  if (target === 'fr') return known.includes('es') ? ['nasal', 'tea'] : ['tea', 'nasal'];

  const choices = ['middle', 'start', 'liquids', 'final'] as const;
  const bridge: Record<(typeof choices)[number], Language> = {
    middle: 'fr',
    start: 'es',
    liquids: 'ja',
    final: 'zh',
  };
  const preferred = choices.filter((key) => known.includes(bridge[key]));
  if (!preferred.length) return ['start', 'middle', 'liquids', 'final'];
  return [...preferred, ...choices.filter((key) => !preferred.includes(key))];
}
