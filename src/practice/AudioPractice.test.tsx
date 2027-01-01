import { fireEvent, render, screen } from '@testing-library/react-native';
import { playClip } from '../audio/playClip';
import { AudioPractice } from './AudioPractice';

jest.mock('../audio/playClip', () => ({ playClip: jest.fn() }));
const playback = jest.mocked(playClip);
async function press(name: string) {
  await fireEvent.press(screen.getByRole('button', { name }));
}

test('no guessing before playback, four trials, no oral score, no lingering audio', async () => {
  const stop = jest.fn(),
    score = jest.fn();
  playback.mockImplementation((clip, fail, start) => {
    start?.();
    return stop;
  });
  const view = await render(
    <AudioPractice id="liquids" locale="es" onGuide={jest.fn()} onScore={score} />,
  );
  await press('Probar mi oído');
  const sequence = [];
  for (let i = 0; i < 4; i++) {
    expect(screen.queryByRole('button', { name: '/l/' })).toBeNull();
    await press('Escuchar palabra');
    const word = playback.mock.calls.at(-1)?.[0];
    sequence.push(word);
    await press(word === 'light' ? '/l/' : '/ɹ/');
    expect(score).not.toHaveBeenCalled();
    await press(i === 3 ? 'Ver resultado' : 'Siguiente palabra');
  }
  expect(sequence.sort()).toEqual(['light', 'light', 'red', 'red']);
  expect(score).toHaveBeenCalledWith(4);
  await press('Escuchar light /l/');
  await view.unmount();
  expect(stop).toHaveBeenCalledTimes(5);
});

test('a playback error never counts as a failed attempt', async () => {
  const score = jest.fn();
  playback.mockImplementation((clip, fail) => {
    fail();
    return jest.fn();
  });
  await render(<AudioPractice id="middle" locale="en" onGuide={jest.fn()} onScore={score} />);
  await press('Check my listening');
  await press('Play word');
  expect(screen.getByText(/Audio unavailable/)).toBeTruthy();
  expect(screen.queryByRole('button', { name: '/s/' })).toBeNull();
  expect(score).not.toHaveBeenCalled();
});
