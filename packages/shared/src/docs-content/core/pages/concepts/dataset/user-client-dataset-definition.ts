import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const dataset = chaca.dataset([
    {
        name: "User",
        schema: userSchema,
        documents: 10
    },
    {
        name: "Client",
        schema: clientSchema,
        documents: async ({ store }) => {
            const users = await store.get('User')

            return users.filter(u => u.role === 'client').length
        }
    }
])
`

export const USER_CLIENT_DATASET_DEFINITION_BLOCK = new CodeExample({
  title: { en: "User-Client dataset definition", es: "Definición del dataset User-Client" },
  code: code,
  language: CodeLanguage.Typescript,
})
