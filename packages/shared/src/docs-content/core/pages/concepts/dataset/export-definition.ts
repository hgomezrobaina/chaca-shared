import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
dataset.export(config: FileConfig) => Promise<string[]>
`

export const EXPORT_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Export dataset method", es: "Definición del método export" },
  code: code,
  language: CodeLanguage.Typescript,
})
