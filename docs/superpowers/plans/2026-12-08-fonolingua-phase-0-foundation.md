# Fonolingua Phase 0 Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Entregar una aplicación Expo universal mínima pero ejecutable, con identidad base, página inicial bilingüe, calidad automática y una base local de Supabase preparada para que autenticación, Nivel 0 y descubrimiento se construyan en planes independientes.

**Architecture:** Un solo proyecto Expo Router en la raíz del repositorio, compartido por web, iOS y Android. La capa visual usa componentes React Native propios y tokens semánticos; los textos salen de un catálogo bilingüe tipado. Supabase vive como infraestructura local versionada, sin tablas de producto ni credenciales remotas en esta fase.

**Tech Stack:** Expo SDK 58, React Native 0.88, React 19.3, TypeScript, Expo Router, pnpm, Jest 30, jest-expo, React Native Testing Library 14+, ESLint, Supabase CLI, pgTAP y GitHub Actions sobre Node 22.13 o posterior.

**Spec:** `docs/superpowers/specs/2026-12-08-fonolingua-technical-foundation-design.md`

## Global Constraints

- Mantener una sola aplicación universal; no introducir Next.js, Solito, Tamagui, monorepo ni paquetes internos.
- Trabajar en una rama de implementación separada. No escribir directamente en `main`.
- Conservar intactos `docs/`, `coordinacion/`, archivos de investigación y demás contenido existente.
- Usar `pnpm create expo-app` y `pnpm expo install` para obtener combinaciones compatibles con Expo SDK 58; no copiar manualmente versiones antiguas de ejemplos.
- Exigir Node `>=22.13.0` y fijar una versión exacta de pnpm 10 mediante `packageManager`.
- No crear proyecto remoto de Supabase, Vercel o EAS; no requerir tarjetas, secretos ni cuentas externas.
- No implementar aún login, perfiles, ubicación, matching, chat, Nivel 0, videollamadas ni datos reales de usuarios.
- No subir libros, páginas escaneadas, audios extraídos ni ejercicios de *Accurate English* o *Focus on Pronunciation 3*.
- No añadir morado ni estética de IA. La paleta provisional debe ser editorial, cálida, de alto contraste y expresada mediante tokens semánticos.
- Todo cambio de comportamiento comienza con una prueba que falle cuando sea práctico; los pasos puramente mecánicos de scaffold se validan con diagnóstico y compilación.
- Cada tarea termina con pruebas específicas y un commit pequeño. No afirmar éxito sin conservar el resultado de los comandos.

## Review Focus

- Que web, iOS y Android compartan rutas y componentes sin bifurcaciones innecesarias.
- Que los textos visibles no estén dispersos ni codificados directamente en componentes.
- Que la paleta, tipografía, tamaños táctiles y foco web tengan una base accesible.
- Que ninguna variable secreta, identificador remoto o dato personal aparezca en Git.
- Que la migración de Supabase sea mínima, reversible por `db reset` y no adelante el modelo completo del producto.
- Que CI ejecute exactamente los mismos comandos documentados para desarrollo local.

---

## Resulting File Map

```text
Fonolingua/
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── .nvmrc
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── assets/                         # Solo recursos generados por Expo en esta fase
├── src/
│   ├── components/
│   │   ├── LanguageToggle.tsx
│   │   ├── ProductIntro.tsx
│   │   └── __tests__/ProductIntro.test.tsx
│   ├── i18n/
│   │   ├── messages.ts
│   │   └── messages.test.ts
│   └── theme/
│       ├── tokens.ts
│       └── tokens.test.ts
├── supabase/
│   ├── config.toml
│   ├── migrations/20261208000000_foundation.sql
│   ├── seed.sql
│   └── tests/database/000-foundation.test.sql
├── app.json
├── eslint.config.js
├── expo-env.d.ts
├── jest.setup.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── THIRD_PARTY_NOTICES.md
└── tsconfig.json
```

## Task 1: Bootstrap the universal Expo application

**Files:**

- Create: `package.json`
- Create: `pnpm-lock.yaml`
- Create: `pnpm-workspace.yaml`
- Create: `app.json`
- Create: `tsconfig.json`
- Create: `expo-env.d.ts`
- Create: `eslint.config.js`
- Create: `.nvmrc`
- Modify: `.gitignore`
- Create: `app/_layout.tsx`
- Create: `app/index.tsx`
- Create: `assets/*` only where generated and referenced by `app.json`
- Do not keep the template's demo tabs, example screens, tutorial components or scripts.

- [ ] **Step 1: Record the clean starting point**

  Run:

  ```bash
  git status --short
  git rev-parse --abbrev-ref HEAD
  ```

  Expected: the implementation branch is active and unrelated user changes are identified before scaffold files are introduced.

