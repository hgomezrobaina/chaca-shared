import { Param, ParamsTable, Text } from "../../../../../content-model"
import { API_PARAMS } from "../../../../constants/api-params"

const { TYPE, COMMON_PARAMS } = API_PARAMS

const params: Param[] = [
  TYPE("schema"),
  {
    name: "fields",
    description: [
      new Text({
        es: "Objeto con la definición de los campos para el schema",
        en: "Object with the definition schema fields definition",
      }),
    ],
    types: ["Record<string, FieldConfig>"],
    params: [],
    required: true,
  },
  ...COMMON_PARAMS,
]

export const SCHEMA_PARAMS_BLOCK = new ParamsTable(params)
