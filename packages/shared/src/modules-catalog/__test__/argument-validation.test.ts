import { describe, expect, it } from "vitest"
import {
  ArgumentConfig,
  ArgumentType,
  InvalidModuleArgumentError,
  MODULES,
  Module,
  ModuleArgumentsValidator,
} from "../index"

/** Un valor del tipo que no es, para cada tipo que valida este paquete (todos salvo NUMBER). */
function wrongValue(type: ArgumentType): string | number | boolean {
  if (type === ArgumentType.Text || type === ArgumentType.Select) {
    return 1
  }

  if (type === ArgumentType.Boolean) {
    return "not-a-boolean"
  }

  // DATE acepta un `Date` real o un string (como `chaca`, ver `module-arguments.ts`), así que lo
  // que está mal para ese tipo es cualquier otra cosa, no un string.
  return 1234
}

function correctValue(config: ArgumentConfig): string | boolean | Date {
  if (config.type === ArgumentType.Select) {
    return config.values[0]
  }

  if (config.type === ArgumentType.Boolean) {
    return true
  }

  if (config.type === ArgumentType.Date) {
    return new Date("2024-01-01")
  }

  return "x"
}

const validator = new ModuleArgumentsValidator()

describe("ModuleArgumentsValidator", () => {
  for (const section of MODULES) {
    for (const module of section.options as Module[]) {
      for (const argument of module.args) {
        if (argument.config.type === ArgumentType.Number) {
          continue
        }

        const where = `${section.id}.${module.id}.${argument.name}`

        it(`rejects ${where} with the wrong type`, () => {
          const result = validator.execute({
            module: module,
            values: { [argument.name]: wrongValue(argument.config.type) },
          })

          expect(result.errors).not.toBeNull()
          expect(result.errors?.[0]).toBeInstanceOf(InvalidModuleArgumentError)
        })

        it(`accepts ${where} with the correct type`, () => {
          const result = validator.execute({
            module: module,
            values: { [argument.name]: correctValue(argument.config) },
          })

          expect(result.errors).toBeNull()
        })

        if (argument.config.type === ArgumentType.Date) {
          it(`accepts ${where} as a string (that's how it arrives over HTTP: JSON has no Date)`, () => {
            const result = validator.execute({
              module: module,
              values: { [argument.name]: "2024-01-01" },
            })

            expect(result.errors).toBeNull()
          })

          it(`rejects ${where} with a string that is not a date`, () => {
            const result = validator.execute({
              module: module,
              values: { [argument.name]: "not-a-date" },
            })

            expect(result.errors).not.toBeNull()
            expect(result.errors?.[0]).toBeInstanceOf(InvalidModuleArgumentError)
          })
        }
      }
    }
  }

  it("does not validate an absent argument", () => {
    const section = MODULES[0]
    const module = section.options.find((option) => option.args.length > 0)

    if (!module) {
      throw new Error("no hay ningún módulo con argumentos en la primera sección")
    }

    const result = validator.execute({ module: module, values: {} })

    expect(result.errors).toBeNull()
  })

  /**
   * El bug: un borde HTTP real puede omitir la bolsa entera de argumentos, no solo un argumento
   * suelto (`USER_PRODUCT_DATASET` en `@chacajs/docs-content`, por ejemplo, no declara `params` en
   * sus campos de módulo). Sin este caso, `values[argument.name]` revienta contra `undefined`.
   * Encontrado el 2026-11-08 al correr la sección 12 de principio a fin contra el backend real.
   */
  it("does not crash if the entire argument bag is missing", () => {
    const section = MODULES[0]
    const module = section.options.find((option) => option.args.length > 0)

    if (!module) {
      throw new Error("no hay ningún módulo con argumentos en la primera sección")
    }

    const result = validator.execute({ module: module })

    expect(result.errors).toBeNull()
  })
})