- [ ] **Step 2: Generate an SDK-compatible reference scaffold outside the repository**

  Run:

  ```bash
  scaffold_dir="$(mktemp -d)"
  pnpm create expo-app "$scaffold_dir/fonolingua" --template default --no-install --no-agents-md
  ```

  Expected: a temporary Expo SDK 58 default project with Expo Router and TypeScript. Do not copy `AGENTS.md`, `.claude/`, example routes or package-manager lockfiles blindly.

- [ ] **Step 3: Add the minimal scaffold to the repository**

  Build the files listed above from the generated reference. Set:

  ```json
  {
    "name": "fonolingua",
    "private": true,
    "engines": { "node": ">=22.13.0" }
  }
  ```

  Then run:

  ```bash
  corepack enable
  corepack use pnpm@latest-10
  pnpm install
  pnpm expo install --fix
  ```

  Expected: `packageManager` contains the exact pnpm version selected by Corepack and `pnpm-lock.yaml` is created.

- [ ] **Step 4: Replace the tutorial with a minimal accessible route**

  `app/_layout.tsx` must render a single Expo Router `Stack` with the header hidden. `app/index.tsx` may temporarily render only:

  ```tsx
  <Text accessibilityRole="header">Fonolingua</Text>
  ```

  This placeholder is replaced in Task 3.

- [ ] **Step 5: Validate the scaffold**

  Run:

  ```bash
  pnpm expo-doctor
  pnpm exec tsc --noEmit
  pnpm expo export --platform web
  ```

  Expected: Expo Doctor reports no dependency incompatibilities, TypeScript exits 0, and a static web bundle is generated without routing errors.

- [ ] **Step 6: Commit**

  ```bash
  git add package.json pnpm-lock.yaml pnpm-workspace.yaml app.json tsconfig.json expo-env.d.ts eslint.config.js .nvmrc .gitignore app assets
  git commit -m "chore: bootstrap universal Expo app"
  ```

## Task 2: Establish testable design and localization contracts

**Files:**

- Create: `src/theme/tokens.ts`
- Test: `src/theme/tokens.test.ts`
- Create: `src/i18n/messages.ts`
- Test: `src/i18n/messages.test.ts`
- Modify: `package.json`
- Create: `jest.setup.ts`

**Interfaces:**

```ts
export type AppLocale = 'es' | 'en';
export type MessageKey = keyof typeof messages.es;
export function getMessage(locale: AppLocale, key: MessageKey): string;

export const tokens: {
  color: {
    canvas: string;
    surface: string;
    text: string;
    mutedText: string;
    accent: string;
    accentText: string;
    border: string;
    focus: string;
  };
  space: Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;
  radius: Record<'sm' | 'md' | 'pill', number>;
  touchTarget: { minimum: number };
};
```

- [ ] **Step 1: Install the official Expo test stack**

  Run:

  ```bash
  pnpm expo install jest-expo jest @types/jest @testing-library/react-native --dev
  ```

  Add `test`, `test:watch`, `typecheck` and `lint` scripts. Configure Jest with preset `jest-expo`, `jest.setup.ts`, and test matching under `src/**`.

- [ ] **Step 2: Write failing token contract tests**

  Tests must assert:

  - `touchTarget.minimum >= 44`;
  - every color is a six-digit hexadecimal string;
  - background/text and accent/accentText pairs meet WCAG AA contrast of at least 4.5:1;
  - no token contains a purple hue selected for the brand.

  Run:

  ```bash
  pnpm test -- src/theme/tokens.test.ts --runInBand
  ```

  Expected: FAIL because `tokens.ts` does not yet exist.

- [ ] **Step 3: Implement the smallest editorial token set**

  Use provisional semantic colors, not component-specific names. Document that exact brand colors remain adjustable without changing component APIs. Implement a tiny contrast helper inside the test rather than adding a design-system dependency.

  Run the same test.

  Expected: PASS.

- [ ] **Step 4: Write failing bilingual catalog tests**

  Define required keys for this increment:

  ```ts
  type RequiredLandingKey =
    | 'brand'
    | 'tagline'
    | 'mission'
    | 'freeForLearners'
    | 'requestInvite'
    | 'languageLabel';
  ```

  Tests must assert identical key sets for `es` and `en`, non-empty values, and exact tagline `Learn languages. Explore the world.` in both locales.

  Run:

  ```bash
  pnpm test -- src/i18n/messages.test.ts --runInBand
  ```

  Expected: FAIL before `messages.ts` exists.

