import { Param, ParamsTable, Text } from "../../../../../content-model"
import { FILE_CONFIG_PARAM } from "../../../../constants/export-params"

const params: Param[] = [
  {
    name: "data",
    description: [new Text({ es: "Datos a exportar", en: "Data to export" })],
    params: [],
    required: true,
    types: ["any"],
  },
  FILE_CONFIG_PARAM,
]

export const EXPORT_PARAMS_BLOCK = new ParamsTable(params)
