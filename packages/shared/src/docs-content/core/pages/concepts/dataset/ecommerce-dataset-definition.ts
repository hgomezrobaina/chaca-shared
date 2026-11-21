import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const dataset = chaca.dataset([
    {
        name: "User",
        schema: userSchema,
        documents: 10
    },
    {
        name: "Product",
        schema: productSchema,
        documents: 50
    }
])
`

export const ECOMMERCE_DATASET_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Ecommerce dataset definition", es: "Definición del dataset Ecommerce" },
  code: code,
  language: CodeLanguage.Typescript,
})
