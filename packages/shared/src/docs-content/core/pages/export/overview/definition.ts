import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.export(data: any, config: FileConfig) => Promise<string[]>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Export definition", es: "Definición del método export" },
  code: code,
  language: CodeLanguage.Typescript,
})
