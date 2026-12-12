import { fireEvent, render, screen } from '@testing-library/react-native';

import { ProductIntro } from '../ProductIntro';

// React Native Testing Library v14: `render` is async, it returns no
// queries, and all queries live on `screen` after the render resolves.
describe('ProductIntro', () => {
  const onLocaleChange = jest.fn();
  const onRequestInvite = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  async function renderIntro(locale: 'es' | 'en' = 'es') {
    await render(
      <ProductIntro
        locale={locale}
        onLocaleChange={onLocaleChange}
        onRequestInvite={onRequestInvite}
      />,
    );
  }

  test('shows Fonolingua and the approved tagline', async () => {
    await renderIntro();
    expect(screen.getByRole('header', { name: 'Fonolingua' })).toBeTruthy();
    expect(screen.getByTestId('brand-wordmark')).toBeTruthy();
    expect(screen.getByTestId('brand-mascot')).toBeTruthy();
    expect(screen.getByText('Aprende idiomas. Explora el mundo.')).toBeTruthy();
  });

  test('exposes the invitation CTA as a button and calls the handler once', async () => {
    await renderIntro();
    const cta = screen.getByRole('button', { name: 'Solicitar invitación' });
    await fireEvent.press(cta);
    expect(onRequestInvite).toHaveBeenCalledTimes(1);
  });

  test('changes visible mission copy when English is selected', async () => {
    await renderIntro();
    expect(screen.getByText(/Aprende idiomas conversando con personas reales/)).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Idioma: Español' }));
    await fireEvent.press(screen.getByRole('button', { name: 'English' }));
    expect(onLocaleChange).toHaveBeenCalledWith('en');
    // The locale state lives in the parent route, so the copy changes
    // when the parent re-renders with the new locale.
    await screen.rerender(
      <ProductIntro locale="en" onLocaleChange={onLocaleChange} onRequestInvite={onRequestInvite} />,
    );
    expect(screen.getByText(/Learn languages by talking with real people/)).toBeTruthy();
    expect(screen.queryByText(/Aprende idiomas conversando con personas reales/)).toBeNull();
  });

  test('gives the language selector an accessible label and state', async () => {
    await renderIntro();
    expect(screen.queryByRole('button', { name: 'English' })).toBeNull();
    const toggle = screen.getByRole('button', { name: 'Idioma: Español', expanded: false });
    await fireEvent.press(toggle);
    expect(screen.getByRole('button', { name: 'Idioma: Español', expanded: true })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Español', selected: true })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'English', selected: false })).toBeTruthy();
  });

  test('offers French in the same selector', async () => {
    await renderIntro();
    await fireEvent.press(screen.getByRole('button', { name: 'Idioma: Español' }));
    const option = screen.getByRole('button', { name: 'Français', selected: false });
    await fireEvent.press(option);
    expect(onLocaleChange).toHaveBeenCalledWith('fr');
    expect(screen.queryByRole('button', { name: 'Français' })).toBeNull();
  });

  test('contains no AI tutor, pricing, or Premium claims', async () => {
    await renderIntro();
    expect(screen.queryByText(/AI tutor/i)).toBeNull();
    expect(screen.queryByText(/Premium/i)).toBeNull();
    expect(screen.queryByText(/\$/)).toBeNull();
  });
});
