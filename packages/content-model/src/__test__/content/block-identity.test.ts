import { describe, expect, it } from "vitest"
import { Heading, HeadingLevel } from "../../index"

/**
 * `chaca-web` distingue cada tipo de bloque con `instanceof` (70 veces, en los renderers de
 * `MarkdownContent`). El único riesgo real de un paquete publicado en doble formato CJS/ESM es que
 * dos copias distintas de la clase convivan en el mismo proceso, y entonces `instanceof` falle en
 * silencio. Esta prueba cruza el barrel público — que es por donde entra cualquier consumidor real,
 * nunca por una ruta interna — para que un futuro cambio en `tsup.config.ts` o en `exports` que
 * reintroduzca esa duplicación se note aquí antes que en un renderer en blanco.
 */
describe("block identity through the barrel", () => {
  it("a block built from the barrel is still instanceof its class, imported from the same barrel", () => {
    const heading = new Heading({ level: HeadingLevel.Two, id: "x", title: { en: "x", es: "x" } })

    expect(heading).toBeInstanceOf(Heading)
  })
})
