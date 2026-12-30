# Fonolingua — diseño de la base técnica

Fecha: 8 de diciembre de 2026  
Estado: propuesta para aprobación  
Responsable de producto: Karim López Chegüe  
Dirección técnica y de producto: Codex/ChatGPT

## 1. Intención

Fonolingua debe convertir la conversación entre personas reales en aprendizaje lingüístico mediante preparación, shadowing, una misión concreta, intercambio recíproco y reflexión. La plataforma será gratuita para quien aprende; universidades, gobiernos u otras instituciones podrán financiar cohortes y programas.

La base técnica debe permitir validar primero el Nivel 0 —conocer y producir sonidos antes de conversar— sin construir una red social completa ni una infraestructura costosa. El producto inicial será español–inglés, para mayores de 18 años y con experiencia universal en web, iOS y Android.

La primera versión combinará una página pública con una beta privada por invitación. Las personas invitadas crearán un perfil breve, descubrirán a otras personas por ciudad o región aproximada y podrán proponer una práctica. No habrá ubicación precisa, catálogo público abierto ni algoritmo complejo de matching.

## 2. Decisión arquitectónica

Se construirá en un solo repositorio Fonolingua, con una aplicación universal basada en:

- Expo y React Native con TypeScript.
- Expo Router para navegación web y móvil.
- Supabase para PostgreSQL, autenticación, almacenamiento, Realtime, funciones y políticas RLS.
- Registro rápido con Google, Facebook y Apple mediante Supabase Auth.
- Correo sin contraseña mediante enlace o código como alternativa y recuperación de acceso.
- Vercel para la publicación web cuando exista una versión desplegable.
- EAS para compilaciones móviles cuando las pruebas requieran aplicaciones instalables.

No se copiarán ni fusionarán repositorios completos. Se tomarán patrones puntuales, con atribución y revisión de licencia, de estas fuentes:

1. `expo/examples`: referencia oficial para integraciones Expo.
2. Quickstart oficial Supabase + Expo: autenticación, sesiones y acceso seguro a datos.
3. `bhargav-ms/Nexpo`: referencia de organización entre aplicación y backend; no será la plantilla base.
4. `tamagui/starter-free`: referencia para componentes universales; Tamagui no será dependencia inicial hasta contrastarlo con el diseño aprobado.
5. `livekit-examples/react-native-expo-quickstart`: referencia para videollamadas en una fase posterior; LiveKit no entra en el primer incremento.

Cada fragmento adaptado deberá quedar identificado en `THIRD_PARTY_NOTICES.md` cuando su licencia o procedencia lo requiera.

## 3. Alternativas consideradas

### A. Repositorio único y base Expo mínima — elegida

Ventajas: menos dependencias, una sola navegación para web y móvil, costes iniciales bajos y control del producto. Permite integrar únicamente lo validado.

Coste: algunas capacidades deberán construirse gradualmente.

### B. Adoptar Nexpo completo

Ventaja: incluye una arquitectura amplia y herramientas preparadas.  
Desventaja: introduce Next.js, Solito, tRPC, Tamagui, Storybook y varias capas antes de validar el Nivel 0.

### C. Separar web, móvil y backend en repositorios diferentes

Ventaja: independencia por plataforma.  
Desventaja: coordinación y despliegues más complejos para un equipo pequeño y un MVP todavía no validado.

## 4. Alcance del primer MVP

El MVP demostrará un ciclo de aprendizaje completo y medible:

1. Página pública: propósito, método, gratuidad para quien aprende, seguridad y solicitud de acceso.
2. Acceso por invitación y registro rápido con Google, Facebook o Apple; correo sin contraseña como alternativa.
3. Perfil mínimo: foto, idioma nativo, idioma objetivo, nivel aproximado, ciudad o región, intereses e Instagram opcionales.
4. Exploración en cuadrícula y mapa aproximado. Nunca se muestra la posición exacta, domicilio ni distancia precisa.
5. Nivel 0 autodidáctico: IPA, articulación, pronunciación lenta, reglas de lectura, excepciones, espejo y práctica progresiva.
6. Invitación para practicar. Como decisión inicial de seguridad, el chat se abre cuando la otra persona acepta.
7. Primera misión social: presentarse y utilizar palabras y sonidos ya practicados.
8. Sesión guiada: misión, turnos por idioma y temporizador. El piloto usa un enlace externo de videollamada; la llamada integrada llega después de validar el flujo.
9. Feedback recíproco simple y próxima práctica.
10. Historial mínimo de sesiones y progreso.
11. Bloquear, reportar y dejar una conexión de intercambio.

