import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const LOG_NORMAL_CODE = `
modules.distribution.logNormal() // 1.284
modules.distribution.logNormal({ mean: 8, standardDeviation: 0.5 }) // 3156.42
`

export const LOG_NORMAL_PARAMS: Param[] = [
  {
    name: "mean",
    description: [
      new Text({
        es: "Media de la distribución normal subyacente al logaritmo del resultado",
        en: "Mean of the normal distribution underlying the logarithm of the result",
      }),
    ],
    params: [],
    required: false,
    default: "0",
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "standardDeviation",
    description: [
      new Text({
        es: "Desviación estándar de esa distribución normal subyacente. Debe ser mayor que 0",
        en: "Standard deviation of that underlying normal distribution. Must be greater than 0",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
