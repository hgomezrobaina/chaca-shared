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

await dataset.generate()

// result
{
    User: [...],
    Product: [...]
}
`

export const ECOMMERCE_GENERATE_BLOCK = new CodeExample({
  title: { en: "Generate dataset example", es: "Generar dataset de ejemplo" },
  code: code,
  language: CodeLanguage.Typescript,
})
