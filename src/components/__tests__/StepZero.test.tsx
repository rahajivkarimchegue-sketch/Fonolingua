import { fireEvent, render, screen } from '@testing-library/react-native';

import { createAudioPlayer } from 'expo-audio';

import Index from '../../../app/index';
import { messages } from '../../i18n/messages';

jest.mock('expo-audio', () => ({
  createAudioPlayer: jest.fn(() => ({
    addListener: () => ({ remove: jest.fn() }),
    play: jest.fn(), pause: jest.fn(), remove: jest.fn(),
  })),
}));

const languages = [
  ['fr', 'Français', 'Explorer les sons', 'Une lettre, deux sons', 'Retour à l’accueil'],
  ['es', 'Español', 'Explorar los sonidos', 'Una letra, dos sonidos', 'Volver a la portada'],
  ['en', 'English', 'Explore the sounds', 'One letter, two sounds', 'Back to home'],
] as const;

async function press(name: string) {
  await fireEvent.press(screen.getByRole('button', { name }));
}

async function start(language: string, entry: string) {
  await render(<Index />);
  if (language !== 'Français') {
    await press('Langue : Français');
    await press(language);
  }
  await press(entry);
}

test.each(languages)('keeps %s on return and leaves the demo independent', async (locale, language, entry, title, back) => {
  await start(language, entry);
  expect(screen.getByRole('header', { name: title })).toBeTruthy();
  expect(screen.getByText(/26 /)).toBeTruthy();
  await press(back);
  const { requestInvite, inviteComingSoon } = messages[locale];
  expect(screen.queryByText(inviteComingSoon)).toBeNull();
  await press(requestInvite);
  expect(screen.getByText(inviteComingSoon)).toBeTruthy();
  await press(entry);
  expect(screen.queryByText(inviteComingSoon)).toBeNull();
  await press(back);
  expect(screen.getByText(inviteComingSoon)).toBeTruthy();
});

test('guides both sounds before words and sentences, with review and restart', async () => {
  await start('Español', 'Explorar los sonidos');
  await press('Empezar');
  for (const [sound, word, ipa, sentence] of [
    ['/aɪ/', 'time', '/taɪm/', 'It’s time to go.'],
    ['/ɪ/', 'bit', '/bɪt/', 'Just a little bit.'],
  ]) {
    expect(screen.getByText(sound)).toBeTruthy();
    expect(screen.queryByText(word)).toBeNull();
    expect(screen.getByText(/Voz generada con IA/)).toBeTruthy();
    await press('Escuchar');
    await press('Siguiente');
    for (const part of ['Mandíbula', 'Labios', 'Lengua']) {
      expect(screen.getByText(part)).toBeTruthy();
    }
    await press('Siguiente');
    await press('Repetir');
    expect(screen.getByText('1 / 3')).toBeTruthy();
    await press('Siguiente');
    expect(screen.getByText(word)).toBeTruthy();
    expect(screen.getByText(ipa)).toBeTruthy();
    await press('Escuchar');
    expect(screen.queryByText(sentence)).toBeNull();
    await press('Siguiente');
    expect(screen.getByText(sentence)).toBeTruthy();
    await press('Escuchar');
    await press('Anterior');
    expect(screen.getByText(word)).toBeTruthy();
    await press('Siguiente');
    await press(word === 'time' ? 'Siguiente sonido' : 'Ver resumen');
  }
  expect(screen.getByText('It’s time to go.')).toBeTruthy();
  expect(screen.getByText('Just a little bit.')).toBeTruthy();
  await press('Escuchar la lección completa');
  await press('Volver a practicar');
  expect(screen.getByText('/aɪ/')).toBeTruthy();
  expect(screen.queryByText('bit')).toBeNull();
});

test('explains IPA on demand and counts self-reported repetitions only', async () => {
  await start('Français', 'Explorer les sons');
  const guide = 'Les sons de l’anglais · API';
  expect(screen.queryByText(/diphtongue/)).toBeNull();
  await press(guide);
  expect(screen.getByText(/diphtongue/)).toBeTruthy();
  await press(guide);
  expect(screen.queryByText(/diphtongue/)).toBeNull();
  await press('Commencer');
  await press('Suivant');
  await press('Suivant');
  for (let n = 1; n <= 3; n++) {
    await press('Répéter');
    expect(screen.getByText(n + ' / 3')).toBeTruthy();
  }
  await press('Refaire la série');
  expect(screen.getByText('0 / 3')).toBeTruthy();
  await press('Retour à l’accueil');
  await press('Explorer les sons');
  expect(screen.getByRole('button', { name: 'Commencer' })).toBeTruthy();
});

test('only plays on request, releases the last clip on replay, navigation and exit', async () => {
  const player = jest.mocked(createAudioPlayer);
  player.mockClear();
  await start('English', 'Explore the sounds');
  await press('Start');
  expect(player).not.toHaveBeenCalled();
  await press('Listen');
  const first = player.mock.results[0].value;
  expect(first.play).toHaveBeenCalledTimes(1);
  await press('Listen again');
  expect(first.pause).toHaveBeenCalledTimes(1);
  expect(first.remove).toHaveBeenCalledTimes(1);
  await press('Next');
  expect(player.mock.results[1].value.remove).toHaveBeenCalledTimes(1);
  expect(player).toHaveBeenCalledTimes(2);
  await press('Listen');
  await press('Back to home');
  expect(player.mock.results[2].value.remove).toHaveBeenCalledTimes(1);
});

test('lets learners compare five vowel pairs and explore the IPA without overlapping audio', async () => {
  const player = jest.mocked(createAudioPlayer);
  player.mockClear();
  await start('Español', 'Explorar los sonidos');
  await press('A E I O U · Corta y larga');
  expect(player).not.toHaveBeenCalled();
  for (const word of ['cat', 'cake', 'bed', 'me', 'bit', 'time', 'hot', 'home', 'sun', 'cube', 'machine']) {
    expect(screen.getByText(word)).toBeTruthy();
  }
  await press('Escuchar bit /ɪ/');
  await press('Escuchar time /aɪ/');
  expect(player.mock.results[0].value.remove).toHaveBeenCalledTimes(1);
  await press('Los sonidos del inglés · IPA');
  expect(player.mock.results[1].value.remove).toHaveBeenCalledTimes(1);
  expect(screen.queryByText('machine')).toBeNull();
  await press('Escuchar about /ə/');
  await press('Escuchar thin /θ/');
  await press('Escuchar this /ð/');
  await press('Los sonidos del inglés · IPA');
  expect(player.mock.results[4].value.remove).toHaveBeenCalledTimes(1);
});

test('allows retry when audio fails', async () => {
  await start('English', 'Explore the sounds');
  await press('Start');
  jest.mocked(createAudioPlayer).mockImplementationOnce(() => { throw new Error('unavailable'); });
  await press('Listen');
  expect(screen.getByRole('alert')).toBeTruthy();
  await press('Listen');
  expect(screen.queryByRole('alert')).toBeNull();
});
