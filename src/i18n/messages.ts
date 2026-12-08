/**
 * Bilingual message catalog (Phase 0).
 *
 * All visible copy comes from here, in Spanish and English, so no text is
 * hard-coded inside components. The tagline is the approved one from the
 * technical foundation spec: "Learn languages. Explore the world."
 * Fonolingua is never described as an AI tutor, and nothing here promises
 * jobs, certification, or guaranteed fluency.
 */
export type AppLocale = 'es' | 'en';

export const messages = {
  es: {
    brand: 'Fonolingua',
    tagline: 'Learn languages. Explore the world.',
    mission:
      'Aprende idiomas conversando con personas reales: practica los sonidos, vive una misión cultural y recibe retroalimentación.',
    freeForLearners: 'El intercambio es gratuito para quien aprende.',
    requestInvite: 'Solicitar invitación',
    inviteComingSoon: 'La solicitud de acceso estará disponible en la siguiente fase.',
    languageLabel: 'Idioma',
  },
  en: {
    brand: 'Fonolingua',
    tagline: 'Learn languages. Explore the world.',
    mission:
      'Learn languages by talking with real people: practise the sounds, live a cultural mission, and get feedback.',
    freeForLearners: 'Language exchange is free for learners.',
    requestInvite: 'Request an invite',
    inviteComingSoon: 'Invite requests will be available in the next phase.',
    languageLabel: 'Language',
  },
} as const;

export type MessageKey = keyof typeof messages.es;

export function getMessage(locale: AppLocale, key: MessageKey): string {
  return messages[locale][key];
}
