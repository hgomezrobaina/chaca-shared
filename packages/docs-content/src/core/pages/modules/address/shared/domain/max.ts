import { CommonType, Param, Text } from "@chacajs/content-model"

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
    types: [CommonType.Number],
    required: false,
    default: `${def}`,
  }
}
