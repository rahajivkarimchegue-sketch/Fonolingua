import { languages, lessons, targets, type Language, type Target, type Lesson } from './lesson';

export const accents = { en: ['US', 'CA', 'GB'], es: ['MX', 'ES'], fr: ['QC', 'FR'] } as const;
export type Progress = Partial<Record<Lesson, { listening?: number; dialogue?: 'review' | 'answered' }>>;
export type Profile = {
  version: 1;
  goal: 'order' | 'sound';
  target: Target;
  support: Target;
  known: Language[];
  preferences: Partial<Record<Target, string>>;
  progress: Progress;
};

export function newProfile(locale: Target): Profile {
  return {
    version: 1,
    goal: 'sound',
    target: 'en',
    support: locale,
    known: [],
    preferences: {},
    progress: {},
  };
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function parseProfile(data: unknown): Profile {
  const bad = new Error('Invalid learning profile');
  if (
    !isObject(data) ||
    data.version !== 1 ||
    (data.goal !== 'order' && data.goal !== 'sound') ||
    !targets.some((t) => t === data.target) ||
    !targets.some((t) => t === data.support) ||
    !Array.isArray(data.known) ||
    data.known.some((v) => !languages.includes(v)) ||
    new Set(data.known).size !== data.known.length ||
    !isObject(data.preferences) ||
    !isObject(data.progress)
  )
    throw bad;
  const preferences: Profile['preferences'] = {};
  for (const t of targets) {
    const value = data.preferences[t];
    if (value !== undefined) {
      if (typeof value !== 'string' || !accents[t].some((a) => a === value)) throw bad;
      preferences[t] = value;
    }
  }
  const progress: Progress = {};
  for (const [id, v] of Object.entries(data.progress)) {
    if (!Object.prototype.hasOwnProperty.call(lessons, id) || !isObject(v)) throw bad;
    const key = id as Lesson;
    const { listening, dialogue } = v;
    if (dialogue !== undefined && dialogue !== 'review' && dialogue !== 'answered') throw bad;
    if (
      listening !== undefined &&
      (lessons[key].target !== 'en' ||
        typeof listening !== 'number' ||
        !Number.isInteger(listening) ||
        listening < 0 ||
        listening > 4)
    )
      throw bad;
    progress[key] = { dialogue, listening };
  }
  return {
    version: 1,
    goal: data.goal,
    target: data.target as Target,
    support: data.support as Target,
    known: [...data.known],
    preferences,
    progress,
  };
}

// Rank only at the start of a visit. Updating a score must not switch the open exercise.
export function reviewOrder(ids: Lesson[], progress: Progress) {
  function rank(id: Lesson) {
    const result = progress[id];
    if (result?.dialogue === 'review' || (result?.listening ?? 4) < 3) return 0;
    return result?.dialogue === 'answered' ? 2 : 1;
  }
  return [...ids].sort((a, b) => rank(a) - rank(b));
}
