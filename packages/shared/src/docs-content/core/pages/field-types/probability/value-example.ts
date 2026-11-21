import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    field: chaca.probability([
        { value: 1, chance: 0.7 },
        { value: 2, chance: 0.1 },
        { value: 3, chance: 0.3 }
    ])
})

await schema.array(3)

// result
[
    { field: 1 },
    { field: 1 },
    { field: 3 }
]
`

export const VALUE_EXAMPLE_BLOCK = new CodeExample({
  title: {
    en: "Probability value as float example",
    es: "Valor de probabilidad como valor flotante",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
