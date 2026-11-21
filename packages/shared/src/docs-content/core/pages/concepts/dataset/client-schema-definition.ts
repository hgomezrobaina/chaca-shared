import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const clientSchema = chaca.schema({
    userId: chaca.key(chaca.ref('User.id', {
        where: ({ refFields }) => {
            return refFields.role === 'client'
        } 
    })),
    country: () => modules.address.country(),
    birthdate: () => modules.date.birthdate()
})    
`

export const CLIENT_SCHEMA_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Client schema definition", es: "Definición del schema Client" },
  code: code,
  language: CodeLanguage.Typescript,
})
