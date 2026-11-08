import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const YEARS: Param = {
  name: "years",
  description: [
    new Text({
      es: "Rango de años en los que se encuentra la fecha a generar",
      en: "Range of years in which the date falls",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
