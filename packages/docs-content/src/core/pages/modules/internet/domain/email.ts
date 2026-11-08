import { COMMON_TYPES, Param, Text } from "@chacajs/content-model"

export const EMAIL_CODE = `
modules.internet.email() // 'juan527120@gmail.com'
modules.internet.email({ firstName: 'pedro', lastName: 'Scott', provider: 'yahoo.com' }) // "pedro_scott@yahoo.com"
`

export const EMAIL_PARAMS: Param[] = [
  {
    name: "firstName",
    description: [
      new Text({
        es: "Primer nombre del usuario dueño del correo",
        en: "First name of the email owner",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "lastName",
    description: [
      new Text({
        es: "Apellidos del usuario dueño del correo",
        en: "Last name of the email owner",
      }),
    ],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
  {
    name: "provider",
    description: [new Text({ es: "Proveedor del email", en: "Email provider" })],
    params: [],
    required: false,
    types: [COMMON_TYPES.STRING],
  },
]
