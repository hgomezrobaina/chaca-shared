# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [2.5.0] - 2027-01-02

Acompaña al plan `notification-system`: el servidor manda cada aviso como un tipo y sus datos, y quien lo pinta (la
web, su toast y el backoffice) sabe cómo se lee.

### Added

- Área `notifications` con el contrato de los avisos: `NotificationType` (diez tipos), `NotificationCategory`,
  `NotificationChannel` y `NotificationChannelAvailability`; los datos de cada tipo y la unión `NotificationPayload`,
  etiquetada por `type`.
- `NotificationContentBuilder`: devuelve el título, la descripción y la categoría de cada aviso en los dos idiomas, y
  `null` con un tipo que esta versión no conoce.
- `NotificationTypeParser`, `NotificationCategoryResolver` y `NotificationChannelPolicy` (qué canal de qué categoría
  puede apagar el usuario).
- `NotificationMoneyText` y `NotificationDateText`: importes y fechas de los avisos con `Intl`, en los dos idiomas. Las
  fechas se leen en UTC.

## [2.4.0] - 2027-01-02

Acompaña al plan `community-datasets`: la web publica una comunidad con los datasets públicos, y cada cuenta tiene un
handle que forma su dirección (`/<handle>`).

### Added

- Área `community` con `RESERVED_HANDLES`: los handles que ninguna cuenta puede tomar (el primer segmento de cada
  ruta y carpeta pública de la web, y nombres reservados para rutas futuras). La leen el servidor y la web.

### Changed

- Términos: nueva sección «Contenido público y comunidad» (`#community`): en un plan sin datasets privados lo que se
  crea es público, el permiso que concede quien publica (mostrarlo y que cualquier cuenta lo clone y use la copia),
  cómo se reporta, la retirada con aviso motivado y que borrar, despublicar o darse de baja no elimina los clones.
- Privacidad: nueva sección «Qué puede ver cualquiera» (`#public-profile`): el handle, el nombre visible, la imagen de
  perfil, la fecha de alta y los datasets públicos son visibles para cualquiera y pueden aparecer en buscadores.
- Uso aceptable: sus reglas valen también para los datasets públicos, con enlace a la sección nueva de los Términos.
- Las versiones de los Términos, la Privacidad y el Uso aceptable pasan a `2027-01-02`.

## [2.3.0] - 2026-12-30

Acompaña al plan `turnstile-anti-abuse`: la web y el backoffice verifican con Cloudflare Turnstile que quien envía un formulario no es un bot.

### Changed

- Subencargados: la fila de Cloudflare menciona la verificación anti-bot de Turnstile entre sus finalidades y datos.
- Cookies: nuevo párrafo sobre la verificación anti-bot de Cloudflare, que puede guardar cookies estrictamente necesarias (`__cf_bm`, `cf_clearance`), con enlace a su política de cookies.
- Privacidad: nueva finalidad «verificar que quien envía un formulario no es un bot», con base en el interés legítimo (art. 6.1.f RGPD).
- Las versiones de los documentos de subencargados, cookies y privacidad pasan a `2026-12-29`.

## [2.2.1] - 2026-12-28

Acompaña al plan `editor-unknown-calls`: el editor de código de la web arma `$modules` con `method`.

### Fixed

- `word.conjuction`: su `method` pasa a ser `conjunction`, el nombre de chaca (`conjuction` es un alias
  deprecado con la errata). El `id` sigue siendo `conjuction`, porque está guardado en los datasets.
  El editor de código de la web ya no marca `$modules.word.conjunction()` como inexistente.
- La página de documentación de `word` muestra `conjunction` en el título y en el ejemplo; su ancla no cambia.

### Added

- Un test que comprueba que el `method` de cada módulo existe en el módulo de chaca de su sección.

## [2.2.0] - 2026-12-28

Acompaña al plan `editor-unknown-calls`: el editor de código de la web valida las constantes de `$modules`.

### Added

- `ModuleSection.constants`: las claves del `constants` del módulo de chaca (`[]` si no tiene), para que la web
  valide `$modules.<módulo>.constants.<clave>`. Las claves se copian tal cual, también las mal escritas
  (`ceteceans`, `cocodrilas`, `hourses`, `ordinalDirection`, `domainSuffixs`, `phonePrefixs`), porque son la API real.

## [2.1.1] - 2026-12-20

### Changed

- Privacidad: el plazo de conservación de los mensajes de contacto, desistimientos y peticiones de
  privacidad pasa de «hasta cerrar el asunto» a 3 años desde que se responden.

## [2.1.0] - 2026-12-20

Acompaña al plan `launch-legal-compliance`: las páginas de información pasan a escribirse con el modelo de contenido.

### Added

- Área `information-content`: `InformationPage`, `LegalDocument`, `LegalContext` y `LegalHolder` (los datos del
  titular los inyecta la web: el paquete no lleva datos personales), y las ocho páginas (`ABOUT_PAGE`,
  `TERMS_DOCUMENT`, `PRIVACY_DOCUMENT`, `COOKIES_DOCUMENT`, `REFUNDS_DOCUMENT`, `ACCEPTABLE_USE_DOCUMENT`,
  `SUBPROCESSORS_DOCUMENT` y `LEGAL_NOTICE_DOCUMENT`), en español y en inglés.
