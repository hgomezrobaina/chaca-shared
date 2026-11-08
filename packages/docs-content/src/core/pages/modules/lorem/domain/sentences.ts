import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"
import { WORDS_MAX } from "../shared/domain/words-max"
import { WORDS_MIN } from "../shared/domain/words-min"

export const SENTENCES_CODE = `
modules.lorem.sentences()
`

export const SENTENCES_PARAMS: Param[] = [
  {
    name: "sentencesCount",
    description: [new Text({ es: "Cantidad de oraciones a generar", en: "Sentences count" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "3",
  },
  {
    name: "separator",
    description: [new Text({ es: "Separador entre oraciones", en: "Sentences separator" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
    default: "/n",
  },
  WORDS_MAX,
  WORDS_MIN,
]
