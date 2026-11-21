import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    username: {
        type: () => modules.internet.username(),
        possibleNull: 0.7
    }
})

await schema.array(5)

// result
[
    { username: null },
    { username: "Andres_22" },
    { username: null },
    { username: null },
    { username: null }
]
`

export const FLOAT_NULL_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Probability null definition", es: "Definición de un valor de probabilidad" },
  code: code,
  language: CodeLanguage.Typescript,
})
