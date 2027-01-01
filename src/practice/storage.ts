import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SupabaseClient } from '@supabase/supabase-js';
import { parseProfile, type Profile } from './profile';

const key = 'fonolingua.practice.v1';

export interface ProfileStore {
  load(): Promise<Profile | null>;
  save(profile: Profile): Promise<void>;
  clear(): Promise<void>;
}

export const deviceStore: ProfileStore = {
  async load() {
    const value = await AsyncStorage.getItem(key);
    return value === null ? null : parseProfile(JSON.parse(value));
  },
  save: (profile) => AsyncStorage.setItem(key, JSON.stringify(parseProfile(profile))),
  clear: () => AsyncStorage.removeItem(key),
};

// Opt in only for a local development build. Never read a server secret.
const publishable = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const accountsEnabled = __DEV__ && !!publishable?.startsWith('sb_publishable_');

export async function requestCode(email: string) {
  if (!accountsEnabled || !publishable) throw new Error('Local account disabled');
  // Keep the optional local client lazy in Metro and the native Jest preset.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { createClient } = require('@supabase/supabase-js') as typeof import('@supabase/supabase-js');
  const client = createClient('http://127.0.0.1:54321', publishable, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { error } = await client.auth.signInWithOtp({ email });
  if (error) throw error;
  return async (token: string) => {
    const { data, error } = await client.auth.verifyOtp({ email, token, type: 'email' });
    if (error || !data.session || !data.user) throw new Error('Verification failed');
    return accountStore(client, data.user.id);
  };
}

function accountStore(client: SupabaseClient, id: string) {
  let revision = 0;
  function table() {
    return client.from('practice_profiles');
  }
  return {
    async load() {
      const { data, error } = await table().select('snapshot,revision').eq('user_id', id).maybeSingle();
      if (error) throw error;
      const value = data ? parseProfile(data.snapshot) : null;
      revision = data?.revision ?? 0;
      return value;
    },
    async save(profile: Profile) {
      const snapshot = parseProfile(profile);
      const query =
        revision === 0
          ? table().insert({ user_id: id, snapshot })
          : table()
              .update({ snapshot, revision: revision + 1 })
              .eq('user_id', id)
              .eq('revision', revision);
      const { data, error } = await query.select('revision').single();
      if (error) throw error;
      revision = data.revision;
    },
    async clear() {
      const { error } = await table()
        .delete()
        .eq('user_id', id)
        .eq('revision', revision)
        .select('user_id')
        .single();
      if (error) throw error;
      revision = 0;
    },
    async leave() {
      await client.auth.signOut({ scope: 'local' });
    },
  };
}

export type Verify = Awaited<ReturnType<typeof requestCode>>;
export type Account = Awaited<ReturnType<Verify>>;
