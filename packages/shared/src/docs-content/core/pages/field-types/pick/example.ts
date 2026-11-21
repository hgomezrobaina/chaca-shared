import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    sizes: chaca.pick({ values: ["S", "L", "XL", "2XL", "3XL"], count: 2 })
})

await schema.array(3)

// result
[
    { sizes: ["S", "XL"] },
    { sizes: ["XL", "3XL"] },
    { sizes: ["2XL", "X"] }
]
`

export const EXAMPLE_BLOCK = new CodeExample({
  title: {
    en: "Product sizes pick definition",
    es: "Definición de las tallas de un producto con un campo pick",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
