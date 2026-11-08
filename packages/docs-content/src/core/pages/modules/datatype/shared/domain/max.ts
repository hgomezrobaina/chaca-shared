import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const MAX: Param = {
  name: "max",
  description: [
    new Text({
      es: "Límite superior que puede tomar el valor a generar",
      en: "Upper limit that the value can take",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
