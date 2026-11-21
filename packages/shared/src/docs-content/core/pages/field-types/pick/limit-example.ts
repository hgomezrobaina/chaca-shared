import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    sizes: chaca.pick({ 
        values: ["S", "L", "XL", "2XL", "3XL"], 
        count: { min: 1, max: 3 }
    })
})

await schema.array(3)

// result
[
    { sizes: ["S"] },
    { sizes: ["XL", "3XL", "L"] },
    { sizes: ["2XL"] }
]
`

export const LIMIT_EXAMPLE_BLOCK = new CodeExample({
  title: {
    en: "Product sizes pick limits example",
    es: "Ejemplo de límites para un campo pick",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
