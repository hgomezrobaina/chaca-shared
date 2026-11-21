import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "min",
    description: [
      new Text({
        es: "Cantidad mínima de valores a escoger",
        en: "Minimum count of values to choose from",
      }),
    ],
    params: [],
    required: false,
    default: "0",
    types: [CommonType.Number],
  },
  {
    name: "max",
    description: [
      new Text({
        es: "Cantidad máxima de valores a escoger",
        en: "Maximum count of values to choose from",
      }),
    ],
    params: [],
    required: false,
    default: "values.length",
    types: [CommonType.Number],
  },
]

export const LIMIT_PARAMS_BLOCK = new ParamsTable(params)
