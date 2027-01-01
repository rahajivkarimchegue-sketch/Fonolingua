import { useState } from 'react';
import { ActivityIndicator, Text, TextInput } from 'react-native';

import { Button, styles } from './ui';
import { extra } from './extraCopy';
import { lessons, type Lesson } from './lesson';
import { type Profile } from './profile';
import { accountsEnabled, deviceStore, requestCode, type Verify, type Account } from './storage';

type Props = {
  profile: Profile;
  account: Account | null;
  connect: (value: Account) => void;
  restore: (profile: Profile) => void;
  back: () => void;
  close: () => void;
};

export function ProfilePanel({ profile, account, connect, restore, back, close }: Props) {
  const t = extra[profile.support];
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [verify, setVerify] = useState<Verify | null>(null);
  const store = account ?? deviceStore;
  const history = Object.keys(profile.progress) as Lesson[];
  async function run(action: () => Promise<string>) {
    if (busy) return;
    setBusy(true);
    setConfirm(false);
    try {
      setMessage(await action());
    } catch {
      setMessage(t.failed);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Text style={styles.heading}>{t.history}</Text>
      {history.length === 0 && <Text style={styles.body}>—</Text>}
      {history.map((id) => {
        const result = profile.progress[id]!;
        const item = lessons[id];
        return (
          <Text key={id} style={styles.body}>
            {item.partner} — {item.word}
            {result.listening !== undefined && '   ' + t.score + ' ' + result.listening + '/4'}
            {result.dialogue && '   ' + (result.dialogue === 'review' ? t.review : t.done)}
          </Text>
        );
      })}
      <Text style={styles.heading}>{account ? t.account : t.device}</Text>
      <Text style={styles.body}>{account ? t.signed : t.explain}</Text>
      {!!message && (
        <Text accessibilityLiveRegion="polite" style={styles.heading}>
          {message}
        </Text>
      )}
      {busy ? (
        <ActivityIndicator />
      ) : confirm ? (
        <>
          <Button
            label={t.confirm}
            onPress={() =>
              run(async () => {
                await store.clear();
                return t.cleared;
              })
            }
          />
          <Button label={t.cancel} onPress={() => setConfirm(false)} />
        </>
      ) : (
        <>{renderActions()}</>
      )}
    </>
  );

  function renderActions() {
    return (
      <>
        <Button
          label={t.save}
          primary
          onPress={() =>
            run(async () => {
              await store.save(profile);
              return t.saved;
            })
          }
        />
        <Button
          label={t.load}
          onPress={() =>
            run(async () => {
              const p = await store.load();
              if (!p) return t.empty;
              restore(p);
              return extra[p.support].loaded;
            })
          }
        />
        <Button label={t.remove} onPress={() => setConfirm(true)} />
        <Button label={t.reset} onPress={back} />
        {account && <Button label={t.signout} onPress={close} />}
        {accountsEnabled && !account && (
          <>
            <Text style={styles.heading}>{t.account}</Text>
            {!verify ? (
              <>
                <TextInput
                  accessibilityLabel={t.email}
                  style={styles.field}
                  placeholder={t.email}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
                <Button
                  label={t.send}
                  onPress={() =>
                    run(async () => {
                      const validate = await requestCode(email.trim());
                      setVerify(() => validate);
                      return t.code;
                    })
                  }
                />
              </>
            ) : (
              <>
                <TextInput
                  accessibilityLabel={t.code}
                  placeholder={t.code}
                  style={styles.field}
                  keyboardType="number-pad"
                  value={code}
                  maxLength={6}
                  onChangeText={setCode}
                />
                <Button
                  label={t.verify}
                  onPress={() =>
                    run(async () => {
                      const user = await verify(code.trim());
                      setVerify(null);
                      setCode('');
                      setEmail('');
                      connect(user);
                      return '';
                    })
                  }
                />
                <Button
                  label={t.cancel}
                  onPress={() => {
                    setVerify(null);
                    setCode('');
                    setMessage('');
                  }}
                />
              </>
            )}
          </>
        )}
      </>
    );
  }
}
