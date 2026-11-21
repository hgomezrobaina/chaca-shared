import { Param, ParamsTable, Text } from "../../../../../content-model"
import { DUMP_CONFIG_PARAM } from "../../../../constants/export-params"

const params: Param[] = [
  {
    name: "data",
    description: [new Text({ es: "Datos a transpilar", en: "Data to transform" })],
    params: [],
    required: true,
    types: ["any"],
  },
  DUMP_CONFIG_PARAM,
]

export const TRANSFORM_PARAMS_BLOCK = new ParamsTable(params)
