import { CommonType, Param, ParamsTable, Text } from "../../../../../content-model"

const params: Param[] = [
  {
    name: "file",
    description: [new Text({ es: "Nombre del archivo", en: "File name" })],
    params: [],
    required: false,
    types: [CommonType.String],
  },
  {
    name: "code",
    description: [new Text({ es: "Código generado", en: "Generated code" })],
    params: [],
    required: false,
    types: [CommonType.String],
  },
]

export const STRUCTURE_BLOCK = new ParamsTable(params)
