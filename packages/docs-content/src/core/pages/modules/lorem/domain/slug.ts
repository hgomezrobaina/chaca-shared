import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const SLUG_PARAMS: Param[] = [
  {
    name: "wordCount",
    description: [
      new Text({ es: "Cantidad de palabras en la cadena de texto", en: "Sentence word count" }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "3",
  },
]

export const SLUG_CODE = `
modules.lorem.slug() // 'lorem-ipsum-ad'
`
