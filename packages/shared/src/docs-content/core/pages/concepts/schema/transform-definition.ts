import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
schema.transform(count: number, config: DumpConfig) => Promise<DumpFile[]>
`

export const TRANSFORM_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Schema transform method definition", es: "Definición del método transform" },
  code: code,
  language: CodeLanguage.Typescript,
})
