import { InlineCode, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "type",
    description: [new Text({ es: "Definición del tipo de campo", en: "Field type definition" })],
    params: [],
    required: true,
    types: ["FieldTypes"],
  },
  {
    name: "isArray",
    description: [
      new Text({
        es: "Indica si el valor generado es un arreglo de valores con tipo de campo definido",
        en: "Indicates if the generated value is an array of values with a defined field type",
      }),
    ],
    params: [],
    required: false,
    types: ["IsArrayConfig"],
  },
  {
    name: "possibleNull",
    description: [
      new Text({
        es: "Indica la probabilidad de que el valor generado sea ",
        en: "Indicates the probability that the generated value is ",
      }),
      new InlineCode("null"),
    ],
    params: [],
    required: false,
    types: ["PossibleNullConfig"],
  },
]

export const OBJECT_PARAMS_BLOCK = new ParamsTable(params)
