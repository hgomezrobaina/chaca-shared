import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const PARETO_CODE = `
modules.distribution.pareto() // 1.924
modules.distribution.pareto({ scale: 1000, shape: 2.5 }) // 1284.17
`

export const PARETO_PARAMS: Param[] = [
  {
    name: "scale",
    description: [
      new Text({
        es: "Valor mínimo posible. Debe ser mayor que 0",
        en: "Minimum possible value. Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "shape",
    description: [
      new Text({
        es: "Parámetro de forma (α). Debe ser mayor que 0",
        en: "Shape parameter (α). Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