- [ ] **Step 5: Implement the catalog and lookup**

  Add concise original copy reflecting the approved mission. Do not describe Fonolingua as an AI tutor and do not promise jobs, certification or guaranteed fluency.

  Run:

  ```bash
  pnpm test -- src/theme/tokens.test.ts src/i18n/messages.test.ts --runInBand
  pnpm typecheck
  ```

  Expected: all tests PASS and TypeScript exits 0.

- [ ] **Step 6: Commit**

  ```bash
  git add package.json pnpm-lock.yaml jest.setup.ts src/theme src/i18n
  git commit -m "test: define theme and language contracts"
  ```

## Task 3: Build the bilingual public landing shell

**Files:**

- Create: `src/components/ProductIntro.tsx`
- Create: `src/components/LanguageToggle.tsx`
- Test: `src/components/__tests__/ProductIntro.test.tsx`
- Modify: `app/index.tsx`
- Modify: `app/_layout.tsx`

**Interfaces:**

```ts
type ProductIntroProps = {
  locale: AppLocale;
  onLocaleChange: (locale: AppLocale) => void;
  onRequestInvite: () => void;
};

type LanguageToggleProps = {
  locale: AppLocale;
  onChange: (locale: AppLocale) => void;
};
```

- [ ] **Step 1: Write the failing behavior test**

  Render `ProductIntro` and assert that it:

  - shows Fonolingua and the approved tagline;
  - exposes the invitation CTA as a button;
  - invokes `onRequestInvite` exactly once when pressed;
  - changes visible mission copy when English is selected;
  - gives the language selector an accessible label and state;
  - contains no “IA”, “AI tutor”, pricing or Premium claims.

  Run:

  ```bash
  pnpm test -- src/components/__tests__/ProductIntro.test.tsx --runInBand
  ```

  Expected: FAIL because the components do not exist.

- [ ] **Step 2: Implement the smallest universal components**

  Use only React Native primitives (`View`, `Text`, `Pressable`, `ScrollView`) and theme tokens. `ProductIntro` contains one clear value proposition, the free-for-learners statement and one CTA. Fonny is represented only by a reserved, accessible placeholder; do not create or import an unapproved mascot asset.

- [ ] **Step 3: Wire the route without backend behavior**

  `app/index.tsx` owns locale state and passes handlers. Until the invitation flow has its own plan, pressing the CTA shows an accessible, local-only message such as “La solicitud de acceso estará disponible en la siguiente fase”; it must not submit data or call an external service.

- [ ] **Step 4: Verify interaction and platforms**

  Run:

  ```bash
  pnpm test -- src/components/__tests__/ProductIntro.test.tsx --runInBand
  pnpm lint
  pnpm typecheck
  pnpm expo export --platform web
  ```

  Expected: tests PASS, lint/typecheck exit 0, and web export succeeds. Manually inspect at 320 px and 1440 px widths and record any visual caveat in the PR.

- [ ] **Step 5: Commit**

  ```bash
  git add app src/components
  git commit -m "feat: add bilingual public landing shell"
  ```

## Task 4: Initialize the local Supabase security foundation

**Files:**

- Create: `supabase/config.toml`
- Create: `supabase/migrations/20261208000000_foundation.sql`
- Create: `supabase/tests/database/000-foundation.test.sql`
- Create: `supabase/seed.sql`
- Create: `.env.example`
- Modify: `.gitignore`
- Modify: `package.json`

**Database contract:**

- Create only schema `private` as a future home for server-only helpers.
- Revoke `USAGE` and `CREATE` on `private` from `public`, `anon` and `authenticated`.
- Create no product tables, functions, policies, storage buckets or sample users.
- Keep `seed.sql` empty except for a comment explaining that only fictional data may be added later.

- [ ] **Step 1: Install and initialize Supabase locally**

  Run:

  ```bash
  pnpm add -D supabase
  pnpm supabase init
  ```

  Expected: `supabase/config.toml` exists. Review generated settings and retain only local, non-secret configuration.

- [ ] **Step 2: Write the failing pgTAP security test**

  The test begins a transaction, plans three assertions, then checks:

  ```sql
  select ok(exists(select 1 from information_schema.schemata where schema_name = 'private'));
  select ok(not has_schema_privilege('anon', 'private', 'usage'));
  select ok(not has_schema_privilege('authenticated', 'private', 'usage'));
  ```

  Finish and roll back the transaction.

  Run:

  ```bash
  pnpm supabase start
  pnpm supabase test db
  ```

  Expected: FAIL because the foundation migration has not been written.

- [ ] **Step 3: Add the minimal migration**

  Create `private`, revoke privileges explicitly, and add comments explaining the security boundary. Do not enable external auth providers in `config.toml`; their credentials and redirect contracts belong to the authentication plan.

