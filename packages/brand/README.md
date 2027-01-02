# @chacajs/brand

La marca de [chaca](https://github.com/hgomezrobaina/chaca) para el código: lo que la web, el backoffice,
la API (correos) y los vídeos necesitan en común para verse como una sola marca.

| Subruta                         | Qué tiene                                                                                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@chacajs/brand`                | `BRAND`, `COLOR_MODE`, `THEME_PREFERENCE`, `resolveColorMode`, `ThemeController`, `CODE_THEME`, `SERIES_COLORS`, `EMAIL_THEME`, `LOGO_PATHS`, `CONTRAST_PAIRS`, `ELEVATION` y `CHAMFER`. |
| `@chacajs/brand/css/tokens.css` | Las variables `--brand-*` de paleta y roles, en `:root` (claro) y `:root.dark` (oscuro).                                                                                                 |
| `@chacajs/brand/css/theme.css`  | El tema de Tailwind v4: roles, escala tipográfica, radios, la sombra dura, el chaflán y movimiento. Se importa con `@import` desde el CSS de la app.                                     |
| `@chacajs/brand/css/fonts.css`  | Las `@font-face` (woff2, `font-display: swap`). Se importa desde JS, no con `@import` de Tailwind, para que el bundler resuelva las rutas de las fuentes.                                |
| `@chacajs/brand/vite`           | `brandThemePlugin({ storageKey })`: el script anti-parpadeo, los `meta theme-color`, el favicon y el manifest.                                                                           |
| `@chacajs/brand/assets/*`       | Fuentes (woff2), logos SVG, favicons, manifest y los PNG de correo y `og-default`.                                                                                                       |

## Instalación

```bash
npm install @chacajs/brand
```

## Cómo se genera

El paquete **commitea lo generado** (`src/generated/`, `css/` y `assets/`). La fuente es el repo
`chaca-brand`, que debe estar clonado al lado de `chaca-shared`:

```bash
npm run generate --workspace=packages/brand      # regenera
npm run check:generated --workspace=packages/brand # falla si lo commiteado se desvió
```

No edites a mano nada de lo generado.
