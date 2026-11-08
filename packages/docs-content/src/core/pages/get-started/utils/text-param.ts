import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const TEXT_PARAM: Param = {
  name: "text",
  description: [new Text({ es: "Cadena de texto a transformar", en: "String to transform" })],
  params: [],
  required: true,
  types: [COMMON_TYPES.STRING],
}
