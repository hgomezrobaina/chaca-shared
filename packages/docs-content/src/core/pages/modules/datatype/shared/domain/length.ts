import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const LENGTH: Param = {
  name: "length",
  description: [new Text({ es: "Longitud de la cadena de texto a generar", en: "String length" })],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
