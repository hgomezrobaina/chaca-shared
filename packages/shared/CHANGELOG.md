# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [1.0.1] - 2026-11-30

### Changed

- Primera versión publicada desde GitHub Actions con npm Trusted Publishing (`--provenance`). Sin cambios
  de código respecto de la 1.0.0.

## [1.0.0] - 2026-11-21

### Added

- Primera versión. Reúne en un solo paquete lo que `chaca-shared` iba a publicar como cinco
  (`content-model`, `param-definitions`, `modules-catalog`, `docs-content` y `blog-content`), que
  nunca llegaron a publicarse: el modelo de clases del contenido, los parámetros de exportación, el
  catálogo de módulos, las 53 páginas de la documentación y los 4 posts del blog.
- Una única entrada, sin subrutas: todo se importa de `@chacajs/shared`.
- `chaca` `^3.0.0` como `peerDependency`.

Ver `docs/specs/finished/shared-content-library/` (la extracción) y
`docs/specs/finished/single-shared-package/` (la fusión en un único paquete) en la raíz del workspace.
