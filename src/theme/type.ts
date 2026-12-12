import { Platform } from 'react-native';

export const brandType = {
  heading: Platform.select({ web: 'Montserrat, sans-serif', default: undefined }),
  body: Platform.select({ web: '"Fonolingua Sans", sans-serif', default: undefined }),
} as const;
