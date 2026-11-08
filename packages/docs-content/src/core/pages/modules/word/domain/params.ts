import { Param, Text } from "@chacajs/content-model"

export const COMMON_PARAMS: Param[] = [
  {
    name: "language",
    description: [new Text({ es: "Idioma al que pertenece la palabra", en: "Word language" })],
    params: [],
    required: false,
    types: ["'en'", "'es'"],
    default: "'en'",
  },
]
