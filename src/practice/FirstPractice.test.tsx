import { fireEvent, render, screen } from '@testing-library/react-native';

import { FirstPractice } from './FirstPractice';

jest.mock('expo-audio', () => ({ createAudioPlayer: jest.fn() }));

async function press(name: string) {
  await fireEvent.press(screen.getByRole('button', { name }));
}

test('switches teaching language independently, reviews, retries and clears on exit', async () => {
  await render(<FirstPractice locale="fr" />);
  await press('Personnaliser ma première pratique');
  await fireEvent.press(screen.getAllByRole('button', { name: 'Espagnol' })[1]);
  await press('Langue : Français');
  await press('English');
  await press('See Fonny’s suggestion');
  expect(screen.getByText('At the café with Betty')).toBeTruthy();
  await press('Place my order');
  expect(screen.getByText('What’s today’s special?')).toBeTruthy();
  await press('See the café’s reply');
  await press('Show an example');
  expect(screen.getByText('Yes, please.')).toBeTruthy();
  await press('Review this sound');
  await press('Try another sound');
  expect(screen.getByText('At the café with Camille')).toBeTruthy();
  await press('Place my order');
  await press('See the café’s reply');
  expect(screen.queryByText('Yes, please.')).toBeNull();
  await press('I could answer');
  await press('Close');
  await press('Personnaliser ma première pratique');
  expect(screen.getAllByRole('button', { name: 'Espagnol', selected: false })).toHaveLength(2);
});

test('can skip, edit and combine languages without carrying a stale suggestion', async () => {
  await render(<FirstPractice locale="es" />);
  await press('Personalizar mi primera práctica');
  await press('Ir directo al diálogo');
  await press('Cambiar mis opciones');
  await fireEvent.press(screen.getAllByRole('button', { name: 'Español' })[1]);
  await fireEvent.press(screen.getAllByRole('button', { name: 'Francés' })[1]);
  await press('Ver la sugerencia de Fonny');
  expect(screen.getByText('En el café con Camille')).toBeTruthy();
  await press('Probar otro sonido');
  await press('Probar otro sonido');
  await press('Cambiar mis opciones');
  await fireEvent.press(screen.getAllByRole('button', { name: 'Español' })[0]);
  await press('Ver la sugerencia de Fonny');
  expect(screen.getByText('pan')).toBeTruthy();
});
