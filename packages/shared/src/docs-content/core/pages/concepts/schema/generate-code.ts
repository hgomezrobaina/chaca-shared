import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
// generate a schema object
await schema.object()

// generate 10 schema documents
await schema.array(10)
  `

export const GENERATE_CODE_BLOCK = new CodeExample({
  title: { en: "Schema data generation", es: "Generar datos de un schema" },
  code: code,
  language: CodeLanguage.Javascript,
})
