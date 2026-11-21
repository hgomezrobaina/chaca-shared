import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.enum<R>(values: ReadonlyArray<R>): EnumField<R>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Enum field definition", es: "Definición del campo enum" },
  code: code,
  language: CodeLanguage.Typescript,
})
