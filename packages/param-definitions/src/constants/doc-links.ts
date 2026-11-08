import { LinkTarget } from "@chacajs/content-model"

/**
 * El párametro `SEPARATE` enlaza a las páginas de `schema` y `dataset` de la documentación. No se
 * importan `SCHEMA`/`DATASET` de `@chacajs/docs-content` para eso: `docs-content` depende de
 * `param-definitions` (lee sus definiciones para las páginas de export), así que lo contrario
 * crearía un ciclo entre paquetes — el mismo ciclo que `chaca-web` ya tenía entre `docs` y
 * `export-formats` (ver el comentario de `web-params.test.ts` sobre por qué cargaba `DOCS` primero;
 * ese truco funciona dentro de un único grafo de módulos, no entre dos paquetes publicados).
 *
 * `LinkTarget` es estructural a propósito (ver su propio comentario en `content-model`): cualquier
 * objeto con `redirect` y `title` sirve, así que estos dos son solo esos dos campos, copiados de
 * `SchemaPage`/`DatasetPage`. Riesgo: si esas páginas cambian de slug o de sección, estos dos no
 * los siguen solos — queda anotado en pendientes.md (P-26).
 */
export const SCHEMA_PAGE: LinkTarget = {
  redirect: "/docs/core-concepts/schema",
  title: { en: "Schema", es: "Schema" },
}

export const DATASET_PAGE: LinkTarget = {
  redirect: "/docs/core-concepts/dataset",
  title: { en: "Dataset", es: "Dataset" },
}
