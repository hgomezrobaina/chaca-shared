import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    possibleNull: ({ currentFields, store, modules }: PossibleNullFunctionProps) => number | Promise<number>
}
`

export const NULL_FUNCTION_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Null function definition", es: "Definición de valores nulos con una función" },
  code: code,
  language: CodeLanguage.Typescript,
})
