import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "values",
    description: [
      new Text({ es: "Arreglo de valores a asignar", en: "Array of values to be assigned" }),
    ],
    params: [],
    required: true,
    types: ["any[]"],
  },
  {
    name: "config",
    description: [
      new Text({
        es: "Configuración de la asignación de valores",
        en: "Value assignment configuration",
      }),
    ],
    params: [
      {
        name: "loop",
        description: [
          new Text({
            es: "La asignación de valores se reiniciará al acabarse los valores del arreglo",
            en: "The values assignment will be restarted when the array runs out of values",
          }),
        ],
        params: [],
        default: "false",
        required: false,
        types: [CommonType.Boolean],
      },
    ],
    required: false,
    types: ["SequentialFieldConfig"],
  },
]

export const SEQ_PARAMS_BLOCK = new ParamsTable(params)
