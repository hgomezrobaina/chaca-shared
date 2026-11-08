import { Param, Text } from "@chacajs/content-model"

export const CASE: Param = {
  name: "case",
  description: [
    new Text({
      es: "Tamaño de los caracteres dentro de la cadena de texto",
      en: "Characters case inside the string",
    }),
  ],
  params: [],
  required: false,
  types: ["'upper'", "'lower'", "'mixed'"],
  default: "'mixed'",
}
