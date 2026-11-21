import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
const schema = chaca.schema({
    id: chaca.sequence(),
    username: () => modules.internet.username(),
    socialMedia: chaca.schema({
        facebook: () => modules.internet.url(),
        x: () => modules.internet.url(),
        linkedin: () => modules.internet.url()
    })
})
`

export const NESTED_SCHEMA_EXAMPLE_BLOCK = new CodeExample({
  title: { en: "Nested schema definition", es: "Definición de un schema anidado" },
  code: code,
  language: CodeLanguage.Typescript,
})
