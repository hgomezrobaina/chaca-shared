import { Param, Text } from "@chacajs/content-model"

export const REF_FIELDS_PARAM: Param = {
  name: "refFields",
  description: [
    new Text({
      es: "Objeto con los campos generados del documento a referenciar",
      en: "Object with the generated fields of the document to be referenced",
    }),
  ],
  params: [],
  required: false,
  types: ["any"],
}
