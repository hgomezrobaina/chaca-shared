import { Param, Text } from "@chacajs/content-model"

export const TIME_AGO_CODE = `
modules.date.timeAgo({ unit: 'days' }) // '20 days ago'
`

export const TIME_AGO_PARAMS: Param[] = [
  {
    name: "unit",
    description: [new Text({ es: "Unidad de tiempo", en: "Time unit" })],
    params: [],
    required: false,
    types: ["'years'", "'seconds'", "'minutes'", "'days'", "'hours'", "'months'"],
  },
]
