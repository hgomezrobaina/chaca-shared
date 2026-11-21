import { Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "props",
    description: [
      new Text({
        es: "Configuración para la selección de valores",
        en: "Pick values configuration",
      }),
    ],
    params: [
      {
        name: "values",
        description: [
          new Text({
            es: "Valores que pueden ser seleccionados",
            en: "Values that can be selected",
          }),
        ],
        params: [],
        required: true,
        types: ["any[]"],
      },
      {
        name: "count",
        description: [
          new Text({
            es: "Cantidad de valores que pueden ser seleccionados",
            en: "Count of values that can be selected",
          }),
        ],
        params: [],
        required: true,
        types: ["PickCount = number | PickCountLimits | PickCountFunction"],
      },
    ],
    required: true,
    types: ["PickFieldProps"],
  },
]

export const PICK_PARAMS_BLOCK = new ParamsTable(params)
