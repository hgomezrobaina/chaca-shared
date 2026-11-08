import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const NANOID_CODE = `
modules.id.nanoid() // 'ptL0KpX_yRMI98JFr6B3n'
modules.id.nanoid({ length: 10 }) // 'VsvwSdm_Am'
`

export const NANOID_PARAMS: Param[] = [
  {
    name: "length",
    description: [new Text({ es: "Longitud de la cadena de texto", en: "Id length" })],
    params: [],
    required: false,
    default: "20",
    types: [COMMON_TYPES.NUMBER],
  },
]
