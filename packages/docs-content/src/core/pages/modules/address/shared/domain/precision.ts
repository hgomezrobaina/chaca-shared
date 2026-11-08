import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const PRECISION: Param = {
  name: "precision",
  description: [
    new Text({
      es: "Precisión decimal del valor a generar",
      en: "Decimal precision of the value to be generated",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
  default: "4",
}