- [ ] **Step 4: Prove rebuildability**

  Run:

  ```bash
  pnpm supabase db reset
  pnpm supabase test db
  pnpm supabase db lint --level warning
  ```

  Expected: reset replays the migration; 3 pgTAP assertions PASS; lint reports no warnings introduced by the migration.

- [ ] **Step 5: Document environment names without secrets**

  `.env.example` may list only future public client placeholders:

  ```dotenv
  EXPO_PUBLIC_SUPABASE_URL=
  EXPO_PUBLIC_SUPABASE_ANON_KEY=
  ```

  Do not create a runtime Supabase client in this task because no application feature consumes it yet. Ensure `.env`, `.env.local`, Supabase temporary files and local data are ignored.

- [ ] **Step 6: Commit**

  ```bash
  git add package.json pnpm-lock.yaml .env.example .gitignore supabase
  git commit -m "chore: initialize local Supabase foundation"
  ```

## Task 5: Make quality reproducible in CI and documentation

**Files:**

- Create: `.github/workflows/ci.yml`
- Modify: `package.json`
- Modify: `README.md`
- Create or Modify: `THIRD_PARTY_NOTICES.md`

- [ ] **Step 1: Define one local verification command**

  Add:

  ```json
  {
    "scripts": {
      "verify": "pnpm lint && pnpm typecheck && pnpm test --runInBand && pnpm expo export --platform web"
    }
  }
  ```

  Run:

  ```bash
  pnpm verify
  ```

  Expected: all application checks PASS locally.

- [ ] **Step 2: Add pull-request CI**

  Create two jobs:

  1. `app-quality`: checkout, setup Node using `.nvmrc` with pnpm cache, enable Corepack, `pnpm install --frozen-lockfile`, then `pnpm verify`.
  2. `database-quality`: same install, start the local Supabase stack, run `pnpm supabase db reset`, `pnpm supabase test db` and `pnpm supabase db lint --level warning`, then stop Supabase in an `always()` step.

  Grant only `contents: read`. Trigger on pull requests and pushes to `main`. Use concurrency cancellation per branch. Do not expose repository secrets.

- [ ] **Step 3: Document exact setup and boundaries**

  Update `README.md` with:

  - Node and Corepack prerequisites;
  - `pnpm install`, `pnpm start`, `pnpm web`, `pnpm verify`;
  - Docker prerequisite and Supabase local commands;
  - a statement that social login, remote environments and product tables are intentionally absent from Phase 0;
  - a link to the approved spec and this plan.

  Preserve existing product language that agrees with the spec; replace stale names, taglines or architecture only where the spec explicitly supersedes them.

- [ ] **Step 4: Record third-party provenance**

  Add factual notices for dependencies and template material actually present. At minimum record Expo/create-expo-app and Supabase CLI with source URL, license identifier and what was used. Do not list Nexpo, Tamagui or LiveKit as incorporated code if they were only evaluated.

- [ ] **Step 5: Run the complete local gate**

  Run:

  ```bash
  pnpm verify
  pnpm supabase db reset
  pnpm supabase test db
  pnpm supabase db lint --level warning
  git diff --check
  git status --short
  ```

  Expected: every command exits 0; only intended files are changed; no `.env`, book, PDF, scan, local Supabase state or secret is tracked.

- [ ] **Step 6: Commit and open the implementation PR**

  ```bash
  git add .github/workflows/ci.yml package.json README.md THIRD_PARTY_NOTICES.md
  git commit -m "ci: enforce Fonolingua foundation quality"
  git log --oneline --decorate -5
  ```

  Open a PR that links the design specification and this plan. Report exact command results and any manual visual checks. Keep the PR unmerged until review.

## Final Acceptance Checklist

- [ ] `pnpm expo-doctor` reports no dependency mismatch.
- [ ] `pnpm verify` passes from a clean install.
- [ ] `pnpm supabase db reset`, database tests and database lint pass locally.
- [ ] GitHub Actions passes both application and database jobs on the implementation PR.
- [ ] The landing route renders in Spanish and English and works at narrow and wide web widths.
- [ ] The repository contains no secrets, personal data, copyrighted book content or unused reference frameworks.
- [ ] No feature beyond Phase 0 was implemented.
- [ ] Review findings are resolved or explicitly recorded before merge.

## Deferred Plans

Create separate approved plans, in this order, after this foundation lands:

1. Invitation-only authentication: Google, Facebook, Apple and passwordless email, including provider linking and redirect tests.
2. Pedagogical pilot and Level 0 content contract: original assets, first sound set, mirror practice, accessibility and measurement.
3. Profile and approximate discovery: minimum profile, privacy, grid/map aggregation, reports and blocks.
4. Practice lifecycle: invites, accepted connections, external-call sessions, reciprocal feedback and return metric.

