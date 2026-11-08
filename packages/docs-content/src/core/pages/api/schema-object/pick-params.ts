import { COMMON_TYPES, Param, ParamsTable, Text } from "@chacajs/content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS } = API_PARAMS

const params: Param[] = [
  TYPE("pick"),
  {
    name: "values",
    description: [
      new Text({
        es: "Arreglo de valores que pueden ser escogidos",
        en: "Array of values that can be chosen",
      }),
    ],
    params: [],
    types: ["any[]"],
    required: true,
  },
  {
    name: "count",
    description: [
      new Text({
        es: "Cantidad de valores que serán escogidos",
        en: "Count of values to be chosen",
      }),
    ],
    params: [
      {
        name: "min",
        description: [
          new Text({
            es: "Cantidad mínima de valores que pueden ser escogidos",
            en: "Minimum number of values that can be chosen",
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
            es: "Cantidad máxima de valores que pueden ser escogidos",
            en: "Maximum number of values that can be chosen",
          }),
        ],
        params: [],
        required: false,
        types: [COMMON_TYPES.NUMBER],
        default: "values.length",
      },
    ],
    required: true,
    types: [COMMON_TYPES.NUMBER, "{ min: number, max: number }"],
  },
  ...COMMON_PARAMS,
]

export const PICK_PARAMS_BLOCK = new ParamsTable(params)
