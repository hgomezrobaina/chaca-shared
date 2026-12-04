# @chacajs/shared

El contenido compartido de [chaca](https://github.com/hgomezrobaina/chaca): lo que la web, la API y
los vídeos de chaca necesitan en común, en un único paquete con una única entrada.

| Área | Qué tiene |
|---|---|
| `content-model` | El sistema de clases con el que se escribe todo el contenido: bloques (`Paragraph`, `CodeExample`, `DataTable`…), nodos en línea (`Bold`, `PageLink`, `Localized`…), el documento (`DocContent`) y los tipos de i18n (`Languages`, `TranslationConfig`). No depende de ninguna otra área. |
| `param-definitions` | Qué significa cada parámetro del formulario de exportación (csv, json, python, java, sql, ts, yaml…): nombre, tipos, valor por defecto y descripción en los dos idiomas. |
| `modules-catalog` | El catálogo de módulos de chaca: 17 secciones, sus módulos, los argumentos de cada uno (con su validación) y el generador que llama al método real de `chaca`. |
| `docs-content` | La documentación: 6 secciones y 53 páginas, con su índice de búsqueda y sus rutas. |
| `blog-content` | Los 4 posts del blog. |

Todo se importa de `@chacajs/shared`: el paquete no tiene subrutas.

## Instalación

```bash
npm install @chacajs/shared chaca
```

`chaca` (`^3.0.0`) es una `peerDependency`: el catálogo llama a sus métodos. El paquete se publica en
CommonJS y en ESM, con sus tipos.

## Uso

```ts
import {
  BLOG_POSTS,
  BlogContext,
  CSV_PARAMS,
  DOCS,
  DocContent,
  FAKE_AUTHOR_IMAGE,
  FAKE_RELEASE_NOTES_VIDEO,
  GetDocRoutes,
  Heading,
  HeadingLevel,
  ModuleArgumentsValidator,
  ModulesSearcher,
  Paragraph,
  Text,
} from "@chacajs/shared"

// content-model: un documento con dos bloques, cada texto en los dos idiomas
const content = new DocContent([
  new Heading({ level: HeadingLevel.Two, id: "intro", title: { en: "Intro", es: "Introducción" } }),
  new Paragraph([new Text({ en: "Hello", es: "Hola" })]),
])

// param-definitions: los parámetros de un formato, por nombre
const { UNWIND_ARRAYS } = CSV_PARAMS
console.log(UNWIND_ARRAYS.name, UNWIND_ARRAYS.default) // "unwindArrays" "false"

// modules-catalog: buscar un módulo y validar los argumentos que se le pasan
const found = new ModulesSearcher().findModule({ section: "internet", module: "password" })

if (found.errors === null) {
  const validation = new ModuleArgumentsValidator().execute({
    module: found.data,
    values: { memorable: true },
  })
}

// docs-content: las rutas de las 53 páginas
const routes = new GetDocRoutes().execute({ sections: DOCS })

// blog-content: un post, que necesita el vídeo y la imagen de autor que provee quien lo consume
// (aquí, los dobles de prueba que exporta el paquete)
const context = new BlogContext({
  releaseNotesVideo: FAKE_RELEASE_NOTES_VIDEO,
  authorImage: FAKE_AUTHOR_IMAGE,
})
const post = BLOG_POSTS.find((post) => post.id === "chaca-2-3")
const blocks = post?.content(context).blocks
```

## Desarrollo local

Desde la raíz del repositorio (`chaca-shared`):

```bash
npm install          # instala también el peer chaca desde npm
npm run build        # tsup: CJS y ESM con sus .d.ts
npm run typecheck
npm run lint         # incluye las fronteras entre áreas (import/no-restricted-paths)
npm test
npm run check:exports  # attw --pack: comprueba los exports en CJS y ESM
```

[`.github/workflows/ci.yml`](../../.github/workflows/ci.yml) corre `build`, `typecheck`, `lint`, los tests y
`check:exports` en cada push a `main` y en cada pull request, con Node 20 y 22.

Las cinco áreas viven en `packages/shared/src/<área>/`. Una área solo se importa por su barrel
(`index.ts`), y la dirección es siempre la misma: `content-model` no depende de nadie;
`param-definitions` y `modules-catalog`, solo de `content-model`; `docs-content`, de las tres
anteriores; `blog-content`, de todas menos el catálogo. El lint lo hace cumplir.

Para usarlo desde otro repositorio del mismo workspace sin publicar:

```json
"@chacajs/shared": "file:../chaca-shared/packages/shared"
```

## Publicar una versión

La publicación la dispara un tag de git y la hace GitHub Actions
([`.github/workflows/publish.yml`](../../.github/workflows/publish.yml)), autenticada por OIDC
(npm Trusted Publishing): no hay ningún token guardado.

**La primera vez**, una sola vez, a mano:

1. Con `chaca` 3.0.0 ya publicada, desde la raíz del repositorio: `npm run build` y
   `npm publish --workspace=packages/shared --access public`. Hace falta `npm login`. Es manual
   porque npm no deja configurar un Trusted Publisher para un paquete que todavía no existe.
2. En npmjs.com → `@chacajs/shared` → Settings → Trusted Publisher: GitHub Actions, organización
   `hgomezrobaina`, repositorio `chaca-shared`, workflow `publish.yml`, sin entorno.

**Cada versión nueva:**

1. Subir `version` en `packages/shared/package.json` y agregar su entrada al `CHANGELOG.md`.
2. Commitear, y crear y subir el tag con el mismo número: `git tag v1.1.0 && git push --tags`.
3. El workflow comprueba que el commit del tag está en `main` y que el tag y el `package.json`
   coinciden, compila, pasa `typecheck`, `lint`, los tests y `check:exports`, y publica con
   `--provenance`.

## Documentación

Los specs que dieron forma al paquete están en la raíz del workspace:
`docs/specs/finished/9994-shared-content-library/` (la extracción del contenido) y
`docs/specs/finished/9989-single-shared-package/` (la fusión en un único paquete).

## Licencia

MIT
