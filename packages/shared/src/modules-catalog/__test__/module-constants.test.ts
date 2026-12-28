import { modules } from "chaca"
import { describe, expect, it } from "vitest"
import { MODULES } from "../index"

/**
 * Las claves de `constants` de cada sección son la API que el editor de código de la web usa para
 * validar `$modules.<módulo>.constants.<clave>`. Si chaca añade, quita o renombra una constante,
 * esta prueba falla antes que el editor.
 */
describe("ModuleSection.constants", () => {
  it.each(MODULES.map((section) => [section.method, section] as const))(
    "lists the constants keys of chaca's %s module",
    (method, section) => {
      const chacaModule = modules[method as keyof typeof modules] as { constants?: object }

      expect(section.constants).toEqual(Object.keys(chacaModule.constants ?? {}))
    },
  )
})
