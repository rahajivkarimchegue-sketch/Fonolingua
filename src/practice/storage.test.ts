import { newProfile } from './profile';

jest.mock('@supabase/supabase-js', () => ({ createClient: jest.fn() }));

test('local code exchange, explicit save and revision checks use the signed-in owner only', async () => {
  const original = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_test_fixture';
  try {
    const { createClient } = jest.requireMock('@supabase/supabase-js');
    const { requestCode } = jest.requireActual('./storage') as typeof import('./storage');
    const profile = newProfile('fr');
    const auth = {
      signInWithOtp: jest.fn().mockResolvedValue({ error: null }),
      verifyOtp: jest
        .fn()
        .mockResolvedValueOnce({ error: true, data: {} })
        .mockResolvedValue({ data: { session: {}, user: { id: 'learner' } } }),
      signOut: jest.fn(),
    };
    const table = {
      insert: jest.fn().mockReturnThis(),
      select: jest.fn().mockReturnThis(),
      update: jest.fn().mockReturnThis(),
      delete: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      maybeSingle: jest.fn().mockResolvedValue({ data: { snapshot: profile, revision: 3 } }),
      single: jest
        .fn()
        .mockResolvedValueOnce({ data: { revision: 1 } })
        .mockResolvedValueOnce({ error: new Error('conflict') })
        .mockResolvedValue({ data: { revision: 4 } }),
    };
    const from = jest.fn().mockReturnValue(table);
    createClient.mockReturnValue({ auth, from });
    const verify = await requestCode('learner@example.invalid');
    expect(createClient).toHaveBeenCalledWith(
      'http://127.0.0.1:54321',
      'sb_publishable_test_fixture',
      expect.objectContaining({ auth: expect.objectContaining({ persistSession: false }) }),
    );
    await expect(verify('000000')).rejects.toThrow();
    expect(from).not.toHaveBeenCalled();
    const store = await verify('111111');
    await store.save(profile);
    expect(table.insert).toHaveBeenCalledWith({ user_id: 'learner', snapshot: profile });
    await expect(store.save(profile)).rejects.toThrow('conflict');
    expect(table.eq).toHaveBeenCalledWith('revision', 1);
    expect(await store.load()).toEqual(profile);
    await store.save(profile);
    expect(table.eq).toHaveBeenCalledWith('revision', 3);
    expect(table.eq).toHaveBeenCalledWith('user_id', 'learner');
    await store.clear();
    expect(table.eq).toHaveBeenCalledWith('revision', 4);
    await store.leave();
    expect(auth.signOut).toHaveBeenCalledWith({ scope: 'local' });
  } finally {
    if (original === undefined) delete process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    else process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY = original;
  }
});
