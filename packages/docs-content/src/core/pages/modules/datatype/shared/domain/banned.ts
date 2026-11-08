import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const BANNED: Param = {
  name: "banned",
  description: [
    new Text({
      es: "Caracteres o números que no pueden ser escogidos para generar el valor",
      en: "Characters or numbers that cannot be chosen to generate the value",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.STRING, COMMON_TYPES.ARRAY_STRING],
}
