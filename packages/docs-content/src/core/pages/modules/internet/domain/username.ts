import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const USERNAME_CODE = `
modules.internet.username() // 'juan527134'
modules.internet.username({ firstName: 'pedro', lastName: 'Scott' }) // 'pedro_scott'
`

export const USERNAME_PARAMS: Param[] = [
  {
    name: "firstName",
    description: [new Text({ es: "Nombre del usuario", en: "User first name" })],
    required: false,
    params: [],
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "lastName",
    description: [new Text({ es: "Apellido del usuario", en: "User last name" })],
    required: false,
    params: [],
    types: [COMMON_TYPES.STRING],
  },
]
