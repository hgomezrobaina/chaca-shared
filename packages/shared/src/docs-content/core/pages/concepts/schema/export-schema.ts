import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
schema.export(count: number, config: FileConfig) => Promise<string[]>
`

export const EXPORT_SCHEMA_BLOCK = new CodeExample({
  title: { en: "Export schema method definition", es: "Definición del método export" },
  code: code,
  language: CodeLanguage.Typescript,
})
