import { Param, Text } from "@chacajs/content-model"

export const COUNTRY_CODE = `
modules.address.country() // 'Spain'
`

export const COUNTRY_PARAMS: Param[] = [
  {
    name: "continent",
    description: [new Text({ es: "Continente del país", en: "Country continent" })],
    params: [],
    required: false,
    types: [
      "'Asia'",
      "'Africa'",
      "'Oceania'",
      "'Europe'",
      "'South America'",
      "'North America'",
      "'Antarctica'",
    ],
  },
]
