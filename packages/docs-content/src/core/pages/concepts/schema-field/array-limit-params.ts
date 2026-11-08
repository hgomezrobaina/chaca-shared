import { COMMON_TYPES, Param, ParamsTable, Text } from "@chacajs/content-model"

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
    types: [COMMON_TYPES.NUMBER],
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
    types: [COMMON_TYPES.NUMBER],
    default: "1000",
  },
]

export const ARRAY_LIMIT_PARAMS_BLOCK = new ParamsTable(params)
