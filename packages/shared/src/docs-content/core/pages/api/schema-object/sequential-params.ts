import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE } = API_PARAMS

const params: Param[] = [
  TYPE("sequential"),
  {
    name: "values",
    description: [
      new Text({
        es: "Arreglo de valores que se asignarán de forma secuencial",
        en: "Array of values to be assigned sequentially",
      }),
    ],
    params: [
      {
        name: "loop",
        required: false,
        description: [
          new Text({
            es: "Indica si la secuencia se reinicia al llegar al último valor",
            en: "Indicates if the sequence restarts when the last value is reached",
          }),
        ],
        params: [],
        types: [CommonType.Boolean],
        default: "false",
      },
    ],
    required: true,
    types: ["any[]"],
  },
]

export const SEQUENTIAL_PARAMS_BLOCK = new ParamsTable(params)
