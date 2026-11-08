import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"
import { REF_DATE } from "../shared/domain/ref-date"

export const SOON_PARAMS: Param[] = [
  {
    name: "days",
    description: [
      new Text({
        es: "Rango de días en los que se va a encontrar la fecha a generar",
        en: "Range of days in which the date will be found",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
  REF_DATE,
]

export const SOON_CODE = `
modules.date.soon() // '2022-02-05T09:55:39.216Z'
modules.date.soon({ days: 10 }) // '2022-02-11T05:14:39.138Z'
`
