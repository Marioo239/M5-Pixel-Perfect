# Trazo · Landing page con Tailwind CSS v4

Landing de **Trazo**, un producto inventado: un cuaderno reutilizable de papel de piedra con tinta borrable y una app que digitaliza cada página.
Práctica de maquetación con **Tailwind CSS v4 (configuración CSS-first)**.

## Tecnología

- Tailwind CSS v4 (`@tailwindcss/cli`), sin `tailwind.config.js`
- HTML semántico + JavaScript mínimo (solo el botón de tema)
- Tipografías: Bricolage Grotesque y DM Sans (Google Fonts)

## Cómo ejecutarlo

```bash
npm install
npm run build   # genera dist/styles.css
npm run dev     # modo watch mientras editas
```

Después abre `index.html` en el navegador.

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

He usado **Claude (Anthropic)** para generar el código base de esta práctica (HTML, configuración de Tailwind y README). Después lo he revisado, probado en 360, 768 y 1280 px y en ambos temas, y puedo explicar cada decisión.

## Autoría

Autor: _tu nombre_ · Producto, marca y datos ficticios.
