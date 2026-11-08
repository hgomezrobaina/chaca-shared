import { Param, Text } from "@chacajs/content-model"

export const SEX_ARGUMENT: Param = {
  name: "sex",
  description: [new Text({ es: "Sexo de la persona", en: "Person sex" })],
  params: [],
  required: false,
  types: ["'female'", "'male'"],
}
