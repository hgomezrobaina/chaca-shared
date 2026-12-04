import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    count({ currentFields, store, modules }: PickCountFunctionProps): number | PickCountLimits | Promise<number | PickCountLimits>
}
`

export const FUNCTION_DEFINITION_BLOCK = new CodeExample({
  title: {
    en: "Pick count definition as function",
    es: "Definición de la cantidad de elementos como función",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
