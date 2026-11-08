import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const PREFIX: Param = {
  name: "prefix",
  description: [
    new Text({
      es: "Cadena de texto que aparece al principio del valor generado",
      en: "String that appears at the value beginning",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.STRING],
}
