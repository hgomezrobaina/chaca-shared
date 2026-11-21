# chaca-shared

Librería compartida del contenido de [chaca](https://github.com/hgomezrobaina/chaca): el sistema
de clases con el que se escribe todo el contenido, el catálogo de módulos, la documentación y los
posts del blog, en un único sitio en vez de copiados entre `chaca-web`, `chaca-web-server` y
`chaca-videos`.

Repo nuevo, cinco paquetes publicados por separado bajo el scope [`@chacajs`](https://www.npmjs.com/org/chacajs).
Spec completo: [`docs/specs/finished/shared-content-library/`](../docs/specs/finished/shared-content-library) en la
raíz del workspace.

## Paquetes

| Paquete | Qué es | Depende de |
|---|---|---|
| [`@chacajs/content-model`](./packages/content-model) | El sistema de clases con el que se escribe todo el contenido: bloques, nodos en línea, `DocContent` y los tipos de i18n (`Languages`, `TranslationConfig`). No depende de nadie. | — |
| [`@chacajs/param-definitions`](./packages/param-definitions) | Qué significa cada parámetro de exportación (csv, json, python…), compartido por la documentación, el blog y el formulario de exportación de `chaca-web`. | `content-model` |
| [`@chacajs/modules-catalog`](./packages/modules-catalog) | Los módulos del playground y de la API: metadatos y generador de cada uno, en un único sitio. | `content-model`; `chaca` como `peerDependency` |
| [`@chacajs/docs-content`](./packages/docs-content) | Las páginas de la documentación de chaca. | `content-model`, `param-definitions` |
| [`@chacajs/blog-content`](./packages/blog-content) | Los posts del blog de chaca. | `content-model`, `param-definitions` |

El árbol de dependencias es siempre `content-model` en la base; ninguno de los cinco tiene ciclos.

## Desarrollo

```bash
npm install
npm run build        # tsup en los cinco paquetes
npm run typecheck     # tsc --noEmit en los cinco
npm run lint
npm run test
npm run check:exports # attw --pack: verifica el empaquetado dual CJS/ESM
```

Mientras se migra contenido desde `chaca-web`, `chaca-web-server` y `chaca-videos`, esos tres repos
consumen estos paquetes por ruta local (`file:../chaca-shared/packages/<paquete>`). No se publica
nada hasta que la migración completa esté en verde.

## Publicar

Lo hace quien mantiene el repo, no un agente: crear el repo en GitHub, confirmar o reclamar la
organización [`chacajs`](https://www.npmjs.com/org/chacajs) en npm, y luego, **en orden de
dependencias** (primero `content-model`, al final `docs-content`/`blog-content`):

```bash
cd packages/content-model && npm publish --access public
cd packages/param-definitions && npm publish --access public
cd packages/modules-catalog && npm publish --access public
cd packages/docs-content && npm publish --access public
cd packages/blog-content && npm publish --access public
```

Antes de publicar, reemplazar en cada consumidor (`chaca-web`, `chaca-web-server`, `chaca-videos`)
el `file:` por la versión publicada (`^1.0.0`), en su `package.json`:

| Consumidor | Dependencias `file:` a reemplazar |
|---|---|
| `chaca-web` | `@chacajs/blog-content`, `@chacajs/content-model`, `@chacajs/docs-content`, `@chacajs/modules-catalog`, `@chacajs/param-definitions` |
| `chaca-web-server` | `@chacajs/content-model`, `@chacajs/modules-catalog` |
| `chaca-videos` | `@chacajs/blog-content`, `@chacajs/content-model` |

Después de editar cada `package.json`, `npm install` en ese repo para que el lockfile deje de
apuntar a la ruta local.
