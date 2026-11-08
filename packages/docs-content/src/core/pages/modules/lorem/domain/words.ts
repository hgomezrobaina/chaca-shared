import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const WORDS_CODE = `
modules.lorem.words() // 'lorem ipsum in'
`

export const WORDS_PARAMS: Param[] = [
  {
    name: "count",
    description: [new Text({ es: "Cantidad de palabras a generar", en: "Word count" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "5",
  },
]