La medida principal no será el número de registros, sino cuántas parejas completan una sesión y regresan a una segunda.

## 5. Fuera del primer MVP

- Feed social infinito, seguidores o algoritmo de recomendación de contenido.
- IA interna, modelos entrenados o coste de inferencia pagado por Fonolingua.
- Suscripción o funciones Premium para estudiantes.
- Marketplace de profesores.
- Gamificación extensa, puntos, ligas o recompensas artificiales.
- Menores de 18 años.
- Más idiomas además de español e inglés.
- Matching algorítmico y videollamada integrada antes de validar el guion y la repetición con usuarios reales.
- Certificación del nivel lingüístico o promesas de empleo.

## 6. Estructura propuesta del repositorio

```text
Fonolingua/
├── app/                        # Rutas Expo Router: web, iOS y Android
├── src/
│   ├── components/             # Componentes reutilizables
│   ├── features/               # Perfil, Nivel 0, descubrimiento y sesiones
│   ├── lib/                    # Supabase, validación y utilidades
│   └── theme/                  # Tokens de la identidad visual
├── supabase/
│   ├── migrations/             # Esquema versionado
│   ├── functions/              # Funciones del servidor cuando sean necesarias
│   └── seed.sql                # Datos ficticios, nunca datos personales reales
├── tests/
│   ├── e2e/                    # Recorridos críticos
│   └── fixtures/               # Datos de prueba
├── docs/
│   ├── superpowers/specs/      # Diseños aprobados
│   ├── plans/                  # Planes de implementación
│   ├── decisions/              # Decisiones técnicas breves
│   └── research/               # Entregas verificadas de Muse
├── coordinacion/               # Protocolo Muse–Codex–Karim
└── THIRD_PARTY_NOTICES.md
```

La primera entrega será una sola aplicación Expo universal. No se crearán paquetes internos ni un workspace complejo hasta que exista reutilización real que lo justifique. Se usará `pnpm` como administrador de dependencias.

## 7. Modelo inicial de datos

Entidades mínimas:

- `profiles`: usuario, foto, idiomas, nivel, intereses y región aproximada.
- `learning_units`: niveles, misiones, vocabulario y recursos de preparación.
- `practice_attempts`: repeticiones y estado de preparación.
- `practice_invites`: invitación pendiente, aceptada, rechazada, cancelada o vencida.
- `connections`: relación activa, pausada, bloqueada o terminada entre dos personas.
- `sessions`: misión, horario, estado, duración prevista y participantes.
- `session_feedback`: reflexión propia y feedback recibido.
- `reports` y `blocks`: seguridad y moderación.

Antes de aceptar una invitación solo son visibles la foto, nombre elegido, idiomas, nivel aproximado, región amplia e intereses que la persona haya decidido compartir. La disponibilidad detallada, el chat, las sesiones y el feedback solo se comparten con conexiones aceptadas. Las políticas RLS deben impedir que una persona lea perfiles completos, sesiones, feedback o reportes que no le correspondan. Los datos sensibles y las credenciales nunca se guardarán en el repositorio.

## 8. Experiencia y diseño

La dirección visual confirmada es editorial clásica, equilibrada, centrada en personas y conexiones, sin morado ni estética de producto de IA. Fonny acompaña sin dominar la pantalla. El tagline de producto es `Learn languages. Explore the world.`

Antes de elegir Tamagui se realizará una prueba con los componentes fundamentales: tipografía, botones, tarjetas del muro, perfil de pareja, temporizador y feedback. Si Tamagui obliga a deformar el diseño, se mantendrán tokens y componentes React Native propios.

