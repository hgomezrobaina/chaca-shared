import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.key(field: FieldToRef, config?: FieldRefInputConfig) => RefField
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Ref field definition", es: "Definición de un campo ref" },
  code: code,
  language: CodeLanguage.Typescript,
})
