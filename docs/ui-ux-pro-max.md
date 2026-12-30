# Cómo revisar el diseño de Fonolingua

UI/UX Pro Max ayuda a revisar una pantalla antes de darla por buena. Funciona en el equipo de desarrollo. Los estudiantes no tienen que instalar nada.

En una copia del proyecto que incluya la herramienta, puedes pedirle una revisión a Codex con un mensaje como este.

> $ui-ux-pro-max Revisa si puedo cambiar al español, escuchar *time* y *bit* y volver a la portada sin perder el idioma. Explícame dónde podría confundirme.

Quien use otro asistente, como Muse, puede abrir [la misma guía](../.agents/skills/ui-ux-pro-max/SKILL.md) y ejecutar las consultas allí descritas. Para revisar una lección de otra rama, consulta su código o su vista previa. La herramienta no trae la lección a esta rama.

## Primera revisión de ejemplo

| Recorrido | Lo que se ve en el código | Prueba pendiente |
| --- | --- | --- |
| Cambiar el idioma | En [la portada](../app/index.tsx) se inicia en francés. El [selector](../src/components/LanguageToggle.tsx) identifica la opción elegida y devuelve el foco al botón en web. | Cambiar a español solo con teclado, ver dónde queda el foco y repetir con el texto ampliado. |
| Pedir una invitación | El botón presenta un aviso local de demostración. No registra datos. | Comprobar que el aviso se entienda y se anuncie en los tres idiomas. |
| Repetir un sonido | En el [borrador del Paso 0](https://github.com/rahajivkarimchegue-sketch/Fonolingua/blob/eb905a9fe6de5db59a2a1c6b66b144024205fafc/src/components/StepZero.tsx), el reproductor intenta detener el ejemplo anterior, ofrece repetir e informa de errores. | Escuchar ambas vocales, cambiar rápidamente de ejemplo, salir y comprobar el silencio. Probar en un teléfono real con el lector de pantalla. |

Estas observaciones proceden de leer el código. Una consulta al catálogo por sí sola no comprueba la experiencia de uso.

## Comprobación local

Estas órdenes se ejecutan desde la raíz con Python 3.9 o posterior y funcionan sin conexión a internet.

```sh
python3 -B .agents/skills/ui-ux-pro-max/scripts/test_integration.py -v
python3 -B .agents/skills/ui-ux-pro-max/scripts/search.py --screen paso-0
```

La salida de la segunda orden contiene los colores actuales, indicaciones para la prueba y guías en inglés. La consulta de diseño utiliza el estilo editorial aprobado. Una búsqueda directa en los catálogos de colores o estilos puede mostrar alternativas ajenas a la marca. El equipo decide cuáles son pertinentes.

## Procedencia y mantenimiento

La carpeta `.agents/skills/ui-ux-pro-max` adapta [la copia de UI/UX Pro Max de Karim](https://github.com/rahajivkarimchegue-sketch/ui-ux-pro-max-skill/tree/b7e3af80f6e331f6fb456667b82b12cade7c9d35/src/ui-ux-pro-max), con [licencia MIT de Next Level Builder](../.agents/skills/ui-ux-pro-max/LICENSE).

- Se conservan el buscador `scripts/core.py` y 13 catálogos de la versión indicada, incluidos React y React Native.
- De `scripts/design_system.py` se conserva el generador. Se omiten los formatos de presentación y la escritura de archivos. La entrada propia `scripts/search.py` lee los valores visuales del proyecto, ofrece consultas por pantalla y devuelve JSON. `--domain react` consulta rendimiento y `--stack react` consulta componentes.
- No se incluyen el instalador global, las plantillas para otros asistentes, la base de Google Fonts ni las tecnologías que no usa la app. No se añadió ninguna dependencia a Expo.
- Para actualizar, revisar la versión de origen y la licencia, comparar los archivos y repetir las pruebas antes de aceptar el cambio. Si cambia el formato de los colores en TypeScript, revisar también la función `brand()`. No hay actualización automática.
