import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const PARAGRAPH_CODE = `
modules.lorem.paragraph()
`

export const PARAGRAPH_PARAMS: Param[] = [
  {
    name: "count",
    description: [
      new Text({
        es: "Cantidad de oraciones que tendrá el párrafo",
        en: "Count of sentences the paragraph will have",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
]
