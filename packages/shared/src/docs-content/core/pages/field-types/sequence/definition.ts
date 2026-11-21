import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.sequence(config?: SequenceFieldProps) => SequenceField
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Sequence field definition", es: "Definición del campo sequence" },
  code: code,
  language: CodeLanguage.Typescript,
})
