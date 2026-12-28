import { modules } from "chaca"
import { describe, expect, it } from "vitest"
import { MODULES } from "../index"

/**
 * El `method` de cada módulo es el nombre con el que el editor de código de la web lo ofrece en
 * `$modules.<sección>.<método>`: tiene que ser un método de chaca, no solo el `id` guardado.
 */
describe("Module.method", () => {
  for (const section of MODULES) {
    for (const module of section.options) {
      it(`${section.method}.${module.method} exists in chaca`, () => {
        const chacaSection = modules[section.method as keyof typeof modules] as unknown as Record<
          string,
          unknown
        >

        expect(typeof chacaSection[module.method as string]).toBe("function")
      })
    }
  }

  it("uses chaca's name for word.conjunction and keeps the saved id", () => {
    const word = MODULES.find((s) => s.method === "word")
    const module = word?.options.find((o) => o.id === "conjuction")

    expect(module?.method).toBe("conjunction")
  })
})
