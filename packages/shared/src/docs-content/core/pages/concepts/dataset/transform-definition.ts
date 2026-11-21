import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
dataset.transform(config: DumpConfig) => Promise<DumpFile[]>
`

export const TRANSFORM_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Dataset transform method definition", es: "Definición del método transform" },
  code: code,
  language: CodeLanguage.Typescript,
})
