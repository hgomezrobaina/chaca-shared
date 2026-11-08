import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const UNIFORM_CODE = `
modules.distribution.uniform() // 0.6137
modules.distribution.uniform({ min: 10, max: 20 }) // 14.283
`

export const UNIFORM_PARAMS: Param[] = [
  {
    name: "min",
    description: [
      new Text({
        es: "Límite inferior, inclusivo. Debe ser menor que max",
        en: "Lower bound, inclusive. Must be less than max",
      }),
    ],
    params: [],
    required: false,
    default: "0",
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "max",
    description: [
      new Text({
        es: "Límite superior, exclusivo. Debe ser mayor que min",
        en: "Upper bound, exclusive. Must be greater than min",
      }),
    ],
    params: [],
    required: false,
    default: "1",
    types: [COMMON_TYPES.NUMBER],
  },
]
