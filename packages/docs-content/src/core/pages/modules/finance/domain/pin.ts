import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const PIN_CODE = `
modules.finance.pin() // '5067'
modules.finance.pin({ length: 6 }) // '213789'
`

export const PIN_PARAMS: Param[] = [
  {
    name: "length",
    description: [new Text({ es: "Longitud del código PIN", en: "PIN code length" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "4",
  },
]