La interfaz se preparará para español e inglés. El francés no se lanza en el MVP, pero la arquitectura de textos será internacionalizable desde el inicio.

## 9. Diseño pedagógico del Nivel 0

El Nivel 0 es autodidáctico y funciona sin IA. Su objetivo no es enseñar toda la fonética antes de conversar, sino dar una base física y auditiva suficientemente sólida para la primera interacción.

La explicación se ofrece en el idioma nativo de la persona: español para hispanohablantes que aprenden inglés e inglés para anglófonos que aprenden español.

Cada unidad sigue este ciclo:

1. Explicación sencilla del IPA y utilidad del símbolo presentado.
2. Sonido aislado con reproducción lenta y a velocidad natural.
3. Video en primer plano de una boca real.
4. Diagrama lateral que muestra lengua, dientes, labios, mandíbula y flujo de aire.
5. Instrucción física en lenguaje simple.
6. Práctica frente a un espejo y autoobservación.
7. Sonido → sílaba → palabra → frase breve.
8. Regla ortográfica frecuente, variantes y excepciones importantes.
9. Discriminación auditiva entre sonidos cercanos.
10. Grabación y comparación con un modelo, sin presentar un puntaje automático como certificación.
11. Uso de las palabras practicadas en una misión con otra persona.

La base pedagógica combina dos fuentes del curso ANG3155:

- *Accurate English*, de Rebecca M. Dauer: fundamento articulatorio del Nivel 0, IPA, relación escritura–sonido, patrones y excepciones, diagramas y ejercicios físicos frente al espejo.
- *Focus on Pronunciation 3*, de Linda Lane: progresión Presentación → Práctica focalizada → Práctica comunicativa → Práctica extendida, además de sonidos, acento, ritmo e entonación.

Los libros se usan como referencias pedagógicas. No se subirán al repositorio, no se copiarán páginas ni se reproducirán ejercicios protegidos. Fonolingua creará explicaciones, diagramas, audios, videos y actividades originales, con revisión lingüística.

El número y orden de los sonidos iniciales se definirá en una especificación pedagógica separada después de comparar las dificultades prioritarias de cada dirección lingüística.

## 10. Seguridad, privacidad y moderación

- MVP exclusivo para mayores de 18 años.
- Verificación de correo y sesiones seguras.
- Una sola cuenta de Fonolingua puede vincular identidades compatibles sin crear perfiles duplicados.
- Instagram no se usa como proveedor de autenticación en el MVP; solo puede mostrarse como dato opcional autorizado por la persona.
- Reporte y bloqueo disponibles antes de habilitar interacción con desconocidos.
- Privacidad por defecto y recolección mínima de datos.
- Nada de ubicación precisa; solo zona horaria y, si el usuario decide, ciudad aproximada.
- El mapa agrupa perfiles por ciudad, región o cuadrícula amplia; no utiliza pines sobre domicilios ni muestra metros de distancia.
- Los reportes no son visibles para la persona reportada.
- No se graban videollamadas por defecto.
- Los datos no se venden ni se usan para publicidad conductual.
- Selena, si aparece, se identifica claramente como contenido generado con IA y siempre tiene alternativa humana.

Antes de un lanzamiento público se revisarán términos, política de privacidad y obligaciones aplicables en Quebec. Esta especificación no sustituye asesoría jurídica.

Los reportes tendrán los estados `open`, `reviewing`, `resolved` y `dismissed`. Solo una función administrativa autorizada puede ver el contenido completo o cambiar su estado.

## 11. Pruebas y calidad

La primera entrega técnica deberá incluir:

- comprobación de tipos y lint;
- pruebas unitarias para invitaciones, conexiones, visibilidad y estados de sesión;
- pruebas de base de datos para RLS;
- recorrido end-to-end de invitación → registro → Nivel 0 → exploración → invitación aceptada → sesión → feedback;
- datos de prueba ficticios;
- CI en cada pull request;
- revisión de accesibilidad básica en web y móvil.

