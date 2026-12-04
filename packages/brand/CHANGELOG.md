# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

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
