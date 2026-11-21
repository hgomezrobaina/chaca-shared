import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const userSchema = chaca.schema({
    id: chaca.key(chaca.sequence()),
    username: () => modules.internet.username(),
    image: () => modules.image.people(),
    email: () => modules.internet.email(),
    role: chaca.enum(['client', 'admin', 'worker'])
})    
`

export const USER_SCHEMA_DEFINITION_BLOCK = new CodeExample({
  title: { en: "User schema definition", es: "Definición del schema User" },
  code: code,
  language: CodeLanguage.Typescript,
})
