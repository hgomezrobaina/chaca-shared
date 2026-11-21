import { Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "options",
    description: [
      new Text({
        es: "Configuración de los valores a escoger",
        en: "Values to choose configuration",
      }),
    ],
    params: [
      {
        name: "chance",
        description: [
          new Text({
            es: "Probabilidad de que el valor sea seleccionado",
            en: "Probability of the value being selected",
          }),
        ],
        params: [],
        required: true,
        types: ["Chance = number | ChanceFunction"],
      },
      {
        name: "value",
        types: ["any"],
        description: [
          new Text({ es: "Valor que puede ser seleccionado", en: "Value that can be selected" }),
        ],
        params: [],
        required: true,
      },
    ],
    required: true,
    types: ["ProbabilityOption[]"],
  },
]

export const PROB_PARAMS_BLOCK = new ParamsTable(params)
