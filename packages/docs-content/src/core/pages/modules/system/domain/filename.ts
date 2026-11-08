import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const FILENAME_CODE = `
modules.system.filename() // 'academy.png'
modules.system.filename({ ext: 'gif' }) // 'academy_button_school.gif'
`

export const FILENAME_PARAMS: Param[] = [
  {
    name: "ext",
    description: [new Text({ es: "Extensión del archivo", en: "File extension" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
]
