import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const REF_DATE: Param = {
  name: "refDate",
  description: [
    new Text({
      es: "Fecha que se usa como punto de referencia para el rango definido",
      en: "Date used as a reference point for the defined range",
    }),
  ],
  params: [],
  required: false,
  types: [COMMON_TYPES.DATE],
  default: "new Date()",
}
