import type { AppLocale } from './messages';

export const sounds = [
  { ipa: '/aɪ/', word: 'time', transcription: '/taɪm/', phrase: 'It’s time to go.' },
  { ipa: '/ɪ/', word: 'bit', transcription: '/bɪt/', phrase: 'Just a little bit.' },
] as const;

type Pair = readonly [string, string];
type Copy = {
  label: string;
  title: string;
  intro: string;
  distinction: string;
  guide: string;
  letters: string;
  contrast: string;
  columns: Pair;
  extra: string;
  groups: readonly [string, string, string];
  hint: string;
  demo: string;
  ipa: string;
  start: string;
  back: string;
  next: string;
  previous: string;
  nextSound: string;
  summary: string;
  restart: string;
  repeat: string;
  reset: string;
  voice: string;
  listen: string;
  replay: string;
  audioError: string;
  names: Pair;
  stages: readonly [string, string, string, string, string];
  parts: readonly [string, string, string];
  jaw: Pair;
  lips: Pair;
  tongue: Pair;
  gesture: Pair;
  mirror: string;
  practice: string;
  word: string;
  situations: Pair;
  final: string;
  review: string;
};

export const lesson = {
  fr: {
    label: 'Étape 0 · Les sons', title: 'Une lettre, deux sons',
    intro: 'L’anglais compte 26 lettres. Les cinq principales voyelles sont A, E, I, O et U. Le Y peut aussi représenter une voyelle. Il y a plus de sons vocaliques que de lettres pour les écrire.',
    distinction: 'Essaie le I. Pour le I long /aɪ/, la langue glisse. Pour le I bref /ɪ/, elle reste en place.',
    guide: 'Les sons de l’anglais · API',
    letters: 'A E I O U · Sons brefs et longs',
    contrast: 'Écoute les deux mots de chaque ligne. Dans la colonne « long », la voyelle se prononce comme le nom de la lettre en anglais.',
    columns: ['Bref', 'Long'],
    extra: 'Il existe d’autres possibilités. Dans machine, le i se prononce comme le e de me. Dans cube, le u combine /j/ et /u/.',
    groups: ['Voyelles simples', 'Diphtongues', 'Consonnes'],
    hint: 'Appuie pour écouter le mot. Repère /ə/ au début de about, /ɚ/ à la fin de teacher et /ʒ/ au milieu de vision. Selon l’accent, hot et law peuvent avoir la même voyelle.',
    demo: 'Écouter toute la leçon',
    ipa: 'L’alphabet phonétique international (API) représente les sons. Entre les barres, /ɪ/ indique une voyelle stable. Dans /aɪ/, les deux symboles représentent un seul mouvement dans une même syllabe. C’est une diphtongue.',
    start: 'Commencer', back: 'Retour à l’accueil', next: 'Suivant', previous: 'Précédent',
    nextSound: 'Son suivant', summary: 'Voir le résumé', restart: 'Recommencer',
    repeat: 'Répéter', reset: 'Refaire la série', voice: 'Voix générée par IA · Anglais nord-américain',
    listen: 'Écouter', replay: 'Réécouter', audioError: 'Lecture impossible. Réessaie.',
    names: ['I long', 'I bref'],
    stages: ['Le son seul', 'Observe ta bouche', 'À toi de le dire', 'Passe au mot', 'Essaie la phrase'],
    parts: ['Mâchoire', 'Lèvres', 'Langue'],
    jaw: ['Ouvre la bouche, puis referme-la un peu.', 'Garde la bouche légèrement ouverte.'],
    lips: ['Détends les lèvres sans les arrondir.', 'Garde les lèvres détendues, sans forcer le sourire.'],
    tongue: ['Commence en bas, puis remonte vers l’avant en un seul mouvement.', 'Garde la langue vers l’avant, un peu plus bas que pour /i/, sans toucher le palais.'],
    gesture: ['Fais glisser ton doigt vers le haut pendant que ta langue monte. Fais un seul son.', 'Tape une fois du doigt. Ta langue reste en place pendant le son.'],
    mirror: 'Face à un miroir, observe tes lèvres et sens où se place ta langue.',
    practice: 'Prononce la voyelle seule. Appuie sur « Répéter » après chaque essai pour compter jusqu’à trois.',
    word: 'Repère le i. Prononce la voyelle, puis le mot au complet.',
    situations: ['Tu pars avec un ami. Dis-lui que c’est le moment de partir.', 'On te propose du lait dans ton café. Demande juste un peu de lait.'],
    final: 'Deux sons à retenir', review: 'Lis les deux phrases à voix haute. Dans laquelle ta langue glisse-t-elle ?',
  },
  es: {
    label: 'Paso 0 · Los sonidos', title: 'Una letra, dos sonidos',
    intro: 'El inglés tiene 26 letras. Las cinco letras vocálicas principales son A, E, I, O y U. La Y también puede representar una vocal. Hay más sonidos vocálicos que letras para escribirlos.',
    distinction: 'Prueba con la I. En la I larga /aɪ/ la lengua se desliza. En la I corta /ɪ/ se queda en su sitio.',
    guide: 'Los sonidos del inglés · IPA',
    letters: 'A E I O U · Corta y larga',
    contrast: 'Escucha las dos palabras de cada fila. En la columna «Larga» la vocal suena como el nombre de la letra en inglés.',
    columns: ['Corta', 'Larga'],
    extra: 'Hay más posibilidades. La i de machine suena como la e de me. En cube, la u combina /j/ y /u/.',
    groups: ['Vocales simples', 'Diptongos', 'Consonantes'],
    hint: 'Toca para escuchar cada palabra. Busca /ə/ al inicio de about, /ɚ/ al final de teacher y /ʒ/ en medio de vision. En algunos acentos, hot y law tienen la misma vocal.',
    demo: 'Escuchar la lección completa',
    ipa: 'El Alfabeto Fonético Internacional (IPA) representa sonidos. Entre las barras, /ɪ/ indica una vocal estable. En /aɪ/, los dos símbolos representan un solo movimiento en una misma sílaba. Eso es un diptongo.',
    start: 'Empezar', back: 'Volver a la portada', next: 'Siguiente', previous: 'Anterior',
    nextSound: 'Siguiente sonido', summary: 'Ver resumen', restart: 'Volver a practicar',
    repeat: 'Repetir', reset: 'Reiniciar serie', voice: 'Voz generada con IA · Inglés norteamericano',
    listen: 'Escuchar', replay: 'Volver a escuchar', audioError: 'No se pudo reproducir el audio. Inténtalo de nuevo.',
    names: ['I larga', 'I corta'],
    stages: ['El sonido solo', 'Observa tu boca', 'Ahora te toca', 'Pasa a la palabra', 'Prueba la frase'],
    parts: ['Mandíbula', 'Labios', 'Lengua'],
    jaw: ['Abre la boca y luego ciérrala un poco.', 'Mantén la boca ligeramente abierta.'],
    lips: ['Relájalos sin redondearlos.', 'Relájalos, sin forzar una sonrisa.'],
    tongue: ['Empieza abajo y sube hacia delante en un solo movimiento.', 'Mantenla hacia delante, un poco más abajo que para /i/, sin tocar el paladar.'],
    gesture: ['Desliza el dedo hacia arriba mientras subes la lengua. Hazlo en una sola sílaba.', 'Da un toque con el dedo. Mantén la lengua en su sitio durante la vocal.'],
    mirror: 'Frente al espejo, mira tus labios y siente dónde está la lengua.',
    practice: 'Di la vocal sola. Pulsa «Repetir» después de cada intento para llevar la cuenta hasta tres.',
    word: 'Ubica la i. Di primero la vocal y luego la palabra completa.',
    situations: ['Vas a salir con un amigo. Dile que ya es hora de irse.', 'Te ofrecen leche para el café. Pide solo un poquito.'],
    final: 'Dos sonidos para recordar', review: 'Di las dos frases en voz alta. ¿En cuál se desliza la lengua al decir la i?',
  },
  en: {
    label: 'Step 0 · Sounds', title: 'One letter, two sounds',
    intro: 'English has 26 letters. The five main vowel letters are A, E, I, O and U. Y can also represent a vowel. English has more vowel sounds than vowel letters.',
    distinction: 'Try the letter I. Your tongue glides for long I /aɪ/ and stays in place for short I /ɪ/.',
    guide: 'English sounds · IPA',
    letters: 'A E I O U · Short and long',
    contrast: 'Listen to both words in each row. In the long column, the vowel sounds like the English name of the letter.',
    columns: ['Short', 'Long'],
    extra: 'There are other possibilities. The i in machine sounds like the e in me. In cube, the u combines /j/ and /u/.',
    groups: ['Simple vowels', 'Diphthongs', 'Consonants'],
    hint: 'Tap to hear each word. Listen for /ə/ at the start of about, /ɚ/ at the end of teacher and /ʒ/ in the middle of vision. In some accents, hot and law have the same vowel.',
    demo: 'Listen to the full lesson',
    ipa: 'The International Phonetic Alphabet (IPA) represents sounds. Between the slashes, /ɪ/ marks a steady vowel. In /aɪ/, two symbols show one glide within a single syllable. This is a diphthong.',
    start: 'Start', back: 'Back to home', next: 'Next', previous: 'Previous',
    nextSound: 'Next sound', summary: 'View summary', restart: 'Practice again',
    repeat: 'Repeat', reset: 'Reset count', voice: 'AI-generated voice · North American English',
    listen: 'Listen', replay: 'Listen again', audioError: 'Audio unavailable. Please try again.',
    names: ['Long I', 'Short I'],
    stages: ['The sound on its own', 'Watch your mouth', 'Your turn', 'Try the word', 'Say the sentence'],
    parts: ['Jaw', 'Lips', 'Tongue'],
    jaw: ['Open your mouth, then close it slightly.', 'Keep your mouth slightly open.'],
    lips: ['Relax your lips without rounding them.', 'Keep your lips relaxed, without forcing a smile.'],
    tongue: ['Start low and move up and forward in a single glide.', 'Keep your tongue forward, a little lower than for /i/, without touching the roof of your mouth.'],
    gesture: ['Slide your finger upward as your tongue rises. Keep it to one syllable.', 'Tap once with your finger. Keep your tongue steady through the vowel.'],
    mirror: 'Use a mirror to watch your lips and feel where your tongue is.',
    practice: 'Say the vowel on its own. Tap “Repeat” after each try to count up to three.',
    word: 'Find the letter i. Say the vowel first, then the whole word.',
    situations: ['You’re heading out with a friend. Tell them it’s time to leave.', 'Someone offers you milk for your coffee. Ask for a small amount.'],
    final: 'Two sounds to remember', review: 'Say both sentences aloud. Which i makes your tongue glide?',
  },
} as const satisfies Record<AppLocale, Copy>;
