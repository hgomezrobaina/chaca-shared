import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const shopSchema = chaca.schema({
    userId: chaca.ref("User.id")
    productId: chaca.ref("Product.id", ({ refFields }) => {
        return refFields.stock > 0
    })
})
`

export const WHERE_EXAMPLE_BLOCK = new CodeExample({
  title: {
    en: "Ecommerce dataset reference example",
    es: "Ejemplo de referencia en el dataset Ecommerce",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
