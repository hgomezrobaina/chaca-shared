import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
dataset.generate() => Promise<any>
`

export const GENERATE_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Generate dataset definition", es: "Definición del método generate" },
  code: code,
  language: CodeLanguage.Typescript,
})
