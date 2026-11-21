import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const userSchema = chaca.schema({
    id: chaca.sequence(),
    username: () => modules.internet.username()
})

const productSchema = chaca.schema({
    field: async ({ store }) => {
        // get schema documents
        await store.get("User") // [{ ...user }, { ...user }, { ...user }, ...]

        // get user id's
        await store.get("User.id") // [1, 2, 3, 4, 5, ...]

        // get user id's where id is less than 5
        await store.get("User.id", { 
            where: () => {
                return field.id < 5
            }
        }) // [1, 2, 3, 4]
    }
})
`

export const GET_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Get schema values example", es: "Obtener valores de un schema" },
  code: code,
  language: CodeLanguage.Typescript,
})
