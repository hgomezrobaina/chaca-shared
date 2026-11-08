import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const WORDS_MAX: Param = {
  name: "wordsMax",
  description: [
    new Text({
      es: "Cantidad máxima de palabras en cada oración",
      en: "Maximum count of words in each sentence",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
