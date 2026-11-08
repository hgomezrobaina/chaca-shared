import { COMMON_TYPES, Param, ParamsTable, Text } from "@chacajs/content-model"

const params: Param[] = [
  {
    name: "file",
    description: [new Text({ es: "Nombre del archivo", en: "File name" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "code",
    description: [new Text({ es: "Código generado", en: "Generated code" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
]

export const STRUCTURE_BLOCK = new ParamsTable(params)
