import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const GEOMETRIC_CODE = `
modules.distribution.geometric() // 2
modules.distribution.geometric({ probability: 0.1 }) // 14
`

export const GEOMETRIC_PARAMS: Param[] = [
  {
    name: "probability",
    description: [
      new Text({
        es: "Probabilidad de éxito de cada intento. Debe ser mayor que 0 y como máximo 1",
        en: "Success probability of each trial. Must be greater than 0 and at most 1",
      }),
    ],
    params: [],
    required: false,
    default: "0.5",
    types: [COMMON_TYPES.NUMBER],
  },
]
