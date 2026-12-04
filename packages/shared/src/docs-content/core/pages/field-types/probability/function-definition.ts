import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    chance({ currentFields, store, modules }: ChanceFunctionProps): number | Promise<number>
}
`

export const FUNCTION_DEFINITION_BLOCK = new CodeExample({
  title: {
    en: "Chance definition as function",
    es: "Definición del valor de probabilidad como función",
  },
  code: code,
  language: CodeLanguage.Typescript,
})
