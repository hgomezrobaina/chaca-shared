import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const CRON_CODE = `
modules.system.cron() // '45 23 * * 6'
modules.system.cron({ includeYear: true }) // '45 23 * * 6 2067'
modules.system.cron({ includeYear: false }) // '45 23 * * 6'
modules.system.cron({ includeNonStandard: false }) // '45 23 * * 6'
modules.system.cron({ includeNonStandard: true }) // '@yearly'
`

export const CRON_PARAMS: Param[] = [
  {
    name: "includeYear",
    description: [
      new Text({
        es: "Incluir un año en la expresión generada",
        en: "Include a year in the generated expression",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.BOOLEAN],
    default: "false",
  },
  {
    name: "includeNonStandard",
    description: [
      new Text({
        es: "Añade @yearly, @monthly, @dayly y otras etiquetas en la expresión generada",
        en: "Add @yearly, @monthly, @dayly and other tags to the generated expression",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.BOOLEAN],
    default: "false",
  },
]
