import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const WORDS_MIN: Param = {
  name: "wordsMin",
  description: [
    new Text({
      es: "Cantidad mínima de palabras en cada oración",
      en: "Minimun count of words in each sentence",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.NUMBER],
}
