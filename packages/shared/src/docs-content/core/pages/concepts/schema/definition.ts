import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.schema<T>(input: SchemaInput) => Schema<T>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Schema definition", es: "Definición de un schema" },
  code: code,
  language: CodeLanguage.Typescript,
})
