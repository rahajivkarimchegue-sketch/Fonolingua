# Paso 0: una letra, dos sonidos — encargo de implementación

> Para el ejecutor asignado: implementa en rama de tarea, con pruebas primero y PR en borrador. Reporta lo verificado y lo que quede pendiente.

**Objetivo:** desde la portada, un adulto principiante puede escuchar, observar, repetir y usar /aɪ/ y /ɪ/ en inglés norteamericano, sin ayuda externa.

**Arquitectura:** conserva la portada y su invitación de demostración. Agrega la entrada al Paso 0 y conserva un solo estado de idioma durante el viaje de ida y vuelta. Lección, textos y medios locales en el frontend de Expo. Si se requiere una dependencia de reproducción, usa una versión compatible con el SDK del repo; no habilites grabación ni permisos de micrófono.

**Alcance:** introducción y una lección para la I, no el catálogo completo. Sin registro, base de datos, medición de alumnos, reconocimiento de voz, videollamadas, publicación ni cambios al Nivel 0. No tocar los archivos de Supabase que coordina Muse.

## Guion de la lección

El inglés tiene 26 letras. A, E, I, O, U son las letras vocálicas principales; la Y también puede representar una vocal. Hay más sonidos vocálicos que letras vocálicas. “I larga” e “I corta” son nombres tradicionales: no se trata solo de duración ni son las únicas maneras de pronunciar la letra I.

| Parte | IPA | Palabra | Frase | Gesto |
| --- | --- | --- | --- | --- |
| I larga | /aɪ/ | time /taɪm/ | It’s time to go. | Un deslizamiento de la lengua; acompáñalo deslizando el dedo en un solo movimiento. |
| I corta | /ɪ/ | bit /bɪt/ | Wait a bit. | Mantén la posición sin deslizar; da un toque con el dedo. |

En cada parte: **escucha el sonido solo → mira la boca → repítelo → escucha y repite la palabra → úsala en la frase**. Fonny puede indicar el siguiente paso. Mantén el trato adulto. No hay examen de entrada. Un posible ejercicio posterior será con vocales aisladas; no se evalúa el oído con *time* y *bit* completos porque las consonantes también cambian.

| Interfaz | ES | FR-CA | EN |
| --- | --- | --- | --- |
| Acceso | Explorar los sonidos | Explorer les sons | Explore the sounds |
| Título | Una letra, dos sonidos | Une lettre, deux sons | One letter, two sounds |
| Acciones | Escuchar · Repetir · Siguiente | Écouter · Répéter · Suivant | Listen · Repeat · Next |

Seis clips: /aɪ/, *time*, *It’s time to go*; /ɪ/, *bit*, *Wait a bit*. Un mismo hablante de inglés norteamericano; archivos locales y autorización de uso verificable. No copies los audios de diccionarios. Si no hay clips verificados, completa interfaz y guion, pero marca el audio como pendiente: no muestres botones que finjan reproducirlo ni des el piloto por completo. Referencias: [time](https://dictionary.cambridge.org/us/pronunciation/english/time) y [bit](https://dictionary.cambridge.org/us/pronunciation/english/bit).

## Implementación y verificación

- [ ] Añade pruebas de entrada y regreso en FR, ES y EN; verifica que fallen sin el nuevo flujo. Edita `app/index.tsx`, `src/components/ProductIntro.tsx` y el catálogo `src/i18n/messages.ts` según corresponda. Mantén la invitación demo independiente. Si agregas una ruta, comparte el estado del idioma; no lo dupliques.
- [ ] Añade un módulo de lección con pasos explícitos y controles accesibles. Verifica que no haya reproducción automática, que se pueda repetir y que no se superpongan clips. Separa visualmente ejemplos en inglés de las instrucciones y aplica el idioma apropiado para tecnologías de asistencia donde la plataforma lo admita.
- [ ] Integra los medios autorizados y documenta su procedencia. Si faltan, declara el bloqueo de contenido por separado. No solicites permisos del dispositivo.
- [ ] Corre `pnpm verify`. Comprueba en escritorio y Safari iPhone: cada idioma se conserva al entrar y volver, el audio suena y se repite, no se desborda el contenido y los controles se alcanzan por teclado en escritorio y se identifican con VoiceOver en iPhone. Distingue qué se probó en un dispositivo físico y qué no.
- [ ] Abre PR borrador con evidencia (capturas, pruebas ejecutadas y pendientes). No fusiones ni publiques.

**Criterio de éxito del piloto:** una persona que no recibió instrucciones externas logra reproducir los dos sonidos, repetirlos y llegar a ambas frases. La prueba con personas se organiza aparte; la app no recoge datos.
