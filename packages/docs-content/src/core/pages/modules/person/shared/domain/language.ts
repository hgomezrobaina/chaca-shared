import { Param, Text } from "@chacajs/content-model"

export const LANGUAGE_ARGUMENT: Param = {
  name: "language",
  description: [
    new Text({ es: "Lenguage del cual se seleccionará el valor", en: "Value language" }),
  ],
  required: false,
  params: [],
  types: ["'en'", "'es'"],
}
