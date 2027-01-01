import type { Explanation } from './lesson';

export const copy = {
  fr: {
    open: 'Personnaliser ma première pratique',
    close: 'Fermer',
    setup: 'Au café avec Fonny',
    intro:
      'Choisis une langue et entraîne-toi à commander. Tes choix sont effacés quand tu fermes cet exercice.',
    target: 'Quelle langue veux-tu pratiquer?',
    known: 'Quelles langues utilises-tu déjà?',
    optional: 'Choisis-en plusieurs ou passe cette question.',
    support: 'Langue des explications',
    fr: 'Français',
    en: 'Anglais',
    es: 'Espagnol',
    ja: 'Japonais',
    zh: 'Mandarin',
    other: 'Autre',
    next: 'Voir la suggestion de Fonny',
    skip: 'Passer au dialogue',
    edit: 'Modifier mes choix',
    alternate: 'Essayer un autre son',
    scene: 'Passer à la commande',
    with: 'Au café avec',
    rehearse: 'Lis cette question à voix haute ou dans ta tête. Tu peux ensuite essayer sans regarder.',
    reply: 'Voir la réponse du café',
    turn: 'À toi de répondre. Que dirais-tu?',
    example: 'Voir un exemple',
    retry: 'Retravailler ce son',
    done: 'J’ai réussi à répondre',
    finish: 'Commande terminée',
    recap:
      'Tu as posé une question et répondu au café. Essaie une autre commande ou recommence sans le texte.',
    own: 'Autoévaluation sans micro ni enregistrement.',
    again: 'Refaire le dialogue',
  },
  es: {
    open: 'Personalizar mi primera práctica',
    close: 'Cerrar',
    setup: 'En el café con Fonny',
    intro:
      'Elige un idioma y prueba a hacer un pedido. Tus preferencias se borran al cerrar el ejercicio.',
    target: '¿Qué idioma quieres practicar?',
    known: '¿Qué idiomas usas ya?',
    optional: 'Puedes elegir varios o saltarte esta pregunta.',
    support: 'Idioma de las explicaciones',
    fr: 'Francés',
    en: 'Inglés',
    es: 'Español',
    ja: 'Japonés',
    zh: 'Mandarín',
    other: 'Otro',
    next: 'Ver la sugerencia de Fonny',
    skip: 'Ir directo al diálogo',
    edit: 'Cambiar mis opciones',
    alternate: 'Probar otro sonido',
    scene: 'Hacer el pedido',
    with: 'En el café con',
    rehearse: 'Lee la pregunta en voz alta o en silencio. Luego intenta decirla sin mirar.',
    reply: 'Ver qué te responden',
    turn: 'Te toca. ¿Qué responderías?',
    example: 'Ver un ejemplo',
    retry: 'Repasar este sonido',
    done: 'Pude responder',
    finish: 'Pedido completado',
    recap:
      'Hiciste una pregunta y respondiste en el café. Prueba otro pedido o repite el diálogo sin leer.',
    own: 'Autoevaluación sin micrófono ni grabación.',
    again: 'Repetir el diálogo',
  },
  en: {
    open: 'Personalize my first practice',
    close: 'Close',
    setup: 'At the café with Fonny',
    intro: 'Pick a language and try ordering. Your choices are cleared when you close this exercise.',
    target: 'Which language do you want to practise?',
    known: 'Which languages do you already use?',
    optional: 'Choose as many as you like or skip this question.',
    support: 'Explanation language',
    fr: 'French',
    en: 'English',
    es: 'Spanish',
    ja: 'Japanese',
    zh: 'Mandarin',
    other: 'Other',
    next: 'See Fonny’s suggestion',
    skip: 'Go straight to the dialogue',
    edit: 'Change my choices',
    alternate: 'Try another sound',
    scene: 'Place my order',
    with: 'At the café with',
    rehearse: 'Read this question out loud or silently. Then try saying it without looking.',
    reply: 'See the café’s reply',
    turn: 'Your turn. How would you answer?',
    example: 'Show an example',
    retry: 'Review this sound',
    done: 'I could answer',
    finish: 'Order complete',
    recap:
      'You asked a question and replied at the café. Try a different order or repeat the dialogue without reading.',
    own: 'Self-assessment only. No microphone or recording.',
    again: 'Repeat the dialogue',
  },
};

export const tips: Explanation = {
  fr: {
    start:
      'Commence par /s/. Prolonge le sifflement puis ferme les lèvres pour /p/, sans ajouter de voyelle au début.',
    middle:
      'Garde le /sp/ de « spécial » en français. Pour le milieu du mot anglais, reprends le son /ʃ/ de « chat ». Accentue la première syllabe.',
    liquids:
      'Dans light, touche la zone derrière les dents du haut avec la pointe de la langue. Pour le /ɹ/ de roast, évite ce contact.',
    final:
      'Termine cup en fermant les lèvres pour /p/. Essaie de t’arrêter là, sans voyelle supplémentaire.',
    bread:
      'Reprends le /n/ final de « bonne ». Dans pan, prononce /a/ puis termine par ce contact de la langue. Compare avec le français « pain ».',
    milk: 'Prononce les deux syllabes de leche. Accentue la première et garde le /e/ final audible.',
    nasal:
      'Dans pain, laisse une partie de l’air passer par le nez pendant la voyelle. Ne termine pas par un /n/ séparé.',
    tea: 'Pour le /y/ de du, garde la langue vers l’avant comme pour /i/ et arrondis les lèvres.',
  },
  es: {
    start:
      'Piensa en «especial». Empieza justo en la /s/, sin la e inicial. Alarga la ese y junta los labios para la /p/.',
    middle:
      'Empieza con /sp/ como en spécial en francés. En medio de la palabra inglesa usa /ʃ/, como al pedir silencio. Destaca la primera sílaba.',
    liquids:
      'En light, toca con la punta de la lengua detrás de los dientes superiores. En la /ɹ/ de roast, evita ese contacto.',
    final: 'Al final de cup, cierra los labios para la /p/. Termina ahí, sin añadir una vocal.',
    bread:
      'Prueba la /n/ final del francés bonne. En pan, di /a/ y termina con ese toque de lengua. Compara con el francés pain.',
    milk: 'Di las dos sílabas de leche. Destaca la primera y deja que se oiga la /e/ final.',
    nasal:
      'En pain, deja salir parte del aire por la nariz durante la vocal. Evita terminar con una /n/ separada como en pan.',
    tea: 'Para la /y/ de du, mantén la lengua adelante como al decir /i/ y redondea los labios.',
  },
  en: {
    start:
      'Start with /s/. Hold the hiss, then close your lips for /p/. Try it without adding a vowel at the start.',
    middle:
      'Start with /sp/ as in French spécial. Use the /ʃ/ of ship in the middle of the English word. Stress the first syllable.',
    liquids:
      'Touch the ridge behind your top teeth with your tongue tip in light. Avoid that contact for the /ɹ/ in roast.',
    final: 'Finish cup by closing your lips for /p/. Stop there without adding a vowel.',
    bread:
      'Try the final /n/ of French bonne. Say /a/ in pan, then finish with that tongue contact. Compare it with French pain.',
    milk: 'Say both syllables of leche. Stress the first and let the final /e/ sound through.',
    nasal:
      'Let some air flow through your nose during the vowel in pain. Avoid a separate /n/ at the end.',
    tea: 'For /y/ in du, keep your tongue forward as for /i/ and round your lips.',
  },
};
