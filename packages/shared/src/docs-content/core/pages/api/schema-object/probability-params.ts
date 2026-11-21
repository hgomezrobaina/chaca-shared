import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS } = API_PARAMS

const params: Param[] = [
  TYPE("probability"),
  {
    name: "values",
    description: [
      new Text({
        es: "Arreglo de valores que pueden ser escogidos",
        en: "Array of values that can be chosen",
      }),
    ],
    params: [
      {
        name: "value",
        description: [
          new Text({ es: "Valor que puede ser escogido", en: "Value that can be chosen" }),
        ],
        params: [],
        required: true,
        types: ["any"],
      },
      {
        name: "chance",
        description: [
          new Text({
            es: "Valor entre 0 y 1 que indica la probabilidad de que el valor sea escogido",
            en: "Value between 0 and 1 that indicates the probability that the value will be chosen",
          }),
        ],
        params: [],
        required: true,
        types: [CommonType.Number],
      },
    ],
    required: true,
    types: ["{ value: any, chance: number }[]"],
  },
  ...COMMON_PARAMS,
]

export const PROBABILITY_PARAMS_BLOCK = new ParamsTable(params)
