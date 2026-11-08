import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const EXPONENTIAL_CODE = `
modules.distribution.exponential() // 0.891
modules.distribution.exponential({ rate: 0.5 }) // 4.207
`

export const EXPONENTIAL_PARAMS: Param[] = [
  {
    name: "rate",
    description: [
      new Text({
        es: "Parámetro de tasa (λ). Debe ser mayor que 0",
        en: "Rate parameter (λ). Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
