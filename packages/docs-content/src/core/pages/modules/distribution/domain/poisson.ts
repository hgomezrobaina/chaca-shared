import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const POISSON_CODE = `
modules.distribution.poisson() // 1
modules.distribution.poisson({ lambda: 4 }) // 5
`

export const POISSON_PARAMS: Param[] = [
  {
    name: "lambda",
    description: [
      new Text({
        es: "Número promedio de eventos (λ). Debe ser mayor que 0",
        en: "Average number of events (λ). Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
