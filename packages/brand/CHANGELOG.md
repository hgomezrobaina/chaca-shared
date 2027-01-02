# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.2.0] - 2027-01-02

### Added

- Los tokens del **registro de marketing** de la marca v1.2.0 de `chaca-brand` («Bloques que
  encajan»). Solo añaden: ningún rol existente cambia de valor.
  - Roles `plane` (el plano de color: orquídea en claro, orquídea 700 en oscuro), `hard` (la sombra
    dura y su borde: tinta en claro, orquídea 700 en oscuro) y `hard-plane` (la misma sombra cuando
    la pieza va sobre el plano). En Tailwind: `bg-plane`, `border-hard`, `border-hard-plane`.
  - Sombras `--shadow-hard` (16 px, sin desenfoque) y `--shadow-hard-sm` (8 px, para móvil): clases
    `shadow-hard` y `shadow-hard-sm`. Sobre el plano se les cambia el color con `shadow-hard-plane`.
  - La esquina de inglete: variables `--brand-chamfer-{sm,md,lg}` (8, 12 y 18 px) y las clases
    `chamfer-sm`, `chamfer-md` y `chamfer-lg`, que cortan la esquina superior izquierda y anulan el
    radio. El recorte también corta sombras y contornos exteriores, así que la clase mete el
    contorno de foco 4 px hacia dentro (`outline-offset`); otra distancia, con `-outline-offset-*`.
    Un `border` CSS no sigue el corte: la diagonal de una pieza con chaflán queda sin trazo.
  - `ELEVATION` (la geometría de la sombra dura) y `CHAMFER` (los tres tamaños del chaflán) se
    exportan desde `@chacajs/brand`, para quien no usa Tailwind (correos, vídeos).
  - Radio `--radius-xl` (16 px, el de las tarjetas): clase `rounded-xl`. **Ojo:** pisa el
    `rounded-xl` por defecto de Tailwind (12 px) en las apps que importan `css/theme.css`.

## [1.1.0] - 2026-12-30

### Changed

- La fuente de texto e interfaz pasa de Instrument Sans a **Hanken Grotesk** (marca v1.1.0 de
  `chaca-brand`): `--font-body` en `css/theme.css`, las `@font-face` de `css/fonts.css` y
  `TYPOGRAPHY.families`. Las clases (`font-body`, `font-display`, `font-mono`) no cambian, así que
  las apps solo tienen que actualizar el paquete.

### Removed

- `assets/fonts/InstrumentSans*.{ttf,woff2}` y su licencia. Quien los referencie por ruta tiene que
  pasar a `assets/fonts/HankenGrotesk*.{ttf,woff2}`.

## [1.0.1] - 2026-12-04

### Fixed

- `ThemeController` y el script anti-parpadeo siguen funcionando cuando `localStorage` lanza (modo
  privado, cookies bloqueadas) o cuando no existe `matchMedia`: el tema cambia aunque no se pueda
  guardar la preferencia.
- El plugin `@chacajs/brand/vite` antepone el `base` de Vite a los enlaces del favicon, el icono de
  Apple y el manifest, así que funcionan en apps servidas bajo una subruta.
- `isThemePreference` recibe `string | null` en lugar de `unknown`.

## [1.0.0] - 2026-11-30

### Added

- Primera versión. Los tokens de la marca nueva de chaca para la web, el backoffice, el servidor y los
  vídeos: roles de color en claro y oscuro, tema de código, colores de series y de correo, geometría del
  logo, tipografía, radios y movimiento.
- `ThemeController` y `resolveColorMode` para el tema claro, oscuro o del sistema.
- `@chacajs/brand/vite`: el plugin de Vite que evita el parpadeo del tema.
- `@chacajs/brand/css/*` y `@chacajs/brand/assets/*`: los CSS de tokens y tema, y las fuentes, logos,
  favicons y PNG de la marca.
