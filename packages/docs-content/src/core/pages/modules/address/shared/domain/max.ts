import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const MAX = (def: number): Param => {
  return {
    name: "min",
    description: [
      new Text({
        es: "Límite superior del valor a generar",
        en: "Upper limit of the value to be generated",
      }),
    ],
    params: [],
    types: [COMMON_TYPES.NUMBER],
    required: false,
    default: `${def}`,
  }
}
