import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const dataset = chaca.dataset([
    {
        name: "Likes",
        schema: likesSchema,
        documents: 30
    },
    {
        name: "Product",
        schema: productSchema,
        documents: 50
    },
    {
        name: "User",
        schema: userSchema,
        documents: 10
    }
])
`

export const NEW_ECOMMERCE_DATASET_BLOCK = new CodeExample({
  title: { en: "Ecommerce dataset definition", es: "Definición del dataset Ecommerce" },
  code: code,
  language: CodeLanguage.Typescript,
})
