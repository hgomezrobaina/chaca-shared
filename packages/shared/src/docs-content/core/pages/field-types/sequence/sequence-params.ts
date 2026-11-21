import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "config",
    description: [
      new Text({
        es: "Configuración para la secuencia de valores",
        en: "Configuration for the sequence of values",
      }),
    ],
    params: [
      {
        name: "startsWith",
        description: [
          new Text({ es: "Valor con el que inicia la secuencia", en: "Sequence start value" }),
        ],
        params: [],
        required: false,
        types: [CommonType.Number],
        default: "1",
      },
      {
        name: "step",
        description: [
          new Text({
            es: "Valor a incrementar en cada iteración",
            en: "Value to increment at each iteration",
          }),
        ],
        params: [],
        required: false,
        types: [CommonType.Number],
        default: "1",
      },
    ],
    required: false,
    types: ["SequenceFieldProps"],
  },
]

export const SEQUENCE_PARAMS_BLOCK = new ParamsTable(params)
