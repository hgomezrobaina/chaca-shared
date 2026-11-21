import { describe, expect, it } from "vitest"
import {
  ArgumentConfig,
  ArgumentType,
  MODULES,
  ModuleArguments,
  ModuleArgumentValues,
} from "../index"

/** Un valor válido para cualquier argumento, respetando su rango cuando lo declara. */
function sampleValue(config: ArgumentConfig): string | number | boolean | Date {
  if (config.type === ArgumentType.Select) {
    return config.values[0]
  }

  if (config.type === ArgumentType.Text) {
    return "x"
  }

  if (config.type === ArgumentType.Boolean) {
    return true
  }

  if (config.type === ArgumentType.Date) {
    return new Date("2024-01-01")
  }

  const min = config.min ?? 0
  const max = config.max ?? min + 10
  const value = config.exclusiveMin === true ? min + 1 : (min + max) / 2

  return config.integer === true ? Math.round(value) : value
}

describe("generate() of the 166 modules", () => {
  for (const section of MODULES) {
    for (const module of section.options) {
      it(`${section.id}.${module.id} generates a value without throwing`, () => {
        const values: ModuleArgumentValues = {}

        for (const argument of module.args) {
          values[argument.name] = sampleValue(argument.config)
        }

        const result = module.generate(new ModuleArguments({ values: values }))
        const isKnownType =
          typeof result === "string" ||
          typeof result === "number" ||
          typeof result === "bigint" ||
          typeof result === "boolean" ||
          result instanceof Date ||
          Array.isArray(result)

        expect(isKnownType, `${section.id}.${module.id} devolvió ${typeof result}`).toBe(true)
      })
    }
  }
})
