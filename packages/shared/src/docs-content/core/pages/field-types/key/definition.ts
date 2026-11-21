import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.key(field: KeyFieldProps) => KeyField
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Key field definition", es: "Definición de un campo key" },
  code: code,
  language: CodeLanguage.Typescript,
})
