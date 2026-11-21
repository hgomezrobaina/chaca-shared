import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "min",
    description: [
      new Text({
        es: "Longitud mínima que puede tener el arreglo",
        en: "Minimum length that the array can have",
      }),
    ],
    required: false,
    params: [],
    types: [CommonType.Number],
    default: "0",
  },
  {
    name: "max",
    description: [
      new Text({
        es: "Longitud máxima que puede tener el arreglo",
        en: "Maximum length that the array can have",
      }),
    ],
    params: [],
    required: false,
    types: [CommonType.Number],
    default: "1000",
  },
]

export const ARRAY_LIMIT_PARAMS_BLOCK = new ParamsTable(params)
