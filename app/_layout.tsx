import { Stack } from 'expo-router';

import { tokens } from '../src/theme/tokens';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: tokens.color.canvas },
      }}
    />
  );
}
