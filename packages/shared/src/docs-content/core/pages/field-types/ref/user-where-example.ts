import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const shopSchema = chaca.schema({
    userId: chaca.ref("User.id")
    productId: chaca.ref("Product.id", ({ refFields, currentFields }) => {
        return refFields.stock > 0 && currentFields.userId !== refFields.userId
    })
})
`

export const USER_WHERE_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Filter schema Product reference", es: "Filtrar referencia al schema Product" },
  code: code,
  language: CodeLanguage.Typescript,
})
