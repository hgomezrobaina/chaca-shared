import { CommonType, Param, Text } from "../../../../../../content-model"

export const COUNT_PARAM: Param = {
  name: "count",
  description: [
    new Text({ es: "Cantidad de documentos a generar", en: "Count of documents to generate" }),
  ],
  params: [],
  required: true,
  types: [CommonType.Number],
}
