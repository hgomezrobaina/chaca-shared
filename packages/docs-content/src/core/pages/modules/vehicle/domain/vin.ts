import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const VIN_CODE = `
modules.vehicle.vin() // '1HGBH41JXMN109186'
modules.vehicle.vin({ year: 2018 }) // 'WBA5A5C50JD123456'
`

export const VIN_PARAMS: Param[] = [
  {
    name: "year",
    description: [
      new Text({
        es: "Año de modelo que codifica el VIN en su posición 10",
        en: "Model year encoded at position 10 of the VIN",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
]
