// Superficie pública del área `docs-content`: el resto del paquete la importa siempre por este barrel, nunca por
// un archivo interno (lo vigila `import/no-restricted-paths`).

export { DocPage } from "./core/base/doc-page"
export { DocSection } from "./core/base/doc-section"
export { DocContext } from "./core/base/doc-context"
export type { DocSearchItem } from "./core/doc-search-item"

export { ApiEndpoint } from "./core/content/api-endpoint"
export { ApiPlayground } from "./core/content/api-playground"
export { DatasetSample } from "./core/content/dataset-sample"
export type { RequestParam } from "./core/content/request-param"
export { TryResult } from "./core/content/try-result"

export { ApiUrlBuilder } from "./helpers/api-url-builder"

export { PageNotAttachedError } from "./errors/page-not-attached-error"

export { HttpMethod } from "./constants/http-method"
export { DOCS_IMAGE } from "./constants/image"
export { DOCS } from "./constants/docs"

export { BuildDocSearchIndex } from "./use-cases/build-doc-search-index"
export { GetDocRoutes } from "./use-cases/get-doc-routes"

// Las dos páginas reales que `param-definitions` copia estructuralmente en
// `constants/doc-links.ts` para no crear un ciclo entre los dos paquetes (P-26 de pendientes.md).
// Exportadas para que un test pueda comparar la copia contra la página real.
export { SCHEMA, DATASET } from "./core/pages/concepts/concepts-section"
export { NESTED_SCHEMA } from "./core/pages/concepts/schema"

// La página de la semilla: la enlaza el post de Chaca 3 (`blog-content/core/posts/release-3-0.ts`).
export { SEED } from "./core/pages/concepts/seed"

// Páginas y encabezados que `chaca-web` enlaza desde fuera del módulo `docs` (el navbar, el
// footer, los paneles de información de cada tipo de campo del dataset, el código de ejemplo del
// editor, y los dos posts del blog que citan un benchmark o un formato de exportación).
export { INTRODUCTION, UTILS, BENCHMARKS } from "./core/pages/get-started/get-started-section"
export { METHOD as BENCHMARKS_METHOD } from "./core/pages/get-started/benchmarks"
export {
  CUSTOM,
  ENUM,
  PICK,
  PROBABILITY,
  REF,
  SEQUENCE,
  SEQUENTIAL,
} from "./core/pages/field-types/field-types-section"
// `modules/modules-section` y `export/export-section` tienen cada uno su propia página
// `OVERVIEW` — son dos páginas distintas, así que se renombran al exportarlas juntas.
export { OVERVIEW as MODULES_OVERVIEW } from "./core/pages/modules/modules-section"
export { OVERVIEW as EXPORT_OVERVIEW } from "./core/pages/export/export-section"

export { CURRENT_FIELDS_PARAM, DATASET_STORE_PARAM } from "./constants/function-params"

// Dobles de prueba, igual que `ContentWalker` en `content-model`: `chaca-web` los
// necesita para sus propios tests (`blog/__test__/domain/post-links.test.ts` distingue el enlace
// de "contáctanos" de uno a una página real comparándolo con `FAKE_CONTACT_US`).
export { StubPage, FAKE_CONTACT_US, FAKE_DOC_CONTEXT } from "./testing/doc-fixtures"
