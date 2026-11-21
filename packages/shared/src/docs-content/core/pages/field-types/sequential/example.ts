import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const sizeSchema = chaca.schema({
    id: chaca.sequence(),
    name: chaca.sequential(["S", "L", "XL", "2XL", "3XL"])
})

await sizeSchema.array(5)

// result
[
    { id: 1, name: "S" },
    { id: 2, name: "L" },
    { id: 3, name: "XL" },
    { id: 4, name: "2XL" },
    { id: 5, name: "3XL" },
]
`

export const EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Sequential field example", es: "Ejemplo de un campo sequential" },
  code: code,
  language: CodeLanguage.Typescript,
})
