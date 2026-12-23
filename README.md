# Fonolingua

**Learn languages. Explore the world.**

Fonolingua es una plataforma de intercambio de idiomas que conecta a personas nativas de español e inglés para aprender hablando con personas reales, no con lecciones aburridas.

La idea nació en Montreal, Canadá, donde se está construyendo la primera comunidad.

## Misión

Facilitar intercambios de idiomas entre personas, apoyados por una metodología que convierta la conversación en aprendizaje.

## Visión

Un modelo global de educación lingüística que permita a millones de personas conectarse, aprender y compartir sin importar su origen o su situación económica: enseñar su lengua materna y acceder a nuevas oportunidades a través de intercambios gratuitos o accesibles.

## Valores

Conexión, Equidad, Educación asequible, Inclusión y diversidad, Impacto colectivo, Comunidad, Identidad.

## El método

Aprender un idioma es crear una nueva versión de uno mismo. El método de Fonolingua une dos mundos: la precisión de la lingüística (dónde está el error en el sonido) y vivir el idioma con personas reales.

1. **Paso 0 — La fonología: los sonidos.** La base de un idioma es el sonido, independiente de la letra. Cada sonido con su símbolo IPA y su lugar de producción. Bucle por sonido: video corto de fonética → repetir una y otra vez → confirmación con el nativo.
2. **Shadowing.** Primero se practica con videos cotidianos de nativos, antes de la videollamada. La app explica qué es el shadowing y por qué funciona, con ejemplo desde el día uno.
3. **Nivel 0 — Presentarse.** Solo presentarse: nombre, edad, a qué te dedicas. La escalera sube poco a poco: 0 → 1 → 2 → 3…
4. **Talk Method.** Sesión recíproca de ~40 minutos: 4 de bienvenida y preparación, 15 en un idioma, 15 en el otro, 6 de feedback y reflexión. La videollamada se hace desde dentro de la app.
5. **Misiones culturales.** Retos por nivel (CEFR) con objetivo, vocabulario y reto final. Un encuentro, una misión, una conversación guiada y feedback después.
6. **La repetición es el éxito.** Presentarse muchas veces hasta dominarlo. La comunidad hace cosas junta — cocinar, pasear, cantar — y el idioma aparece de forma natural, como con un amigo.

**La IA acompaña, nunca reemplaza a las personas.** Cada quien decide si la usa o no. El Nivel 0 funciona sin IA.

## Modelo

Gratis para quien aprende: el intercambio básico nunca se cobra y nunca se venden los datos. Ingresos de instituciones (cohortes B2B), misiones culturales patrocinadas, comisión de marketplace a profesores, afiliados de IA y grants.

## Desarrollo local (Fase 0)

Base técnica aprobada: Expo SDK 58 + TypeScript + Expo Router + Supabase, en un solo repositorio. Especificación: [`docs/superpowers/specs/2026-12-08-fonolingua-technical-foundation-design.md`](docs/superpowers/specs/2026-12-08-fonolingua-technical-foundation-design.md). Plan de implementación: [`docs/superpowers/plans/2026-12-08-fonolingua-phase-0-foundation.md`](docs/superpowers/plans/2026-12-08-fonolingua-phase-0-foundation.md).

Prerrequisitos:

- Node.js 24 (ver `.nvmrc`) y Corepack (pnpm 10, fijado en `packageManager`).
- Docker, solo para la base de datos local de Supabase.

Comandos:

```bash
pnpm install        # instala dependencias
pnpm start          # arranca la app (Expo)
pnpm web            # arranca la app en web
pnpm verify         # lint + typecheck + tests + export web
```

Base de datos local (Supabase CLI, sin proyecto remoto):

```bash
pnpm supabase start              # levanta el stack local
pnpm supabase db reset           # aplica las migraciones desde cero
pnpm supabase test db            # corre las pruebas pgTAP
pnpm supabase db lint --level warning
pnpm supabase stop               # detiene el stack local
```

Variables de entorno: copia `.env.example` a `.env.local` (ignorado por git) y completa solo valores locales. Nunca se suben secretos ni datos personales.

### Alcance intencional de la Fase 0

Esta fase es solo la fundación: portada pública bilingüe y base de seguridad local de Supabase (esquema `extensions`, tabla `profiles` con RLS y sin acceso público). Quedan **intencionalmente fuera**: inicio de sesión social (Google, Facebook, Apple) y por correo sin contraseña, entornos remotos (Supabase/Vercel/EAS), perfiles de producto, ubicación, matching, chat, Nivel 0 y videollamadas. Tampoco hay tablas de producto.

## Estado del proyecto

En desarrollo. MVP en inglés y español, para mayores de 18 años.

- Validación del método con 2–3 personas reales después de los finales (desde el 19 de diciembre de 2026).
- Meta: Nivel 0 con 10 parejas reales hacia el 18 de enero de 2027.

## Estructura del repositorio

```
├── README.md
├── app/         Ruta pública (portada bilingüe)
├── src/         Tema, i18n y componentes
├── supabase/    Config local, migraciones, pruebas pgTAP y seed
├── .github/workflows/ci.yml   Calidad en CI
├── docs/
│   ├── concepto-2026-12-07.md              Concepto general de la plataforma
│   ├── talktavity-plan-v2-2026-12-07.md    Plan de trabajo vigente (misión, método, equipo, legal)
│   ├── talk-method-deep-dive-2026-12-07.md El Talk Method en detalle
│   ├── talktavity-paso-0-primeros-sonidos-2026-12-07.md  Paso 0: primeros sonidos
│   ├── base-metodologia-libros-2026-12-07.md            Fuentes de metodología
│   ├── equipo-multidisciplinario-2026-12-07.md          Equipo y roles
│   ├── talktavity-modo-elon-musk-2026-12-07.md          Lente de primeros principios
│   ├── modelo-negocio-gratis-usuario-2026-12-07.md      Modelo gratis para el usuario
│   ├── bourses-financiamiento-talktavity-2026-12-07.md  Becas y financiamiento
│   ├── preguntas-pme-mtl-centre-est-2026-12-07.md       Preguntas para PME MTL
│   ├── reclutar-anglofonos-espanol-2026-12-07.md        Reclutamiento (lado escaso)
│   ├── mensajes-invitacion-anglofonos-2026-12-07.md     Borradores de invitación
│   └── nombres-candidatos-2026-12-07.md                 Nombres candidatos
├── media/     Imágenes y videos de Fonny, la mascota (se suben aparte)
├── brief/     Brief trilingüe para colaboradores (se sube aparte)
└── journey/   Viaje del nuevo usuario (se sube aparte)
```

> Nota: algunos archivos históricos aún llevan el nombre de trabajo anterior del proyecto. El nombre vigente es **Fonolingua** y la mascota es **Fonny**.

## Licencia

Repositorio público. Todos los derechos reservados.
