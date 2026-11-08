import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const BETWEEN_CODE = `
modules.date.between({ from: '2020-01-01T00:00:00.000Z', to: '2030-01-01T00:00:00.000Z' }) // '2026-05-16T02:22:53.002Z'
`

export const BETWEEN_PARAMS: Param[] = [
  {
    name: "from",
    description: [
      new Text({ es: "Límite inferior de la fecha a generar", en: "Lower limit of the date" }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.DATE],
  },
  {
    name: "to",
    description: [
      new Text({ es: "Límite superior de la fecha a generar", en: "Upper limit of the date" }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.DATE],
  },
]
