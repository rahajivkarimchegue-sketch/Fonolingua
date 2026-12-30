# Third-Party Notices

Notices for third-party software and template material actually present in
this repository (Fonolingua Phase 0). Versions are the ones pinned in
`package.json` / `pnpm-lock.yaml` at the time of writing. Full license
texts live in each package's own `LICENSE` file under `node_modules/`.

## Runtime and framework

- **Expo SDK** — 58.1.1 — MIT — https://github.com/expo/expo
  App framework: managed runtime, routing and web export.
- **Expo Router** — 58.0.34 — MIT — https://github.com/expo/expo/tree/main/packages/expo-router
  File-based routing (`app/`).
- **React Native** — 0.88.1 — MIT — https://reactnative.dev/
  UI runtime (Expo dependency).
- **create-expo-app** — 5.0.0 — BSD-3-Clause — https://docs.expo.dev/more/create-expo/
  Scaffold that generated the initial app files (template `app.json`,
  `tsconfig.json`, `.gitignore`, `eslint.config.js`, `index.js`).
  The demo screens and demo-only dependencies from that template were
  removed; only the scaffold structure remains.

## Backend (local only)

- **Supabase CLI** — 3.5.0 — MIT — https://github.com/supabase/cli
  Local Supabase stack: `config.jsonc`, migrations, `db reset`,
  `test db` (pgTAP) and `db lint`. No remote Supabase project is used
  in Phase 0.

## Development and testing

- **TypeScript** — 6.0.3 — Apache-2.0 — https://github.com/microsoft/TypeScript
  Static typing (`tsc --noEmit`).
- **Jest** — 30.5.2 — MIT — https://jestjs.io/
  Test runner.
- **jest-expo** — 58.0.16 — MIT — https://github.com/expo/expo/tree/main/packages/jest-expo
  Jest preset for Expo (SDK 58 line).
- **@testing-library/react-native** — 14.1.1 — MIT — https://oss.callstack.com/react-native-testing-library
  Component rendering and queries in tests.
- **@react-native/jest-preset** — 0.88.2 — MIT — https://github.com/facebook/react-native
  Jest preset required by jest-expo 58.
- **ESLint** — 9.39.5 — MIT — https://eslint.org/
  Linting (`expo lint`).
- **eslint-config-expo** — 58.0.4 — MIT — https://github.com/expo/expo/tree/main/packages/eslint-config-expo
  Expo's flat ESLint config (SDK 58 line).
- **expo-doctor** — 1.21.9 — MIT — https://github.com/expo/expo/tree/main/packages/expo-doctor
  Dependency and configuration health checks.

## Not incorporated

Nexpo, Tamagui and LiveKit were only evaluated during research; none of
their code is included in this repository. No book, PDF, scan or
copyrighted teaching material is included either.

## Step 0 playback

- **expo-audio** — 58.0.12 — MIT — https://github.com/expo/expo/tree/main/packages/expo-audio
  Local playback in the iOS and Android apps. The web build uses browser audio.
- The recordings in `public/lesson-audio` are AI-generated speech created
  with OpenAI Sound for Fonolingua. The complete narration and the six
  practice clips come from one take. The additional word examples use
  other takes and may vary in voice. No dictionary audio was copied.
