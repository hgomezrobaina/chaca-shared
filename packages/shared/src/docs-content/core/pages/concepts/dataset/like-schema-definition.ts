import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const likesSchema = chaca.schema({
    userId: chaca.key(chaca.ref("User.id")),
    productId: chaca.key(chaca.ref("Product.id")),
    createdAt: () => modules.date.past()
})
`

export const LIKE_SCHEMA_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Like schema definition", es: "Definición del schema Like" },
  code: code,
  language: CodeLanguage.Typescript,
})