No se afirmará que una función está terminada sin registrar qué verificaciones se ejecutaron y cuáles quedaron pendientes.

## 12. Dirección y colaboración

- Karim es responsable del producto: define la intención, prioriza y acepta cambios que modifican la experiencia o el negocio.
- Codex/ChatGPT dirige producto técnico: arquitectura, especificaciones, planes, código, pruebas y revisión de integraciones.
- Muse se concentra en investigación profunda, contenido pedagógico, benchmarking, fuentes y primeras síntesis. Solo programa cuando una issue se lo asigne expresamente.
- GitHub es la fuente de verdad: una issue por tarea, una rama por entrega y una pull request para revisión.
- Solo existe un ejecutor activo por tarea. El otro agente revisa; no modifica simultáneamente las mismas rutas.
- `main` representa trabajo aceptado. No hay integración automática.

Las investigaciones de Muse deben terminar en una síntesis con fuentes, fecha, incertidumbres y una recomendación. Codex no releerá todo el historial: revisará la síntesis y abrirá fuentes únicamente cuando afecten una decisión.

## 13. Secuencia de construcción

### Fase 0 — validación y fundamento

- Validar una primera unidad del Nivel 0 con 2–3 personas usando herramientas existentes.
- Aprobar arquitectura, navegación y diseño visual.
- Crear la aplicación Expo mínima, CI, entorno de pruebas y esquema base sin desarrollar todavía todas las funciones.
- Esta fundación técnica puede prepararse antes de la validación; las funciones completas del producto esperan la evidencia del piloto.

### Fase 1 — ciclo Nivel 0

- Página pública, acceso por invitación, perfil rápido, Nivel 0, exploración aproximada, invitación de práctica, sesión con enlace externo, feedback y regreso.
- Piloto con 10 parejas reales.

### Fase 2 — experiencia integrada

- Chat, notificaciones y videollamada LiveKit dentro de la aplicación.
- Moderación operativa y métricas agregadas para instituciones.

### Fase 3 — instituciones y expansión

- Cohortes, panel institucional con datos agregados y consentimiento.
- Misiones patrocinadas y nuevos idiomas solo con evidencia de demanda.

## 14. Criterios para aprobar esta base

- El MVP conserva el intercambio humano y la inmersión con intención.
- La persona que aprende no necesita pagar ni usar IA.
- Web, iOS y Android parten de una base compartida.
- Las dependencias externas tienen una función concreta y una licencia compatible.
- Seguridad y privacidad no quedan pospuestas después de conectar desconocidos.
- Muse y Codex pueden entregar y revisar sin pisarse.
- El primer incremento puede probarse con usuarios reales sin construir toda la plataforma.

## 15. Decisiones que este documento reemplaza o aclara

- El tagline vigente es `Learn languages. Explore the world.`; sustituye variantes anteriores del README y del journey.
- El repositorio es público actualmente. No se almacenan claves, datos personales, libros protegidos ni estrategia confidencial. Karim decidirá por separado si cambia la visibilidad.
- La beta no usa parejas asignadas manualmente: las personas invitadas exploran perfiles aproximados y envían invitaciones de práctica.
- La llamada integrada deja de ser requisito del primer piloto; el piloto usa un enlace externo y LiveKit entra después de validar el flujo.
- La fundación técnica puede prepararse antes del piloto, pero no se construye la red social completa antes de validar el Nivel 0.
- Codex dirige la implementación y las pruebas; Muse investiga y documenta salvo asignación explícita de código.

## 16. Decisiones que quedan para diseños posteriores

- Contenido exacto y rúbrica pedagógica del Nivel 0.
- Sonidos iniciales y criterio mínimo para habilitar la primera invitación de práctica.
- Algoritmo y pesos de matching, si la exploración directa demuestra que hacen falta.
- Proveedor y costes de videollamada al entrar en Fase 2.
- Alcance del panel institucional y métricas permitidas.
- Tamagui frente a componentes propios, después de contrastar el diseño de alta fidelidad.

