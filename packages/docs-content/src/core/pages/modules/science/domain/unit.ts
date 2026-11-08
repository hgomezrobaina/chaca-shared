import { Param, Text } from "@chacajs/content-model"

export const UNIT_CODE = `
modules.science.unit() // 'hertz (Hz)'
modules.science.unit({ type: 'symbol' }) // 'N'
`

export const UNIT_PARAMS: Param[] = [
  {
    name: "type",
    description: [new Text({ es: "Formato de la unidad de medida", en: "Unit format" })],
    params: [],
    required: false,
    default: "'name'",
    types: ["'name'", "'symbol'"],
  },
]
