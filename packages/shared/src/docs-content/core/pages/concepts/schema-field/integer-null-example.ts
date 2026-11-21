import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    username: {
        type: () => modules.internet.username(),
        possibleNull: 2,
    }
})

await schema.array(3)

// result
[
    { username: null },
    { username: "Andres_21" },
    { username: null }
 ]
`

export const INTEGER_NULL_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Integer possible null", es: "Valor entero para valores nulos" },
  code: code,
  language: CodeLanguage.Typescript,
})
