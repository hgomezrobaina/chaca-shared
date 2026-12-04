import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    field: ({ currentFields, store, modules } : CustomFieldProps) => any | Promise<any>
}
`

export const DEFINITION_BLOCK = new CodeExample({
  title: { en: "Custom field definition", es: "Definición de un campo custom" },
  code: code,
  language: CodeLanguage.Typescript,
})
