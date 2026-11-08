import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const MIN = (def: number): Param => {
  return {
    name: "min",
    description: [
      new Text({
        es: "Límite inferior del valor a generar",
        en: "Lower limit of the value to generate",
      }),
    ],
    params: [],
    types: [COMMON_TYPES.NUMBER],
    required: false,
    default: `${def}`,
  }
}
