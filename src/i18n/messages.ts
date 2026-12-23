// Localized public landing copy, including the brand tagline.
export type AppLocale = 'fr' | 'es' | 'en';

export const languageTags: Record<AppLocale, string> = {
  fr: 'fr-CA',
  es: 'es',
  en: 'en',
};

export const messages = {
  fr: {
    brand: 'Fonolingua',
    tagline: 'Apprenez des langues. Explorez le monde.',
    mission:
      'Apprenez une langue en échangeant avec d’autres personnes : pratiquez les sons, explorez une autre culture à travers une mission et recevez des commentaires pour progresser.',
    freeForLearners: 'Les échanges linguistiques sont gratuits.',
    requestInvite: 'Demander une invitation',
    exploreSounds: 'Explorer les sons',
    inviteComingSoon: 'Les demandes d’invitation ouvriront à la prochaine étape.',
    languageLabel: 'Langue',
    mascotLabel: 'Fonny, la mascotte de Fonolingua',
  },
  es: {
    brand: 'Fonolingua',
    tagline: 'Aprende idiomas. Explora el mundo.',
    mission:
      'Aprende idiomas conversando con personas reales: practica los sonidos, vive una misión cultural y recibe retroalimentación.',
    freeForLearners: 'El intercambio es gratuito para quien aprende.',
    requestInvite: 'Solicitar invitación',
    exploreSounds: 'Explorar los sonidos',
    inviteComingSoon: 'La solicitud de acceso estará disponible en la siguiente fase.',
    languageLabel: 'Idioma',
    mascotLabel: 'Fonny, la mascota de Fonolingua',
  },
  en: {
    brand: 'Fonolingua',
    tagline: 'Learn languages. Explore the world.',
    mission:
      'Learn languages by talking with real people: practise the sounds, live a cultural mission, and get feedback.',
    freeForLearners: 'Language exchange is free for learners.',
    requestInvite: 'Request an invite',
    exploreSounds: 'Explore the sounds',
    inviteComingSoon: 'Invite requests will be available in the next phase.',
    languageLabel: 'Language',
    mascotLabel: 'Fonny, the Fonolingua mascot',
  },
} as const;

export type MessageKey = keyof typeof messages.es;

export function getMessage(locale: AppLocale, key: MessageKey): string {
  return messages[locale][key];
}
