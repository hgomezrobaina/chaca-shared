import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.transform(data: any, config: DumpConfig) => Promise<DumpFile[]>
`

export const TRANSFORM_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Transform definition", es: "Definición del método transform" },
  code: code,
  language: CodeLanguage.Typescript,
})
