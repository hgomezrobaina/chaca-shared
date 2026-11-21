import { Param, ParamsTable, Text } from "../../../../../content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS } = API_PARAMS

const params: Param[] = [
  TYPE("enum"),
  {
    name: "values",
    types: ["any[]"],
    description: [
      new Text({
        es: "Arreglo de valores que pueden ser escogidos",
        en: "Array of values that can be chosen",
      }),
    ],
    params: [],
    required: true,
  },
  ...COMMON_PARAMS,
]

export const ENUM_PARAMS_BLOCK = new ParamsTable(params)
