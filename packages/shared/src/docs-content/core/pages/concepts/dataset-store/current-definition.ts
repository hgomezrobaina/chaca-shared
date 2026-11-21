import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
store.currentDocuments<T>() => T[]
`

export const CURRENT_DEFINITION_BLOCK = new CodeExample({
  title: {
    en: "currentDocuments method definiton",
    es: "Definición del método currentDocuments",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
