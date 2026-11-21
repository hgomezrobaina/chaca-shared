import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
chaca.sequential<K>(values: K[], config?: SequentialFieldConfig) => SequentialField<K>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Sequential field definition", es: "Definición del campo sequential" },
  code: code,
  language: CodeLanguage.Typescript,
})
