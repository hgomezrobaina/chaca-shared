import { describe, expect, it } from "vitest"
import { SCHEMA_PAGE, DATASET_PAGE } from "@chacajs/param-definitions"
import { SCHEMA } from "../../core/pages/concepts/schema"
import { DATASET } from "../../core/pages/concepts/dataset"
// Importado solo por su efecto de módulo: `CONCEPTS_SECTION` adjunta SCHEMA/DATASET a su
// sección, lo que resuelve `redirect`/`title` — sin esto, las dos páginas no están adjuntas y
// `redirect` lanza `PageNotAttachedError`.
import "../../constants/docs"

/**
 * `@chacajs/param-definitions` no puede importar `SCHEMA`/`DATASET` de este paquete (crearía un
 * ciclo: este paquete ya depende de `param-definitions`), así que `SCHEMA_PAGE`/`DATASET_PAGE`
 * son copias estructurales, a mano (ver `doc-links.ts`, P-26 de pendientes.md). Esta prueba es la
 * que falla si alguna copia se desincroniza de la página real.
 */
describe("SCHEMA_PAGE and DATASET_PAGE, against the real pages", () => {
  it("SCHEMA_PAGE matches SCHEMA's redirect and title", () => {
    expect(SCHEMA_PAGE.redirect).toBe(SCHEMA.redirect)
    expect(SCHEMA_PAGE.title).toEqual(SCHEMA.title)
  })

  it("DATASET_PAGE matches DATASET's redirect and title", () => {
    expect(DATASET_PAGE.redirect).toBe(DATASET.redirect)
    expect(DATASET_PAGE.title).toEqual(DATASET.title)
  })
})
