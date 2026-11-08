import { Param, Text } from "@chacajs/content-model"

export const EMOJI_CODE = `
modules.internet.emoji() // '🔎'
`

export const EMOJI_PARAMS: Param[] = [
  {
    name: "emoji",
    required: false,
    description: [new Text({ es: "Categoría del emoji", en: "Emoji category" })],
    params: [],
    types: [
      "'smiley'",
      "'body'",
      "'person'",
      "'nature'",
      "'food'",
      "'travel'",
      "'activity'",
      "'object'",
      "'symbol'",
    ],
  },
]
