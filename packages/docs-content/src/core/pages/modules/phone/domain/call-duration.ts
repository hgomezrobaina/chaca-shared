import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const CALL_DURATION_CODE = `
modules.phone.callDuration({ min: 10, max: 30 }) // '27:30'
modules.phone.callDuration() // '20:52'
`

export const CALL_DURATION_PARAMS: Param[] = [
  {
    name: "min",
    description: [
      new Text({
        es: "Mínima cantidad de minutos que puede tener la llamada",
        en: "Minimum count of minutes that the call can have",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
  {
    name: "max",
    description: [
      new Text({
        es: "Máxima cantidad de minutos que puede tener la llamada",
        en: "Maximum count of minutes that the call can have",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.NUMBER],
  },
]
