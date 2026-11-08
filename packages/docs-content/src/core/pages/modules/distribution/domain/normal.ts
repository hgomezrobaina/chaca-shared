import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const NORMAL_CODE = `
modules.distribution.normal() // -0.3451
modules.distribution.normal({ mean: 35, standardDeviation: 8 }) // 38.912
`

export const NORMAL_PARAMS: Param[] = [
  {
    name: "mean",
    description: [new Text({ es: "Media de la distribución", en: "Mean of the distribution" })],
    params: [],
    required: false,
    default: "0",
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "standardDeviation",
    description: [
      new Text({
        es: "Desviación estándar de la distribución. Debe ser mayor que 0",
        en: "Standard deviation of the distribution. Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
