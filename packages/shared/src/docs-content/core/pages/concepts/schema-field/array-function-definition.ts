import { CodeExample, CodeLanguage } from "../../../../../content-model"

const code = `
{
    isArray: ({ currentFields, store, modules }: IsArrayFunctionProps) => ArrayLimitObject | number | Promise<ArrayLimitObject | number | undefined> | undefined
}
`

export const ARRAY_FUNCTION_DEFINITION_BLOCK = new CodeExample({
  title: { en: "Array function definition", es: "Definición de un arreglo con una función" },
  code: code,
  language: CodeLanguage.Typescript,
})
