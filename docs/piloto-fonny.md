# En el café con Fonny

**Piloto de la tarea #18** · Una primera sesión para descubrir un sonido y usarlo al pedir algo en una cafetería.

| Elegir idiomas | Practicar con Betty | Recuperar el progreso |
| --- | --- | --- |
| ![Preferencias](evidence/pilot/setup.png) | ![Ensayo de special](evidence/pilot/sound.png) | ![Resultados de ejemplo](evidence/pilot/progress.png) |

Las capturas proceden del navegador de prueba. El 4/4 ilustra una prueba automatizada.

## Qué cambia para cada estudiante

En la portada, elige **Personnaliser ma première pratique**. Puedes cambiar el idioma de las explicaciones, elegir varios idiomas de uso cotidiano u omitir la pregunta. El acento seleccionado queda como preferencia para futuras lecciones. Las grabaciones de referencia disponibles son de inglés norteamericano.

| Idiomas de uso → objetivo | Primera sugerencia sin historial | En el café |
| --- | --- | --- |
| Español → inglés | Betty ensaya /s/ seguida de /p/ en *special* | What’s today’s special? |
| Francés → inglés | Camille parte de *spécial* y trabaja /ʃ/ en *special* | What’s today’s special? |
| Japonés → inglés | Yuki compara /l/ y /ɹ/ | Do you have a light roast? |
| Mandarín → inglés | Lin practica el cierre de *cup* | Can I have a cup of tea? |
| Francés → español | Camille recupera la /n/ de *bonne* en *pan* | ¿Me da un poco de pan? |
| Español → francés | Betty contrasta *pan* con la vocal nasal de *pain* | Je pourrais avoir du pain, s’il vous plaît? |

Elige otro sonido para probar otras rutas, incluidas *leche* y *du thé*. Fonny usa las lenguas declaradas para ordenar las opciones. No pregunta por nacionalidad. Las pistas también se pueden saltar para ir al diálogo.

**Qué significa el resultado.** En inglés hay cuatro preguntas aleatorias sobre el sonido inicial de palabras de referencia. Por ejemplo, *see* y *shoe* permiten distinguir /s/ y /ʃ/. Es una práctica parcial, sin medición directa de /sp/ o del cierre de *cup*. Se pueden repetir los audios y abrir la guía del Paso 0. En español y francés hay indicaciones escritas, IPA y diálogo. En las tres lenguas el estudiante indica si pudo responder. La grabación opcional en web dura hasta seis segundos, permanece en la pestaña y se descarta al cambiar de paso. No se califica la voz.

**Cómo se elige el repaso.** Se conserva el resultado más reciente por ejercicio. Al comenzar otra vez se priorizan los ejercicios marcados para repaso o con menos de tres aciertos, luego los pendientes y al final los diálogos respondidos. El umbral es provisional. El alumno siempre puede cambiar de actividad.

**Qué se guarda.** Al cerrar se descarta la sesión. En «Mi perfil y progreso», guardar crea o reemplaza una sola copia en el dispositivo, visible a quienes lo compartan. Recuperarla exige una acción voluntaria. Borrar copia y confirmar elimina los datos guardados. Cerrar después vacía la sesión activa.

## Reproducir la revisión técnica

En una copia de la rama con Node 22.13 o posterior y pnpm 10.34.9, ejecutar desde la raíz del repositorio.

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm expo export --platform ios --platform android --output-dir ../native-preview
pnpm web
```

1. Probar a 320, 375 y 1280 píxeles. Recorrer las tres interfaces. Abrir y cerrar la guía de sonidos desde la portada y desde una práctica.
2. Elegir inglés desde español. Completar una ronda de escucha, repetir con errores, saltar al pedido y marcar repaso. Probar sin micrófono. En un navegador compatible, probar también detener, reproducir y borrar. Verificar que al salir se libere el micrófono.
3. Completar, guardar, recargar y recuperar. Revisar el idioma y el orden de repaso. Borrar la copia, cerrar y volver a entrar. Comprobar que no se restaura. Repetir con otra lengua objetivo y sin guardar.
4. En teléfono físico verificar retorno, audio, textos ampliados y controles con lector de pantalla. Las exportaciones móviles solo comprueban el empaquetado.

### Cuenta opcional en desarrollo local

Usar únicamente un entorno local aislado con Docker y una base de pruebas nueva. No enlazar proyectos remotos. La prueba de Jest simula el cliente de Supabase.

```sh
pnpm exec supabase start
pnpm exec supabase test db
pnpm exec supabase status
```

Tomar solo la clave pública local que comienza por `sb_publishable_` y asignarla a `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` en la terminal local antes de iniciar `pnpm web`. No registrar claves ni códigos en GitHub. La dirección del cliente queda fija en 127.0.0.1:54321. La interfaz de cuenta está desactivada en las exportaciones de producción.

En «Mi perfil y progreso» usar dos direcciones ficticias del dominio example.invalid en sesiones separadas. Leer los códigos en el buzón local. Comprobar código incorrecto, alta, guardado, salida, reingreso, recuperación y borrado. La segunda cuenta no debe leer ni editar la primera. Para una cuenta ya existente, recuperar antes de actualizar. Modificar la misma copia en dos sesiones y comprobar que la segunda escritura obsoleta falle. El borrado elimina la copia del progreso, no la identidad de prueba. Al terminar, detener el entorno con `pnpm exec supabase stop`.

### Material de Studio

El catálogo de `src/practice/StudioScene.tsx` está vacío. Para incorporar una escena, revisar derechos, diálogo, accesibilidad y aprobación editorial. Incluir solo el archivo final aprobado mediante una referencia estática, con transcripción y referencia de aprobación. Verificar el reproductor y la continuidad del diálogo si falla el video. Studio y sus originales se mantienen aparte.

## Sesión de observación pendiente

Con voluntarios que acepten participar, probar al menos los tres primeros recorridos que interesan al piloto, español a inglés, francés a inglés y francés a español. Usar modo invitado en un dispositivo de prueba sin datos personales. No conservar voz ni correos.

1. Pedir «Elige qué quieres practicar y busca una pista que te sirva». Observar si se puede cambiar la sugerencia sin ayuda.
2. Pedir «Haz el pedido y responde a la pregunta del café». Un interlocutor indica qué entendió. Anotar si entendió al primer intento, tras repetir o con ayuda.
3. Preguntar «¿Qué mide tu resultado? ¿Qué pasará al cerrar?». Verificar que se distingue escucha de expresión oral.
4. Probar guardar, recuperar y borrar con un perfil ficticio. Limpiar el dispositivo. Anotar por ruta dónde hubo dudas, sin identificar a participantes.

Antes de ampliar el piloto, revisar cada bloqueo, repetir las rutas afectadas y comprobar que el diálogo se completa también sin cuenta, micrófono ni video. Falta la validación con personas y la revisión de persistencia.
