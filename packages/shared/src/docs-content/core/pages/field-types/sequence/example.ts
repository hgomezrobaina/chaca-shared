import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// default config
const schema = chaca.schema({
    id: chaca.sequence()
})

await schema.array(5)

// result
[
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
    { id: 5 }
]

// complex config
const schema = chaca.schema({
    id: chaca.sequence({ startsWith: 5, step: 3 })
})

await schema.array(5)

// result
[
    { id: 5 },
    { id: 8 },
    { id: 11 },
    { id: 14 },
    { id: 17 }
]
`

export const EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Sequence field example", es: "Ejemplo de un campo sequence" },
  code: code,
  language: CodeLanguage.Typescript,
})
