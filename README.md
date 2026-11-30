# Trazo · Landing page con Tailwind CSS v4

Landing de **Trazo**, un producto inventado: un cuaderno reutilizable de papel de piedra con tinta borrable y una app que digitaliza cada página.
Práctica de maquetación con **Tailwind CSS v4 (configuración CSS-first)**.

## Tecnología

- Tailwind CSS v4 (`@tailwindcss/cli`), sin `tailwind.config.js`
- HTML semántico + JavaScript mínimo (solo el botón de tema)
- Tipografías: Bricolage Grotesque y DM Sans (Google Fonts)

## Estructura

```
index.html        Maquetación
src/styles.css    @import "tailwindcss" + @theme (sistema de diseño)
src/theme.js      Botón de modo claro/oscuro
package.json
```

## Sistema de diseño (`@theme`)

| Grupo | Tokens |
|---|---|
| Color | `paper`, `chalk`, `ultra`, `ultra-deep`, `coral`, `night`, `night-2`, `ink`, `ink-soft`, `mist` |
| Tipografía | `font-display`, `font-sans`, `text-display` (clamp fluido) |
| Espaciado | `gutter`, `section`, `section-lg`, `container-wrap` |
| Radios | `chip`, `sheet` |
| Animación (bonus) | `animate-rise`, `animate-draw` con `@keyframes` dentro de `@theme` |

## Decisiones

- **Mobile-first**: estilos base para 360 px; `sm` (640), `md` (768) y `lg` (1024) añaden columnas y navegación.
- **Grid** para estructuras de dos dimensiones (hero 12 columnas, ventajas, pasos, capas del cuaderno apiladas con `col-start-1 row-start-1`). **Flex** para filas de una dimensión (cabecera, botones, pasos en móvil, pie).
- **Modo oscuro**: `@custom-variant dark` basado en la clase `.dark`; respeta la preferencia del sistema y se puede cambiar con el botón. En oscuro el acento pasa de ultramar a coral para mantener el contraste.
- **Accesibilidad**: foco visible, `prefers-reduced-motion` respetado, etiquetas en formulario.

## Declaración de uso de IA

He usado Claude (Anthropic) como ayuda para generar el código base de esta práctica (HTML, configuración de Tailwind y README). Después lo he revisado, lo he probado en 360, 768 y 1280 px y en los dos temas, y puedo explicar cada decisión.

Tres decisiones, cada una con su alternativa descartada

1. Identidad visual propia: azul ultramar y coral, Bricolage Grotesque y una sola animación (la línea de bolígrafo que se dibuja al cargar).

Alternativa descartada: fondo crema, tipografía serif y acento terracota, con una animación de entrada en cada sección.
Por qué: es la combinación más repetida en landings generadas y no tiene relación con un cuaderno con tinta. Además, animar todas las secciones resta peso al único movimiento que importa.

2. Capas del cuaderno apiladas con Grid (col-start-1 row-start-1).

Alternativa descartada: contenedor relative con las capas en position: absolute y desplazamientos manuales.
Por qué: con absolute el contenedor pierde altura, hay que fijar medidas a mano y se rompe al cambiar el ancho. Con Grid el layout sigue el flujo del documento y se adapta solo.

3. Modo oscuro por clase con @custom-variant dark, y acento coral en oscuro.

Alternativa descartada: modo oscuro solo con la media query prefers-color-scheme, manteniendo el ultramar como acento en ambos temas.
Por qué: con la media query la persona no puede cambiar de tema con un botón. Y el ultramar sobre fondo noche tiene poco contraste, así que en oscuro uso coral.
