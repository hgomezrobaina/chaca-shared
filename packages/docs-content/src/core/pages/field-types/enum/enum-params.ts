import { Param, ParamsTable, Text } from "@chacajs/content-model"

const params: Param[] = [
  {
    name: "values",
    types: ["any[]"],
    description: [
      new Text({ es: "Valores que pueden ser seleccionados", en: "Values that can be selected" }),
    ],
    params: [],
    required: true,
  },
]

export const ENUM_PARAMS_BLOCK = new ParamsTable(params)
