import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
store.get<T>(route: string, config?: GetStoreValueInput) => Promise<T[]>
`

export const GET_DEFINITION_BLOCK = new CodeExample({
  title: { en: "get method definition", es: "Definición del método get" },
  code: code,
  language: CodeLanguage.Typescript,
})
