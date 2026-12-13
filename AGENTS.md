# Fonolingua — instrucciones del repositorio

## Cómo se organiza Fonolingua

- **Fundador:** decide la dirección y aprueba fusiones a la versión principal, publicaciones, gastos y cambios irreversibles.
- **ChatGPT Work:** coordina, define el orden y los criterios, separa las tareas y revisa las entregas. Si hay un bloqueo o un desacuerdo, lo resuelve con el fundador cuando haga falta.
- **Muse y Codex:** ejecutan. Hay **un ejecutor por tarea**, nunca dos en los mismos cambios. En el reparto actual, Muse lleva la base de datos y Codex tiene el encargo de la primera lección de sonidos (#11). Que el encargo exista no significa que la implementación haya empezado.

### Áreas de trabajo

| Área | Responsabilidad |
| --- | --- |
| RUN | Coordinar prioridades, responsables, bloqueos y entregas. GitHub es el registro compartido. |
| BUILD | Programar y probar la app. |
| DESIGN | Cuidar la marca, la facilidad de uso y la accesibilidad. |
| MAKE | Preparar el método de enseñanza, las lecciones, los audios y los recursos visuales. |
| GROW | Investigar el público, alianzas y financiación. No contactar ni prometer nada sin autorización. |

### Orden del producto

**Portada trilingüe → Paso 0: sonidos → Nivel 0: presentarse a otra persona.** La primera entrega de Codex va solamente del primer bloque al segundo. La conversación guiada y los demás sonidos se agregan en tareas posteriores.

## Reglas para cada entrega

- Toma solo el issue que te asignen. Antes de modificar archivos, lee el issue y verifica si otra tarea toca los mismos archivos. Si hay choque, no adivines: registra el bloqueo para coordinación.
- Trabaja en una rama por entrega. Abre un PR con el issue, cambios, pruebas, lo no verificado y riesgos. No fusiones a `main`, publiques, generes gastos ni hagas cambios destructivos sin autorización del fundador.
- Esta entrega usa el repositorio Fonolingua. Conserva Expo, TypeScript y Expo Router. No toques `supabase/`, migraciones, cuentas ni CI desde una tarea de frontend, salvo que se autorice en ese issue.
- Francés (Canadá) predeterminado; español e inglés disponibles. Una interfaz por idioma; las muestras de inglés siguen siendo inglesas. Usa los componentes y tokens de marca existentes (cobre `#B9582D`).
- **Paso 0** enseña sonidos antes de palabras y frases. **Nivel 0** es presentarse a otra persona. Inglés norteamericano; el intercambio básico es gratuito, entre adultos, emparejado y guiado.
- No guardes secretos ni datos personales en el repo. No descargues/grabes material sin permiso para reutilizarlo. No confundas una prueba automatizada o un emulador con una prueba en iPhone real.
- Si el mismo error persiste tras tres intentos distintos, registra lo probado y devuelve el diagnóstico a coordinación.