- `LEGAL_DOCUMENT_VERSIONS` y el enum `LegalDocumentId`: la versión vigente de cada documento legal, como fecha
  `AAAA-MM-DD`. El servidor guarda la de Términos y Privacidad al registrar una cuenta.
- Bloque `CardGrid`, con `ContentCard` y el enum `ContentIcon`, para las tarjetas de About.
- Fixture `FAKE_LEGAL_CONTEXT`.

### Changed

- Textos legales reescritos para pago único, créditos de IA y desistimiento de 14 días; ley española y edad
  mínima de 14 años.

## [2.0.0] - 2026-12-13

Acompaña al anuncio de `chaca` 3 (2.4.0, 3.0.0 y 3.0.1) en el blog.

### Added

- Post `chaca-3-0` («Chaca 3: los mismos datos cada vez que los pides»): la semilla de la 3.0.1, los idiomas
  registrables de la 3.0.0, las distribuciones de la 2.4.0, los arreglos y qué revisar al actualizar. Enlaza la página `core-concepts/seed`.
- `BlogContext.video(postId)` y el error `MissingPostVideoError`, que lanza cuando el contexto no tiene el
  vídeo que pide un post.
- `SEED` en las exportaciones de `docs-content`.
- `Information`, el bloque de aviso único, con `InformationType` (`Info`, `Tip`, `Warning`, `Danger`) y un `id`
  opcional que se expone como `id: string | null`, para que `chaca-web` pueda localizar un aviso concreto (p. ej.
  en una prueba end-to-end).
- Fixtures `FAKE_POST_VIDEO` y `FAKE_POST_VIDEOS`.

### Changed

- **Rompe la API:** `Info`, `Tip`, `Warning` y `Danger` desaparecen y se unifican en `Information`, que lleva el
  tipo en un enum y exige siempre un `title` (antes `Info` no tenía):

  ```ts
  // antes
  new Warning({ title, blocks })
  new Info({ blocks })

  // después
  new Information({ type: InformationType.Warning, title, blocks })
  new Information({ type: InformationType.Info, title: { en: "Info", es: "Información" }, blocks })
  ```

- **Rompe la API:** `BlogContext` recibe `postVideos` (un vídeo por `id` de post) en lugar de
  `releaseNotesVideo`, y ese campo desaparece. Cada post de release pide el suyo con `context.video(this.id)`:

  ```ts
  // antes
  new BlogContext({ releaseNotesVideo, authorImage })
  // ahora
  new BlogContext({ postVideos: { "chaca-2-3": release23, "chaca-3-0": release30 }, authorImage })
  ```

### Removed

- Fixture `FAKE_RELEASE_NOTES_VIDEO` (sustituida por `FAKE_POST_VIDEO`).

## [1.1.1] - 2026-12-04

### Added

- Sección `next` en la página *Utils* (`guides/utils#next`): `chaca.utils` la tiene desde `chaca` 3.0.0 y
  no estaba documentada.

## [1.1.0] - 2026-12-04

Acompaña a `chaca` 3.0.1 (semilla y determinismo) y a la API con el cuerpo nuevo. Ver
`docs/specs/in-progress/9990-determinism-seed/` en la raíz del workspace.

### Added

- Página nueva de la semilla en los conceptos (`core-concepts/seed`): `seed` en `schema.array`,
  `dataset.generate` y las exportaciones, `chaca.seeded({ seed })`, `--seed` en la CLI y la sección de
  límites. La documentación pasa a tener 54 páginas.
- Parámetro `seed` en las rutas de generación de la API (`schema`, `schema/:count`, `dataset`,
  `schema/transform/:count`, `dataset/transform`), opcional y con `null` como «sin semilla».
- Prop `modules` documentada en las funciones de campo y en los callbacks de `possibleNull`, `isArray`,
  el `chance` de `probability`, el `count` de `pick` y el `where` de `ref`.

### Changed

- **Rompe el contrato de la API:** los ejemplos y la descripción del cuerpo de las rutas de generación
  usan el sobre nuevo: `{ schema, seed }`, `{ schemas, seed }` y, en las de `transform`,
  `{ generation: { … }, filename, format }`.
- Los ejemplos curl/axios unen la URL base y la ruta con una sola barra, venga la base con barra final o
  sin ella (`ApiUrlBuilder`).
- La `peerDependency` `chaca` pasa a `^3.0.1`: la documentación de la semilla y de `utils` describe esa
  versión.

### Removed

- La sección `sumDateRange` de la página *Utils* (`guides/utils`) y su ancla `#sum-date-range`: `chaca`
  3.0.1 quitó `utils.sumDateRange`. Ver `docs/specs/in-progress/9987-remove-sum-date-range/`.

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

Ver `docs/specs/finished/9994-shared-content-library/` (la extracción) y
`docs/specs/finished/9989-single-shared-package/` (la fusión en un único paquete) en la raíz del workspace.
