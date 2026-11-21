import { CodeExample, CodeLanguage } from "@chacajs/content-model"

const code = `
chaca.pick<V>(props: PickFieldProps) => PickField<V>
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Pick field definition", es: "Definición del campo pick" },
  code: code,
  language: CodeLanguage.Typescript,
})
