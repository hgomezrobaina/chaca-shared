import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.probability<T>(options: ProbabilityOption<T>[]): ProbabilityField<T>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Probability field definition", es: "Definición del campo probability" },
  code: code,
  language: CodeLanguage.Typescript,
})
