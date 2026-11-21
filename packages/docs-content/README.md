# @chacajs/docs-content

Las 53 páginas de la documentación de [chaca](https://github.com/hgomezrobaina/chaca) (guías,
conceptos, módulos, tipos de campo, exportación y referencia de la API REST), con su índice de
búsqueda y sus rutas. Un único sitio en vez de copiarlo entre `chaca-web` y `chaca-web-server`.
Depende de [`@chacajs/content-model`](../content-model) y
[`@chacajs/param-definitions`](../param-definitions).

## Instalación

```bash
npm install @chacajs/docs-content
```

## Uso

```ts
import { DOCS, GetDocRoutes } from "@chacajs/docs-content"

const routes = new GetDocRoutes().execute({ sections: DOCS })
```

## Documentación

El spec completo de la extracción está en
[`docs/specs/finished/shared-content-library/`](../../../docs/specs/finished/shared-content-library) en la raíz del
workspace.

## Licencia

MIT
