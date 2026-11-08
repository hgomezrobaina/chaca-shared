import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const BINOMIAL_CODE = `
modules.distribution.binomial() // 1
modules.distribution.binomial({ trials: 20, probability: 0.3 }) // 7
`

export const BINOMIAL_PARAMS: Param[] = [
  {
    name: "trials",
    description: [
      new Text({
        es: "Número de intentos. Debe ser un entero no negativo",
        en: "Number of trials. Must be a non-negative integer",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "probability",
    description: [
      new Text({
        es: "Probabilidad de éxito de cada intento. Debe estar entre 0 y 1",
        en: "Success probability of each trial. Must be between 0 and 1",
      }),
    ],
    params: [],
    required: false,
    default: "0.5",
    types: [COMMON_TYPES.NUMBER],
  },
]
