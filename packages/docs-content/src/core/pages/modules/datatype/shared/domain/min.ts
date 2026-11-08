import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const MIN: Param = {
  name: "min",
  description: [
    new Text({
      es: "Límite inferior que puede tomar el valor a generar",
      en: "Lower limit that the value can take",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
