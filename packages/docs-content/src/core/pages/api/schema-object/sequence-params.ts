import { COMMON_TYPES, Param, ParamsTable, Text } from "@chacajs/content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS, IS_KEY_PARAM } = API_PARAMS

const params: Param[] = [
  TYPE("sequence"),
  IS_KEY_PARAM,
  {
    name: "startsWith",
    description: [
      new Text({
        es: "Valor con el que inicia la secuencia numérica",
        en: "The numerical sequence begins with this value",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "1",
  },
  {
    name: "step",
    description: [
      new Text({
        es: "Valor que se le suma a la secuencia al generar un documento",
        en: "Value added to the sequence when generating a document",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
    default: "1",
  },
  ...COMMON_PARAMS,
]

export const SEQUENCE_PARAMS_BLOCK = new ParamsTable(params)
