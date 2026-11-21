import { Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "field",
    description: [
      new Text({
        es: "Definición del tipo de campo",
        en: "Field type that will return the value",
      }),
    ],
    params: [],
    required: true,
    types: ["KeyFieldProps = SequenceField | CustomField | RefField"],
  },
]

export const PARAMS_BLOCK = new ParamsTable(params)
