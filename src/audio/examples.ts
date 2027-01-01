export const examples = [
  { sound: 'eye', word: 'time', phrase: 'go' },
  { sound: 'ih', word: 'bit', phrase: 'little' },
] as const;

// Broad North American transcriptions. Keys double as local recording IDs.
export const ipa = {
  cat: 'æ', cake: 'eɪ', bed: 'ɛ', me: 'i', bit: 'ɪ', time: 'aɪ',
  hot: 'ɑ', home: 'oʊ', sun: 'ʌ', cube: 'ju', machine: 'i',
  law: 'ɔ', book: 'ʊ', food: 'u', about: 'ə', bird: 'ɝ', teacher: 'ɚ',
  boy: 'ɔɪ', now: 'aʊ',
  pop: 'p', ball: 'b', ten: 't', dog: 'd', key: 'k', game: 'ɡ',
  fan: 'f', van: 'v', thin: 'θ', this: 'ð', see: 's', zoo: 'z',
  shoe: 'ʃ', vision: 'ʒ', hat: 'h', chair: 'tʃ', jam: 'dʒ',
  moon: 'm', nose: 'n', sing: 'ŋ', light: 'l', red: 'ɹ', yes: 'j', wet: 'w',
} as const;

export type Word = keyof typeof ipa;

export const vowelPairs = [
  ['A', 'cat', 'cake'], ['E', 'bed', 'me'], ['I', 'bit', 'time'],
  ['O', 'hot', 'home'], ['U', 'sun', 'cube'],
] as const satisfies readonly [string, Word, Word][];

export const groups = {
  vowels: ['me', 'bit', 'bed', 'cat', 'hot', 'law', 'book', 'food', 'sun', 'about', 'bird', 'teacher'],
  glides: ['cake', 'time', 'boy', 'now', 'home'],
  consonants: [
    'pop', 'ball', 'ten', 'dog', 'key', 'game', 'fan', 'van', 'thin', 'this',
    'see', 'zoo', 'shoe', 'vision', 'hat', 'chair', 'jam', 'moon', 'nose',
    'sing', 'light', 'red', 'yes', 'wet',
  ],
} as const satisfies Record<string, readonly Word[]>;

type Example = (typeof examples)[number];
export type Clip = Example[keyof Example] | Word | 'guide';
